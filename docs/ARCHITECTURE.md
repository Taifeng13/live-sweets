# Architecture — Live Sweets website

Status: **stage 2 in progress**:

- project setup and tooling;
- shared layout, header, footer and messenger dialog;
- dessert data schema and draft catalog;
- Menu and dessert pages;
- How to order;
- home page blocks 1–7, 9–11 of the structure document;
- About page.

Items marked _planned_ are not built yet.

_Last updated: 2026-11-29._

Requirements live in `docs/REQUIREMENTS.md`. Visual rules live in `docs/DESIGN.md`. Commands are in `README.md`.

## Summary of the decision

A **static website built with Astro**. Content is stored in files in this repository, and the build produces plain HTML, CSS, a small amount of JavaScript and optimized images. No server, database, CMS, UI framework or component library.

### Why this fits the confirmed requirements

| Requirement                                                 | How the stack meets it                                                                                                                                                                      |
| ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Catalog with ordering via messenger, no cart or payment     | Nothing needs a server: every page is generated in advance                                                                                                                                  |
| Content updated by the project owner through the agent      | Desserts are YAML files validated by a schema; invalid data fails the build. The diabetes and nut-free labels are derived from data, so they cannot be set by mistake                       |
| Search indexing in Yandex and Google                        | Every page is complete HTML with its own title and description; sitemap once the domain is known                                                                                            |
| Free or inexpensive hosting, reachable from Russia          | Output is static files that can be hosted anywhere, including Russian providers                                                                                                             |
| Approved visual concept with custom typography and drawings | Plain CSS with design tokens; no component library to fight                                                                                                                                 |
| Heavy photo and video content                               | Astro's image pipeline generates responsive AVIF/WebP at build time                                                                                                                         |
| Blog and courses likely within a year                       | A blog is one more content collection of Markdown files. If courses ever need payments or accounts, Astro can add server-rendered pages through an adapter without rewriting existing pages |

### Why not something simpler or heavier

- **Hand-written HTML**: 25+ dessert pages share templates, labels and order logic. Copying them by hand would make every price or rule change error-prone.
- **CMS or admin panel**: the client chose updates through the agent. A CMS adds cost, hosting and maintenance with no current user. It can be added later if Elena starts editing herself (see [Deferred decisions](#deferred-decisions)).
- **React, Vue or a component library**: the interactive parts are small: a dialog, filters, a mobile menu and later a carousel. Native browser features and vanilla TypeScript cover them; measured client JS is 1–1.6 KB gzipped per page.

### Costs and limits

- Building needs Node.js. Node.js 26.13.1 LTS was installed on this computer with winget on 2026-11-19.
- Every content change needs a rebuild and re-upload. That is acceptable for a catalog changed by the owner, but not for minute-by-minute stock, which is why stock stays in Telegram.
- No server-side code is possible on static hosting. Nothing in version 1 needs it.

## Technologies

Versions checked on 2026-11-19 in the npm registry and official docs. All dependencies are pinned to exact versions in `package.json`.

| Part             | Choice                                                                     | Notes                                                                                                                                                                                                                                                                                                    |
| ---------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Runtime          | Node.js 26 LTS (`.nvmrc`, `engines`)                                       | Astro 7 needs Node ≥ 22.23.4. The plan said 24, but winget offers no Node 24 package; 26 is the current LTS per nodejs.org                                                                                                                                                                               |
| Site generator   | Astro 7.4.13, static output                                                | `trailingSlash: 'never'`, directory build format                                                                                                                                                                                                                                                         |
| Language         | TypeScript 6.0.3, strict (`astro/tsconfigs/strict`)                        | TypeScript 7 exists but `@astrojs/check` supports only ^5 and ^6, and `typescript-eslint` supports below 6.1                                                                                                                                                                                             |
| Content          | Astro content collections, `glob()` loader, Zod from `astro/zod`           | One YAML file per dessert in `src/content/desserts/`                                                                                                                                                                                                                                                     |
| Styling          | Plain CSS: `src/styles/tokens.css`, `global.css`, component-scoped styles  | No Tailwind, no UI kit                                                                                                                                                                                                                                                                                   |
| Client-side code | Vanilla TypeScript in `src/scripts/` and component `<script>`s             | Dialog, filters, mobile menu, click-to-load map                                                                                                                                                                                                                                                          |
| Images           | `astro:assets` `<Picture>` with AVIF/WebP and responsive widths            | Pass wrapper classes through `pictureAttributes`: `class` goes to the inner `<img>`, so grid placement must target the `<picture>`                                                                                                                                                                       |
| Fonts            | Astro built-in Fonts API with the Fontsource provider (`astro.config.mjs`) | Playfair Display 500/600 (headings), Roboto 400/500 (body and interface, normal and italic), Great Vibes 400 (signature); Latin and Cyrillic subsets. Files are downloaded at build time and served from the site itself, so visitors make no requests to Google. Not listed as experimental in the docs |
| Sitemap          | `@astrojs/sitemap` 3.7.6, enabled only when `SITE_URL` is set              | The domain is an open question; canonical URLs also need `SITE_URL`                                                                                                                                                                                                                                      |

Testing tools are listed in [Testing](#testing).

## Code organization

```
src/
  content.config.ts        # dessert collection: dessert-schema + photos (Astro image())
  content/desserts/*.yaml  # one file per dessert
  data/
    site.ts                # contacts, messenger and channel links, order conditions, seasonal banner switch
    taxonomy.ts            # categories, labels, sweeteners, allergens: the single source of names and rules
    process.ts             # the "От сада до десерта" steps, shared by the home page and About
  lib/
    dessert-schema.ts      # Zod schema without images (unit-tested with fixtures)
    dessert-rules.ts       # derived labels, price and ruble formatting
    order-message.ts       # request text and Telegram URL
    menu-filter.ts         # filter state, URL serialization, matching
    catalog.ts             # reads the collection, adds derived fields, sorting, grouping, related desserts
  components/              # Header, Footer, OrderButton, MessengerDialog, DessertCard, LabelChips, HowToOrderShort, ContactsBlock, Icon (+ icon-paths), GarlandDivider
                           # Icon note: the rendered <svg> carries Icon.astro's own scope attribute,
                           # so parent styles must target it with :global() (e.g. `.facts :global(svg)`);
                           # plain `.facts svg` or `.some-icon` selectors silently match nothing.
  layouts/BaseLayout.astro # <head>, SEO tags, fonts, header, footer, dialog, seasonal banner
  pages/
    index.astro            # home: blocks 1–7, 9–11 of the structure document
    about.astro            # About: Elena, history, principles, process, ingredients, experience, CTA
    menu/index.astro       # filters, cards by category, occasion cake block
    menu/[slug].astro      # dessert page
    order.astro            # how to order
    reviews.astro          # anonymized client review screenshots (masonry grid)
  scripts/                 # order-dialog.ts, menu-filters.ts, scroll-reveal.ts
  styles/                  # tokens.css, global.css
  assets/                  # dessert photos plus Elena's photos (processed at build)
  assets/desserts/         # dessert photos (processed at build)
  assets/reviews/          # blurred review screenshots (processed at build)
public/                    # favicon.svg (placeholder), robots.txt
tests/
  unit/                    # Vitest
  e2e/                     # Playwright + axe
```

_Planned_: home block 8 «Отзывы» (reviews carousel teaser on the home page, linking to /reviews) — the screenshots are ready, the block itself is not built yet; `privacy.astro` (only if analytics is enabled); video embeds.

### Reviews page

`/reviews` (implemented 2026-12-01): a masonry grid of client review screenshots. Rules per `docs/REQUIREMENTS.md`, content rules: screenshots only, raw-dessert reviews only, no comments from fellow confectioners, newest first where the date is visible. Names, avatars and people's photos are blurred before publishing (client-side blur by the developer, 2026-12-01); screenshots with faces of children, non-dessert products (bread crisps, sauce, oil), duplicates and UI noise (keyboard, taxi map) are excluded. Source originals: `Отзывы\` in the client's archive; processed copies: `Отзывы\без имён\`; published copies: `src/assets/reviews/review-01…13.jpg`.

### Responsibilities

- **Content files** hold facts about desserts only. They contain no markup and no derived labels, and they record the source posts and whether Elena confirmed the data (`source.confirmedByOwner`).
- **`taxonomy.ts`** is the only place where label, category, sweetener and allergen names are defined.
- **`lib/`** holds business rules as plain functions independent of the UI:
  - **"можно при диабете" is derived**: shown only if every sweetener is allulose or stevia. It cannot be stored in content files; the schema rejects it.
  - **"Без орехов" is derived**: no tree nuts and no peanuts in the allergens. Coconut is not a nut, per Elena's own note.
  - Request text and Telegram URL.
  - Filter matching and URL state.
- **Components** render. They contain no business rules and no hard-coded contacts.
- **`site.ts`** holds every contact, link and condition that appears in more than one place: price per kg, lead time, storage periods, address.

## Key behaviours

### Messenger dialog (implemented)

- One `<dialog>` in the base layout. Every `[data-order]` button opens it with its context: dessert name and order weight, the special-occasion text, or the general text.
- **Telegram**: `https://t.me/<username>?text=<encoded text>`, documented by Telegram for public username links (core.telegram.org/api/links, checked 2026-11-17). The URL is tested automatically. Opening it on real phone and desktop Telegram clients is **not verified yet**.
- **VK and MAX**: the dialog lists messengers whose chat link is set in `site.ts` (Telegram and MAX personal chat; MAX links updated by the owner on 2026-12-18 — group for channels, personal for chat). The VK chat link is still open, so VK is not shown in the dialog yet. For non-Telegram messengers the text is copied with the Clipboard API, with a visible confirmation, and stays visible for manual copying.
- Without JavaScript, order buttons are links to `/#contacts`, which lists the messenger links.

### Menu filters (implemented)

- All published desserts are rendered into `/menu` as static HTML, grouped by category. Labels are data attributes.
- `src/scripts/menu-filters.ts` hides non-matching cards and empty groups, shows the empty-state message, and keeps the state in the URL: `?category=bento&for=nutFree,diabetes`.
- Without JavaScript, all desserts are visible.

### "Available now" (implemented)

Static text and a Telegram channel link on the home page. No stock data in the repository.

### Third-party embeds

- **Yandex map** (implemented): loads only after a click on "Показать карту"; "Построить маршрут" links to Yandex Maps. The iframe uses the Yandex map widget URL `yandex.ru/map-widget/v1/?text=…`. **Not verified** against official documentation or terms. Replace it with the Map Constructor embed code before launch, and check the terms.

### Video

- **Dessert gallery videos** (implemented, owner instruction of 2026-11-30): self-hosted MP4 files
  in `public/video/<slug>.mp4`, linked from the dessert's `video` field. The gallery strip under the
  main photo shows thumbnails sized ¼ of the main photo (always two photo thumbnails in a row; the
  third cell is the video when the dessert has one). Clicking any cell swaps it with the main
  photo: the clicked photo becomes main and the strip shows the next photos in rotation, while the
  clicked video moves into the main slot (the file starts downloading only on this click, then
  plays with controls); the previously main photo returns to the strip. Clicking a photo while the
  video is main swaps back and pauses the video. The loaded `<video>` element is kept and moved
  between the slots, so it does not re-download. Without JavaScript the main photo, all thumbnails
  and the video cell stay visible but do not swap. Sources: the owner's local archive of the
  Telegram channel photos/videos, matched to catalog desserts visually. Files are not re-compressed
  (no ffmpeg on the dev machine), ~3–9 MB each.
- **Rutube video** (implemented, owner instruction of 2026-11-29): the GTRK «Краснодар» segment on
  About, the same click-to-load approach.
- _Deferred_: short muted MP4 loops with generated poster frames (`preload="none"`) — requires a
  video encoder; revisit before launch if the videos feel heavy.

## Hosting and deployment (conditional)

The client accepted "free or inexpensive static hosting chosen with availability from Russia in mind; the provider stays conditional until confirmed". The output in `dist/` is plain static files, so the choice can be made at launch without changing the code.

| Option                                                                | Status                                                                                                                                                                                                                                                                                |
| --------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Yandex Cloud Object Storage static hosting**: recommended candidate | Official docs (checked 2026-11-17): supports static sites with own domain and HTTPS; no server-side code. Pay-as-you-go; **exact cost not verified**                                                                                                                                  |
| Russian shared hosting with file upload                               | Works for static files; usually a fixed monthly fee; provider not chosen                                                                                                                                                                                                              |
| Foreign free hosts (GitHub Pages, Cloudflare Pages, Netlify)          | Free. Cloudflare Pages **verified from the owner's Krasnodar ISP on 2026-12-03: unreachable** — TLS to the edge IPs times out and quick-tunnel streams are killed within ~30 s. Not suitable as primary for a Krasnodar audience; usable as a demo link for viewers on other networks |

### Demo deployment (in use since 2026-12-03)

For regular demos the owner created a free Cloudflare account and the build is deployed to **Cloudflare Pages**: project `live-sweets`, permanent URL <https://live-sweets.pages.dev>. This is a demo/staging address, not the confirmed production hosting (see the table above).

Deploy after changes (build first):

```bash
export CLOUDFLARE_EMAIL=<account email>
export CLOUDFLARE_API_KEY=<Global API Key from the Cloudflare dashboard>
npx wrangler pages deploy dist --project-name=live-sweets --branch=main
```

The key is a secret: it is not stored in the repository and is entered per session. It can be revoked on the dashboard's API tokens page. wrangler runs through `npx`; it is not a project dependency.

Deployment for version 1 production: `SITE_URL=<domain> npm run build`, then upload `dist/`. Automating it is decided together with the hosting provider.

The Git remote exists since 2026-12-13 (owner instruction): `origin` = https://github.com/Taifeng13/live-sweets.git. The local `main` is pushed to origin after every commit; deployment automation through the remote is not configured. Authentication uses the machine's Git Credential Manager; no tokens are stored in the repository.

## Performance targets

Measured with Lighthouse in mobile mode and checked on a real phone before launch:

- Largest Contentful Paint ≤ 2.5 s on the home page, menu and a dessert page.
- Cumulative Layout Shift ≤ 0.1: every image and embed has fixed dimensions or an aspect ratio.
- Client JavaScript ≤ 30 KB gzipped per page, excluding opt-in third-party embeds.
- First-screen image ≤ 250 KB in AVIF at the largest served size; other images lazy-loaded.
- Only the font weights and styles actually used are loaded, with the Cyrillic subset.

Measured on 2026-11-19 (stage 1 build):

- inline client JS: 1.1 KB gzipped on home, 1.6 KB on menu, 1.0 KB on a dessert page;
- first-screen AVIF images: at most 21 KB each. The dessert sources are 600×800 Telegram copies, so this will grow with original photos; the Elena's photo on the home and About pages is a 2400 px AI-extended original and produces larger AVIFs. Recheck the LCP target before launch.

Lighthouse and real-phone checks: **not run yet**.

## Testing

Rules for writing, running and maintaining tests are in `AGENTS.md`, section 6. Commands are in `README.md`.

### Tools (set up 2026-11-19)

| Purpose                  | Tool                                                                                            |
| ------------------------ | ----------------------------------------------------------------------------------------------- |
| Formatting               | Prettier 3.10.1 with `prettier-plugin-astro`                                                    |
| Type and template checks | `astro check` (`@astrojs/check` 0.9.12)                                                         |
| Common mistakes          | ESLint 10 with `typescript-eslint` and `eslint-plugin-astro`                                    |
| Unit tests               | Vitest 5.1.1 through Astro's `getViteConfig` (works with `astro/zod`)                           |
| Content data validation  | Collection schema (build fails on invalid data) plus unit tests with fixtures and real files    |
| Browser scenarios        | Playwright 1.65.1 against `astro preview` of the production build; desktop and Pixel 7 projects |
| Automated accessibility  | `@axe-core/playwright` 4.14.0, WCAG 2 A/AA tags                                                 |

Note: Astro 7 allows only one `astro preview` per project. Stop any other preview server before running the browser tests, otherwise Playwright's web server fails to start.

### Coverage of the priority scenarios

| #   | Scenario                                                                                                        | Status                                                                                                                                    |
| --- | --------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Ordering via messenger: dialog, dessert/occasion/general text, Telegram URL, keyboard and focus, no-JS fallback | `tests/e2e/order.spec.ts`. VK/MAX clipboard path: not testable until the links exist. Real Telegram apps: manual check pending            |
| 2   | Request text and messenger URLs                                                                                 | `tests/unit/order-message.test.ts`                                                                                                        |
| 3   | Dessert data validation, including the diabetes rule                                                            | `tests/unit/dessert-schema.test.ts` (fixtures and every catalog file), `tests/unit/dessert-rules.test.ts`                                 |
| 4   | Menu filters, URL state, empty result, no-JS                                                                    | `tests/unit/menu-filter.test.ts`, `tests/e2e/menu.spec.ts`                                                                                |
| 5   | Dessert pages: composition, labels, storage exception, related desserts, draft notice                           | `tests/e2e/pages.spec.ts`                                                                                                                 |
| 6   | Agreed values: price per kg, 2017, Krasnodar-only delivery, no "В наличии" label/filter, Telegram link          | `tests/e2e/pages.spec.ts`, `tests/e2e/menu.spec.ts`                                                                                       |
| 7   | SEO: title, description, no Metrica                                                                             | `tests/e2e/pages.spec.ts`. Sitemap: not tested (needs `SITE_URL`)                                                                         |
| 8   | Third-party embeds and dessert videos load only on click                                                        | `tests/e2e/pages.spec.ts` (map, Rutube video, dessert gallery mp4). Embed failure path: not yet                                           |
| 9   | Accessibility: axe on home, menu, dessert page, order, about, open dialog                                       | `tests/e2e/a11y.spec.ts` (waits for reveal animations to finish). Manual check at 360 px and desktop: done with screenshots on 2026-11-19 |
| 10  | Home page blocks and About page render with agreed copy, links and SEO                                          | `tests/e2e/pages.spec.ts`                                                                                                                 |
| 11  | Before release: full suite, real-phone walk-through, Lighthouse                                                 | Not run                                                                                                                                   |

Access rights: not applicable in version 1 (no accounts or forms).

## Deferred decisions

| Decision                    | Trigger                   | Notes                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| --------------------------- | ------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Reviews carousel            | Screenshots are prepared  | Home block 8. The screenshots in the owner's folder are raw: surnames and avatars are visible and some are not about raw desserts. They need selection and redaction first (open question 9 in docs/REQUIREMENTS.md)                                                                                                                                                                                                                           |
| Blog with recipes           | Client starts the blog    | Add a `blog` content collection (Markdown) and pages. Elena writes the posts herself (client decision of 2026-11-23), so consider a Git-based editor (e.g. Decap CMS, Keystatic, Sveltia CMS): not evaluated or verified yet                                                                                                                                                                                                                   |
| Courses                     | Client starts the courses | Client decision (2026-11-23): payment directly on the site, no student accounts. A hosted payment page or payment link of a Russian payment service keeps the site static; automatic delivery of course materials after payment needs a payment notification handler (a server function or Astro adapter). Requires the registered self-employed status and a new architecture review. Payment service and content delivery are not chosen yet |
| Hosting provider and domain | Client confirms           | See table above                                                                                                                                                                                                                                                                                                                                                                                                                                |
| Analytics                   | Client decides on Metrica | Adds `/privacy` and a cookie notice                                                                                                                                                                                                                                                                                                                                                                                                            |
| Deploy automation           | Hosting chosen            |                                                                                                                                                                                                                                                                                                                                                                                                                                                |
