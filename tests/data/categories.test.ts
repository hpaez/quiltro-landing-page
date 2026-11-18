import { describe, expect, it } from 'vitest';
import { categories } from '../../src/data/categories';
import { buildCatalog } from '../../src/lib/catalog';
import { readFixtureCommands } from '../../src/lib/commands';

describe('categories', () => {
  it('[ERROR] has no category without commands', () => {
    expect(
      categories.filter(definition => definition.commands.length === 0),
    ).toEqual([]);
  });

  it('[SUCCESS] puts every command of the fixture in exactly one category', async () => {
    const commands = await readFixtureCommands();
    const catalog = buildCatalog(commands, categories);
    const listed = catalog.flatMap(section =>
      section.commands.map(command => command.name),
    );

    expect(listed.toSorted()).toEqual(
      commands.map(command => command.name).toSorted(),
    );
  });
});
