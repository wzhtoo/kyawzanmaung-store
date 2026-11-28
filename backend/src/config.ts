import 'dotenv/config';
import { z } from 'zod';

const env = z
  .object({
    NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
    PORT: z.coerce.number().int().min(1).max(65535).default(4100),
    DEMO_MODE: z.enum(['true', 'false']).optional(),
    CORS_ORIGINS: z
      .string()
      .default(
        'http://localhost:5173,http://127.0.0.1:5173,http://localhost:4173,http://127.0.0.1:4173',
      ),
    SUPABASE_URL: z.string().optional(),
    SUPABASE_SECRET_KEY: z.string().optional(),
  })
  .parse(process.env);

export const config = {
  port: env.PORT,
  production: env.NODE_ENV === 'production',
  demo: env.DEMO_MODE === 'true' || (env.DEMO_MODE === undefined && env.NODE_ENV !== 'production'),
  origins: env.CORS_ORIGINS.split(',')
    .map((origin) => z.url().parse(origin.trim()))
    .map((origin) => new URL(origin).origin),
  supabaseUrl: env.SUPABASE_URL,
  supabaseKey: env.SUPABASE_SECRET_KEY,
};

if (!config.demo && (!config.supabaseUrl || !config.supabaseKey)) {
  throw new Error('Live mode requires SUPABASE_URL and SUPABASE_SECRET_KEY.');
}
if (config.production && config.origins.some((origin) => !origin.startsWith('https://'))) {
  throw new Error('Production CORS_ORIGINS must contain explicit HTTPS origins.');
}
