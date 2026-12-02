// Single source of names for categories, labels, sweeteners and allergens.
// Cards, dessert pages, filters and content schemas all read from here.

export const categories = {
  cakes: { name: 'Торты и\u00A0чизкейки', short: 'Торты' },
  bento: { name: 'Бенто', short: 'Бенто' },
  pastries: { name: 'Пирожные', short: 'Пирожные' },
  sweets: { name: 'Конфеты и\u00A0коробки', short: 'Конфеты' },
  chocolate: { name: 'Шоколад и\u00A0печенье', short: 'Шоколад' },
  seasonal: { name: 'Сезонное', short: 'Сезонное' },
} as const;
export type Category = keyof typeof categories;
export const categoryIds = Object.keys(categories) as [Category, ...Category[]];

// Labels stored in content files. Only set them when Elena's own materials say so.
// "Можно детям" is not a label: all desserts suit children, so a general note is shown
// instead (kidsNote in src/data/site.ts; client decision of 2026-11-23).
export const storedLabels = {
  fasting: 'Постное',
} as const;
export type StoredLabel = keyof typeof storedLabels;
export const storedLabelIds = Object.keys(storedLabels) as [StoredLabel, ...StoredLabel[]];

// Labels derived from data by rules in src/lib/dessert-rules.ts; never stored by hand.
export const derivedLabels = {
  nutFree: 'Без\u00A0орехов',
  diabetes: 'Можно при\u00A0диабете',
} as const;
export type DerivedLabel = keyof typeof derivedLabels;

export type Label = StoredLabel | DerivedLabel;
export const labels: Record<Label, string> = { ...storedLabels, ...derivedLabels };
/** Order of the "suitable for" filter and of chips on cards. */
export const labelOrder: Label[] = ['fasting', 'nutFree', 'diabetes'];

export const sweeteners = {
  dates: 'финики',
  jerusalemArtichokeSyrup: 'сироп топинамбура',
  chicorySyrup: 'сироп цикория',
  allulose: 'аллюлоза',
  stevia: 'стевия',
  erythritol: 'эритрит',
  coconutSugar: 'кокосовый сахар',
  driedFruit: 'сухофрукты',
} as const;
export type Sweetener = keyof typeof sweeteners;
export const sweetenerIds = Object.keys(sweeteners) as [Sweetener, ...Sweetener[]];

/** Client rule: "можно при диабете" only for desserts sweetened with allulose and/or stevia. */
export const diabetesSweeteners: readonly Sweetener[] = ['allulose', 'stevia'];

export const allergens = {
  almond: { name: 'миндаль', group: 'nuts' },
  cashew: { name: 'кешью', group: 'nuts' },
  hazelnut: { name: 'фундук', group: 'nuts' },
  pistachio: { name: 'фисташки', group: 'nuts' },
  walnut: { name: 'грецкий орех', group: 'nuts' },
  macadamia: { name: 'макадамия', group: 'nuts' },
  pecan: { name: 'пекан', group: 'nuts' },
  peanut: { name: 'арахис', group: 'peanut' },
  soy: { name: 'соя', group: 'soy' },
  oats: { name: 'овёс', group: 'oats' },
  sesame: { name: 'кунжут', group: 'sesame' },
} as const;
export type Allergen = keyof typeof allergens;
export const allergenIds = Object.keys(allergens) as [Allergen, ...Allergen[]];

/** "Without allergen" filter options (docs/REQUIREMENTS.md). */
export const allergenFilters = {
  peanut: 'без\u00A0арахиса',
  soy: 'без\u00A0сои',
  oats: 'без\u00A0овса',
} as const;
export type AllergenFilter = keyof typeof allergenFilters;
