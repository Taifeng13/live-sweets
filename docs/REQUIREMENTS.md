# Requirements — Live Sweets website, version 1

Status: **current specification**. Implementation progress is tracked in `docs/ARCHITECTURE.md`.
Russian translation: `docs/REQUIREMENTS.ru.md`. This English file is primary; mirror every change there in the same task (`AGENTS.md`, section 1).
Last updated: 2026-11-23.

## How to read this document

Status tags used below:

- **[Client]**: decision confirmed by the client (directly in conversation, in `questions.md`, or recorded as a client decision in the brief).
- **[Source]**: fact taken from the source materials; not separately re-confirmed.
- **[Assumption]**: decision taken by the agent where no client answer exists. May be overridden at any time.
- **[Open]**: unknown that must be resolved; see [Open questions](#open-questions).

### Precedence

1. The client's direct answers in conversation and in `questions.md`.
2. This document.
3. Source document _Live Sweets — структура и контент сайта_ (version 3).
4. Source document _Live Sweets — бриф перед дизайн-концепцией_ (2026-11-05).

If a lower source contradicts a higher one, the higher one wins. When the client changes a decision, update this document in the same task.

### Source materials

All source materials are in Russian and stay where they are. They are not translated or copied into the repo.

Root: `C:\Users\Leonid\Documents\Raw кондитерская\`

| Material                      | Path (relative to root)                                                                  | Use                                                                           |
| ----------------------------- | ---------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| Brief                         | `Новый проект - промпты\Live Sweets — бриф перед дизайн-концепцией.docx`                 | Business context, audience, client decisions of 2026-11-05                    |
| Site structure and copy, v3   | `Новый проект - промпты\Live Sweets — структура и контент сайта.docx`                    | **Source of all Russian page copy**, block order, SEO titles and descriptions |
| Horizontal shots plan         | `Новый проект - промпты\Live Sweets — горизонтальные кадры.xlsx`                         | Which photo goes where, and rules for AI-extending photos                     |
| Visual concepts               | `Новый проект - промпты\Live Sweets — три визуальные концепции.docx`, `Концепция 1.docx` | Approved visual concept; see `docs/DESIGN.md`                                 |
| Approved mockup               | `Концепции\GPT\1.png`                                                                    | See `docs/DESIGN.md`                                                          |
| Interview, round 2            | `questions.md` in this repo (Russian)                                                    | Client answers of 2026-11-17/19                                               |
| Interview, rounds 3 and 4     | Client answers relayed by the owner in conversation; recorded in this document           | Client answers recorded 2026-11-23                                            |
| Photos, videos, reviews       | `Фото десертов\`, `Фото исходники\`, `Видео\`, `Отзывы\`                                 | Media sources; originals from the client still pending                        |
| Old texts with medical claims | `ПП и RAW-десерты.docx`                                                                  | **Do not use claims from it**; see content rules                              |

## Product

Live Sweets is the home-based raw dessert business of Elena Androsova in Krasnodar, operating since 2017 **[Client]**. The website is a **catalog of raw desserts with ordering via messenger**: VK, Telegram or MAX, chosen by the visitor **[Client]**.

Primary visitor goal: choose a dessert and message Elena. The order button must be reachable from every screen, because people currently cannot find how to order **[Source]**.

Audience: people with dietary restrictions (allergies, gluten or lactose intolerance, fasting, diabetes, calorie counting), parents of children with allergies, vegans and raw-foodists, people looking for a healthy gift in Krasnodar **[Source]**.

Site language: Russian only **[Assumption]**: all materials are in Russian and no other language was requested.

## Scope of version 1

### In scope

- Pages: Home `/`, Menu `/menu`, Dessert page `/menu/<latin-slug>`, About `/about`, How to order `/order` **[Source]**.
- Privacy policy `/privacy`: **only if** analytics or other cookies are enabled (see [Analytics](#analytics-and-legal)).
- Messenger choice dialog opened by every order button **[Client]**.
- Menu filters (see [Labels and filters](#labels-filters-and-dessert-data)).
- Reviews as screenshots **[Client]**.
- Pickup address and map **[Client]**.
- Manually switched seasonal banner above the header **[Source]**.
- Search engine indexing in Yandex and Google, with per-page titles and descriptions from the structure document **[Assumption]**: the structure document already defines them.

### Out of scope for version 1

- Cart, online payment, order forms, user accounts **[Client]**.
- Baked goods and non-dessert products: cupcakes, banana loaves, PP mini kulichi, bread, crispbread, granola, garden produce, spoons **[Client]**.
- Blog, recipes, courses **[Client]** for version 1. **They are likely within a year [Client]**; see [Planned future changes](#planned-future-changes).
- A separate diabetes section, or diabetes as the main message **[Client]**.
- Customer photos **[Client]**.
- Showing current stock on the site (see below) **[Client]**.

### "Available now" (В наличии сейчас)

**[Client]** (default accepted in `questions.md`, 3.2): the site does **not** track stock. The "Available now" block on the home page is a permanent text with a link to Elena's Telegram channel, where she publishes ready desserts. The text comes from the structure document's empty-state copy.

Consequences, overriding the structure document:

- No "В наличии" label on cards, no "Только в наличии" filter, no in-stock cards on the home page.
- The dessert page status line always says "made to order in 3 days". Halves of cakes are mentioned only as "sometimes available, see the Telegram channel".
- Navigation item "В наличии" still points to this home page block.

## Ordering rules (content that must be shown)

All **[Client]** unless marked otherwise.

- Order via VK, Telegram or MAX. 100% prepayment by transfer to Elena's phone number via SBP (Faster Payments System); the number is sent in the chat.
- The pickup or delivery date is agreed when ordering. Orders cannot be rescheduled, and the prepayment is not refunded.
- Order 3 days ahead; for holidays, 5 days ahead. Cakes need 8 hours to set **[Source]**.
- Prices:
  - cakes and cheesecakes: **4000 ₽/kg**; only whole cakes are made to order, from 1 kg. Halves are sold only from stock. Available cake sizes: the client answered "1 кг, 500 гр"; whether this means 1 kg and 500 g or a single size of 1.5 kg is **[Open]**;
  - pastries: **400 ₽ per 100 g**; one pastry weighs 100 g; minimum order 4 pastries;
  - sweets: **150 ₽ per piece**;
  - Nama chocolate is priced like pastries, Energy Bites like sweets. How the Nama price applies to its pieces is **[Open]**;
  - bento cakes 240–340 g **[Source]**; bento, chocolate and seasonal prices other than the above are the latest Telegram prices until confirmed **[Open]**.
- Pickup: Krasnodar, ul. Sedina 23/1, entrance from Rostovskoye shosse. Delivery: Yandex Go, **Krasnodar only**, paid by the customer. No delivery to other cities. A dessert can be sent to any recipient as a gift.
- Storage: fridge up to 5 days, freezer up to 30 days, thaw 2–3 hours on the top fridge shelf. Older figures (3 days, 1–2 or 6 months) must not be used.
- "Since 2017" in history and trust blocks.

### Messenger dialog

- Title, explanation and the three buttons are defined in section 06 of the structure document.
- From a dessert page the request text includes the dessert name and weight. From "Discuss a cake" it uses the special-occasion text.
- Telegram: open the chat with the request text pre-filled. Implementation details are in `docs/ARCHITECTURE.md`.
- VK and MAX: copy the request text to the clipboard and show the hint "Текст заявки скопирован — вставьте его в чат", unless pre-fill turns out to be supported.
- Telegram chat: `@elen_raw` **[Source]**. MAX personal chat link: provided by the owner on 2026-12-17 (`https://max.ru/u/f9LHodD0cOLv3lqfBnoH2nvdpJ6u1BdirWEwGrB-LkPk1rC4neXCaHyVnyM`). VK chat link with Elena: **[Open]** (the dialog uses the VK channel link meanwhile **[Assumption]**: a button without a working link would be worse than no button).

### Channels

**[Client]**: the footer links to Elena's three channels:

- Telegram: `http://t.me/rawvegan_desert_krd`;
- VK: `http://vk.ru/rawvegan_desert_krd`;
- MAX: `https://max.ru/join/EF1vN0IA7r33tBqsXGy_Su3uNz8JmNU9ErghaE91eco`.

The client's "desrt" spelling in the VK address was a typo: it returns 404, the "desert" spelling works (checked 2026-12-01), and the site uses the corrected `https://` address. The MAX links mirror the Telegram structure (owner answers of 2026-12-17, 2026-12-18 and 2026-12-21): the group is used for the channels and "Следить за наличием в MAX" (currently a `max.ru/join/...` invite link, checked 2026-12-21), and the personal `/u/...` link is used for the chat (order dialog, footer "Написать Елене"). Only the VK chat link with Elena is still **[Open]**.

## Pages and blocks

Block order and Russian copy are defined in the structure document v3, sections 01–06. They are not duplicated here. Deviations from v3:

| Area                             | v3 says                                  | Current decision                                                                   |
| -------------------------------- | ---------------------------------------- | ---------------------------------------------------------------------------------- |
| Home, block 3 "В наличии сейчас" | In-stock cards, Elena removes sold items | Permanent text and Telegram link **[Client]**                                      |
| Menu filters                     | Toggle "Только в наличии"                | Removed **[Client]**                                                               |
| Dessert labels                   | "В наличии" label                        | Removed **[Client]**                                                               |
| Horizontal photos                | "Now available"                          | Will be produced by AI-extending vertical photos **[Client]**; see [Media](#media) |

## Labels, filters and dessert data

One shared label set for cards, dessert pages and filters **[Source]**:

| Label                                     | Rule                                                                                                                                                                                             |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Без орехов (nut-free)                     | Derived from allergens: no tree nuts and no peanuts. Coconut does not count as a nut                                                                                                             |
| Можно при диабете (suitable for diabetes) | **Only** desserts sweetened with allulose and/or stevia. Never for dates, Jerusalem artichoke syrup or chicory syrup **[Client]**. Inulin alongside allulose/stevia keeps the label **[Client]** |
| Сезонное (seasonal)                       | Shown in season                                                                                                                                                                                  |

"Постное" (fasting-friendly) is **not** a label or filter **[Client, 2026-12-05]**: all desserts are lean, so the mark carried no information.

There are no "without allergen" filters **[Client, 2026-12-05]**: an allergen-free composition is negotiated individually, and all desserts are oat-free, so such filters would promise what the catalog cannot guarantee. Soy is not mentioned on the site at all **[Client, 2026-12-05]**: it was removed from the allergen lists and ingredient texts. Allergen facts stay as text lines on cards and dessert pages.

"Можно детям" (suitable for children) is **not** a label or filter **[Client]**: all desserts suit children from 3 years old, unless there is a nut allergy (some berries may also be an issue). Instead, the Menu and How to order pages show a general note that all desserts suit children with no nut allergy, and that the composition is always agreed with the customer individually.

Not labels; shown as text lines on every card:

- Sweetener: dates, Jerusalem artichoke syrup, chicory syrup, allulose, stevia; in some Telegram items also erythritol, coconut sugar or dried fruit.
- Allergens: nuts (which ones), peanuts, oats, sesame. Sesame was added because it appears in the catalog; there is no filter for it.

Menu filters: category tabs (All, Cakes and cheesecakes, Bento, Pastries, Sweets, Chocolate and cookies, Seasonal), "suitable for" (nut-free, diabetes). No sorting. Empty result uses the copy from the structure document **[Source]**. The "Sweets" tab was shortened from "Sweets and boxes" by the owner on 2026-12-13.

Data per dessert: name, category, one-line taste description (≤ 60 characters), description from Elena, photos (4:5 or 1:1), optional video, weight, price (per kg, per item or per box), minimum order, ingredients, sweetener(s), allergens, labels, optional nutrition per 100 g, storage exception: "do not freeze" applies to desserts made with **agar**, not to allulose desserts **[Client]**. The client named "Птичье молоко" as the agar dessert. The draft catalog also lists agar in "Тирамису на цикории", "Бенто тирамису" and "Клубничные пирожные"; whether they get "do not freeze" too is **[Open]**.

### Draft catalog from Telegram

**[Client]**: the catalog materials are taken from the Telegram channel `t.me/rawvegan_desert_krd` (instruction of 2026-11-19).

The public feed was read on 2026-11-19: 388 posts.

- 25 desserts were selected: raw desserts only, mostly from 2025–2026 posts with a composition and a price. Each file records its source posts.
- Every item has `source.confirmedByOwner: false`. Dessert pages show a "Черновик" notice until Elena confirms the data.
- Photos are the 600×800 Telegram copies. One photo with a black glove was excluded.
- Cakes, pastries and sweets use the client prices (see [Ordering rules](#ordering-rules-content-that-must-be-shown)). Other prices are the latest ones seen in Telegram.
- Not included, because the posts lack a full composition or price:
  - "Клубника со сливками";
  - "Розовый бархат";
  - "Свеча";
  - "Макадамия и клюква";
  - pistachio "Птичье молоко";
  - pumpkin truffles;
  - ice-cream sandwich;
  - oat-almond cookies.

Before launch, Elena confirms or corrects every item **[Open]**.

Contradictions found in the Telegram data:

- **"Свеча"**: the brief lists it as nut-free, but the cream is made of fermented cashew. **Resolved [Client]**: it contains cashew and gets no "без орехов" label; cashew is listed in its composition.
- **"Макадамия и ваниль"**: Elena calls it suitable for diabetes, but its sponge contains Jerusalem artichoke syrup. Under the client rule it gets no label.
- **Inulin**: several allulose/stevia desserts also contain inulin ("Клубничный мохито", "Nama", Energy Bites). The rule ignores inulin, so these desserts get "можно при диабете". **Resolved [Client]**: this is intended; the rule does not change.

## Content rules

- Voice: first person (Elena), formal "вы", warm and personal, signed "С любовью" **[Source]**. Elena checks every catalog item and every first-person text before publishing **[Client]**.
- **No medical claims.** The only health-related wording on the site is the label "можно при диабете" under the rule above **[Client]**. Claims such as "лечит дисбактериоз" must not be used. Older posts that call chicory or Jerusalem artichoke syrup suitable for diabetes are outdated.
- Brand name is "Live Sweets" **[Client]**. Social network names ("Десерты Молодости", "ПП / RAW / vegan ДЕСЕРТЫ") and the word "Bakery" are not used.
- Esoteric topics, yoga and general health advice stay in the Telegram channel **[Source]**.
- Reviews: screenshots only, surnames hidden **[Client]**; avatars and people's photos hidden too **[Source]**. Only reviews of raw desserts. No comments from fellow confectioners. Newest first.
- Footer allergen disclaimer from the structure document. The sentence about possible traces of nuts is removed **[Client]**.

## Media

- Real photos and videos of Elena only; no new photo shoot **[Client]**.
- Original-resolution photos will come from the client **[Client]**. Telegram copies are 600×800 and too small for large blocks **[Source]**.
- **Horizontal photos will be produced by AI-extending vertical photos [Client]**, following the rules in the horizontal shots spreadsheet: the dessert and Elena's face and hands must not be altered; check small details after extending; every wide photo must still crop to 4:5 for mobile.
- Required sizes: from 2400 px wide for first screens and backgrounds, from 1600 px for other wide images, from 1600 px on the long side for vertical and square images **[Source]**.
- Do not use the 2023 photos on dark slate. Crop out or replace shots with a black-gloved hand **[Source]**.
- The GTRK «Краснодар» segment (cheesecake «Клубника со сливками») is embedded on About with a click-to-load widget **[Client]** (owner instruction of 2026-11-29).

## Hosting, domain, maintenance

- Catalog and all site content are updated by the project owner through the agent, in files in this repository. There is no admin panel **[Client]** (default accepted in `questions.md`, 3.1).
- Hosting: free or inexpensive static hosting, chosen with availability from Russia in mind. The specific provider stays conditional until the client confirms it **[Client]**. See `docs/ARCHITECTURE.md`.
- Domain: Elena buys the domain and hosting herself, budget options, later **[Client]**. Which domain and provider: **[Open]**. Before buying, she should check the choice with the project, so that the blog and course payments can be added later.
- No external services are connected and no subscriptions are bought during preparation.

## Analytics and legal

- Yandex Metrica is planned but **not connected until the client decides** **[Client]**.
- If Metrica or any other cookie-setting service is enabled, add `/privacy` and a cookie notice before launch. The privacy policy text is prepared by the client or a lawyer **[Source]**.
- Embedded third-party widgets (Yandex map, Rutube) also load third-party resources. They load only on user action; see `docs/ARCHITECTURE.md`.
- Legal details in the footer: Elena is not registered yet, so there are no details to show. She plans to register as self-employed **[Client]**; the details are added after registration **[Open]**.

## Planned future changes

**[Client]**: within about a year the client expects:

- a **blog with recipes**;
- **courses**.

Version 1 does not include them, but the technical base must allow adding them without a rewrite. Decided so far **[Client]**:

- courses are paid for **directly on the site**, not through an external course platform;
- **no student accounts**;
- **Elena writes the blog** herself.

How students get the course content without accounts, and which payment service is used, are **[Open]**. Online payment needs a registered status (see [Analytics and legal](#analytics-and-legal)). Any future blog content follows the same no-medical-claims rule.

## Open questions

Each question lists what it blocks. Remove a question once it is answered, and move the answer into the relevant section above.

| #   | Question                                                                                                                                                                                                           | Blocks                                          |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------- |
| 1   | Logo (not yet approved)                                                                                                                                                                                            | Header, footer, favicon; placeholder until then |
| 2   | VK chat link with Elena (MAX links updated by the owner 2026-12-21: group invite for channels, personal for chat; the "desrt" typo answered — fixed to "desert")                                                   | Messenger dialog, footer, contacts              |
| 3   | Cake sizes: does "1 кг, 500 гр" mean 1 kg and 500 g, or 1.5 kg?                                                                                                                                                    | Cake prices, order request weight               |
| 4   | Nama price: 400 ₽ per 100 g of cubes, or 400 ₽ per piece? Fudge, bento and seasonal prices                                                                                                                         | Menu and dessert pages content                  |
| 5   | Which other agar desserts get "do not freeze" (tiramisu, bento tiramisu, strawberry pastries)?                                                                                                                     | Dessert pages                                   |
| 6   | Legal details after self-employment registration                                                                                                                                                                   | Footer                                          |
| 7   | Domain; final hosting provider                                                                                                                                                                                     | Launch                                          |
| 8   | Yandex Metrica: yes or no                                                                                                                                                                                          | `/privacy`, cookie notice                       |
| 9   | Original photos and videos; AI-extended horizontal photos; remaining certificate scans (review screenshots received 2026-12-01, /reviews published; «Магистр RAW десертов» certificate added to /about 2026-12-05) | Media, About                                    |
| 10  | Courses: payment service; how students get the content without accounts                                                                                                                                            | Future only; does not block v1                  |
| 11  | Elena confirms the 25 draft catalog items, adds the missing ones; status of 2024–early 2025 items (e.g. coconut balls on erythritol)                                                                               | Launch; removes the "Черновик" notice           |
