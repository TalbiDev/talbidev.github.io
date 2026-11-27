import type { Locale } from './locales';

// Libellés de l'interface du site (hors textes juridiques et fiches Play, repris tels quels).
export const UI = {
  en: {
    getOnPlay: 'Get it on Google Play',
    privacy: 'Privacy policy',
    deleteAccount: 'Delete your account',
    legalInEnglish: '',
  },
  fr: {
    getOnPlay: 'Disponible sur Google Play',
    privacy: 'Politique de confidentialité',
    deleteAccount: 'Supprimer votre compte',
    legalInEnglish: '',
  },
  es: {
    getOnPlay: 'Disponible en Google Play',
    privacy: 'Política de privacidad',
    deleteAccount: 'Eliminar tu cuenta',
    legalInEnglish: ' (en inglés)',
  },
  pt: {
    getOnPlay: 'Disponível no Google Play',
    privacy: 'Política de privacidade',
    deleteAccount: 'Excluir sua conta',
    legalInEnglish: ' (em inglês)',
  },
} as const satisfies Record<Locale, Record<string, string>>;
