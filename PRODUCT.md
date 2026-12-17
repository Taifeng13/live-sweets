# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: people in Krasnodar who cannot or prefer not to eat conventional sweets — those with allergies, gluten or lactose intolerance, people who fast, people with diabetes, people counting calories; parents of children with allergies; vegans and raw-foodists; people looking for a healthy handmade gift. Situation: choosing a dessert for an occasion, a dietary need, or a gift, and contacting the maker directly to order.

## Product Purpose

A catalog website for Live Sweets, the home raw dessert business of Elena Androsova (Krasnodar, since 2017). It lets visitors find desserts that fit their dietary constraints, understand price, weight, ingredients and storage, and place an order by messaging Elena in VK, Telegram, or MAX. Success: the visitor finds a suitable dessert and sends an order inquiry; doubts about composition, the maker, and delivery are resolved on the site before they write.

## Positioning

Raw desserts — no baking, sugar, flour, eggs, or dairy — handmade to order by one identifiable maker. Not a bakery, not a marketplace: every order is agreed personally in a messenger with Elena, and there is no cart and no online payment.

## Operating Context

- Catalog and all site content are updated by the project owner through the agent, as files in this repository; there is no admin panel.
- The site does not track stock. Ready desserts are published first in Elena's Telegram channel; halves of cakes appear only there.
- Pickup: Krasnodar, ul. Sedina 23/1 (entrance from Rostovskoye shosse). Delivery: Yandex Go, Krasnodar only, paid by the customer.
- 100% prepayment by transfer to Elena's phone number via SBP; the pickup or delivery date is fixed when ordering — orders cannot be rescheduled and the prepayment is not refunded.
- Page copy comes from the Russian structure document v3; the current specification with client decisions lives in `docs/REQUIREMENTS.md`.

## Capabilities and Constraints

- Version 1: Home, Menu with filters, dessert pages, About, How to order; a messenger choice dialog behind every order button; a manually switched seasonal banner; indexing in Yandex and Google.
- Out of scope for v1: cart, online payment, order forms, user accounts; baked and non-dessert products; blog, recipes, courses (expected within about a year — the technical base must allow adding them without a rewrite); live stock display; a separate diabetes section.
- Content rules: Russian only; Elena's first-person voice, formal "вы", signed "С любовью"; **no medical claims** anywhere. The only health-related wording is the "можно при диабете" label, derived by rule (allulose and/or stevia only), never set by hand.
- Catalog data is a draft assembled from the Telegram channel; every item stays marked unconfirmed ("Черновик") until Elena approves it.
- Hard requirements: static hosting with no server code; WCAG AA; usable from 360 px; keyboard accessible; ordering must work without JavaScript.

## Brand Commitments

- Name: "Live Sweets". Legacy social-network names and the word "Bakery" are not used.
- Elena's own first-person voice; every first-person text is read and approved by her before publishing.
- Visual concept 1 «Скатерть и чайник» approved by the client on 2026-11-17 (see `docs/DESIGN.md`).
- Reviews are screenshots only: surnames and avatars hidden, raw-dessert reviews only, newest first.
- Facts (contacts, prices per kg, lead times, storage periods, address) live in one data source (`src/data/site.ts`) and are never hard-coded per page.

## Evidence on Hand

- `docs/REQUIREMENTS.md` — current specification: client decisions, scope, content rules, open questions (primary authority).
- `docs/DESIGN.md` — approved visual concept, tokens, photo treatment.
- `questions.md` — round 2 interview record (Russian, historical source).
- Source materials in Russian outside the repo (brief, structure/copy v3, photo and review folders) — listed in `docs/REQUIREMENTS.md`, "Source materials".
- Real dessert photography (Telegram copies, 600×800; client originals pending).
- Absences that future work must not fabricate: testimonials, medical claims, confirmed legal details (self-employment not yet registered), VK chat link (MAX link provided by the owner 2026-12-17).

## Product Principles

1. Taste first: "Полезное — не значит невкусное" — desserts repeat beloved classics; dietary restrictions never read as deprivation.
2. Honest, short composition: sweetener and allergens are stated in every card; labels are derived from data by explicit rules, never hand-set.
3. Personal ordering: one maker, one conversation. The site removes friction (the order button is reachable from every screen), but the relationship stays human.
4. Safety over persuasion: allergen and storage information is complete and conservative; no medical promises, ever.
5. Owner-maintainable: files over a CMS, static over a server — the owner updates content through the agent.

## Accessibility & Inclusion

WCAG AA is the project's standard (automated axe suite plus keyboard flows). The core audience includes people with dietary restrictions and parents of allergic children: allergen and sweetener facts must be perceivable without color alone (label chips plus text lines), and every interactive element must work from the keyboard.
