import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import legacy from '@vitejs/plugin-legacy';

export default defineConfig({
  plugins: [
    react(),
    legacy({
      // IE is a transpilation target only, to guarantee ES5 syntax in legacy output.
      // Application support remains iOS 12.5+ / the browsers documented in docs/.
      targets: ['ie >= 11'],
      modernTargets: ['safari >= 15', 'chrome >= 87', 'firefox >= 78', 'edge >= 88'],
      renderLegacyChunks: true,
    }),
  ],
  server: {
    port: 5173,
    strictPort: true,
    proxy: { '/api': 'http://127.0.0.1:4100', '/health': 'http://127.0.0.1:4100' },
  },
  preview: { port: 4173, strictPort: true },
  build: {
    cssTarget: 'safari12',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('/node_modules/zod/')) return 'validation';
          if (id.includes('/node_modules/')) return 'vendor';
        },
      },
    },
  },
});
