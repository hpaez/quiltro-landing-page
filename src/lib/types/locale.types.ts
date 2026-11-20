/** What the browser needs to pick the language of a page. */
export interface LocaleSettings {
  /** Key of `localStorage` that keeps the language the person chose. */
  storageKey: string;
  /** Languages the page is written in, as `lang` tags (`es-419`). */
  supported: string[];
  /** Language for a browser that asks only for a base language (`es`) or a region the site lacks (`es-CL`). */
  byBase: Record<string, string>;
  /** Language when neither the person nor the browser picks one of `supported`. */
  fallback: string;
}

/** Color theme of the site. */
export enum Theme {
  Light = 'light',
  Dark = 'dark',
}

/** What the browser needs to restore the theme the person chose. */
export interface ThemeSettings {
  /** Key of `localStorage` that keeps the theme the person chose. */
  storageKey: string;
  /** Themes the site has. */
  supported: string[];
}
