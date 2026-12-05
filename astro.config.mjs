import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://clara-jr.github.io/',
  base: '/echonotes',
  vite: {
    plugins: [tailwindcss()],
  },
});
