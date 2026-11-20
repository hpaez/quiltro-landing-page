import { describe, expect, it } from 'vitest';
import { categories } from '../../src/data/categories';
import { examplesOf } from '../../src/i18n/i18n';
import { LOCALE_LIST } from '../../src/i18n/locales';
import { buildCatalog } from '../../src/lib/catalog';
import { readFixtureCommands } from '../../src/lib/commands';

describe.each(LOCALE_LIST.map(info => info.locale))(
  'examples in %s',
  locale => {
    const examples = examplesOf(locale);

    it('[ERROR] has no two examples for the same entry', () => {
      const ids = examples.map(example => example.entryId);

      expect(ids.filter((id, index) => ids.indexOf(id) !== index)).toEqual([]);
    });

    it('[ERROR] uses a six-digit hex color on every example', () => {
      expect(
        examples.filter(example => !/^#[0-9a-f]{6}$/i.test(example.color)),
      ).toEqual([]);
    });

    it('[SUCCESS] points every example to an entry of the fixture', async () => {
      const catalog = buildCatalog(await readFixtureCommands(), categories);
      const entryIds = new Set(
        catalog.flatMap(section =>
          section.commands.flatMap(command =>
            command.entries.map(entry => entry.id),
          ),
        ),
      );

      expect(
        examples
          .map(example => example.entryId)
          .filter(id => !entryIds.has(id)),
      ).toEqual([]);
    });

    it('[SUCCESS] starts every invocation with the command of its entry', () => {
      for (const example of examples) {
        const command = example.entryId.split('-')[0] ?? '';

        expect(example.invocation.startsWith(`/${command}`)).toBe(true);
      }
    });
  },
);

describe('examples in every language', () => {
  it('[ERROR] shows the same replies, with the same colors, in every language', () => {
    const shape = (locale: (typeof LOCALE_LIST)[number]['locale']) =>
      examplesOf(locale).map(example => [example.entryId, example.color]);

    for (const { locale } of LOCALE_LIST) {
      expect(shape(locale)).toEqual(shape(LOCALE_LIST[0]!.locale));
    }
  });
});
