import { describe, expect, it } from 'vitest';
import { externalServices, legalInfo } from '../../src/data/legal';
import { legalPaths, ui } from '../../src/data/ui';
import { readFixtureCommands } from '../../src/lib/commands';
import { Locale } from '../../src/lib/types/locale.types';

describe('legal data', () => {
  it('[ERROR] leaves no command of the bot out of the privacy policy', async () => {
    const covered = new Set([
      ...externalServices.flatMap(service => service.commands),
      ...legalInfo.localCommands,
    ]);
    const commands = (await readFixtureCommands()).map(command => command.name);

    expect(commands.filter(name => !covered.has(name))).toEqual([]);
  });

  it('[ERROR] lists no command the bot does not have', async () => {
    const commands = new Set(
      (await readFixtureCommands()).map(command => command.name),
    );
    const listed = [
      ...externalServices.flatMap(service => service.commands),
      ...legalInfo.localCommands,
    ];

    expect([...new Set(listed)].filter(name => !commands.has(name))).toEqual(
      [],
    );
  });

  it('[ERROR] links every service over HTTPS and describes it in both languages', () => {
    const broken = externalServices.filter(
      service =>
        !service.url.startsWith('https://') ||
        !service.receives.es.trim() ||
        !service.receives.en.trim(),
    );

    expect(broken.map(service => service.name)).toEqual([]);
  });

  it('[ERROR] has no service twice', () => {
    const names = externalServices.map(service => service.name);

    expect(
      names.filter((name, index) => names.indexOf(name) !== index),
    ).toEqual([]);
  });

  it('[SUCCESS] publishes a contact address and a real update date', () => {
    expect(legalInfo.contactEmail).toMatch(/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/);
    expect(
      new Date(`${legalInfo.lastUpdated}T00:00:00Z`).toISOString().slice(0, 10),
    ).toBe(legalInfo.lastUpdated);
  });

  it('[SUCCESS] has the texts and legal paths of every language', () => {
    for (const locale of Object.values(Locale)) {
      expect(ui[locale].htmlLang).toBe(locale);
      expect(legalPaths[locale].terms).toMatch(/^\//);
      expect(legalPaths[locale].privacy).toMatch(/^\//);
    }
  });
});
