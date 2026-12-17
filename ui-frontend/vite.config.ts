import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // During `npm run dev`, forward API calls to the Express backend (api-backend, port 3000).
    proxy: {
      '/api': 'http://localhost:3000',
    },
  },
});
