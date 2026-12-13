# Agent instructions — Live Sweets website

These rules apply to every task in this repository. They are mandatory, not suggestions.

## 1. Language

- **Communicate with the project owner in Russian**: questions, explanations, progress reports, results.
- **Write all Markdown documentation in English**, including headings, rules, explanations and open questions. File names are in English.
- Translate the owner's answers precisely. Do not add requirements while translating.
- Do not translate source materials, brand names, quotes or user-facing interface text where the original language matters. **The website itself is in Russian**; its copy comes from the Russian source documents. The documentation language does not define the site language.
- Exception: `questions.md` is a Russian record of the round 2 interview kept at the owner's request. It is a historical source, not maintained documentation; current decisions live in `docs/REQUIREMENTS.md`.
- Exception: `docs/REQUIREMENTS.ru.md` is a Russian translation of `docs/REQUIREMENTS.md`, kept at the owner's request (2026-11-19).
  - The English file is primary; if the two differ, the English file wins.
  - **Every change to `docs/REQUIREMENTS.md` must be mirrored in `docs/REQUIREMENTS.ru.md` in the same task.** Translate the meaning precisely; do not add or drop anything.
  - Read the English file for work. Point the owner to the Russian file.

## 2. The owner

The owner is not a programmer. Ask about goals, constraints and expected results. Make technical decisions yourself and explain significant consequences in plain Russian, in terms of cost, effort, speed and risk. Do not ask the owner to choose between technology names without explaining the practical difference.

## 3. Documentation map and reading order

| Document                                                                       | Content                                                                                                                                                    | When to read                                                           |
| ------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| `AGENTS.md`                                                                    | These rules, including testing and the Git and commit procedure                                                                                            | **Always, first**                                                      |
| `docs/REQUIREMENTS.md`                                                         | Current requirements, client decisions, scope, content rules, open questions, list of source materials                                                     | **Always**                                                             |
| `docs/ARCHITECTURE.md`                                                         | Stack, code organization, responsibilities, integrations, hosting, performance targets, planned test tools and priority test scenarios, deferred decisions | **Always** before changing code, tests, dependencies, build or hosting |
| `docs/DESIGN.md`                                                               | Approved visual concept, tokens, typography, graphics rules, links to the mockup                                                                           | Any task that affects the interface or images                          |
| `README.md`                                                                    | Project overview, current stage, commands (once they exist)                                                                                                | When setting up or running the project                                 |
| Source materials (Russian, outside the repo; listed in `docs/REQUIREMENTS.md`) | Page copy, block order, SEO texts, photos                                                                                                                  | When writing or changing page content or media                         |

`docs/REQUIREMENTS.ru.md` is the Russian translation of `docs/REQUIREMENTS.md` for the owner (see section 1); agents do not need to read it.

Each kind of information has one home. Link to it; do not copy rules between files. The Russian translation of the requirements is the only deliberate copy.

## 4. Status of the project

- Development, stage 1 done. What is built and what is planned is listed in `docs/ARCHITECTURE.md`. The catalog is a **draft from Telegram**, not yet confirmed by Elena (`docs/REQUIREMENTS.md`).
- Before finishing a task with code changes, run `npm run verify` (see `README.md`).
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

### Checks and reporting

Testing and checking rules are in section 6. Report every task as described in section 6, "Honest reporting".

## 6. Testing and checks (mandatory)

No tests or test tooling exist yet. The planned tools and the priority scenarios are in `docs/ARCHITECTURE.md`, "Testing (planned)". Keep that list current: it is the single place for tools, scenarios and, once they exist, what each test suite covers. Commands go into `README.md` only after they are set up and verified.

### Tests are written together with the code

- Add the necessary automated tests in the same task as the feature they cover. Do not postpone checks of critical scenarios to a separate, undefined stage.
- Set up the testing tools with the first code that needs automated checks, following the chosen stack.

### Scope follows risk

- No requirement to cover every scenario and no target coverage percentage.
- Test first:
  - critical user scenarios;
  - meaningful business logic;
  - data validation, storage and retrieval (here: content schemas and data rendered from them);
  - significant errors and failure paths;
  - access rights, if the project ever gets them (none in version 1).
- Do not write tests for their own sake, for trivial markup, or to mirror internal implementation details. Tests check behaviour that the owner or a visitor would notice.

### Changing code means reviewing related checks

- Before a change, identify which behaviour it affects and which existing tests check that behaviour.
- If agreed behaviour changes, update the related tests and add checks for new conditions in the same task.
- If behaviour is preserved, including during refactoring, existing tests of that behaviour must keep passing unchanged. Do not rewrite them to follow the code.
- If existing tests do not cover a significant change, add the missing checks.
- Never change expected results or delete checks just to make tests pass. First establish the cause of the failure: an implementation error, an agreed change of requirements, or a problem in the test itself.

### Bug fixes are protected against regression

- When fixing a bug, add a regression test if the bug can be reproduced automatically and reliably and the test is useful.
- Where possible, first confirm that the test reproduces the bug, then confirm it passes after the fix.
- If an automated test is not practical, check the fix another way and name that check in the report.

### Fixing problems found by checks

- If tests or other checks reveal an error related to the current task, find the cause yourself, fix it and re-run the relevant checks. Do not stop at reporting the failure, and do not ask permission for an ordinary fix within the task.
- After the fix, check related scenarios that may be affected. Continue until the applicable checks pass, or until a concrete obstacle appears that needs the owner's decision or unavailable data or resources.
- Never reach a green result by disabling tests, weakening checks, or fitting expected values to wrong behaviour.
- If the test itself is wrong, fix it based on the confirmed requirements in `docs/REQUIREMENTS.md`. If the requirements are ambiguous, ask the owner what the expected behaviour is.
- If you find a pre-existing bug unrelated to the current task, assess its impact. Do not start large unrelated changes: report it and propose a separate fix. If it blocks the current task, say so explicitly.
- If a fix cannot be completed, report:
  - what exactly does not work;
  - the cause found so far;
  - what has been tried;
  - what is needed to continue.
- Fixes and re-runs need no separate approval. **A commit still requires the owner's consent** (section 7).

### Run checks as you work

- After implementing a feature or fix, run the related tests and check the affected parts of the site.
- When shared components, dependencies, configuration or interactions between modules change, extend checks to the dependent parts. Examples: the base layout, the messenger dialog, `site.ts`, `taxonomy.ts`, content schemas.
- Before finishing a task, run the applicable checks. Once code exists, these are formatting, type and template checks, linting, the related tests and the production build.
- Before a release, run the full automated suite and walk through the critical scenarios end to end.
- A successful build does not replace behaviour tests. Automated tests do not replace checking the interface and responsiveness in a real browser at phone (from 360 px) and desktop widths.

### Test data is isolated

- Tests use their own fixture data and environment. They never modify the real catalog files, media or site settings.
- Fixture data must not look like real catalog data on the site.
- Do not store secrets in the repository.

### Documentation is maintained with the tests

When scenarios, checking rules or test tools change, update `docs/ARCHITECTURE.md`, "Testing (planned)", and if needed `README.md` and this section, in the same task.

### Honest reporting

At the end of each task, report in Russian:

- what was done;
- which tests were added or changed;
- which checks were run and with what result;
- what was not checked and why;
- known limitations;
- which documents were updated.

Having test files is not the same as tests passing. If a required check was not run or fails, state it explicitly as an unfinished part of the verification, and do not call the work finished.

## 7. Git and commits (mandatory)

The repository has a remote on GitHub: `origin` = https://github.com/Taifeng13/live-sweets.git (owner instruction of 2026-12-13). After each commit on `main`, push it to origin (`git push`). Do not add other remotes or push anywhere else without a separate instruction from the owner.

### Commits only with explicit consent

Never commit automatically. After each significant, logically complete change:

1. run the applicable checks;
2. update the related Markdown documents (section 8);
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

After committing, report the short hash, the message, whether uncommitted changes remain, and whether the push to origin succeeded.

## 8. Keeping documentation current (mandatory)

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
