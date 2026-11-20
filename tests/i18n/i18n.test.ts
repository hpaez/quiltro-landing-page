import { describe, expect, it } from 'vitest';
import {
  examplesOf,
  formatText,
  getCatalog,
  groupByValue,
  localize,
  localizedAttributes,
  t,
  translations,
} from '../../src/i18n/i18n';
import { parseLocale } from '../../src/i18n/locales';
import { en } from '../../src/i18n/locales/en';
import { es419 } from '../../src/i18n/locales/es-419';
import { esES } from '../../src/i18n/locales/es-es';
import type { MessageKey } from '../../src/i18n/types/i18n.types';
import { Locale } from '../../src/i18n/types/i18n.types';

describe('t', () => {
  it('[ERROR] fails when the key does not lead to a text', () => {
    expect(() =>
      t({ id: 'nav' as MessageKey, locale: Locale.English }),
    ).toThrow('Missing text "nav"');
  });

  it('[SUCCESS] writes a text in the language asked for', () => {
    expect(t({ id: 'nav.features', locale: Locale.SpanishLatam })).toBe(
      'Funciones',
    );
    expect(t({ id: 'nav.features', locale: Locale.English })).toBe('Features');
  });

  it('[SUCCESS] picks the plural form from the count', () => {
    const count = (value: number, locale: Locale) =>
      t({ id: 'commands.commandCount', params: { count: value }, locale });

    expect(count(1, Locale.English)).toBe('1 command');
    expect(count(29, Locale.English)).toBe('29 commands');
    expect(count(1, Locale.SpanishSpain)).toBe('1 comando');
  });

  it('[SUCCESS] takes from Latin American Spanish what Spain does not have', () => {
    expect(t({ id: 'nav.features', locale: Locale.SpanishSpain })).toBe(
      es419.nav.features,
    );
    expect(t({ id: 'nav.addToServer', locale: Locale.SpanishSpain })).toBe(
      esES.nav?.addToServer,
    );
  });
});

describe('translations', () => {
  it('[SUCCESS] writes a text in every language, placeholders filled in', () => {
    expect(
      translations({ id: 'commands.title', params: { count: 3 } }),
    ).toEqual({
      [Locale.English]: 'All 3 commands',
      [Locale.SpanishSpain]: 'Los 3 comandos',
      [Locale.SpanishLatam]: 'Los 3 comandos',
    });
  });
});

describe('groupByValue', () => {
  it('[ERROR] keeps every language apart when they all differ', () => {
    const groups = groupByValue(localize(locale => locale));

    expect(groups.map(group => group.marker)).toEqual([
      'en',
      'es-ES',
      'es-419',
    ]);
    expect(groups.map(group => group.lang)).toEqual(['en', 'es-ES', 'es-419']);
  });

  it('[SUCCESS] renders once what both Spanish variants share, with lang es', () => {
    const groups = groupByValue(translations({ id: 'nav.features' }));

    expect(groups).toEqual([
      {
        locales: [Locale.English],
        lang: 'en',
        marker: 'en',
        value: 'Features',
      },
      {
        locales: [Locale.SpanishSpain, Locale.SpanishLatam],
        lang: 'es',
        marker: 'es-ES es-419',
        value: 'Funciones',
      },
    ]);
  });

  it('[SUCCESS] marks with English a text every language shares', () => {
    const [group] = groupByValue(localize(() => 'Steam'));

    expect(group).toEqual({
      locales: [Locale.English, Locale.SpanishSpain, Locale.SpanishLatam],
      lang: 'en',
      marker: 'en es-ES es-419',
      value: 'Steam',
    });
  });
});

describe('localizedAttributes', () => {
  it('[SUCCESS] starts in English and keeps every language in a lowercase data attribute', () => {
    expect(
      localizedAttributes('aria-label', translations({ id: 'nav.language' })),
    ).toEqual({
      'aria-label': 'Language',
      'data-aria-label-en': 'Language',
      'data-aria-label-es-es': 'Idioma',
      'data-aria-label-es-419': 'Idioma',
    });
  });
});

describe('examplesOf', () => {
  it('[SUCCESS] gives each language its own replies', () => {
    const weather = (locale: Locale) =>
      examplesOf(locale).find(example => example.entryId === 'weather')
        ?.description?.[0];

    expect(weather(Locale.English)).toContain("Today's weather");
    expect(weather(Locale.SpanishLatam)).toContain('El tiempo hoy');
  });

  it('[SUCCESS] says gasolina in Spain and bencina in Latin America', () => {
    const fuel = (locale: Locale) =>
      examplesOf(locale).find(example => example.entryId === 'fuel')?.title;

    expect(fuel(Locale.SpanishSpain)).toContain('Gasolina');
    expect(fuel(Locale.SpanishLatam)).toContain('Bencina');
  });
});

describe('getCatalog', () => {
  it('[SUCCESS] builds each catalog once', () => {
    expect(getCatalog(Locale.SpanishSpain)).toBe(
      getCatalog(Locale.SpanishSpain),
    );
    expect(getCatalog(Locale.English)).toEqual(en);
  });
});

describe('formatText', () => {
  it('[ERROR] leaves a placeholder without a value as it is', () => {
    expect(formatText({ template: '{a} and {b}', params: { a: 1 } })).toBe(
      '1 and {b}',
    );
  });

  it('[SUCCESS] fills every placeholder', () => {
    expect(formatText({ template: '{a}+{a}', params: { a: 'x' } })).toBe('x+x');
  });
});

describe('parseLocale', () => {
  it('[ERROR] falls back to English for a language the site does not have', () => {
    expect(parseLocale('fr')).toBe(Locale.English);
    expect(parseLocale(undefined)).toBe(Locale.English);
  });

  it('[SUCCESS] reads a language of the site', () => {
    expect(parseLocale('es-419')).toBe(Locale.SpanishLatam);
    expect(parseLocale('es-ES')).toBe(Locale.SpanishSpain);
  });
});
