// @ts-check
import { defineConfig } from 'astro/config';

import vue from '@astrojs/vue';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // URL pública del sitio (origen, sin la ruta del repo)
  site: 'https://ivanflorido04-bot.github.io',

  // Subcarpeta donde GitHub Pages sirve el repo "Portfolio"
  base: '/Portfolio',

  integrations: [vue()],
});