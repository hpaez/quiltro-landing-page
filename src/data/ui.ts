import type { LegalPaths, UiText } from '../lib/types/locale.types';

export const ui: UiText = {
  skipToContent: { es: 'Saltar al contenido', en: 'Skip to content' },
  mainNavigation: { es: 'Principal', en: 'Main' },
  commands: { es: 'Comandos', en: 'Commands' },
  language: { es: 'Idioma', en: 'Language' },
  legalNavigation: { es: 'Documentos legales', en: 'Legal documents' },
  terms: { es: 'Términos de servicio', en: 'Terms of Service' },
  privacy: { es: 'Política de privacidad', en: 'Privacy Policy' },
  footerNote: {
    es: 'Jarvis es un bot de Discord hecho en Chile.',
    en: 'Jarvis is a Discord bot made in Chile.',
  },
  lastUpdated: { es: 'Última actualización', en: 'Last updated' },
};

export const legalPaths: LegalPaths = {
  terms: '/terms-of-service',
  privacy: '/privacy-policy',
};
