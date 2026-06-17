// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://marcushio.github.io',
  base: '/site',
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
});
