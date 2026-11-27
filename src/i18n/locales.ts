// Langues du site (plan 6e, décision 8). L'anglais est servi à la racine, sans préfixe.
export const LOCALES = ['en', 'fr', 'es', 'pt'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'en';

// Langues des pages hors détail d'app (accueil, catalogue, contact) : en et fr (plan 6e).
export const SITE_LOCALES: readonly Locale[] = ['en', 'fr'];

export const LOCALE_NAMES: Record<Locale, string> = {
  en: 'English',
  fr: 'Français',
  es: 'Español',
  pt: 'Português',
};

/** Chemin d'une page dans une langue : `/apps/` -> `/fr/apps/`, inchangé en anglais. */
export function localizedPath(locale: Locale, path: string): string {
  return locale === DEFAULT_LOCALE ? path : `/${locale}${path}`;
}

/** Paramètre `[...locale]` d'Astro : absent pour l'anglais, le code de langue sinon. */
export function localeParam(locale: Locale): string | undefined {
  return locale === DEFAULT_LOCALE ? undefined : locale;
}

export function sortLocales(locales: readonly Locale[]): Locale[] {
  return LOCALES.filter((l) => locales.includes(l));
}
