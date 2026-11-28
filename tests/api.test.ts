import { describe, expect, it, vi } from 'vitest';
import request from 'supertest';
import { catalogSchema, sampleArtworks, type Profile } from '@kzm/shared';
import { createApp } from '../backend/src/app.js';
import { createDemoRepository } from '../backend/src/repository.js';

const origin = 'https://workshop.example';
const profile: Profile = {
  id: '20000000-0000-4000-8000-000000000001',
  email: 'editor@example.com',
  role: 'editor',
};
const create = () => createApp({ repository: createDemoRepository(), origins: [origin] });

describe('public API', () => {
  it('serves the shared catalog contract and reports demo mode', async () => {
    const response = await request(create()).get('/api/v1/catalog').expect(200);
    const catalog = catalogSchema.parse(response.body);
    expect(catalog.mode).toBe('demo');
    expect(catalog.artworks.length).toBeGreaterThan(0);
    await request(create()).get('/health').expect(200, { status: 'ok', mode: 'demo' });
  });

  it('normalizes newsletter email before saving and requires explicit consent', async () => {
    const repository = createDemoRepository();
    const subscribe = vi.fn().mockResolvedValue(undefined);
    const app = createApp({ repository: { ...repository, subscribe }, origins: [origin] });
    await request(app)
      .post('/api/v1/newsletter')
      .send({ email: '  PERSON@EXAMPLE.COM ', consent: true })
      .expect(201);
    expect(subscribe).toHaveBeenCalledWith({
      email: 'person@example.com',
      consent: true,
      website: '',
    });
    await request(app).post('/api/v1/newsletter').send({ email: 'person@example.com' }).expect(400);
    expect(subscribe).toHaveBeenCalledTimes(1);
  });

  it('rejects invalid, honeypot, and oversized submissions without writing', async () => {
    const enquire = vi.fn();
    const app = createApp({
      repository: { ...createDemoRepository(), enquire },
      origins: [origin],
    });
    await request(app)
      .post('/api/v1/contact')
      .send({ name: 'A', email: 'invalid', message: 'hi' })
      .expect(400);
    await request(app)
      .post('/api/v1/contact')
      .send({
        name: 'Visitor',
        email: 'visitor@example.com',
        message: 'Interested in a painting.',
        website: 'spam',
      })
      .expect(400);
    await request(app)
      .post('/api/v1/contact')
      .send({ message: 'x'.repeat(20000) })
      .expect(413);
    expect(enquire).not.toHaveBeenCalled();
  });

  it('does not claim a write succeeded when Supabase is not configured', async () => {
    const response = await request(create())
      .post('/api/v1/newsletter')
      .send({ email: 'reader@example.com', consent: true })
      .expect(503);
    expect(response.body.error.code).toBe('NOT_CONFIGURED');
  });

  it('allows the configured origin and rejects other browser origins', async () => {
    const app = create();
    const accepted = await request(app).get('/api/v1/catalog').set('Origin', origin).expect(200);
    expect(accepted.headers['access-control-allow-origin']).toBe(origin);
    const rejected = await request(app)
      .get('/api/v1/catalog')
      .set('Origin', 'https://untrusted.example')
      .expect(403);
    expect(rejected.headers['access-control-allow-origin']).toBeUndefined();
  });

  it('accepts an artwork enquiry and retains its artwork reference', async () => {
    const enquire = vi.fn().mockResolvedValue(undefined);
    const app = createApp({
      repository: { ...createDemoRepository(), enquire },
      origins: [origin],
    });
    const input = {
      name: 'Art lover',
      email: 'art@example.com',
      message: 'Is this painting available?',
      artworkId: sampleArtworks[0]!.id,
    };
    await request(app).post('/api/v1/contact').send(input).expect(201);
    expect(enquire).toHaveBeenCalledWith({ ...input, website: '' });
  });
});

describe('server-side authorization', () => {
  it('rejects anonymous requests and ignores a caller-provided role', async () => {
    const app = create();
    await request(app)
      .post('/api/v1/admin/artworks')
      .send({ ...sampleArtworks[0], role: 'admin' })
      .expect(401);
  });

  it('rejects a verified visitor even if the browser claims admin access', async () => {
    const app = createApp({
      repository: createDemoRepository(),
      origins: [origin],
      verifyToken: async () => ({ ...profile, role: 'visitor' }),
    });
    await request(app)
      .post('/api/v1/admin/artworks')
      .set('Authorization', 'Bearer visitor-token')
      .send({ ...sampleArtworks[0], role: 'admin' })
      .expect(403);
  });

  it('lets a verified editor save a validated artwork and never caches admin responses', async () => {
    const saved = sampleArtworks[0]!;
    const saveArtwork = vi.fn().mockResolvedValue(saved);
    const verifyToken = vi.fn().mockResolvedValue(profile);
    const app = createApp({
      repository: { ...createDemoRepository(), saveArtwork },
      origins: [origin],
      verifyToken,
    });
    const response = await request(app)
      .put(`/api/v1/admin/artworks/${saved.id}`)
      .set('Authorization', 'Bearer verified-token')
      .send(saved)
      .expect(200);
    expect(verifyToken).toHaveBeenCalledWith('verified-token');
    expect(saveArtwork).toHaveBeenCalledWith(
      expect.objectContaining({ title: saved.title }),
      saved.id,
    );
    expect(response.headers['cache-control']).toBe('no-store');
    await request(app)
      .put('/api/v1/admin/artworks/not-a-uuid')
      .set('Authorization', 'Bearer verified-token')
      .send(saved)
      .expect(400);
  });
});
