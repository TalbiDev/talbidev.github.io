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
    // Pastilles de la carte (accueil, /apps/), par langue du site (plan 6e, décision 18).
    badges: z.object({ en: z.array(z.string().min(1)), fr: z.array(z.string().min(1)) }),
  }),
});

// Textes juridiques, repris mot pour mot des dépôts recibo-privacy et recibo-delete-account
// (plan 6e, décisions 11 et 12). Id : <slug>/<privacy|delete-account>/<langue>.
const legal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/legal' }),
  schema: z.object({
    title: z.string().min(1),
    // Meta description (plan 6e, décision 18), hors du texte juridique.
    description: z.string().min(1),
  }),
});

// Textes des fiches Play, repris tels quels de context/fiches-play.md (dépôt Recibo) :
// en <- en-US, fr <- fr-FR, es <- es-419, pt <- pt-BR. Id : <slug>/<langue>.
const listings = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/listings' }),
  schema: z.object({
    title: z.string().min(1),
    shortDescription: z.string().min(1),
    fullDescription: z.string().min(1),
  }),
});

export const collections = { apps, legal, listings };
