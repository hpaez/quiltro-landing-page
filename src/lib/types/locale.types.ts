/** Language of the site. */
export enum Locale {
  Es = 'es',
  En = 'en',
}

/** A text written in every language of the site. */
export interface LocalizedText {
  /** The text in Spanish. */
  es: string;
  /** The text in English. */
  en: string;
}

/** Texts of the parts every page shares. */
export interface UiText {
  /** Text of the link that skips to the content. */
  skipToContent: LocalizedText;
  /** Accessible name of the main navigation. */
  mainNavigation: LocalizedText;
  /** Link to the features. */
  features: LocalizedText;
  /** Link to the list of commands. */
  commands: LocalizedText;
  /** Link to the frequent questions. */
  faq: LocalizedText;
  /** Accessible name of the language switch. */
  language: LocalizedText;
  /** Accessible name of the theme button. */
  darkTheme: LocalizedText;
  /** Button that adds the bot to a server. */
  addToServer: LocalizedText;
  /** Button that adds the bot to the user's apps. */
  addToApps: LocalizedText;
  /** Accessible name of the footer navigation. */
  legalNavigation: LocalizedText;
  /** Link to the terms of service. */
  terms: LocalizedText;
  /** Link to the privacy policy. */
  privacy: LocalizedText;
  /** Short line about the bot in the footer. */
  footerNote: LocalizedText;
  /** Label before the date a legal document last changed. */
  lastUpdated: LocalizedText;
}

/** Paths of the legal documents. */
export interface LegalPaths {
  /** Path of the terms of service. */
  terms: string;
  /** Path of the privacy policy. */
  privacy: string;
}

/** What the browser needs to pick the language of a page. */
export interface LocaleSettings {
  /** Key of `localStorage` that keeps the language the person chose. */
  storageKey: string;
  /** Languages the page is written in. */
  supported: string[];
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
