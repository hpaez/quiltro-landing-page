import { describe, expect, it } from 'vitest';
import { formatLongDate } from '../../src/lib/format-date';
import { Locale } from '../../src/i18n/types/i18n.types';

describe('formatLongDate', () => {
  it('[ERROR] rejects a date that is not YYYY-MM-DD', () => {
    expect(() => formatLongDate('18/11/2026', Locale.SpanishLatam)).toThrow(
      'is not a YYYY-MM-DD date',
    );
  });

  it('[ERROR] rejects a day that does not exist', () => {
    expect(() => formatLongDate('2026-02-30', Locale.SpanishLatam)).toThrow(
      'is not a YYYY-MM-DD date',
    );
  });

  it('[SUCCESS] writes the date in Spanish', () => {
    expect(formatLongDate('2026-11-18', Locale.SpanishLatam)).toBe(
      '18 de noviembre de 2026',
    );
  });

  it('[SUCCESS] writes the date in Spanish of Spain', () => {
    expect(formatLongDate('2026-11-18', Locale.SpanishSpain)).toBe(
      '18 de noviembre de 2026',
    );
  });

  it('[SUCCESS] writes the date in English', () => {
    expect(formatLongDate('2026-11-18', Locale.English)).toBe(
      'November 18, 2026',
    );
  });

  it('[SUCCESS] keeps the first day of the year whatever the time zone of the machine', () => {
    expect(formatLongDate('2027-01-01', Locale.English)).toBe(
      'January 1, 2027',
    );
  });
});
