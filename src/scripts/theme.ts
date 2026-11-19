import type { ThemeSettings } from '../lib/types/locale.types';

const DARK_QUERY = '(prefers-color-scheme: dark)';

/**
 * Restores the theme the person chose before it paints. Without a saved
 * choice it does nothing, and the CSS follows the theme of the system. It
 * runs from a file in the `<head>`, so it must not use anything from outside
 * itself.
 *
 * @param settings - Themes of the site and where the choice is kept.
 */
export function initTheme(settings: ThemeSettings): void {
  let saved: string;
  try {
    saved = localStorage.getItem(settings.storageKey) ?? '';
  } catch {
    saved = '';
  }

  if (settings.supported.includes(saved)) {
    document.documentElement.dataset.theme = saved;
  }
}

/**
 * @param doc - The document.
 * @returns Whether the page shows the dark theme, chosen or from the system.
 */
export function isDark(doc: Document): boolean {
  const chosen = doc.documentElement.dataset.theme;
  if (chosen) {
    return chosen === 'dark';
  }
  return doc.defaultView?.matchMedia(DARK_QUERY).matches ?? false;
}

/**
 * Turns on the theme button: it switches between light and dark, keeps the
 * choice for the next visit, and says whether the dark theme is on. Without
 * this script the button stays hidden and the page follows the system.
 *
 * @param doc - The document.
 * @param settings - Themes of the site and where the choice is kept.
 */
export function setupThemeToggle(doc: Document, settings: ThemeSettings): void {
  const buttons = [
    ...doc.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]'),
  ];

  const sync = (): void => {
    const dark = String(isDark(doc));
    for (const button of buttons) {
      button.setAttribute('aria-pressed', dark);
    }
  };

  for (const button of buttons) {
    button.addEventListener('click', () => {
      const theme = isDark(doc) ? 'light' : 'dark';
      doc.documentElement.dataset.theme = theme;
      sync();
      try {
        localStorage.setItem(settings.storageKey, theme);
      } catch {
        return;
      }
    });
    button.hidden = false;
  }

  doc.defaultView?.matchMedia(DARK_QUERY).addEventListener('change', sync);
  sync();
}
