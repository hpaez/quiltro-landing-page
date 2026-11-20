import { describe, expect, it } from 'vitest';
import { CATALOGS } from '../../src/i18n/i18n';
import { en } from '../../src/i18n/locales/en';
import { Locale } from '../../src/i18n/types/i18n.types';

const PLACEHOLDER = /\{(\w+)\}/g;

/**
 * Flattens a catalog into its texts by key (`nav.features`).
 *
 * @param value - A catalog or a part of it.
 * @param prefix - Key of the part.
 * @returns Every text by its key.
 */
function flatten(value: unknown, prefix = ''): Map<string, string> {
  if (typeof value === 'string') {
    return new Map([[prefix, value]]);
  }
  const texts = new Map<string, string>();
  if (typeof value === 'object' && value !== null) {
    for (const [key, child] of Object.entries(value)) {
      for (const entry of flatten(child, prefix ? `${prefix}.${key}` : key)) {
        texts.set(...entry);
      }
    }
  }
  return texts;
}

/**
 * @param text - A text of a catalog.
 * @returns Its placeholders, sorted and without repeats.
 */
const placeholdersOf = (text: string): string[] =>
  [
    ...new Set([...text.matchAll(PLACEHOLDER)].map(match => match[1] ?? '')),
  ].sort();

const english = flatten(en);
const others = Object.entries(CATALOGS).filter(
  ([locale]) => locale !== String(Locale.English),
);

describe.each(others)('the %s catalog', (_locale, catalog) => {
  const texts = flatten(catalog);

  it('[ERROR] has no text that English does not have', () => {
    expect([...texts.keys()].filter(key => !english.has(key))).toEqual([]);
  });

  it('[ERROR] uses the same placeholders as English in every text', () => {
    const different = [...texts]
      .filter(
        ([key, text]) =>
          placeholdersOf(text).join() !==
          placeholdersOf(english.get(key) ?? '').join(),
      )
      .map(([key]) => key);

    expect(different).toEqual([]);
  });

  it('[ERROR] has no empty text', () => {
    expect(
      [...texts].filter(([, text]) => text.trim() === '').map(([key]) => key),
    ).toEqual([]);
  });
});

describe('the English catalog', () => {
  it('[ERROR] has no empty text', () => {
    expect(
      [...english].filter(([, text]) => text.trim() === '').map(([key]) => key),
    ).toEqual([]);
  });
});
