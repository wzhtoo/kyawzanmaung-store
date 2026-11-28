import { createClient } from '@supabase/supabase-js';
import { config } from './config.js';
import { createApp } from './app.js';
import { createDemoRepository, createSupabaseRepository } from './repository.js';
import { createTokenVerifier } from './auth.js';

const client = !config.demo
  ? createClient(config.supabaseUrl!, config.supabaseKey!, {
      auth: { persistSession: false, autoRefreshToken: false },
    })
  : undefined;
const app = createApp({
  repository: client ? createSupabaseRepository(client) : createDemoRepository(),
  verifyToken: client ? createTokenVerifier(client) : undefined,
  origins: config.origins,
  production: config.production,
});
const server = app.listen(config.port, '0.0.0.0', () =>
  console.log(
    `Workshop API listening on http://localhost:${config.port} (${config.demo ? 'demo' : 'live'})`,
  ),
);
for (const signal of ['SIGTERM', 'SIGINT'] as const)
  process.on(signal, () => {
    server.close(() => process.exit(0));
    setTimeout(() => process.exit(1), 10_000).unref();
  });
