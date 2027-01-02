<div align="center">

# 🐕 Quiltro — landing page

**What Quiltro is, how to add it to Discord and every slash command it has, at [quiltro.app](https://quiltro.app)**

[![Deploy](https://github.com/hpaez/quiltro-landing-page/actions/workflows/deploy.yml/badge.svg)](https://github.com/hpaez/quiltro-landing-page/actions/workflows/deploy.yml)
![Astro](https://img.shields.io/badge/Astro-7-BC52EE?logo=astro&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE.md)

</div>

---

A static site built with [Astro](https://astro.build). It has no backend: the command list is read from Discord at build time, from the commands [quiltro-bot](https://github.com/hpaez/quiltro-bot) already registered.

## 🚀 Getting started

Requirements: Node.js 26.13 or newer (pinned in `mise.toml`).

```bash
npm ci
npm run dev
```

The dev server runs at <http://localhost:4321>.

## 🎨 Design

- **Brand**: the isotype is a dog in profile whose floppy ear is the `/` of slash commands (`src/components/Mark.astro`, `public/favicon.svg`). Its colors follow the theme.
- **Type**: Bricolage Grotesque for everything, JetBrains Mono for commands, both self-hosted from Fontsource.
- **Themes**: light and dark tokens live in `src/styles/tokens.css`. The site follows `prefers-color-scheme`; the theme button saves an explicit choice in `localStorage` (`quiltro.theme`), which `/site-init.js` restores before the page paints.
- **Languages**: every page is in English and Spanish. The texts are the catalogs in `src/i18n/locales/`, read with `t()` and rendered by `Translated.astro`, and CSS shows the language in `<html data-locale>`. The language comes from the visitor's earlier choice, else from the browser (English when it has neither); the EN/ES switch changes it without reloading. The descriptions and choices of the commands come already translated from Discord, and the example replies are in `src/i18n/examples/`.
- **Install links**: `src/data/bot.ts` holds the public application ID and the permissions the bot asks for (view channels, send messages and embeds, in threads too, connect and speak); `src/lib/invite.ts` builds the server and user install links.

## 📋 Command data

The site lists the commands the bot registered in Discord. `COMMANDS_SOURCE` picks where the build reads them from:

| Source | Used by | Reads |
| --- | --- | --- |
| `fixture` (default) | `npm run dev`, the tests and the deploy | `tests/fixtures/commands.json`, a saved Discord response |
| `discord` | `npm run fixture:update` | `GET /applications/{DISCORD_CLIENT_ID}/commands` with an OAuth2 client credentials token; fails when a credential is missing or Discord does not answer |

Every command needs a category in `src/data/categories.ts`, otherwise the build and the tests fail and name the command.

To refresh the fixture with what Discord has now, copy `.env.example` to `.env`, fill in `DISCORD_CLIENT_ID` and `DISCORD_CLIENT_SECRET` (**Developer Portal → OAuth2 → Client Secret** of the Quiltro application) and run:

```bash
npm run fixture:update
```

## 🧪 Development

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server with hot reload |
| `npm run build` | Build the static site into `dist/` |
| `npm run preview` | Serve the `dist/` build locally |
| `npm run typecheck` | Type-check `.astro` and `.ts` files (`astro check`) and the tests (`bun check`) |
| `npm run lint` | Lint with `bun lint` and the ESLint config (TypeScript, Astro and accessibility rules) |
| `npm run format:check` | List files that `bun fmt` would change (`npm run prettify` fixes them) |
| `npm test` | Run the tests once with `bun test` |
| `npm run test:coverage` | Run the tests and check the coverage minimums (90 %) |
| `npm run test:e2e` | Run the browser tests on the built site (needs `npm run build` and `npx playwright install chromium` once) |
| `npm run fixture:update` | Save the commands Discord has now in `tests/fixtures/commands.json` |

With [mise](https://mise.jdx.dev), `mise run check` runs everything the deploy checks, except the browser tests and the audits. The git hooks, the branches, the feature flags and the releases are in [CONTRIBUTING.md](CONTRIBUTING.md).

Tests live in `tests/`, mirroring `src/`. The browser tests in `tests/e2e/` run with Playwright on desktop and mobile: an [axe](https://github.com/dequelabs/axe-core) WCAG 2.2 AA check of every page in both themes and languages, the command filter, the theme and language switches, the install links, the pages without JavaScript, the anchors and no sideways scroll from 320 px up. Every test title starts with `[ERROR]` or `[SUCCESS]`, and in each `describe` the error tests come first.

## ⚖️ Legal pages

The terms of service and the privacy policy live at `/terms-of-service` and `/privacy-policy`; the Discord Developer Portal links to them. Each page holds both languages: the text of each one is in `src/components/legal/` (`*Es.astro`, `*En.astro`), and the shared labels come from the catalogs in `src/i18n/locales/`. The contact address, the update date and the table of external services the bot calls come from `src/data/legal.ts`.

They use the same layout, languages and themes as the rest of the site (see Design). `/site-init.js` is a file and not an inline script because the Content Security Policy allows none. Without JavaScript the pages show in English and follow the theme of the system.

When a command is added to the bot or starts calling a new service, add it to `externalServices` (or to `localCommands` when it sends nothing the user types to anyone): a test fails when a command of the fixture is missing from the privacy policy. Change `lastUpdated` whenever the content of the pages changes.

## 🔒 Security checks

The deploy runs these checks before publishing; pull requests run none:

| Check | What it catches |
| --- | --- |
| [gitleaks](https://github.com/gitleaks/gitleaks) over the whole history | Committed secrets. `.gitleaks.toml` adds a rule for Discord bot tokens, which the default rules only catch next to a name like `TOKEN=` |
| [actionlint](https://github.com/rhysd/actionlint) (with ShellCheck) | Mistakes in the workflows and in their `run:` scripts |
| [zizmor](https://github.com/zizmorcore/zizmor) | Insecure workflow patterns. `.github/zizmor.yml` turns off `secrets-outside-env` (GitHub environments are not available for private repositories on the free plan) and `self-repository` |

gitleaks and actionlint are downloaded from their GitHub releases and checked against a pinned SHA-256 before they run; zizmor is installed with `pip --require-hashes` from `.github/requirements-ci.txt`. To bump gitleaks or actionlint, change the version and the checksum of the `linux_x64`/`linux_amd64` archive in the workflow, taken from the release's `checksums.txt`; Dependabot bumps zizmor.

The deploy also runs `npm audit signatures`, which verifies the registry signatures of every installed package.

## 🌍 Deployment

The site is a Cloudflare Worker that only serves the static build (`wrangler.jsonc`), at [quiltro.app](https://quiltro.app) as a Custom Domain: Cloudflare creates the DNS record and the certificate. `public/_headers` adds the security headers (CSP, HSTS, `nosniff`, no framing) and caches the hashed files in `_astro/` for a year; unknown addresses get `404.html` with a 404 status.

The **Deploy to Cloudflare** workflow (`.github/workflows/deploy.yml`) only starts by hand, from the **Actions** tab or with `gh workflow run deploy.yml -R hpaez/quiltro-landing-page`. The site takes the commands from Discord when it is published, so run it too after a deploy of the bot that changes its commands. See [CONTRIBUTING.md](CONTRIBUTING.md#releases) for its options.

1. **Checks**: it fetches the commands with `curl` and ends there when neither they nor the site changed since the last release. If something changed, it runs lint, Prettier, typecheck, tests with coverage, the browser tests, a build with the fetched commands, the audits and the security checks. Nothing is published when one fails.
2. **Deploy**: it builds from the same commands, with production dependencies only, and runs `wrangler deploy`.
3. **Release**: it publishes a GitHub release, with the commands attached to compare them next time, and opens a pull request that copies the same notes to `CHANGELOG.md`.

The Discord credentials only exist in the `curl` step, which runs before installing anything: none of the hundreds of npm packages gets to read them. The build validates the response and fails if a command has no category.

It needs these repository secrets:

| Secret | Value |
| --- | --- |
| `DISCORD_CLIENT_ID` | ID of the Discord application |
| `DISCORD_CLIENT_SECRET` | OAuth2 client secret of the application. The deploy trades it for a short-lived token with the `applications.commands.update` scope to read the commands; the bot token is not needed here, since it gives full control of the bot |
| `CLOUDFLARE_API_TOKEN` | API token with *Account › Workers Scripts › Edit* and *Zone › Workers Routes › Edit* on `quiltro.app` |
| `CLOUDFLARE_ACCOUNT_ID` | ID of the Cloudflare account |

The browser tests run against `wrangler dev`, which applies `_headers` and the 404 handling like Cloudflare does.

The Content Security Policy comes in two parts and the browser enforces both. Astro writes a `<meta>` policy into every page with the SHA-256 hash of each script and style it emits (`security.csp` in `astro.config.mjs`), so no other inline script or style runs. The header policy in `_headers` adds what a `<meta>` policy cannot set, like `frame-ancestors`; its `'unsafe-inline'` for styles does not loosen anything, because the `<meta>` policy has to allow each style too. The colors of the example embeds live in `/embed-colors.css`, generated from `src/i18n/examples/`, instead of `style` attributes.

To deploy by hand, sign in with `npx wrangler login` (it opens the browser and keeps a scoped OAuth session, so no API token sits in a file) and run `npm run build && npm run deploy`.

## 📄 License

[MIT](LICENSE.md) © Hugo Páez
