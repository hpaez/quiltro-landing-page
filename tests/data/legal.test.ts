import { describe, expect, it } from 'vitest';
import { externalServices, legalInfo, legalPaths } from '../../src/data/legal';
import { t } from '../../src/i18n/i18n';
import { LOCALE_LIST } from '../../src/i18n/locales';
import { readFixtureCommands } from '../../src/lib/commands';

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

  it('[ERROR] links every service over HTTPS and describes it in every language', () => {
    const broken = externalServices.filter(
      service =>
        !service.url.startsWith('https://') ||
        LOCALE_LIST.some(
          ({ locale }) =>
            !t({ id: `legal.services.${service.id}.name`, locale }).trim() ||
            !t({ id: `legal.services.${service.id}.receives`, locale }).trim(),
        ),
    );

    expect(broken.map(service => service.id)).toEqual([]);
  });

  it('[ERROR] has no service twice', () => {
    const names = externalServices.map(service => service.id);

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

  it('[SUCCESS] serves the documents at English paths', () => {
    expect(legalPaths).toEqual({
      terms: '/terms-of-service',
      privacy: '/privacy-policy',
    });
  });
});
