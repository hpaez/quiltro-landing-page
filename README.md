<div align="center">

# 🤖 Jarvis — landing page

**What Jarvis is and every slash command it has, at [jarvis.hpaez.dev](https://jarvis.hpaez.dev)**

[![Quality Checks](https://github.com/hpaez/jarvis-landing-page/actions/workflows/quality-checks.yml/badge.svg)](https://github.com/hpaez/jarvis-landing-page/actions/workflows/quality-checks.yml)
![Astro](https://img.shields.io/badge/Astro-7-BC52EE?logo=astro&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE.md)

</div>

---

A static site built with [Astro](https://astro.build). It has no backend: the command list is read from Discord at build time, from the commands [jarvis-bot](https://github.com/hpaez/jarvis-bot) already registered. The site is in Spanish, like the bot's replies; command names stay in English.

## 🚀 Getting started

Requirements: Node.js 26.13 or newer (pinned in `mise.toml`).

```bash
npm ci
npm run dev
```

The dev server runs at <http://localhost:4321>.

## 📋 Command data

The site lists the commands the bot registered in Discord. `COMMANDS_SOURCE` picks where the build reads them from:

| Source | Used by | Reads |
| --- | --- | --- |
| `fixture` (default) | `npm run dev`, the tests, the quality checks and the deploy | `tests/fixtures/commands.json`, a saved Discord response |
| `discord` | `npm run fixture:update` | `GET /applications/{DISCORD_CLIENT_ID}/commands` with `DISCORD_TOKEN`; fails when a credential is missing or Discord does not answer |

Every command needs a category in `src/data/categories.ts`, otherwise the build and the tests fail and name the command.

To refresh the fixture with what Discord has now, copy `.env.example` to `.env`, fill in `DISCORD_TOKEN` and `DISCORD_CLIENT_ID` (the same ones jarvis-bot uses) and run:

```bash
npm run fixture:update
```

## 🧪 Development

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server with hot reload |
| `npm run build` | Build the static site into `dist/` |
| `npm run preview` | Serve the `dist/` build locally |
| `npm run typecheck` | Type-check `.astro` and `.ts` files (`astro check`) and the tests (`tsc`) |
| `npm run lint` | Lint with ESLint (TypeScript, Astro and accessibility rules) |
| `npm run format:check` | List files that are not Prettier-formatted (`npm run prettify` fixes them) |
| `npm test` | Run the tests once with Vitest |
| `npm run test:coverage` | Run the tests and check the coverage minimums (90 %) |
| `npm run test:e2e` | Run the browser tests on the built site (needs `npm run build` and `npx playwright install chromium` once) |
| `npm run fixture:update` | Save the commands Discord has now in `tests/fixtures/commands.json` |

With [mise](https://mise.jdx.dev), `mise run check` runs everything a PR must pass.

Tests live in `tests/`, mirroring `src/`. The browser tests in `tests/e2e/` run with Playwright on desktop and mobile: an [axe](https://github.com/dequelabs/axe-core) WCAG 2.2 AA check of every page and state, the palette with the keyboard and without JavaScript, the anchors and no sideways scroll from 320 px up. Every test title starts with `[ERROR]` or `[SUCCESS]`, and in each `describe` the error tests come first.

## ⚖️ Legal pages

The terms of service and the privacy policy live at `/terms-of-service` and `/privacy-policy`; the Discord Developer Portal links to them. Each page holds both languages: the text of each one is in `src/components/legal/` (`*Es.astro`, `*En.astro`), and the shared labels are in `src/data/ui.ts`. The contact address, the update date and the table of external services the bot calls come from `src/data/legal.ts`.

The page opens in the language the visitor chose before, or else in the first language of the browser that the site has (English when there is none). `/locale-init.js` picks it in the `<head>`, before the page paints; it is a file and not an inline script because the Content Security Policy allows none. The Español/English switch changes the language without loading the page again and keeps the choice in `localStorage`. Without JavaScript the pages show in English.

When a command is added to the bot or starts calling a new service, add it to `externalServices` (or to `localCommands` when it sends nothing the user types to anyone): a test fails when a command of the fixture is missing from the privacy policy. Change `lastUpdated` whenever the content of the pages changes.

## 🔒 Security checks

`.github/workflows/security.yml` runs on every pull request, including the ones that only touch Markdown:

| Check | What it catches |
| --- | --- |
| [gitleaks](https://github.com/gitleaks/gitleaks) over the whole history | Committed secrets. `.gitleaks.toml` adds a rule for Discord bot tokens, which the default rules only catch next to a name like `TOKEN=` |
| [actionlint](https://github.com/rhysd/actionlint) (with ShellCheck) | Mistakes in the workflows and in their `run:` scripts |
| [zizmor](https://github.com/zizmorcore/zizmor) | Insecure workflow patterns. `.github/zizmor.yml` turns off `secrets-outside-env`: GitHub environments are not available for private repositories on the free plan |

gitleaks and actionlint are downloaded from their GitHub releases and checked against a pinned SHA-256 before they run; zizmor is installed with `pip --require-hashes` from `.github/requirements-ci.txt`. To bump gitleaks or actionlint, change the version and the checksum of the `linux_x64`/`linux_amd64` archive in the workflow, taken from the release's `checksums.txt`; Dependabot bumps zizmor.

The quality checks also run `npm audit signatures`, which verifies the registry signatures of every installed package.

## 🌍 Deployment

The site is a Cloudflare Worker that only serves the static build (`wrangler.jsonc`), at [jarvis.hpaez.dev](https://jarvis.hpaez.dev) as a Custom Domain: Cloudflare creates the DNS record and the certificate. `public/_headers` adds the security headers (CSP, HSTS, `nosniff`, no framing) and caches the hashed files in `_astro/` for a year; unknown addresses get `404.html` with a 404 status.

`.github/workflows/deploy.yml` fetches the commands with `curl` into `tests/fixtures/commands.json`, builds from that file and runs `wrangler deploy`. The bot token only exists in the `curl` step: the build runs hundreds of npm packages and none of them gets to read it. The build still validates the response and fails if a command has no category. The workflow runs:

- when a change reaches `main`,
- every day at 04:23 (Chile summer time), to pick up commands changed in the bot,
- by hand: `gh workflow run deploy.yml -R hpaez/jarvis-landing-page`.

It needs these repository secrets:

| Secret | Value |
| --- | --- |
| `DISCORD_TOKEN` | Token of the bot, to read its commands |
| `DISCORD_CLIENT_ID` | ID of the Discord application |
| `CLOUDFLARE_API_TOKEN` | API token with *Account › Workers Scripts › Edit* and *Zone › Workers Routes › Edit* on `hpaez.dev` |
| `CLOUDFLARE_ACCOUNT_ID` | ID of the Cloudflare account |

The browser tests run against `wrangler dev`, which applies `_headers` and the 404 handling like Cloudflare does.

The Content Security Policy comes in two parts and the browser enforces both. Astro writes a `<meta>` policy into every page with the SHA-256 hash of each script and style it emits (`security.csp` in `astro.config.mjs`), so no other inline script or style runs. The header policy in `_headers` adds what a `<meta>` policy cannot set, like `frame-ancestors`; its `'unsafe-inline'` for styles does not loosen anything, because the `<meta>` policy has to allow each style too. The colors of the example embeds live in `/embed-colors.css`, generated from `src/data/examples.ts`, instead of `style` attributes.

To deploy by hand, sign in with `npx wrangler login` (it opens the browser and keeps a scoped OAuth session, so no API token sits in a file) and run `npm run build && npm run deploy`.

## 📄 License

[MIT](LICENSE.md) © Hugo Páez
