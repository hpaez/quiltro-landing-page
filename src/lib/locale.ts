import { initLocale } from '../scripts/locale';
import { initTheme } from '../scripts/theme';
import type { LocaleSettings, ThemeSettings } from './types/locale.types';
import { Locale, Theme } from './types/locale.types';

export const LOCALE_NAMES: Record<Locale, string> = {
  [Locale.Es]: 'Español',
  [Locale.En]: 'English',
};

export const SITE_INIT_PATH = '/site-init.js';

export const localeSettings: LocaleSettings = {
  storageKey: 'quiltro.locale',
  supported: Object.values(Locale),
  fallback: Locale.En,
};

export const themeSettings: ThemeSettings = {
  storageKey: 'quiltro.theme',
  supported: Object.values(Theme),
};

/**
 * Writes the script that picks the language and restores the theme before the
 * page paints. It is served as a file of the site, since the Content Security
 * Policy allows no inline scripts, and loaded without `defer` in the `<head>`.
 *
 * @param locale - Languages of the site and where the choice is kept.
 * @param theme - Themes of the site and where the choice is kept.
 * @returns The JavaScript of the file.
 */
export function buildSiteInitScript(
  locale: LocaleSettings,
  theme: ThemeSettings,
): string {
  return [
    `(${initLocale.toString()})(${JSON.stringify(locale)});`,
    `(${initTheme.toString()})(${JSON.stringify(theme)});`,
    '',
  ].join('\n');
}
