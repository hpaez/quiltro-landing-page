import { describe, expect, it } from 'vitest';
import { formatLongDate } from '../../src/lib/format-date';
import { Locale } from '../../src/lib/types/locale.types';

describe('formatLongDate', () => {
  it('[ERROR] rejects a date that is not YYYY-MM-DD', () => {
    expect(() => formatLongDate('18/11/2026', Locale.Es)).toThrow(
      'is not a YYYY-MM-DD date',
    );
  });

  it('[ERROR] rejects a day that does not exist', () => {
    expect(() => formatLongDate('2026-02-30', Locale.Es)).toThrow(
      'is not a YYYY-MM-DD date',
    );
  });

  it('[SUCCESS] writes the date in Spanish', () => {
    expect(formatLongDate('2026-11-18', Locale.Es)).toBe(
      '18 de noviembre de 2026',
    );
  });

  it('[SUCCESS] writes the date in English', () => {
    expect(formatLongDate('2026-11-18', Locale.En)).toBe('November 18, 2026');
  });

  it('[SUCCESS] keeps the first day of the year whatever the time zone of the machine', () => {
    expect(formatLongDate('2027-01-01', Locale.En)).toBe('January 1, 2027');
  });
});
