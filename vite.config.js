import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite configuration: React plugin plus a proxy so the frontend can call
// the Express API at /api during development.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': 'http://localhost:5000',
    },
  },
});
