import { Locale } from './types/locale.types';

const INTL_LOCALES: Record<Locale, string> = {
  [Locale.Es]: 'es-CL',
  [Locale.En]: 'en-US',
};

/**
 * Writes a calendar date in words, in the language of the page. The date is read as UTC so
 * the day never shifts with the time zone of the machine that builds the site.
 *
 * @param isoDate - The date as `YYYY-MM-DD`.
 * @param locale - Language of the page.
 * @returns The date in words (`18 de noviembre de 2026`, `November 18, 2026`).
 * @throws Error when the date is not a real `YYYY-MM-DD` date.
 */
export function formatLongDate(isoDate: string, locale: Locale): string {
  const date = new Date(`${isoDate}T00:00:00Z`);

  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(isoDate) ||
    Number.isNaN(date.getTime()) ||
    date.toISOString().slice(0, 10) !== isoDate
  ) {
    throw new Error(`"${isoDate}" is not a YYYY-MM-DD date`);
  }

  return new Intl.DateTimeFormat(INTL_LOCALES[locale], {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}
