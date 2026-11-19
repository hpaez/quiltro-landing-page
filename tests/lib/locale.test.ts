import { describe, expect, it } from 'vitest';
import {
  buildLocaleInitScript,
  LOCALE_NAMES,
  localeSettings,
} from '../../src/lib/locale';
import { Locale } from '../../src/lib/types/locale.types';

describe('locale settings', () => {
  it('[ERROR] falls back to a language the site is written in', () => {
    expect(localeSettings.supported).toContain(localeSettings.fallback);
  });

  it('[SUCCESS] names every language in itself', () => {
    expect(LOCALE_NAMES).toEqual({
      [Locale.Es]: 'Español',
      [Locale.En]: 'English',
    });
    expect(localeSettings.supported).toEqual(Object.values(Locale));
  });

  it('[SUCCESS] writes a script that calls the picker with the settings of the site', () => {
    const script = buildLocaleInitScript(localeSettings);

    expect(script).toMatch(/^\(function initLocale\(/);
    expect(script).toContain(`)(${JSON.stringify(localeSettings)});`);
  });
});
