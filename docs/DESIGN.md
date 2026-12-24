# Design — Live Sweets website

Status: **visual concept approved** by the client on 2026-11-17: Concept 1, «Скатерть и чайник» ("Tablecloth and teapot"). Not implemented yet.

## Source of truth

Visual decisions are made from these materials. This file only extracts rules that help implementation; it does not replace them. Paths are relative to `C:\Users\Leonid\Documents\Raw кондитерская\`.

| Material                                                | Path                                                                                                   | Role                                                                                                |
| ------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------- |
| Approved mockup (home page first screen, desktop)       | `Концепции\GPT\1.png`                                                                                  | **Reference for look and feel**                                                                     |
| Concept 1 description                                   | `Новый проект - промпты\Концепция 1.docx` (same text in `Live Sweets — три визуальные концепции.docx`) | Tokens, typography, shapes, motion, photo treatment                                                 |
| Other images in `Концепции\GPT\` and `Концепции\Qwen1\` | —                                                                                                      | **Not reference.** The Qwen images also contain outdated content (blog, "delivery across the city") |

The mockup is AI-generated. Its photo, drawings and wordmark illustrate the style only:

- Real photos of Elena's desserts replace the photo.
- The logo is **not approved**. The header uses a neutral placeholder: the text "Live Sweets" set in the heading font, with space reserved for a horizontal mark and a separate icon.
- Copy and navigation come from `docs/REQUIREMENTS.md` and the structure document, not from the mockup.

Pages and states not covered by the mockup (menu, dessert page, dialog, mobile layouts) are built from the concept rules below. Show them to the client as working pages for review. Do not invent a new style for them.

## Concept in one line

A light, daytime home cookbook on a linen tablecloth: serif typography, lots of warm white, pen drawings of the same objects that appear in Elena's photos (clay teapot, tea bowl, strawberry and fig leaves, lace).

## Tokens

Store these once in `src/styles/tokens.css` and use them everywhere.

### Colors

| Token                     | HEX       | Use                                                                                                                                               |
| ------------------------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--color-bg`              | `#FBF7F1` | Main background ("tablecloth")                                                                                                                    |
| `--color-surface`         | `#F1E8DC` | Linen beige: cards, block backgrounds                                                                                                             |
| `--color-surface-strong`  | `#D8BA8E` | Bamboo: narrow strips, photo group backgrounds, footer                                                                                            |
| `--color-line`            | `#E2D3BF` | Borders, dividers                                                                                                                                 |
| `--color-text`            | `#3B2A20` | Main text, dark coffee                                                                                                                            |
| `--color-text-muted`      | `#6F5B4C` | Ingredients, captions                                                                                                                             |
| `--color-accent`          | `#A65A33` | Terracotta: "Заказать", active filter. Only on actions, usually one or two per screen                                                             |
| `--color-accent-2`        | `#A9B48F` | Soft dietary chip fill and border («Без орехов», «Можно при диабете»), list dots, drawn leaves                                                    |
| `--color-accent-2-strong` | `#77815D` | Darker sage for sage text/icons on light backgrounds (AA); «От сада до десерта» icon and step numbers                                             |
| `--color-highlight`       | `#E8C26A` | Soft yellow, with dark text. The concept used it for the "В наличии" label, which is removed in v1. Reuse for the seasonal banner only if it fits |

Text links: terracotta (`--color-accent`) on the main background passes AA, but on linen beige (`--color-surface`) it is only 4.19:1. Links on surfaces therefore use `--color-text` with an underline. Found by the automated accessibility check, 2026-11-19.

Proportions: white and linen about 85% of the area, bamboo at most 5–7%. Pink and raspberry stay in photos only; the interface does not use them. Contrast values calculated in the concept: main text on background ≈ 12.8:1; white on accent button ≈ 5.1:1; muted text on beige ≈ 5.3:1. Re-check any new color pair against WCAG AA.

### Typography

| Role                              | Font             | Settings                                                                    |
| --------------------------------- | ---------------- | --------------------------------------------------------------------------- |
| Headings                          | Playfair Display | 500–600; italic on one or two words; 44–64 px on desktop; line height 110 % |
| Body and interface                | Roboto           | 400/500; 17–18 px; line height 120 %                                        |
| Signature "С любовью, Елена" only | Great Vibes      | Never for headings or labels                                                |
| Small overlines                   | Roboto           | Uppercase, letter spacing +6%                                               |

Raleway from the client's original wish list is **not used**: the approved concept drops it because of old-style figures in prices. Check Playfair italics on Russian text during implementation. Body and interface font changed from Lora to Roboto, body line height from 1.6 to 120 % and heading line height to 110 % by the owner's instruction of 2026-12-01.

Non-breaking spaces (typographer) belong to prose paragraphs only. Short UI labels that must wrap inside narrow cards (raw-fact card titles, chip labels, button labels) keep regular spaces, otherwise they overflow instead of wrapping (found 2026-12-07: «Без яиц и молочного» became one unbreakable string and broke the mobile layout).

### Shapes, depth, spacing

- Radius: cards and photos 14–16 px; buttons 10–12 px; chips and labels fully rounded; dialog 20 px.
- Borders: cards and framed boxes use 2 px `--color-line` (`--border-strong`, owner request of 2026-12-06); hairlines (header, footer, timeline rows, facts strip) stay 1 px `--color-line` (`--border`).
- Shadows: soft and warm, only on hover and on the dialog.
- Linen texture on linen surfaces at 3–5% opacity. Wood appears as the bamboo color only, not as a photo texture.
- Section spacing 96–128 px on desktop; the footer sits at half that distance (`--space-section / 2`, 32–64 px) from the content above it (owner adjustment of 2026-12-11). Catalog: three large cards per row on desktop, photo 4:5.
- Hierarchy comes from heading scale and white space; color marks actions only. Ingredient labels are small calm chips.

### Graphics and motion

- Pen drawings: monoline 1.25–1.5 px, coffee or sage color, botanical sketch detail. Subjects: clay teapot with bowl, strawberry and fig leaves, ivy, lace edge. The "without sugar/flour/…" icons use the same manner. **The drawings must be made; none exist yet.** Until then, use simple placeholders and do not commit to final artwork.
- Section dividers: drawn sprig or strawberry leaf.
- Motion: fade-in with 8–12 px rise, 300–400 ms. The divider sprig draws once on scroll. Nothing else. Respect `prefers-reduced-motion`.

### Photos

- Warm white balance shift so grey-white walls read warm-light. Moderate saturation, so raspberry tones do not dominate.
- Crops 4:5 and 1:1, dessert centered. Keep the bamboo board at the bottom of the frame.
- Wide photos are AI-extended per `docs/REQUIREMENTS.md`, "Media". The home first screen uses a single owner-provided horizontal photo instead of a composition (see Implementation notes).

## Implementation notes

- Tokens are implemented in `src/styles/tokens.css`. Fonts are loaded through Astro's Fonts API: Playfair Display, Roboto, Great Vibes.
- Header logo: text placeholder "Live Sweets" in the heading font. Favicon: a terracotta "LS" placeholder.
- Home first screen: a single horizontal photo (`src/assets/hero-main.png`, the owner's «Заглавное фото-6.png», 1024×768, of 2026-12-09; replaces «Заглавное фото-2») on the right, no frame or background pad. Its right edge aligns with the content column, not the screen edge (owner request of 2026-12-06; replaces the earlier bleed per reference `Концепции/GPT/1.png`). The h1 is nudged 0.045 em left for optical alignment with the overline and lead (owner request of 2026-12-06). Same nudge (`margin-left: -0.045em` via `.optical-t`) applies to every h1–h3 heading starting with «Т» — dessert h1 on `[slug].astro`, category h2 on `/menu`, category and «Торт на праздник» h3 on home, and `DessertCard` titles — set in scoped styles so component `margin` shorthands do not override it, and on the whole block so split word masks stay intact (owner request of 2026-12-17).
- Home block «Знакомьтесь, Елена» and the About page first screen use the AI-extended horizontal photo of Elena at the table (`src/assets/elena-wide.jpg`, 2400×1355). On About it renders uncropped at its full 16:9 frame (the earlier `max-height: 30rem` crop was removed on 2026-12-11 so the table, cups and vase match the home page). The About history uses the tea ceremony photo (604×403).
- Reading measure: prose containers use `.narrow` (44rem in `global.css`). Body copy wraps with `text-wrap: pretty` and uses `--leading-body` (120 %); headings use 110 %.
- Browser surfaces are themed from the palette: text selection is terracotta (`::selection`), scrollbars use bamboo-on-tablecloth colors.
- The home block «От сада до десерта» has no garden photo yet; it is a plain section on the background, without a photo background.
- Icons (owner-approved 2026-12-05): [Phosphor](https://phosphoricons.com) regular weight, inline SVG via `src/components/Icon.astro` (path data in `icon-paths.ts`, MIT license, no runtime dependency). Icons are decorative (`aria-hidden`), sized 18–32 px, colored `var(--color-accent)` (accent), `var(--color-accent-2-strong)` (sage: garden, seasonal, storage) or `var(--color-text-muted)` (FAQ carets). Used in: home facts strip, «Что такое raw-десерт» cards, occasion cards, «В наличии сейчас» heading, FAQ disclosure carets, map placeholder, dessert storage heading and gallery play button, reviews heading, header mobile menu toggle (`list` / `x` at 22 px in `--color-text`, added 2026-12-09). Process steps keep their numbers instead of icons — the sequence is the meaning there.
- Botanical pen illustrations (owner's set; sources in `src/assets/illustrations/`, trimmed to the ink bounding box and background-keyed to transparency): section dividers are wide garlands from the set — **№14 blossom garland (`garland-blossom.png`) and №15 vine garland (`garland-vine.png`), alternating** (replaced №12 and №13 on 2026-12-11, same alternation order). Because №14 and №15 are flatter than the old scans, their transparent PNGs carry symmetric vertical padding so each keeps the previous rendered height at the same 560 px width (125.3 px for №14, 98.9 px for №15) and the vertical air between sections is unchanged. They are rendered by `GarlandDivider.astro` at 560 px wide, centered in the content column, with hairlines in the scans' ink color (`#7D5A3B`) running from the content edge lines to the garland (hairlines hidden on phones, ≤700 px; garland centered on phones). Placement: home dividers between **all** blocks in strict 14 → 15 alternation (9 dividers, owner request of 2026-12-11); About between all six section breaks 14 → 15 → 14 → 15 → 14 → 15, with extra air (an additional quarter-section margin, ~64 px total on desktop) between the shaded «Как я готовлю» box and its neighboring garlands (owner request of 2026-12-11); Menu 14 → 15; Order 15 → 14 (swapped by the owner of 2026-12-11); Reviews 14 between the review grid and CTA; dessert page 14 before related desserts. Fig branch in «От сада до десерта» (220 px desktop, 145 px mobile, reduced from 300/190 px on 2026-12-11), centered between the text and the container edge; raspberry at «Как я пришла к десертам» on About (135 px, 84 px mobile, reduced from 180/110 px on 2026-12-11, with a 1.25 rem / 1 rem gap below the heading row); cherry blossom next to the «Как заказать десерт» heading on the order page (190 px, 116 px mobile, enlarged from 160/100 px on 2026-12-11 and placed in the same flex row as the h1 so it centers against the heading text, with the lead and button full-width below). Decorative (`alt=""`, `aria-hidden`). Remaining motifs from the set are in reserve. Linen texture and the draw-on animation are **not implemented yet** (the art is raster, not stroke SVG).
- Sage accents (owner-approved 2026-12-09; replaces the removed «Готово сегодня» badge): green marks nature / dietary suitability / freshness, while terracotta marks actions only. Applied to: step numbers in both process lists («От сада до десерта» and «Как заказать»); dietary label chips (`LabelChips.astro`: soft 32 % sage fill + sage hairline, dark `--color-text` for WCAG AA); the «Сезонное» category (small sage leaf icon in the home category card title and in the menu group heading); and the snowflake icon of «Как хранить» on the dessert page. Heading icons carry a 0.16 em optical lift to sit on the heading text's visual center. Sage never marks buttons or links.
- Seasonal promo banner (owner graphic «Баннер-5.png» → `src/assets/seasonal-banner.jpg`): a full-width rounded image-link on the home page after «Когда мои десерты особенно кстати», leading to the seasonal menu filter (`/menu?category=seasonal`). Decorative text is baked into the image; the link carries an accessible label. Owner request of 2026-12-13.
- All four approved seasonal banners are stored in `src/assets/`: `seasonal-banner.jpg` (winter, on the site now), `seasonal-banner-spring.jpg` (from «Весна-2.png», 1672×941), `seasonal-banner-summer.jpg` (from «Лето-2.png», 2048×1152) and `seasonal-banner-autumn.jpg` (from «Осень-7.png», 2048×1152) — the latest (highest-numbered) owner versions of 2026-12-24, compressed to ~190–400 KB JPG. Switching seasons is a one-line import change in `src/pages/index.astro`; unused banners are not built into the site. The "Заказать"-looking button on the banners is part of the picture; the whole banner is one link.
- Home block «Что такое raw-десерт» uses the seasonal photo of «Шоколадная ёлочка» (`src/assets/desserts/shokoladnaya-elochka-1.jpg`, owner's Telegram photo) instead of the Pancho cut, from 2026-12-13.
- Floating mobile order button: **removed** (owner decision of 2026-12-06); ordering entry points remain the header button, hero buttons and section CTAs.
- Home facts strip (owner layout of 2026-12-06, left-aligned per owner request of 2026-12-07): on desktop and tablet the icon+label pairs form one flex row with a single fixed 2.5 rem gap between pairs, starting at the left content line and wrapping when the width runs out; on phones (≤700 px) it stays a 2×2 grid with left-aligned lines.
- Motion (owner spec of 2026-12-06, `src/scripts/scroll-reveal.ts`): content blocks fade in with `blur(5px) → 0` over 1000 ms, `cubic-bezier(0.165, 0.84, 0.44, 1)`, no translation; h1/h2 are split into characters inside overflow-hidden word masks (spaces and no-break spaces preserved) and rise `translateY(100%) → 0` with blur, 1600 ms, `cubic-bezier(0.19, 1, 0.22, 1)`, 50 ms per character restarting in each word, words starting together. One-time trigger at 25% visibility (tall blocks: top at 80% of the viewport), elements in the initial viewport animate on load, measurement waits for fonts, nothing re-hides on scroll back. Headings keep an `aria-label` with the full text and their parents never get the blur. With `prefers-reduced-motion` or without JavaScript everything is visible at once. This replaces the earlier load-time `.reveal` fade.
- «Здравствуйте, я Елена» (home): on desktop and tablet the photo stretches to the height of the text column beside it; the right column holds the text up to «…для моих тортов»; below them the facts list sits left and the «Хочу…» quote with the «Моя история» link sits right (owner layout of 2026-12-06; the two-column layout holds from 701 px up). The «Четыре шага» cards use a 2×2 grid on tablet widths.
- Mobile layouts, the menu, the dessert page, the home page blocks and the dialog were built from these rules and need the client's review.

## Open design items

- Logo: not approved; placeholder in use.
- Pen illustrations: first botanical set placed (see Implementation notes); linen texture and draw-on animation not produced. UI icons: Phosphor (see Implementation notes).
- Garden photo for the home block «От сада до десерта» and wide photos for other blocks: pending; the block ships without a photo background.
- Mobile layouts, menu, dessert page, home blocks and dialog: built from these rules, then reviewed by the client.
