// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // [DOMINIO]: agrega aquí `site: 'https://…'` cuando el sitio tenga dominio propio.
  vite: {
    plugins: [tailwindcss()],
  },
});
