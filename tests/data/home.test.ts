import { describe, expect, it } from 'vitest';
import { categories } from '../../src/data/categories';
import { examples } from '../../src/data/examples';
import { features, home, questions } from '../../src/data/home';
import { buildCatalog } from '../../src/lib/catalog';
import { readFixtureCommands } from '../../src/lib/commands';
import { Locale } from '../../src/lib/types/locale.types';
import type { LocalizedText } from '../../src/lib/types/locale.types';

/**
 * @param texts - Texts of the home page.
 * @returns The ones missing a language.
 */
const untranslated = (texts: LocalizedText[]): LocalizedText[] =>
  texts.filter(text =>
    Object.values(Locale).some(locale => !text[locale].trim()),
  );

describe('home page content', () => {
  it('[ERROR] shows no feature without an example reply', () => {
    const ids = new Set(examples.map(example => example.entryId));

    expect(
      features.filter(feature => !ids.has(feature.exampleId)).map(f => f.id),
    ).toEqual([]);
  });

  it('[ERROR] lists no command under a feature that the bot does not have', async () => {
    const catalog = buildCatalog(await readFixtureCommands(), categories);
    const usages = catalog.flatMap(section =>
      section.commands.flatMap(command =>
        command.entries.map(entry => entry.usage.slice(1)),
      ),
    );

    const unknown = features
      .flatMap(feature => feature.commands)
      .filter(command => !usages.some(usage => usage.startsWith(command)));

    expect(unknown).toEqual([]);
  });

  it('[SUCCESS] has every text in every language', () => {
    expect(
      untranslated([
        ...(Object.values(home) as LocalizedText[]),
        ...features.flatMap(feature => [feature.title, feature.text]),
        ...questions.flatMap(item => [item.question, item.answer]),
      ]),
    ).toEqual([]);
    expect(home.lede.es).toContain('{count}');
    expect(home.lede.en).toContain('{count}');
  });
});
