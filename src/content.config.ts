import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { LOCALES } from './i18n/locales';

const locale = z.enum(LOCALES);

const apps = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/apps' }),
  schema: z.object({
    slug: z.string().regex(/^[a-z0-9-]+$/),
    name: z.string().min(1),
    playUrl: z.url().startsWith('https://play.google.com/store/apps/details?id='),
    // Langues de la page de détail /apps/<slug>/.
    languages: z.array(locale).nonempty().refine((l) => l.includes('en'), 'en obligatoire'),
    // Langues des textes juridiques (politique, suppression de compte) : décision 12.
    legalLanguages: z.array(locale).nonempty().refine((l) => l.includes('en'), 'en obligatoire'),
  }),
});

export const collections = { apps };
