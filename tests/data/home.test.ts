import { describe, expect, it } from 'vitest';
import { categories } from '../../src/data/categories';
import { features, questions } from '../../src/data/home';
import { examplesOf, t } from '../../src/i18n/i18n';
import { LOCALE_LIST } from '../../src/i18n/locales';
import { buildCatalog } from '../../src/lib/catalog';
import { readFixtureCommands } from '../../src/lib/commands';

describe('home page content', () => {
  it('[ERROR] shows no feature without an example reply in every language', () => {
    for (const { locale } of LOCALE_LIST) {
      const ids = new Set(examplesOf(locale).map(example => example.entryId));

      expect(
        features.filter(feature => !ids.has(feature.exampleId)).map(f => f.id),
      ).toEqual([]);
    }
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

  it('[SUCCESS] writes every feature and question in every language', () => {
    const keys = [
      ...features.flatMap(feature => [feature.title, feature.text]),
      ...questions.flatMap(item => [item.question, item.answer]),
    ];

    for (const { locale } of LOCALE_LIST) {
      for (const id of keys) {
        expect(t({ id, locale }).trim()).not.toBe('');
      }
    }
  });

  it('[SUCCESS] says how many commands the bot has in the lede', () => {
    for (const { locale } of LOCALE_LIST) {
      expect(t({ id: 'home.lede', params: { count: 29 }, locale })).toContain(
        '29',
      );
    }
  });
});
