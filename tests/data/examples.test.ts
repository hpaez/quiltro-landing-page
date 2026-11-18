import { describe, expect, it } from 'vitest';
import { categories } from '../../src/data/categories';
import { examples } from '../../src/data/examples';
import { buildCatalog } from '../../src/lib/catalog';
import { readFixtureCommands } from '../../src/lib/commands';

describe('examples', () => {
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
      examples.map(example => example.entryId).filter(id => !entryIds.has(id)),
    ).toEqual([]);
  });

  it('[SUCCESS] starts every invocation with the command of its entry', () => {
    for (const example of examples) {
      const command = example.entryId.split('-')[0] ?? '';

      expect(example.invocation.startsWith(`/${command}`)).toBe(true);
    }
  });
});
