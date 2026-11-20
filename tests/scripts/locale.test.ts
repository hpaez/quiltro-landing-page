// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  applyLocale,
  initLocale,
  LOCALE_CHANGE_EVENT,
  setupLocaleSwitch,
} from '../../src/scripts/locale';
import type { LocaleSettings } from '../../src/lib/types/locale.types';

const settings: LocaleSettings = {
  storageKey: 'quiltro.locale',
  supported: ['en', 'es-ES', 'es-419'],
  byBase: { en: 'en', es: 'es-419' },
  fallback: 'en',
};

/**
 * Makes the browser report these languages, most preferred first.
 *
 * @param languages - Language tags, such as `es-CL`.
 */
function browserLanguages(...languages: string[]): void {
  vi.spyOn(navigator, 'languages', 'get').mockReturnValue(languages);
}

/** Renders a page in two of its languages, like Base.astro and LocaleSwitch.astro do. */
function renderPage(): void {
  const root = document.documentElement;
  root.lang = 'en';
  root.dataset.locale = 'en';
  root.setAttribute('data-title-es-419', 'Política de privacidad · Quiltro');
  root.setAttribute('data-title-en', 'Privacy Policy · Quiltro');
  document.title = 'Privacy Policy · Quiltro';
  document.body.innerHTML = `
    <nav aria-label="Main" data-aria-label-es-419="Principal" data-aria-label-en="Main"></nav>
    <input placeholder="find" data-placeholder-es-419="buscar" data-placeholder-en="find" />
    <div data-locale-switch hidden>
      <button data-locale-option="es-419" aria-pressed="false">Español</button>
      <button data-locale-option="en" aria-pressed="true">English</button>
    </div>
  `;
}

/**
 * @param locale - Language of the button.
 * @returns The button that shows the page in that language.
 */
const option = (locale: string): HTMLButtonElement =>
  document.querySelector<HTMLButtonElement>(
    `[data-locale-option="${locale}"]`,
  )!;

beforeEach(() => {
  localStorage.clear();
});

afterEach(() => {
  vi.unstubAllGlobals();
  document.documentElement.removeAttribute('data-locale');
  document.documentElement.removeAttribute('data-title-es-419');
  document.documentElement.removeAttribute('data-title-en');
});

describe('initLocale', () => {
  it('[ERROR] falls back when the browser speaks none of the languages', () => {
    browserLanguages('fr-FR', 'de');

    initLocale(settings);

    expect(document.documentElement.lang).toBe('en');
    expect(document.documentElement.dataset.locale).toBe('en');
  });

  it('[ERROR] ignores a saved language the page is not written in', () => {
    localStorage.setItem(settings.storageKey, 'pt');
    browserLanguages('es-CL');

    initLocale(settings);

    expect(document.documentElement.dataset.locale).toBe('es-419');
  });

  it('[ERROR] uses the browser when the storage cannot be read', () => {
    vi.stubGlobal('localStorage', {
      getItem: () => {
        throw new Error('blocked');
      },
    });
    browserLanguages('es');

    initLocale(settings);

    expect(document.documentElement.dataset.locale).toBe('es-419');
  });

  it('[SUCCESS] takes the first language of the browser the page has', () => {
    browserLanguages('fr-FR', 'es-CL', 'en-US');

    initLocale(settings);

    expect(document.documentElement.lang).toBe('es-419');
    expect(document.documentElement.dataset.locale).toBe('es-419');
  });

  it('[SUCCESS] takes a variant the site has as it is', () => {
    browserLanguages('es-ES', 'en-US');

    initLocale(settings);

    expect(document.documentElement.lang).toBe('es-ES');
  });

  it('[SUCCESS] gives Latin American Spanish to any other Spanish', () => {
    for (const tag of ['es-MX', 'es-AR', 'es', 'ES-cl']) {
      browserLanguages(tag);

      initLocale(settings);

      expect(document.documentElement.dataset.locale).toBe('es-419');
    }
  });

  it('[SUCCESS] moves a choice saved before the variants existed to Latin American Spanish', () => {
    localStorage.setItem(settings.storageKey, 'es');
    browserLanguages('en-US');

    initLocale(settings);

    expect(document.documentElement.dataset.locale).toBe('es-419');
  });

  it('[SUCCESS] prefers the language the person chose before', () => {
    localStorage.setItem(settings.storageKey, 'en');
    browserLanguages('es-CL');

    initLocale(settings);

    expect(document.documentElement.dataset.locale).toBe('en');
  });
});

describe('applyLocale', () => {
  it('[ERROR] keeps the title when the page has none for that language', () => {
    renderPage();
    document.documentElement.removeAttribute('data-title-es-419');

    applyLocale(document, 'es-419');

    expect(document.title).toBe('Privacy Policy · Quiltro');
  });

  it('[SUCCESS] updates the language, the title, the accessible names and the switch', () => {
    renderPage();

    applyLocale(document, 'es-419');

    expect(document.documentElement.lang).toBe('es-419');
    expect(document.documentElement.dataset.locale).toBe('es-419');
    expect(document.title).toBe('Política de privacidad · Quiltro');
    expect(document.querySelector('nav')?.getAttribute('aria-label')).toBe(
      'Principal',
    );
    expect(document.querySelector('input')?.getAttribute('placeholder')).toBe(
      'buscar',
    );
    expect(option('es-419').getAttribute('aria-pressed')).toBe('true');
    expect(option('en').getAttribute('aria-pressed')).toBe('false');
  });

  it('[SUCCESS] reads the texts of a variant from its lowercase attributes', () => {
    renderPage();
    document.documentElement.setAttribute(
      'data-title-es-es',
      'Política de privacidad (ES) · Quiltro',
    );

    applyLocale(document, 'es-ES');

    expect(document.documentElement.lang).toBe('es-ES');
    expect(document.title).toBe('Política de privacidad (ES) · Quiltro');
    document.documentElement.removeAttribute('data-title-es-es');
  });

  it('[SUCCESS] tells the scripts of the page which language it shows now', () => {
    renderPage();
    const heard: unknown[] = [];
    document.addEventListener(LOCALE_CHANGE_EVENT, event => {
      heard.push((event as CustomEvent<string>).detail);
    });

    applyLocale(document, 'es-419');

    expect(heard).toEqual(['es-419']);
  });
});

describe('setupLocaleSwitch', () => {
  it('[ERROR] still changes the language when the choice cannot be saved', () => {
    renderPage();
    vi.stubGlobal('localStorage', {
      setItem: () => {
        throw new Error('full');
      },
    });
    setupLocaleSwitch(document, settings);

    option('es-419').click();

    expect(document.documentElement.dataset.locale).toBe('es-419');
  });

  it('[ERROR] uses the fallback when the page says no language', () => {
    renderPage();
    document.documentElement.removeAttribute('data-locale');

    setupLocaleSwitch(document, settings);

    expect(document.documentElement.dataset.locale).toBe('en');
  });

  it('[SUCCESS] shows the switch, in sync with the language picked before paint', () => {
    renderPage();
    document.documentElement.dataset.locale = 'es-419';

    setupLocaleSwitch(document, settings);

    expect(
      document.querySelector<HTMLElement>('[data-locale-switch]')?.hidden,
    ).toBe(false);
    expect(option('es-419').getAttribute('aria-pressed')).toBe('true');
    expect(document.title).toBe('Política de privacidad · Quiltro');
  });

  it('[SUCCESS] changes the language without loading the page and remembers it', () => {
    renderPage();
    setupLocaleSwitch(document, settings);

    option('es-419').click();

    expect(document.documentElement.dataset.locale).toBe('es-419');
    expect(localStorage.getItem(settings.storageKey)).toBe('es-419');
  });
});
