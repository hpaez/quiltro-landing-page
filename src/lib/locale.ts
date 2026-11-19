import { initLocale } from '../scripts/locale';
import type { LocaleSettings } from './types/locale.types';
import { Locale } from './types/locale.types';

export const LOCALE_NAMES: Record<Locale, string> = {
  [Locale.Es]: 'Español',
  [Locale.En]: 'English',
};

export const LOCALE_INIT_PATH = '/locale-init.js';

export const localeSettings: LocaleSettings = {
  storageKey: 'jarvis.locale',
  supported: Object.values(Locale),
  fallback: Locale.En,
};

/**
 * Writes the script that picks the language before the page paints. It is
 * served as a file of the site, since the Content Security Policy allows no
 * inline scripts, and loaded without `defer` in the `<head>`.
 *
 * @param settings - Languages of the site and where the choice is kept.
 * @returns The JavaScript of the file.
 */
export function buildLocaleInitScript(settings: LocaleSettings): string {
  return `(${initLocale.toString()})(${JSON.stringify(settings)});\n`;
}
