import type { EmbedExample } from '../../lib/types/examples.types';
import type { en } from '../locales/en';

/** Language of the site, written as the `lang` of the page. */
export enum Locale {
  /** English, the default one. */
  English = 'en',
  /** Spanish of Spain. */
  SpanishSpain = 'es-ES',
  /** Spanish of Latin America. */
  SpanishLatam = 'es-419',
}

/** Everything the site needs to know about one language. */
export interface LocaleInfo {
  /** The language. */
  locale: Locale;
  /** Name of the language, written in that language (`Español (España)`), for the switch. */
  label: string;
  /** Short text of its button in the switch (`ES`). */
  short: string;
  /** Language without region (`es`), shared by the variants of a language. */
  base: string;
  /** Locale given to `Intl` to write dates. */
  intlLocale: string;
  /** Locale of Open Graph (`es_ES`). */
  ogLocale: string;
  /** Discord locale whose command texts this language shows. */
  discordLocale: string;
  /** Languages to fall back to, in order, when a text is missing in this one. */
  fallbacks: Locale[];
}

/** A text written in every language of the site. */
export type LocalizedText = Record<Locale, string>;

/** Every text the site shows, with the shape of the English catalog. */
export type Catalog = typeof en;

/** A catalog that only has some texts; the rest come from its fallbacks. */
export type PartialCatalog = DeepPartial<Catalog>;

/** Makes every property of an object optional, at any depth (arrays are kept whole). */
export type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends readonly unknown[]
    ? T[K]
    : T[K] extends object
      ? DeepPartial<T[K]>
      : T[K];
};

/** Paths (`home.headline`) to every text of a catalog that is a string or a {@link PluralText}. */
export type TextPaths<T, Prefix extends string = ''> = {
  [K in keyof T & string]: T[K] extends string | PluralText
    ? `${Prefix}${K}`
    : T[K] extends readonly unknown[]
      ? never
      : TextPaths<T[K], `${Prefix}${K}.`>;
}[keyof T & string];

/** Key of a text of the catalog (`home.headline`). */
export type MessageKey = TextPaths<Catalog>;

/** A text that changes with a count: Intl.PluralRules picks `one` or `other` from `params.count`. */
export interface PluralText {
  /** Text for exactly one (`{count} command`). */
  one: string;
  /** Text for any other amount (`{count} commands`). */
  other: string;
}

/** Values put in the `{name}` placeholders of a text. */
export type MessageParams = Record<string, string | number>;

/** What {@link t} needs. */
export interface TranslateOptions {
  /** Which text, by its key in the catalog (`home.headline`). */
  id: MessageKey;
  /** Values for its `{name}` placeholders; `count` also picks the plural form. */
  params?: MessageParams;
  /** The language to write it in. */
  locale: Locale;
}

/** What {@link translations} needs. */
export interface TranslationsOptions {
  /** Which text, by its key in the catalog. */
  id: MessageKey;
  /** Values for its `{name}` placeholders. */
  params?: MessageParams;
}

/** What {@link formatText} needs. */
export interface FormatTextOptions {
  /** Text with `{name}` placeholders. */
  template: string;
  /** Values of the placeholders; a missing one leaves the placeholder as it is. */
  params?: MessageParams;
}

/** Languages that show exactly the same text, rendered once for all of them. */
export interface LocaleGroup<T> {
  /** The languages, in the order of the site. */
  locales: Locale[];
  /** The `lang` of the group: the language, or its base when several variants share it (`es`). */
  lang: string;
  /** Value of `data-i18n`: the languages separated by spaces. */
  marker: string;
  /** The value they share. */
  value: T;
}

/** The example replies of the bot, in one language. */
export type ExampleSet = EmbedExample[];
