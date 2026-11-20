import type { LocaleSettings } from '../lib/types/locale.types';

export const LOCALE_CHANGE_EVENT = 'quiltro:locale';

const LOCALIZED_ATTRIBUTES = ['aria-label', 'placeholder'];

/**
 * Picks the language of the page before it paints: the one the person chose
 * before, or else the first language of the browser the site speaks. A tag the
 * site has as it is (`es-ES`) wins; otherwise its base language picks the
 * variant (`es-CL` and `es` give `es-419`). It runs from a file in the
 * `<head>`, so it must not use anything from outside itself.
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

  const pick = (tag: string): string | undefined => {
    const exact = settings.supported.find(
      locale => locale.toLowerCase() === tag.toLowerCase(),
    );
    return exact ?? settings.byBase[(tag.split('-')[0] ?? '').toLowerCase()];
  };

  const chosen =
    [saved, ...navigator.languages]
      .filter(tag => tag !== '')
      .map(pick)
      .find(locale => locale !== undefined) ?? settings.fallback;

  document.documentElement.lang = chosen;
  document.documentElement.dataset.locale = chosen;
}

/**
 * Shows a page in a language: the texts of the other languages are hidden by
 * CSS, and this updates what CSS cannot reach (the title, the attributes that
 * hold text and the state of the switch), then tells the scripts of the page.
 *
 * @param doc - The document.
 * @param locale - The language to show.
 */
export function applyLocale(doc: Document, locale: string): void {
  const root = doc.documentElement;
  root.lang = locale;
  root.dataset.locale = locale;

  const suffix = locale.toLowerCase();
  const title = root.getAttribute(`data-title-${suffix}`);
  if (title) {
    doc.title = title;
  }

  for (const attribute of LOCALIZED_ATTRIBUTES) {
    const source = `data-${attribute}-${suffix}`;
    for (const element of doc.querySelectorAll<HTMLElement>(`[${source}]`)) {
      element.setAttribute(attribute, element.getAttribute(source) ?? '');
    }
  }

  for (const option of doc.querySelectorAll<HTMLButtonElement>(
    '[data-locale-option]',
  )) {
    option.setAttribute(
      'aria-pressed',
      String(option.dataset.localeOption === locale),
    );
  }

  doc.dispatchEvent(new CustomEvent(LOCALE_CHANGE_EVENT, { detail: locale }));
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
