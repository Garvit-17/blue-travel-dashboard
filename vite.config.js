import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' keeps asset and API URLs relative so the static build works from
// any host path (Vercel, Netlify, GitHub Pages sub-path).
export default defineConfig({
  base: './',
  plugins: [react()],
});
