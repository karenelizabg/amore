import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  /* Rutas relativas: funciona igual en GitHub Pages (/amore/) y en un dominio propio */
  base: './',
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.js',
    include: ['src/**/*.test.{js,jsx}'],
  },
});
