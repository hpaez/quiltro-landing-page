import type { LocaleSettings } from '../lib/types/locale.types';

/**
 * Picks the language of the page before it paints: the one the person chose
 * before, or else the first language of the browser the page is written in.
 * It runs inline in the `<head>`, so it must not use anything from outside
 * itself.
 *
 * @param settings - Languages of the page and where the choice is kept.
 */
export function initLocale(settings: LocaleSettings): void {
  let saved: string;
  try {
    saved = localStorage.getItem(settings.storageKey) ?? '';
  } catch {
    saved = '';
  }

  const chosen =
    [saved, ...navigator.languages]
      .map(tag => (tag.split('-')[0] ?? '').toLowerCase())
      .find(tag => settings.supported.includes(tag)) ?? settings.fallback;

  document.documentElement.lang = chosen;
  document.documentElement.dataset.locale = chosen;
}

/**
 * Shows a page in a language: the texts of the other languages are hidden by
 * CSS, and this updates what CSS cannot reach (the title, the accessible
 * names and the state of the switch).
 *
 * @param doc - The document.
 * @param locale - The language to show.
 */
export function applyLocale(doc: Document, locale: string): void {
  const root = doc.documentElement;
  root.lang = locale;
  root.dataset.locale = locale;

  const title = root.getAttribute(`data-title-${locale}`);
  if (title) {
    doc.title = title;
  }

  for (const element of doc.querySelectorAll<HTMLElement>(
    `[data-aria-label-${locale}]`,
  )) {
    element.setAttribute(
      'aria-label',
      element.getAttribute(`data-aria-label-${locale}`) ?? '',
    );
  }

  for (const option of doc.querySelectorAll<HTMLButtonElement>(
    '[data-locale-option]',
  )) {
    option.setAttribute(
      'aria-pressed',
      String(option.dataset.localeOption === locale),
    );
  }
}

/**
 * Turns on the language switch: each button shows the page in its language,
 * without loading it again, and remembers the choice for the next visit.
 * Without this script the switch stays hidden.
 *
 * @param doc - The document.
 * @param settings - Languages of the page and where the choice is kept.
 */
export function setupLocaleSwitch(
  doc: Document,
  settings: LocaleSettings,
): void {
  const current = doc.documentElement.dataset.locale ?? settings.fallback;
  applyLocale(doc, current);

  for (const option of doc.querySelectorAll<HTMLButtonElement>(
    '[data-locale-option]',
  )) {
    option.addEventListener('click', () => {
      const locale = option.dataset.localeOption ?? settings.fallback;
      applyLocale(doc, locale);
      try {
        localStorage.setItem(settings.storageKey, locale);
      } catch {
        return;
      }
    });
  }

  for (const toggle of doc.querySelectorAll<HTMLElement>(
    '[data-locale-switch]',
  )) {
    toggle.hidden = false;
  }
}
