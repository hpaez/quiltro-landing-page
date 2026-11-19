import type { LegalPaths, UiText } from '../lib/types/locale.types';

export const ui: UiText = {
  skipToContent: { es: 'Saltar al contenido', en: 'Skip to content' },
  mainNavigation: { es: 'Principal', en: 'Main' },
  features: { es: 'Funciones', en: 'Features' },
  commands: { es: 'Comandos', en: 'Commands' },
  faq: { es: 'Preguntas', en: 'FAQ' },
  language: { es: 'Idioma', en: 'Language' },
  darkTheme: { es: 'Tema oscuro', en: 'Dark theme' },
  addToServer: { es: 'Agregar a Discord', en: 'Add to Discord' },
  addToApps: { es: 'Agregar a mis apps', en: 'Add to my apps' },
  legalNavigation: { es: 'Documentos legales', en: 'Legal documents' },
  terms: { es: 'Términos de servicio', en: 'Terms of Service' },
  privacy: { es: 'Política de privacidad', en: 'Privacy Policy' },
  footerNote: {
    es: 'Quiltro es un bot de Discord hecho en Chile.',
    en: 'Quiltro is a Discord bot made in Chile.',
  },
  lastUpdated: { es: 'Última actualización', en: 'Last updated' },
};

export const legalPaths: LegalPaths = {
  terms: '/terms-of-service',
  privacy: '/privacy-policy',
};
