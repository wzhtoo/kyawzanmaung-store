import express, { type ErrorRequestHandler, type RequestHandler } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { rateLimit } from 'express-rate-limit';
import { z } from 'zod';
import {
  artworkInputSchema,
  contactSchema,
  hasPermission,
  newsletterSchema,
  siteConfig,
  type Permission,
  type Profile,
} from '@kzm/shared';
import type { Repository } from './repository.js';
import type { VerifyToken } from './auth.js';
import { HttpError } from './errors.js';

interface AppOptions {
  repository: Repository;
  origins: string[];
  verifyToken?: VerifyToken;
  production?: boolean;
}

export function createApp({ repository, origins, verifyToken, production = false }: AppOptions) {
  const app = express();
  app.disable('x-powered-by');
  // Render sits behind one trusted reverse proxy. Never trust arbitrary proxy chains.
  if (production) app.set('trust proxy', 1);
  app.use(helmet());
  app.use(
    cors({
      origin(origin, done) {
        if (!origin || origins.includes(origin)) done(null, true);
        else
          done(
            new HttpError(
              403,
              'ORIGIN_DENIED',
              'This website is not allowed to access the workshop.',
            ),
          );
      },
    }),
  );
  app.use(express.json({ limit: '16kb' }));
  app.get('/health', (_req, res) => res.json({ status: 'ok', mode: repository.mode }));
  const api = express.Router();
  api.use(
    rateLimit({
      windowMs: 60_000,
      limit: 120,
      standardHeaders: 'draft-7',
      legacyHeaders: false,
      message: {
        error: {
          code: 'RATE_LIMITED',
          message: 'Too many requests. Please try again in a minute.',
        },
      },
    }),
  );
  const submissions = rateLimit({
    windowMs: 15 * 60_000,
    limit: 10,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    message: { error: { code: 'RATE_LIMITED', message: 'Please wait before submitting again.' } },
  });

  const authorize =
    (permission: Permission): RequestHandler =>
    async (req, res, next) => {
      try {
        const header = req.get('authorization');
        if (!header?.startsWith('Bearer ') || !verifyToken)
          throw new HttpError(401, 'UNAUTHORIZED', 'Please sign in to the workshop.');
        const profile = await verifyToken(header.slice(7));
        if (!hasPermission(profile.role, permission))
          throw new HttpError(
            403,
            'FORBIDDEN',
            'Your account does not have permission for this action.',
          );
        res.locals.profile = profile;
        next();
      } catch (error) {
        next(error);
      }
    };

  api.get('/catalog', async (_req, res) => {
    res.set('Cache-Control', 'public, max-age=60');
    res.json(await repository.catalog());
  });
  api.post('/newsletter', submissions, async (req, res) => {
    await repository.subscribe(newsletterSchema.parse(req.body));
    res.status(201).json({ message: 'Thank you. Your email is on the workshop mailing list.' });
  });
  api.post('/contact', submissions, async (req, res) => {
    await repository.enquire(contactSchema.parse(req.body));
    res
      .status(201)
      .json({ message: 'Your message has reached the workshop. Thank you for getting in touch.' });
  });
  api.use('/admin', (_req, res, next) => {
    res.set('Cache-Control', 'no-store');
    next();
  });
  api.get('/admin/me', authorize('dashboard:read'), (_req, res) =>
    res.json(res.locals.profile as Profile),
  );
  api.get('/admin/dashboard', authorize('dashboard:read'), async (_req, res) =>
    res.json(await repository.dashboard()),
  );
  api.post('/admin/artworks', authorize('artworks:write'), async (req, res) =>
    res.status(201).json(await repository.saveArtwork(artworkInputSchema.parse(req.body))),
  );
  api.put('/admin/artworks/:id', authorize('artworks:write'), async (req, res) => {
    const id = z.string().uuid().parse(req.params.id);
    res.json(await repository.saveArtwork(artworkInputSchema.parse(req.body), id));
  });
  app.use(siteConfig.apiPrefix, api);
  app.use((_req, _res, next) =>
    next(new HttpError(404, 'NOT_FOUND', 'The requested page was not found.')),
  );
  const errors: ErrorRequestHandler = (error: unknown, _req, res, _next) => {
    if (error instanceof z.ZodError) {
      res
        .status(400)
        .json({
          error: {
            code: 'VALIDATION_ERROR',
            message: 'Please check the form fields.',
            fields: z.flattenError(error).fieldErrors,
          },
        });
      return;
    }
    if (error instanceof HttpError) {
      res.status(error.status).json({ error: { code: error.code, message: error.message } });
      return;
    }
    const bodyError = error as { type?: string };
    if (bodyError.type === 'entity.parse.failed' || bodyError.type === 'entity.too.large') {
      res
        .status(bodyError.type === 'entity.too.large' ? 413 : 400)
        .json({
          error: { code: 'INVALID_BODY', message: 'Please submit a valid, smaller JSON request.' },
        });
      return;
    }
    console.error('Unhandled API failure', error instanceof Error ? error.name : 'Unknown error');
    res
      .status(500)
      .json({
        error: { code: 'INTERNAL_ERROR', message: 'Something went wrong. Please try again.' },
      });
  };
  app.use(errors);
  return app;
}
