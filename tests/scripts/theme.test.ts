// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { ThemeSettings } from '../../src/lib/types/locale.types';
import { initTheme, isDark, setupThemeToggle } from '../../src/scripts/theme';

const settings: ThemeSettings = {
  storageKey: 'quiltro.theme',
  supported: ['light', 'dark'],
};

/**
 * Makes the system report a color scheme.
 *
 * @param dark - Whether the system uses the dark theme.
 * @returns The listeners the page added for changes of the system.
 */
function systemTheme(dark: boolean): ((event: Event) => void)[] {
  const listeners: ((event: Event) => void)[] = [];
  vi.spyOn(window, 'matchMedia').mockReturnValue({
    matches: dark,
    addEventListener: (_type: string, listener: (event: Event) => void) => {
      listeners.push(listener);
    },
  } as unknown as MediaQueryList);
  return listeners;
}

/** Renders the theme button like ThemeToggle.astro does. */
function renderButton(): HTMLButtonElement {
  document.body.innerHTML =
    '<button data-theme-toggle aria-pressed="false" hidden>Dark theme</button>';
  return document.querySelector<HTMLButtonElement>('[data-theme-toggle]')!;
}

beforeEach(() => {
  localStorage.clear();
});

afterEach(() => {
  vi.unstubAllGlobals();
  document.documentElement.removeAttribute('data-theme');
});

describe('initTheme', () => {
  it('[ERROR] leaves the theme to the system when nothing was chosen', () => {
    initTheme(settings);

    expect(document.documentElement.dataset.theme).toBeUndefined();
  });

  it('[ERROR] ignores a saved theme the site does not have', () => {
    localStorage.setItem(settings.storageKey, 'sepia');

    initTheme(settings);

    expect(document.documentElement.dataset.theme).toBeUndefined();
  });

  it('[ERROR] leaves the theme to the system when the storage cannot be read', () => {
    vi.stubGlobal('localStorage', {
      getItem: () => {
        throw new Error('blocked');
      },
    });

    initTheme(settings);

    expect(document.documentElement.dataset.theme).toBeUndefined();
  });

  it('[SUCCESS] restores the theme the person chose before', () => {
    localStorage.setItem(settings.storageKey, 'dark');

    initTheme(settings);

    expect(document.documentElement.dataset.theme).toBe('dark');
  });
});

describe('isDark', () => {
  it('[SUCCESS] follows the system until the person chooses', () => {
    systemTheme(true);

    expect(isDark(document)).toBe(true);

    document.documentElement.dataset.theme = 'light';

    expect(isDark(document)).toBe(false);
  });
});

describe('setupThemeToggle', () => {
  it('[ERROR] still switches the theme when the choice cannot be saved', () => {
    systemTheme(false);
    const button = renderButton();
    vi.stubGlobal('localStorage', {
      setItem: () => {
        throw new Error('full');
      },
    });
    setupThemeToggle(document, settings);

    button.click();

    expect(document.documentElement.dataset.theme).toBe('dark');
  });

  it('[SUCCESS] shows the button, in sync with the theme of the system', () => {
    systemTheme(true);
    const button = renderButton();

    setupThemeToggle(document, settings);

    expect(button.hidden).toBe(false);
    expect(button.getAttribute('aria-pressed')).toBe('true');
  });

  it('[SUCCESS] switches between light and dark and remembers the choice', () => {
    systemTheme(false);
    const button = renderButton();
    setupThemeToggle(document, settings);

    button.click();

    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(button.getAttribute('aria-pressed')).toBe('true');
    expect(localStorage.getItem(settings.storageKey)).toBe('dark');

    button.click();

    expect(document.documentElement.dataset.theme).toBe('light');
    expect(button.getAttribute('aria-pressed')).toBe('false');
  });

  it('[SUCCESS] follows the system when it changes and nothing was chosen', () => {
    const listeners = systemTheme(false);
    const button = renderButton();
    setupThemeToggle(document, settings);

    systemTheme(true);
    for (const listener of listeners) {
      listener(new Event('change'));
    }

    expect(button.getAttribute('aria-pressed')).toBe('true');
  });
});
