import { describe, expect, it } from 'vitest';
import { examplesOf } from '../../src/i18n/i18n';
import { LOCALE_LIST } from '../../src/i18n/locales';
import { buildEmbedColorsCss } from '../../src/lib/embed-colors';
import type { EmbedExample } from '../../src/lib/types/examples.types';

const example = (entryId: string, color: string): EmbedExample => ({
  entryId,
  invocation: `/${entryId}`,
  color,
  fields: [],
});

describe('buildEmbedColorsCss', () => {
  it('[ERROR] rejects an entry ID that could break out of the selector', () => {
    expect(() =>
      buildEmbedColorsCss([example('weather"] { color: red', '#fbbf24')]),
    ).toThrow('is not safe to use in a CSS selector');
  });

  it('[ERROR] rejects a color that could inject other declarations', () => {
    expect(() =>
      buildEmbedColorsCss([
        example('weather', '#fbbf24; background: url(https://x.example)'),
      ]),
    ).toThrow('is not a six-digit hex color');
  });

  it('[SUCCESS] writes one rule per example, keyed by data-embed', () => {
    expect(
      buildEmbedColorsCss([
        example('music-play', '#5865f2'),
        example('weather', '#FBBF24'),
      ]),
    ).toBe(
      [
        '.embed[data-embed="music-play"] { --embed-color: #5865f2; }',
        '.embed[data-embed="weather"] { --embed-color: #FBBF24; }',
        '',
      ].join('\n'),
    );
  });

  it('[SUCCESS] accepts every example of the site, in every language', () => {
    for (const { locale } of LOCALE_LIST) {
      const examples = examplesOf(locale);

      expect(buildEmbedColorsCss(examples).trim().split('\n')).toHaveLength(
        examples.length,
      );
    }
  });
});
