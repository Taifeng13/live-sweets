# Agent instructions — Live Sweets website

These rules apply to every task in this repository. They are mandatory, not suggestions.

## 1. Language

- **Communicate with the project owner in Russian**: questions, explanations, progress reports, results.
- **Write all Markdown documentation in English**, including headings, rules, explanations and open questions. File names are in English.
- Translate the owner's answers precisely. Do not add requirements while translating.
- Do not translate source materials, brand names, quotes or user-facing interface text where the original language matters. **The website itself is in Russian**; its copy comes from the Russian source documents. The documentation language does not define the site language.
- Exception: `questions.md` is a Russian record of the round 2 interview kept at the owner's request. It is a historical source, not maintained documentation; current decisions live in `docs/REQUIREMENTS.md`.

## 2. The owner

The owner is not a programmer. Ask about goals, constraints and expected results. Make technical decisions yourself and explain significant consequences in plain Russian, in terms of cost, effort, speed and risk. Do not ask the owner to choose between technology names without explaining the practical difference.

## 3. Documentation map and reading order

| Document | Content | When to read |
| --- | --- | --- |
| `AGENTS.md` | These rules, including the Git and commit procedure | **Always, first** |
| `docs/REQUIREMENTS.md` | Current requirements, client decisions, scope, content rules, open questions, list of source materials | **Always** |
| `docs/ARCHITECTURE.md` | Stack, code organization, responsibilities, integrations, hosting, performance targets, deferred decisions | **Always** before changing code, dependencies, build or hosting |
| `docs/DESIGN.md` | Approved visual concept, tokens, typography, graphics rules, links to the mockup | Any task that affects the interface or images |
| `README.md` | Project overview, current stage, commands (once they exist) | When setting up or running the project |
| Source materials (Russian, outside the repo; listed in `docs/REQUIREMENTS.md`) | Page copy, block order, SEO texts, photos | When writing or changing page content or media |

Each kind of information has one home. Link to it; do not copy rules between files.

## 4. Status of the project

- Preparation stage. **No application code exists yet.** Planned items in the docs are marked as planned.
- Design: Concept 1 is approved; follow `docs/DESIGN.md`. Logo and drawings are not ready; use placeholders.
- Never record commands, features or checks that do not exist or were not run.

## 5. Development rules

### Context
Read the documents required by section 3 before starting. Check whether the documentation and the code disagree; if they do, say so and resolve it within the task, or ask the owner when the conflict concerns requirements.

### Reuse
Before creating a component, function or style, look for an existing one. Shared elements are built once and reused:

- order button and messenger dialog;
- dessert card and label chips;
- "how to order" summary, section headings, dividers.

Contacts, prices per kg, lead times, storage periods and the address come from `src/data/site.ts`. Label, sweetener and allergen names come from `src/data/taxonomy.ts`. Do not hard-code them in pages.

### Separation of responsibilities
- Dessert content files hold facts only.
- Business rules live in `src/lib/` as plain, testable functions: the diabetes-label rule, request text, messenger URLs.
- Components render and do not fetch data or contain business rules.
- Client scripts only add behaviour on top of working HTML.

### Sensible structure
No arbitrary line limits and no mechanical splitting. Do not build "universal" components with dozens of options to merge substantially different elements; two simple components are better than one configurable maze. Match structure to the size of the task.

### Visual consistency
All colors, fonts, radii, spacing and motion values come from `src/styles/tokens.css`, which follows `docs/DESIGN.md`. Do not introduce page-specific color systems or fonts. New visual decisions need the owner's approval via a mockup, a reference with specific comments, or a working page shown for review; then update `docs/DESIGN.md`.

### Dependencies
Prefer what Astro, TypeScript, CSS and the browser already provide. Before adding a library, check whether the existing stack covers the need. Record the reason for every significant new dependency in `docs/ARCHITECTURE.md`. Do not add a UI framework, component library, CSS framework, CMS, server or database without a confirmed requirement and an architecture update.

### Refactoring
Preserve agreed behaviour and appearance when changing internals. Report behaviour changes separately. Do not restructure unrelated parts of the project along the way.

### Interface quality
Every page and component must:

- work from 360 px phone width up to wide desktop;
- be fully keyboard-accessible, with visible focus;
- give the dialog correct focus handling and close on Esc;
- use meaningful alt texts in Russian;
- meet WCAG AA contrast;
- handle long dessert names and long ingredient lists;
- have defined empty states (e.g. no filter results);
- respect `prefers-reduced-motion`.

Ordering must work even if JavaScript fails.

### Performance
Meet the targets in `docs/ARCHITECTURE.md`, "Performance targets". Use the image pipeline for every content image. No autoplaying heavy media. Third-party embeds load on user action.

### Content and data
- Follow the content rules in `docs/REQUIREMENTS.md`. **No medical claims**; "можно при диабете" only for allulose and stevia desserts.
- Use copy from the structure document; do not invent facts, prices or reviews. Mark placeholder data clearly as placeholder, and never present it as real catalog data.
- The site has no forms and no secrets. If a future feature adds any, keep secrets out of the repository, validate input and check permissions on the server.

### Checks
Check changes in proportion to their risk:

- **Interface changes**: view them in a real browser at phone and desktop widths. A successful build does not prove the interface is correct.
- **Business rules and critical scenarios**: automated tests. This covers order request text, messenger URLs, the diabetes-label rule, filters and the messenger dialog.
- Once code exists, a task is not finished until formatting, `astro check`, linting, tests and the production build pass.

Tools to set up with the first code are listed in `docs/ARCHITECTURE.md` (Prettier, `astro check`, ESLint, Playwright, axe). The build must fail on content schema errors.

### Reporting
At the end of each task, report in Russian:

- what was done;
- how it was checked;
- what was not checked and why;
- known limitations;
- which documents were updated.

Do not call work finished if required checks were not run, unless you explain why.

## 6. Git and commits (mandatory)

The repository is local only. **Do not create a remote repository or push anywhere** without a separate instruction from the owner.

### Commits only with explicit consent
Never commit automatically. After each significant, logically complete change:

1. run the applicable checks;
2. update the related Markdown documents (section 7);
3. review the set and content of changes (`git status`, `git diff`);
4. report briefly in Russian what changed and how it was checked;
5. ask the owner whether to commit, listing what the commit will contain;
6. commit only after explicit consent.

"Significant" means:

- a completed addition or change of functionality;
- a fix of a meaningful bug;
- a refactoring;
- a change of architecture, configuration or dependencies;
- a substantive documentation update.

Do not ask after every file edit or intermediate step. Group related edits into one coherent change and ask once it is finished and checked.

### Consent and commit contents
- If the owner declines, does not answer, or moves on to another task, do not commit. Keep the changes in the working tree. **Silence is not consent.**
- If changes from several tasks have accumulated, state the proposed commit contents explicitly. Never silently include previously postponed or unrelated changes. Propose separate commits when appropriate.
- Code changes and the matching documentation updates of one task go into the same commit.
- Consent covers only the proposed contents. If the contents change significantly afterwards, ask again.
- Commit messages are in Russian unless the owner says otherwise.

### Settings and safety
- Never invent Git settings and never change global Git configuration. Use repository-local settings only, with values given by the owner. The author name and email are not configured yet; ask the owner before the first commit.
- Do not rewrite history, revert others' changes or run destructive operations without a direct instruction. Destructive operations include `reset --hard`, force push, `clean -f` and branch deletion.
- Keep `.gitignore` current as the project grows. Ignore secrets, local environment files, dependencies, build output and temporary files. Never ignore lock files or safe configuration examples without real secrets.

### Report after a commit
After committing, report the short hash, the message, and whether uncommitted changes remain.

## 7. Keeping documentation current (mandatory)

Documentation must always reflect the current requirements, decisions and the real state of the project. Updating it is part of every task and needs no separate request.

### Before a change
- Identify which documents describe the affected part of the project.
- Check the current requirements and constraints.
- Note any mismatch between documentation and implementation.

### During a change
- Update documents whose described content changed.
- Add information about new features, architecture parts or processes if someone needs it to understand, develop or run the project.
- Remove or correct information about removed or replaced solutions. Do not just append a note at the end while the main text stays outdated.
- Update links and paths when files move or are renamed.
- Change "planned" to "implemented" only when the implementation is actually done and checked.

### Before finishing
- Check that the touched documents match the result.
- Make sure the instructions do not contradict each other.
- Report significant documentation updates with the task result.

### Triggers for an update
- changed requirements, version 1 scope or user scenarios;
- added, changed or removed significant pages or features;
- changed project structure, module boundaries or component responsibilities;
- replaced technologies or significant new dependencies;
- changed data models, data sources or integrations;
- changed access rules, if any appear;
- approved or revised design decisions;
- changed environment setup or commands for running, checking, building or deploying;
- new constraints or important technical decisions;
- a previously open question answered: move the answer into the right section and remove it from "Open questions".

### Rules
- Do not rewrite confirmed requirements to match accidental code behaviour. If the code violates a requirement, fix the code or agree the change with the owner explicitly.
- Do not document every small edit, internal function or new file. Update documentation when, without the update, the next agent or developer could misunderstand the project, break an agreement, or fail to run or maintain it.
- Prefer updating existing documents. Create a new one only for a self-contained topic that does not fit existing files, and add it to the map in section 3.
- All documentation changes are written in English. Discussion with the owner stays in Russian.
