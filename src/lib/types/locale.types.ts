/** Language of a page of the site. */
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

/** Texts of the parts every page shares, in one language. */
export interface UiText {
  /** Value of the `lang` attribute of the page. */
  htmlLang: string;
  /** Open Graph locale (`es_CL`). */
  ogLocale: string;
  /** Text of the link that skips to the content. */
  skipToContent: string;
  /** Accessible name of the main navigation. */
  mainNavigation: string;
  /** Link to the list of commands. */
  commands: string;
  /** Accessible name of the footer navigation. */
  legalNavigation: string;
  /** Link to the terms of service. */
  terms: string;
  /** Link to the privacy policy. */
  privacy: string;
  /** Short line about the bot in the footer. */
  footerNote: string;
}

/** The same page in another language. */
export interface AlternatePage {
  /** Language of the other page. */
  locale: Locale;
  /** Path of the other page (`/en/privacy`). */
  href: string;
}

/** Paths of the legal pages in one language. */
export interface LegalPaths {
  /** Path of the terms of service. */
  terms: string;
  /** Path of the privacy policy. */
  privacy: string;
}
