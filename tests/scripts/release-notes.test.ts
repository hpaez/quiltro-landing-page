import { describe, expect, it } from 'vitest';
import { renderChangelog, renderNotes } from '../../scripts/release-notes.mjs';

describe('renderNotes', () => {
  it('[ERROR] has no notes when only the changelog changed', () => {
    expect(
      renderNotes({
        messages: ['chore(release): update CHANGELOG.md (#9)'],
        commandsChanged: false,
      }),
    ).toBe('');
  });

  it('[ERROR] keeps a title that does not follow the convention', () => {
    expect(
      renderNotes({
        messages: ['Refactor language handling (#99)'],
        commandsChanged: false,
      }),
    ).toBe('### Other changes\n\n- Refactor language handling (#99)');
  });

  it('[SUCCESS] groups the changes by kind', () => {
    const notes = renderNotes({
      messages: [
        'chore(deps): bump zod (#4)\n\nSigned-off-by: someone',
        'fix(music): keep the volume (#3)',
        'feat!: add /plate (#2)',
      ],
      commandsChanged: false,
    });

    expect(notes).toBe(
      [
        '### Features\n\n- add /plate (#2)',
        '### Fixes\n\n- **music:** keep the volume (#3)',
        '### Other changes\n\n- **deps:** bump zod (#4)',
      ].join('\n\n'),
    );
  });

  it('[SUCCESS] lists the pull requests of a lane instead of its title', () => {
    const notes = renderNotes({
      messages: [
        'feat: lane of plates (#8)\n\n* feat: search a plate (#6)\n\n* fix: read old plates (#7)\n\n* wip',
      ],
      commandsChanged: false,
    });

    expect(notes).toBe(
      '### Features\n\n- search a plate (#6)\n\n### Fixes\n\n- read old plates (#7)',
    );
  });

  it('[SUCCESS] says when the commands of the bot changed', () => {
    const notes = renderNotes({
      messages: ['fix: keep the theme (#3)'],
      commandsChanged: true,
    });

    expect(notes).toBe(
      '### Commands\n\n- The list has the commands the bot has now in Discord\n\n### Fixes\n\n- keep the theme (#3)',
    );
  });
});

describe('renderChangelog', () => {
  it('[ERROR] leaves out drafts and accepts a release without notes', () => {
    const changelog = renderChangelog([
      { tag_name: 'v2027.1.8', body: 'Draft', draft: true },
      { tag_name: 'v2027.1.1', body: null, draft: false },
    ]);

    expect(changelog).not.toContain('v2027.1.8');
    expect(changelog.endsWith('## v2027.1.1\n')).toBe(true);
  });

  it('[SUCCESS] copies the notes of every release', () => {
    const changelog = renderChangelog([
      { tag_name: 'v2027.1.8', body: '- Second\r\n- Third', draft: false },
      { tag_name: 'v2027.1.1', body: '- First', draft: false },
    ]);

    expect(changelog.startsWith('# Changelog\n')).toBe(true);
    expect(changelog).toContain(
      '## v2027.1.8\n\n- Second\n- Third\n\n## v2027.1.1\n\n- First\n',
    );
  });
});
