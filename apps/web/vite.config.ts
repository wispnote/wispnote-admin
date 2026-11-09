import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

import { aliases } from './vite.aliases.ts';

export default defineConfig({
  plugins: [react()],
  resolve: { alias: aliases },
  server: {
    port: 5173,
    proxy: {
      '/api': 'http://127.0.0.1:8100',
    },
  },
});
