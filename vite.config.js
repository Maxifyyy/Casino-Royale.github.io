import { defineConfig } from 'vite';

export default defineConfig({
  // relative paths keep the build portable (GitHub Pages subfolder, any static host)
  base: './',
  server: {
    host: '0.0.0.0',
    port: 3000,
    strictPort: true,
  },
  build: {
    target: 'es2020',
    assetsInlineLimit: 0,
  },
});
