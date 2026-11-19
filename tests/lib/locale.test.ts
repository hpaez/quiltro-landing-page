import { describe, expect, it } from 'vitest';
import {
  buildSiteInitScript,
  LOCALE_NAMES,
  localeSettings,
  themeSettings,
} from '../../src/lib/locale';
import { Locale, Theme } from '../../src/lib/types/locale.types';

describe('site settings', () => {
  it('[ERROR] falls back to a language the site is written in', () => {
    expect(localeSettings.supported).toContain(localeSettings.fallback);
  });

  it('[ERROR] keeps the language and the theme under different keys', () => {
    expect(localeSettings.storageKey).not.toBe(themeSettings.storageKey);
  });

  it('[SUCCESS] names every language in itself and knows both themes', () => {
    expect(LOCALE_NAMES).toEqual({
      [Locale.Es]: 'Español',
      [Locale.En]: 'English',
    });
    expect(localeSettings.supported).toEqual(Object.values(Locale));
    expect(themeSettings.supported).toEqual(Object.values(Theme));
  });

  it('[SUCCESS] writes a script that picks the language and then restores the theme', () => {
    const script = buildSiteInitScript(localeSettings, themeSettings);
    const [locale, theme] = script.trimEnd().split('\n(function initTheme');

    expect(locale).toMatch(/^\(function initLocale\(/);
    expect(locale).toContain(`)(${JSON.stringify(localeSettings)});`);
    expect(theme).toContain(`)(${JSON.stringify(themeSettings)});`);
  });
});
