import { describe, expect, it } from 'vitest';
import { botInfo, PERMISSIONS } from '../../src/data/bot';
import { buildInviteUrl } from '../../src/lib/invite';
import { InstallType } from '../../src/lib/types/bot.types';

describe('buildInviteUrl', () => {
  it('[ERROR] asks for no permissions when the bot goes to the apps of a user', () => {
    const url = new URL(buildInviteUrl(botInfo, InstallType.User));

    expect(url.searchParams.get('permissions')).toBeNull();
    expect(url.searchParams.get('scope')).toBe('applications.commands');
    expect(url.searchParams.get('integration_type')).toBe('1');
  });

  it('[SUCCESS] asks for the bot, its commands and its permissions when it goes to a server', () => {
    const url = new URL(buildInviteUrl(botInfo, InstallType.Guild));

    expect(url.origin + url.pathname).toBe(
      'https://discord.com/oauth2/authorize',
    );
    expect(url.searchParams.get('client_id')).toBe(botInfo.clientId);
    expect(url.searchParams.get('scope')).toBe('bot applications.commands');
    expect(url.searchParams.get('integration_type')).toBe('0');
    expect(url.searchParams.get('permissions')).toBe(
      botInfo.permissions.toString(),
    );
  });
});

describe('bot info', () => {
  it('[ERROR] never asks for administrator or moderation permissions', () => {
    const administrator = 1n << 3n;
    const manageGuild = 1n << 5n;
    const banMembers = 1n << 2n;

    expect(botInfo.permissions & administrator).toBe(0n);
    expect(botInfo.permissions & manageGuild).toBe(0n);
    expect(botInfo.permissions & banMembers).toBe(0n);
  });

  it('[SUCCESS] asks for exactly the permissions the bot uses', () => {
    expect(botInfo.permissions).toBe(274_881_072_128n);
    expect(Object.keys(PERMISSIONS)).toEqual([
      'viewChannel',
      'sendMessages',
      'embedLinks',
      'connect',
      'speak',
      'sendMessagesInThreads',
    ]);
    expect(botInfo.clientId).toMatch(/^\d{17,20}$/);
  });
});
