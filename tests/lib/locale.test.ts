import { describe, expect, it } from 'vitest';
import { Locale } from '../../src/i18n/types/i18n.types';
import {
  buildSiteInitScript,
  localeSettings,
  themeSettings,
} from '../../src/lib/locale';
import { Theme } from '../../src/lib/types/locale.types';

describe('site settings', () => {
  it('[ERROR] falls back to a language the site is written in', () => {
    expect(localeSettings.supported).toContain(localeSettings.fallback);
  });

  it('[ERROR] keeps the language and the theme under different keys', () => {
    expect(localeSettings.storageKey).not.toBe(themeSettings.storageKey);
  });

  it('[SUCCESS] speaks every language of the site and knows both themes', () => {
    expect(localeSettings.supported).toEqual(Object.values(Locale));
    expect(localeSettings.byBase).toEqual({
      en: Locale.English,
      es: Locale.SpanishLatam,
    });
    expect(localeSettings.fallback).toBe(Locale.English);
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
