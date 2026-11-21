import type { LocaleInfo } from './types/i18n.types';
import { Locale } from './types/i18n.types';

/** The language of a visitor whose browser speaks none of the site. */
export const DEFAULT_LOCALE = Locale.English;

/** Everything about each language, in the order the switch offers them. */
export const LOCALES: Record<Locale, LocaleInfo> = {
  [Locale.English]: {
    locale: Locale.English,
    label: 'English',
    short: 'EN',
    base: 'en',
    intlLocale: 'en-US',
    ogLocale: 'en_US',
    discordLocale: 'en-US',
    fallbacks: [],
  },
  [Locale.Spanish]: {
    locale: Locale.Spanish,
    label: 'Español',
    short: 'ES',
    base: 'es',
    intlLocale: 'es-CL',
    ogLocale: 'es_LA',
    discordLocale: 'es-419',
    fallbacks: [Locale.English],
  },
};

/** Every language, in the order the switch offers them. */
export const LOCALE_LIST: readonly LocaleInfo[] = Object.values(LOCALES);

/** The language a visitor gets for each base language of their browser (`es-CL`, `es-ES` and `es` give Spanish). */
export const LOCALE_BY_BASE: Readonly<Record<string, Locale>> = {
  en: Locale.English,
  es: Locale.Spanish,
};

/**
 * Reads the language of a page.
 *
 * @param value - The `data-locale` of the page (`es`).
 * @returns The language, or the default one when the value is not a language of the site.
 */
export const parseLocale = (value: string | undefined): Locale =>
  LOCALE_LIST.find(info => info.locale === value)?.locale ?? DEFAULT_LOCALE;
