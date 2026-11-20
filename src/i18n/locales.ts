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
  [Locale.SpanishSpain]: {
    locale: Locale.SpanishSpain,
    label: 'Español (España)',
    short: 'ES',
    base: 'es',
    intlLocale: 'es-ES',
    ogLocale: 'es_ES',
    discordLocale: 'es-ES',
    fallbacks: [Locale.SpanishLatam, Locale.English],
  },
  [Locale.SpanishLatam]: {
    locale: Locale.SpanishLatam,
    label: 'Español (Latinoamérica)',
    short: 'LATAM',
    base: 'es',
    intlLocale: 'es-CL',
    ogLocale: 'es_LA',
    discordLocale: 'es-419',
    fallbacks: [Locale.English],
  },
};

/** Every language, in the order the switch offers them. */
export const LOCALE_LIST: readonly LocaleInfo[] = Object.values(LOCALES);

/**
 * The language a visitor gets when their browser asks only for a base language (`es`, or a
 * region the site has no variant for, such as `es-CL`).
 */
export const LOCALE_BY_BASE: Readonly<Record<string, Locale>> = {
  en: Locale.English,
  es: Locale.SpanishLatam,
};

/**
 * Reads the language of a page.
 *
 * @param value - The `data-locale` of the page (`es-419`).
 * @returns The language, or the default one when the value is not a language of the site.
 */
export const parseLocale = (value: string | undefined): Locale =>
  LOCALE_LIST.find(info => info.locale === value)?.locale ?? DEFAULT_LOCALE;
