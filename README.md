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
| `fixture` (default) | `npm run dev`, the tests and the quality checks | `tests/fixtures/commands.json`, a saved Discord response |
| `discord` | The deploy | `GET /applications/{DISCORD_CLIENT_ID}/commands` with `DISCORD_TOKEN`; the build fails when a credential is missing or Discord does not answer |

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

## 📄 License

[MIT](LICENSE.md) © Hugo Páez
