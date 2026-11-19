# Live Sweets website

Website for Live Sweets, the home raw dessert business of Elena Androsova in Krasnodar. It is a catalog of desserts without baking, sugar, flour, eggs or dairy, with ordering via VK, Telegram or MAX. The site is in Russian.

## Current stage

**Preparation.** Requirements, architecture and the approved visual concept are documented. No application code, dependencies or build setup exist yet, so there are no run, test or deploy commands. This section will list them once they exist and have been verified.

The project is a local Git repository (branch `main`) with no remote. Commits are made only with the owner's explicit consent; see `AGENTS.md`, section 7.

Next step: set up the Astro project and build the shared layout, the messenger dialog and the dessert data schema (see `docs/ARCHITECTURE.md`).

## Documentation

| File | What it contains |
| --- | --- |
| [`AGENTS.md`](AGENTS.md) | Rules for agents and developers: language, reading order, development rules, testing, Git and commits, documentation upkeep |
| [`docs/REQUIREMENTS.md`](docs/REQUIREMENTS.md) | Current requirements, client decisions, scope, content rules, open questions, source materials |
| [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) | Chosen stack and reasons, code organization, integrations, hosting options, performance targets, planned tests |
| [`docs/DESIGN.md`](docs/DESIGN.md) | Approved visual concept 1 «Скатерть и чайник», design tokens, link to the mockup |
| [`questions.md`](questions.md) | Round 2 interview record in Russian (historical source; not maintained) |

Source materials (brief, site structure and copy, photos) are in Russian outside this repository; see `docs/REQUIREMENTS.md`, "Source materials".
