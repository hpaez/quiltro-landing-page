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

  it('[ERROR] has no anchor that is also the name of a command, since both become ids on the page', async () => {
    const names = new Set(
      (await readFixtureCommands()).map(command => command.name),
    );

    expect(
      categories
        .map(definition => definition.anchor)
        .filter(anchor => names.has(anchor)),
    ).toEqual([]);
  });

  it('[ERROR] has no two categories with the same anchor', () => {
    const anchors = categories.map(definition => definition.anchor);

    expect(
      anchors.filter((anchor, index) => anchors.indexOf(anchor) !== index),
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
