# Contributing

Pull requests and merges run no GitHub Actions. The checks run on your computer through git hooks, and all of them run again in the deploy, before publishing.

## Setup

```bash
npm ci
```

That installs the dependencies and turns on the git hooks ([husky](https://typicode.github.io/husky)). It works the same on Windows, macOS and Linux. If you cloned the repo before the hooks existed, run it once more.

| Hook | What it does |
| --- | --- |
| `pre-commit` | Formats the staged files with `bun fmt` |
| `pre-push` | Lint, typecheck, tests and audit of the production dependencies |

The audit only warns in `pre-push`, because a new vulnerability can appear without any change of yours. It does stop the deploy.

The browser tests run only in the deploy. After changing the design, run them yourself with `npm run build` and `npm run test:e2e`.

`git push --no-verify` skips the hook. The deploy still catches the problem, but then nothing can be published until it is fixed.

## Branches and lanes

- **A small change** goes in one pull request, straight to `main`.
- **A topic that needs several pull requests** gets a lane: create `lane/<topic>` from `main`, send its pull requests there, and open one from the lane to `main` when it is ready.

Lanes are merged with squash and deleted. Start a new one for the next topic instead of reusing it.

Pull requests merged from the GitHub website, such as the ones of Dependabot, never go through the hooks. To check one before merging it, run `git fetch origin pull/<number>/head`, `git switch --detach FETCH_HEAD`, `npm ci` and `mise run check`.

Write titles as [conventional commits](https://www.conventionalcommits.org) (`feat: …`, `fix(i18n): …`), because they become the release notes. In the pull request of a lane, keep the list of commits GitHub proposes when merging: the notes take each change from it.

## Feature flags

Whatever is in `main` is published with the next deploy. If something unfinished has to be merged, turn it off:

- **A part of a page:** wrap it in `{isFeatureEnabled('<name>') && (…)}`, from `src/lib/feature-flags.ts`.
- **A whole page:** start its file name with `_` (`src/pages/_status.astro`). Astro does not publish it until you rename it.

To see a part that is off, add its name to `FEATURE_FLAGS` in your `.env` (separated by commas) and run `npm run dev`. Flags only work there: a build never includes what they hide, not even one made on your computer. When the feature is finished, delete its flag from the code.

## Releases

Nothing is published on its own. When there is something worth publishing, open **Actions → Deploy to Cloudflare → Run workflow**, or run `gh workflow run deploy.yml`. One deploy publishes everything merged since the last one.

Run it too when a deploy of the bot adds, changes or removes commands, since the site only takes them from Discord when it is published. A new command needs its category in `src/data/categories.ts` first, and its entry in `src/data/legal.ts`.

1. It ends if neither the site nor the commands changed since the last release. Documentation, tests, scripts and editor settings do not count.
2. It runs every check, builds the site and deploys it to Cloudflare.
3. It publishes the release, named after the date (`v2027.1.8`), and opens a pull request that copies the same notes to `CHANGELOG.md`. Merge it when you can: if it waits, the next release is added to it.

The workflow has these options:

| Option | Use it to |
| --- | --- |
| None | Publish what is in `main` |
| `dry_run` | Run the checks and see the notes without publishing (also from a lane) |
| `force` | Deploy again without changes, for example after changing a secret |
| `skip_audit` | Publish even when the audit fails and there is no fix yet |

To correct the notes, edit the release: `CHANGELOG.md` is written again from the releases every time.
