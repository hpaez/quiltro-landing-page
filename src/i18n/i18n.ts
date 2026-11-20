import { examplesEn } from './examples/en';
import { examplesEs419 } from './examples/es-419';
import { examplesEsES } from './examples/es-es';
import { DEFAULT_LOCALE, LOCALE_LIST, LOCALES } from './locales';
import { en } from './locales/en';
import { es419 } from './locales/es-419';
import { esES } from './locales/es-es';
import type {
  Catalog,
  ExampleSet,
  FormatTextOptions,
  LocaleGroup,
  LocalizedText,
  MessageKey,
  PartialCatalog,
  PluralText,
  TranslateOptions,
  TranslationsOptions,
} from './types/i18n.types';
import { Locale } from './types/i18n.types';

const PLACEHOLDER = /\{(\w+)\}/g;

/** The texts each language has of its own; what is missing comes from its fallbacks. */
export const CATALOGS: Record<Locale, PartialCatalog> = {
  [Locale.English]: en,
  [Locale.SpanishSpain]: esES,
  [Locale.SpanishLatam]: es419,
};

/** The example replies each language has of its own; a missing one comes from its fallbacks. */
export const EXAMPLES: Record<Locale, ExampleSet | undefined> = {
  [Locale.English]: examplesEn,
  [Locale.SpanishSpain]: examplesEsES,
  [Locale.SpanishLatam]: examplesEs419,
};

const merged = new Map<Locale, Catalog>();

/**
 * Tells whether a value is a plain object (a section of a catalog), not a text or a list.
 *
 * @param value - Any value of a catalog.
 * @returns Whether it is a section.
 */
const isSection = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

/**
 * @param value - Any value of a catalog.
 * @returns Whether it is a text with plural forms.
 */
const isPluralText = (value: unknown): value is PluralText =>
  isSection(value) &&
  typeof value.one === 'string' &&
  typeof value.other === 'string';

/**
 * Puts the texts of `override` on top of `base`, section by section.
 *
 * @param base - The complete catalog.
 * @param override - The texts that replace those of `base`.
 * @returns A new catalog; neither argument changes.
 */
function mergeSections(
  base: Record<string, unknown>,
  override: Record<string, unknown>,
): Record<string, unknown> {
  const result: Record<string, unknown> = { ...base };

  for (const [key, value] of Object.entries(override)) {
    const current = result[key];
    result[key] =
      isSection(current) && isSection(value) && !isPluralText(value)
        ? mergeSections(current, value)
        : value;
  }

  return result;
}

/**
 * @param locale - A language.
 * @returns The language and its fallbacks, the most specific first.
 */
const chainOf = (locale: Locale): Locale[] => [
  locale,
  ...LOCALES[locale].fallbacks,
];

/**
 * The complete catalog of a language: its own texts on top of those of its fallbacks.
 *
 * @param locale - The language.
 * @returns Every text, in that language whenever it has it.
 */
export function getCatalog(locale: Locale): Catalog {
  const ready = merged.get(locale);
  if (ready) {
    return ready;
  }

  const catalog = [...chainOf(locale)]
    .reverse()
    .reduce<Record<string, unknown>>(
      (result, next) => mergeSections(result, CATALOGS[next]),
      {},
    ) as Catalog;

  merged.set(locale, catalog);
  return catalog;
}

/**
 * Puts values in the `{name}` placeholders of a text.
 *
 * @param options - The text and the values.
 * @returns The text with the values; placeholders without a value stay as they are.
 */
export function formatText({
  template,
  params = {},
}: FormatTextOptions): string {
  return template.replace(PLACEHOLDER, (placeholder, name: string) => {
    const value = params[name];
    return value === undefined ? placeholder : String(value);
  });
}

/**
 * Finds a text of a catalog by its key.
 *
 * @param catalog - Where to look.
 * @param id - Path of the text (`home.headline`).
 * @returns The text or its plural forms.
 * @throws Error when the key does not lead to a text (only possible with a key built at runtime).
 */
function lookup(catalog: Catalog, id: MessageKey): string | PluralText {
  const value = id
    .split('.')
    .reduce<unknown>(
      (section, part) => (isSection(section) ? section[part] : undefined),
      catalog,
    );

  if (typeof value === 'string' || isPluralText(value)) {
    return value;
  }

  throw new Error(`Missing text "${id}"`);
}

/**
 * Gives a text in a language, with its placeholders filled in. Plural texts pick their form
 * from `params.count`.
 *
 * @param options - The key, the values of the placeholders and the language.
 * @returns The text, ready to show.
 */
export function t({ id, params, locale }: TranslateOptions): string {
  const text = lookup(getCatalog(locale), id);

  if (typeof text === 'string') {
    return formatText({ template: text, ...(params && { params }) });
  }

  const count = Number(params?.count ?? 0);
  const form = new Intl.PluralRules(LOCALES[locale].intlLocale).select(count);
  return formatText({
    template: form === 'one' ? text.one : text.other,
    ...(params && { params }),
  });
}

/**
 * Gives a text in every language of the site, to render it once per language.
 *
 * @param options - The key and the values of its placeholders.
 * @returns The text by language.
 */
export function translations({
  id,
  params,
}: TranslationsOptions): LocalizedText {
  return localize(locale => t({ id, locale, ...(params && { params }) }));
}

/**
 * Builds a value for every language of the site.
 *
 * @param build - Builds the value of one language.
 * @returns The value by language.
 */
export function localize<T>(build: (locale: Locale) => T): Record<Locale, T> {
  return Object.fromEntries(
    LOCALE_LIST.map(info => [info.locale, build(info.locale)]),
  ) as Record<Locale, T>;
}

/**
 * Joins the languages that show exactly the same value, so the page renders it once for all
 * of them (the two Spanish variants usually share most texts).
 *
 * @param values - The value of each language.
 * @returns One group per distinct value, in the order of the site.
 */
export function groupByValue<T>(values: Record<Locale, T>): LocaleGroup<T>[] {
  const groups: LocaleGroup<T>[] = [];

  for (const { locale } of LOCALE_LIST) {
    const value = values[locale];
    const same = groups.find(
      group => JSON.stringify(group.value) === JSON.stringify(value),
    );

    if (same) {
      same.locales.push(locale);
      same.marker = same.locales.join(' ');
      same.lang =
        new Set(same.locales.map(each => LOCALES[each].base)).size === 1
          ? LOCALES[locale].base
          : DEFAULT_LOCALE;
    } else {
      groups.push({ locales: [locale], lang: locale, marker: locale, value });
    }
  }

  return groups;
}

/**
 * Writes the attributes that hold a text of an attribute (`aria-label`) in each language, so the
 * script of the page swaps it when the language changes. The attribute itself starts in the
 * default language.
 *
 * @param name - The attribute (`aria-label`).
 * @param text - Its text in every language.
 * @returns The attributes to spread on the element.
 */
export function localizedAttributes(
  name: string,
  text: LocalizedText,
): Record<string, string> {
  return {
    [name]: text[DEFAULT_LOCALE],
    ...Object.fromEntries(
      LOCALE_LIST.map(info => [
        `data-${name}-${info.locale.toLowerCase()}`,
        text[info.locale],
      ]),
    ),
  };
}

/**
 * The example replies of the bot in a language, or in its closest fallback.
 *
 * @param locale - The language.
 * @returns The examples.
 */
export function examplesOf(locale: Locale): ExampleSet {
  const examples = chainOf(locale)
    .map(each => EXAMPLES[each])
    .find(set => set !== undefined);

  if (!examples) {
    throw new Error(`There are no example replies for ${locale}`);
  }
  return examples;
}
