bash
cat > astro.config.mjs <<'EOF'
// @ts-check
import { defineConfig } from 'astro/config';

import vue from '@astrojs/vue';

// La misma web se publica en DOS sitios, y cada uno la sirve en una ruta distinta:
//   - GitHub Pages: https://ivanflorido04-bot.github.io/Portfolio/ (subcarpeta /Portfolio)
//   - Vercel:       en la raíz de su dominio (/)
// Vercel define la variable de entorno VERCEL al compilar: así sabemos dónde estamos.
const enVercel = Boolean(process.env.VERCEL);
const dominioVercel = process.env.VERCEL_PROJECT_PRODUCTION_URL; // p. ej. portfolio-xxx.vercel.app

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // URL pública del sitio (origen, sin la ruta)
  site: enVercel && dominioVercel ? `https://${dominioVercel}` : 'https://ivanflorido04-bot.github.io',

  // Subcarpeta donde se sirve la web: /Portfolio en GitHub Pages, la raíz en Vercel
  base: enVercel ? '/' : '/Portfolio',

  integrations: [vue()],
});
EOF