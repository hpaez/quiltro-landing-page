import type { LegalPaths, UiText } from '../lib/types/locale.types';
import { Locale } from '../lib/types/locale.types';

export const ui: Record<Locale, UiText> = {
  [Locale.Es]: {
    htmlLang: 'es',
    ogLocale: 'es_CL',
    skipToContent: 'Saltar al contenido',
    mainNavigation: 'Principal',
    commands: 'Comandos',
    legalNavigation: 'Documentos legales',
    terms: 'Términos de servicio',
    privacy: 'Política de privacidad',
    footerNote: 'Jarvis es un bot de Discord hecho en Chile.',
  },
  [Locale.En]: {
    htmlLang: 'en',
    ogLocale: 'en_US',
    skipToContent: 'Skip to content',
    mainNavigation: 'Main',
    commands: 'Commands',
    legalNavigation: 'Legal documents',
    terms: 'Terms of Service',
    privacy: 'Privacy Policy',
    footerNote: 'Jarvis is a Discord bot made in Chile.',
  },
};

export const legalPaths: Record<Locale, LegalPaths> = {
  [Locale.Es]: { terms: '/terminos', privacy: '/privacidad' },
  [Locale.En]: { terms: '/en/terms', privacy: '/en/privacy' },
};
