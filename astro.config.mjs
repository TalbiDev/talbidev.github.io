// @ts-check
import { defineConfig } from 'astro/config';

// Plan 6e, décision 8 : anglais à la racine, /fr/, /es/, /pt/ pour les autres langues.
export default defineConfig({
  site: 'https://tdevapps.com',
  output: 'static',
  trailingSlash: 'always',
  // Textes juridiques repris mot pour mot : aucune substitution typographique (guillemets, tirets).
  markdown: { smartypants: false },
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'fr', 'es', 'pt'],
    routing: {
      prefixDefaultLocale: false,
      redirectToDefaultLocale: false,
    },
  },
});
