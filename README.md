# Live Sweets website

Website for Live Sweets, the home raw dessert business of Elena Androsova in Krasnodar. It is a catalog of desserts without baking, sugar, flour, eggs or dairy, with ordering via VK, Telegram or MAX. The site is in Russian.

## Current stage

**Development, stage 2 in progress.** Stage 1 built:

- shared layout, header, footer and the messenger order dialog;
- Menu with filters and 25 dessert pages;
- How to order;
- the first blocks of the home page.

Stage 2 so far added the rest of the home page («Что такое raw-десерт», «Что я готовлю», «Знакомьтесь, Елена», «Когда мои десерты особенно кстати», «От сада до десерта», «Частые вопросы») and the About page. The reviews block waits for prepared review screenshots; details in `docs/ARCHITECTURE.md`.

The catalog is a draft taken from the Telegram channel and is not yet confirmed by Elena. Details and the list of what is still planned are in `docs/ARCHITECTURE.md`.

The project is a Git repository (branch `main`) with a remote on GitHub: `origin` = https://github.com/Taifeng13/live-sweets.git (connected by the owner's instruction of 2026-12-13; `main` is pushed after every commit). Commits are made only with the owner's explicit consent; see `AGENTS.md`, section 7.

## Commands

Requires Node.js 26 LTS (`.nvmrc`). All commands below were run and verified on 2026-11-19 (Windows 10, Node 26.13.1).

| Command                           | What it does                                                                                 |
| --------------------------------- | -------------------------------------------------------------------------------------------- |
| `npm install`                     | Install dependencies (exact versions from `package-lock.json`)                               |
| `npx playwright install chromium` | One-time: download the browser for browser tests                                             |
| `npm run dev`                     | Development server at http://localhost:4321                                                  |
| `npm run build`                   | Production build into `dist/`; fails on invalid dessert data                                 |
| `npm run preview`                 | Serve the production build locally                                                           |
| `npm run format` / `format:check` | Format / check formatting (Prettier)                                                         |
| `npm run lint`                    | ESLint                                                                                       |
| `npm run check`                   | Type and template checks (`astro check`)                                                     |
| `npm test`                        | Unit tests (Vitest)                                                                          |
| `npm run test:e2e`                | Browser and accessibility tests (Playwright + axe) against the production build; build first |
| `npm run verify`                  | All of the above in order: format check, lint, type check, unit tests, build, browser tests  |

Only one `astro preview` can run per project. Stop any running preview server before `npm run test:e2e` or `npm run verify`.

For a production build with sitemap and canonical URLs, set the domain: `SITE_URL=https://example.ru npm run build`. The production domain is not decided yet.

Demo deployment lives on Cloudflare Pages at <https://live-sweets.pages.dev> (project `live-sweets`). To update it: `npm run build`, then `npx wrangler pages deploy dist --project-name=live-sweets --branch=main` with `CLOUDFLARE_EMAIL` and `CLOUDFLARE_API_KEY` set in the environment (see `docs/ARCHITECTURE.md`, "Demo deployment"). Verified on 2026-12-03.

## Documentation

| File                                                 | What it contains                                                                                                            |
| ---------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| [`AGENTS.md`](AGENTS.md)                             | Rules for agents and developers: language, reading order, development rules, testing, Git and commits, documentation upkeep |
| [`docs/REQUIREMENTS.md`](docs/REQUIREMENTS.md)       | Current requirements, client decisions, scope, content rules, open questions, source materials                              |
| [`docs/REQUIREMENTS.ru.md`](docs/REQUIREMENTS.ru.md) | Russian translation of the requirements for the owner; kept in sync with the English file, which is primary                 |
| [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md)       | Chosen stack and reasons, code organization, integrations, hosting options, performance targets, tests and their coverage   |
| [`docs/DESIGN.md`](docs/DESIGN.md)                   | Approved visual concept 1 «Скатерть и чайник», design tokens, link to the mockup                                            |
| [`questions.md`](questions.md)                       | Round 2 interview record in Russian (historical source; not maintained)                                                     |

Source materials (brief, site structure and copy, photos) are in Russian outside this repository; see `docs/REQUIREMENTS.md`, "Source materials".
