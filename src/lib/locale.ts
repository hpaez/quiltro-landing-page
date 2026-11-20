import { initLocale } from '../scripts/locale';
import { initTheme } from '../scripts/theme';
import { DEFAULT_LOCALE, LOCALE_BY_BASE, LOCALE_LIST } from '../i18n/locales';
import type { LocaleSettings, ThemeSettings } from './types/locale.types';
import { Theme } from './types/locale.types';

export const SITE_INIT_PATH = '/site-init.js';

export const localeSettings: LocaleSettings = {
  storageKey: 'quiltro.locale',
  supported: LOCALE_LIST.map(info => info.locale),
  byBase: { ...LOCALE_BY_BASE },
  fallback: DEFAULT_LOCALE,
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
