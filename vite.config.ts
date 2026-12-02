import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// `base: './'` makes every asset path relative, so the built site works
// on GitHub Pages under any repository name (https://<user>.github.io/<repo>/).
export default defineConfig({
  base: './',
  plugins: [react()],
});
