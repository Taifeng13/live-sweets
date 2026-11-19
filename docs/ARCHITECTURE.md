# Architecture — Live Sweets website

Status: **planned**. No code, dependencies or configuration exist yet. Everything below describes the intended setup; update each section to "implemented" only once it really is.
Last updated: 2026-11-19.

Requirements live in `docs/REQUIREMENTS.md`. Visual rules live in `docs/DESIGN.md`.

## Summary of the decision

A **static website built with Astro**. Content is stored in files in this repository, and the build produces plain HTML, CSS, a small amount of JavaScript and optimized images. No server, database, CMS, UI framework or component library.

### Why this fits the confirmed requirements

| Requirement | How the stack meets it |
| --- | --- |
| Catalog with ordering via messenger, no cart or payment | Nothing needs a server: every page can be generated in advance |
| Content updated by the project owner through the agent | Desserts are data files validated by a schema. A missing price, or a diabetes label on a date-sweetened dessert, fails the build instead of reaching the site |
| Search indexing in Yandex and Google | Every page is complete HTML with its own title, description and sitemap entry |
| Free or inexpensive hosting, reachable from Russia | Output is static files that can be hosted anywhere, including Russian providers |
| Approved visual concept with custom typography and drawings | Plain CSS with design tokens; no component library to fight |
| Heavy photo and video content | Astro's image pipeline generates responsive AVIF/WebP at build time |
| Blog and courses likely within a year | A blog is one more content collection of Markdown files. If courses ever need payments or accounts, Astro can add server-rendered pages through an adapter without rewriting existing pages |

### Why not something simpler or heavier

- **Hand-written HTML**: about 30+ dessert pages share templates, labels and order logic. Copying them by hand would make every price or rule change error-prone.
- **CMS or admin panel**: the client chose updates through the agent. A CMS adds cost, hosting and maintenance with no current user. It can be added later if Elena starts editing herself (see [Deferred decisions](#deferred-decisions)).
- **React, Vue or a component library**: the interactive parts are small: a dialog, filters, a mobile menu and a carousel. Native browser features and vanilla TypeScript cover them.

### Costs and limits

- Building the site requires Node.js on the machine that builds it. **Node.js is not installed on this computer yet** (checked 2026-11-17); installing it is part of the first coding task, not of preparation.
- Every content change needs a rebuild and re-upload. That is acceptable for a catalog changed by the owner, but not for minute-by-minute stock, which is why stock stays in Telegram.
- No server-side code is possible on static hosting. Nothing in version 1 needs it.

## Technologies

Versions were checked on 2026-11-17 in the official npm registry, Node.js and Astro docs.

| Part | Choice | Notes |
| --- | --- | --- |
| Runtime for building | Node.js 24 LTS | Astro 7.4.12 requires Node ≥ 22.23.4; Node 22, 24 and 26 are all listed as LTS. 24 is a conservative middle choice; pin it in `.nvmrc` and `engines` |
| Site generator | Astro 7.x, static output | Latest version checked: 7.4.12 |
| Language | TypeScript, strict mode | Data schemas and order logic are typed |
| Content | Astro content collections with Zod schemas (`astro/zod`) | `glob()` loader for one YAML file per dessert |
| Styling | Plain CSS: global tokens file plus component-scoped styles | No Tailwind, no UI kit |
| Client-side code | Vanilla TypeScript modules | Only for the dialog, filters, mobile menu, carousel and clipboard |
| Images | `astro:assets` (`<Picture>`) with AVIF/WebP and responsive sizes | Originals live in `src/assets/` |
| Fonts | Self-hosted Playfair Display, Lora, Great Vibes with Cyrillic subsets | Mechanism (Astro's built-in fonts support or Fontsource packages) to be chosen at setup; **not verified yet**. Self-hosting avoids requests to Google |
| Sitemap | `@astrojs/sitemap` | Plus `robots.txt` |

Checking and testing tools are listed in [Testing (planned)](#testing-planned).

## Planned code organization

```
src/
  content.config.ts        # collection definitions and Zod schemas
  content/
    desserts/<slug>.yaml   # one file per dessert
  data/
    site.ts                # contacts, address, messenger and channel links, order conditions, seasonal banner switch
    taxonomy.ts            # categories, labels, sweeteners, allergens: the single source of names and rules
  lib/
    order-message.ts       # builds the request text and messenger URLs (pure functions, to be unit-tested)
    dessert-rules.ts       # derived rules, e.g. whether "можно при диабете" is allowed
  components/              # Header, Footer, OrderButton, MessengerDialog, DessertCard, LabelChip, HowToOrderShort, SeasonalBanner, Reviews, MapEmbed, VideoEmbed, ...
  layouts/
    BaseLayout.astro       # <head>, SEO tags, header, footer, dialog, floating mobile order button
  pages/
    index.astro
    menu/index.astro
    menu/[slug].astro
    about.astro
    order.astro
    privacy.astro          # only if analytics is enabled
  scripts/                 # client-side TypeScript: dialog, filters, menu, carousel
  styles/
    tokens.css             # design tokens from docs/DESIGN.md
    global.css
  assets/                  # photos, review screenshots, drawings (processed at build)
public/                    # favicon, robots.txt, video files
```

### Responsibilities

- **Content files** hold facts about desserts only: no markup, no derived labels.
- **`taxonomy.ts`** is the only place where label names, sweeteners and allergens are defined. Cards, dessert pages and filters read from it, so a label is renamed in one place.
- **`lib/`** holds business rules as plain functions independent of the UI:
  - "можно при диабете" is valid only if every sweetener is allulose or stevia. The schema rejects the label otherwise.
  - The request text format.
  - Messenger URL building.
- **Components** render. They do not contain business rules or hard-coded contacts.
- **`site.ts`** holds every contact, link and condition that appears in more than one place: prices per kg, lead time, storage periods, address.

## Key behaviours

### Messenger dialog

- One `<dialog>` element in the base layout. Every order button opens it and passes the context: dessert name and weight, or the special-occasion text.
- **Telegram**: `https://t.me/<username>?text=<url-encoded text>`. The `text` parameter is documented by Telegram for public username links ("pre-enter into the text input bar"; checked 2026-11-17 at core.telegram.org/api/links). Behaviour on desktop, mobile and web clients must be verified in a browser during implementation.
- **VK and MAX**: no documented pre-fill parameter was found; not verified. The text is copied with the Clipboard API, a visible confirmation is shown, then the chat opens. If copying fails, show the text for manual copying.
- Without JavaScript, order buttons are plain links to the contacts block on the home page (`/#contacts`), which holds the three messenger links. Ordering never depends on the script.

### Menu filters

- All published desserts are rendered into `/menu` as static HTML. Labels and allergens are stored as data attributes.
- A small script hides cards that do not match and keeps the filter state in the URL query, e.g. `/menu?category=bento&for=fasting`. This lets the home page "When my desserts fit" cards link to pre-filtered views, and lets a filtered view be shared.
- Without JavaScript, all desserts are visible, grouped by category.

### "Available now"

Static text and a Telegram channel link, per `docs/REQUIREMENTS.md`. No stock data in the repository.

### Third-party embeds

- **Yandex map**: built with the Yandex Map Constructor, which is free and embedded with generated code. Its terms were not read in full; check them before launch. The map loads only after the user clicks a placeholder; next to it is a "Построить маршрут" link to Yandex Maps. This keeps the page fast and avoids third-party requests without user action.
- **Rutube video**: same click-to-load approach.
- **Yandex Metrica**: not installed until the client decides. If enabled, it is added in the base layout together with `/privacy` and a cookie notice.

### Video

Short self-hosted MP4 loops (H.264, muted, no autoplay sound), compressed, with a poster image and `preload="none"` except where a video is the first-screen content. Rutube for the long TV segment.

## Hosting and deployment (conditional)

The client accepted "free or inexpensive static hosting chosen with availability from Russia in mind; the provider stays conditional until confirmed". Because the output is plain static files, the choice can be made at launch without changing the code.

| Option | Status |
| --- | --- |
| **Yandex Cloud Object Storage static hosting**: recommended candidate | Official docs (checked 2026-11-17): supports static sites with own domain and HTTPS; no server-side code. Pay-as-you-go; **exact cost not verified** |
| Russian shared hosting with file upload | Works for static files; usually a fixed monthly fee; provider not chosen |
| Foreign free hosts (GitHub Pages, Cloudflare Pages, Netlify) | Free, but **reliable availability from Russia not verified**; not recommended as primary for a Krasnodar audience |

Deployment for version 1: a manual build, then upload of the `dist/` folder. Automating it, such as a deploy on push, is decided together with the hosting provider and Git remote. No accounts or services are created during preparation.

## Performance targets

Measured with Lighthouse in mobile mode and checked on a real phone before launch:

- Largest Contentful Paint ≤ 2.5 s on the home page, menu and a dessert page.
- Cumulative Layout Shift ≤ 0.1: every image and embed has fixed dimensions or an aspect ratio.
- Client JavaScript ≤ 30 KB gzipped per page, excluding opt-in third-party embeds.
- First-screen image ≤ 250 KB in AVIF at the largest served size; other images lazy-loaded.
- Only the font weights and styles actually used are loaded, with the Cyrillic subset.

## Testing (planned)

Status: **planned. No tests, test tools or configuration exist.** Rules for writing, running and maintaining tests are in `AGENTS.md`, section 6. This section holds the tools and the priority scenarios.

### Tools

Set up together with the first code that needs them:

| Purpose | Tool |
| --- | --- |
| Formatting | Prettier with the Astro plugin |
| Type and template checks | `astro check` |
| Common mistakes | ESLint with the Astro plugin |
| Content data validation | Astro content collection schemas: the production build fails on invalid data |
| Browser scenarios | Playwright, run against the production build |
| Automated accessibility | axe, run inside the Playwright scenarios |

The unit test runner for pure functions in `src/lib/` is chosen at setup, preferring what the stack already provides (Vitest is the usual choice with Astro's Vite; not verified for Astro 7 yet). Exact versions and commands are recorded here and in `README.md` once verified.

### Priority scenarios

Derived from `docs/REQUIREMENTS.md`. None of these tests exist yet.

1. **Ordering via messenger** (critical; browser):
   - every order button opens the messenger dialog;
   - from a dessert page the request text contains the dessert name and weight, and "Обсудить торт" uses the special-occasion text;
   - Telegram opens with the encoded text;
   - VK and MAX copy the text, show the confirmation, and show the text for manual copying if the clipboard fails;
   - the dialog is keyboard-operable: focus moves into it, Esc closes it, focus returns;
   - without JavaScript, order buttons lead to the contacts block.
2. **Request text and messenger URLs** (business logic; unit): text format, URL encoding, Cyrillic and special characters, a leading "@", missing weight.
3. **Dessert data validation** (data; schema plus fixtures):
   - required fields are present;
   - categories, labels, sweeteners and allergens use known values;
   - the short description is at most 60 characters;
   - price formats are valid;
   - **"можно при диабете" is rejected unless every sweetener is allulose or stevia**, including mixed-sweetener cases;
   - invalid fixtures fail the build or the validation.
4. **Menu filters** (critical; browser):
   - category, "suitable for" and "without allergen" filters work alone and combined;
   - the state round-trips through the URL, so the home page scenario cards open the right pre-filtered view;
   - the empty result shows the defined copy and the order button;
   - without JavaScript all desserts are shown.
5. **Dessert pages and catalog rendering** (data retrieval; build output or browser):
   - a page exists for every published dessert and not for unpublished ones;
   - each page shows sweetener, allergens, labels and price per kg or per item;
   - desserts marked "do not freeze" show the storage exception;
   - related desserts are shown.
6. **Agreed content values** (business rules; build output):
   - shared values come from `site.ts` and render correctly: 4000 ₽/kg, 2–3 days, 5 days / 30 days storage, Krasnodar-only delivery, address;
   - no "В наличии" label or filter is rendered;
   - the "Available now" block links to the Telegram channel.
7. **SEO and page set** (build output):
   - each page has the title and description from the structure document;
   - the sitemap lists all public pages;
   - `/privacy` and Metrica are absent unless analytics is enabled.
8. **Third-party embeds** (failure paths and privacy; browser): no requests to Yandex Maps or Rutube before the user clicks, and the page still works if the embed fails to load.
9. **Accessibility and layout** (browser): axe checks on home, menu, a dessert page, about, order, and the open dialog. A manual visual check at 360 px and desktop widths for every interface change.
10. **Before release**: the full automated suite, an end-to-end walk through scenarios 1 and 4 on a real phone, and a Lighthouse mobile run against "Performance targets".

Access rights: not applicable in version 1 (no accounts or forms).

## Deferred decisions

| Decision | Trigger | Notes |
| --- | --- | --- |
| Blog with recipes | Client starts the blog | Add a `blog` content collection (Markdown) and pages. If Elena writes posts herself, consider a Git-based editor (e.g. Decap CMS, Keystatic, Sveltia CMS): not evaluated or verified yet |
| Courses | Client defines how they are sold | Landing pages fit the static setup. Payments or accounts need an external platform or server rendering (Astro adapter) and a new architecture review |
| Hosting provider and domain | Client confirms | See table above |
| Analytics | Client decides on Metrica | Adds `/privacy` and a cookie notice |
| Deploy automation | Hosting chosen | |
