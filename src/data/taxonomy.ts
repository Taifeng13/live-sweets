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

// Labels derived from data by rules in src/lib/dessert-rules.ts; never stored by hand.
// "Постное" is not a label: all desserts are lean, so the chip and the filter carried
// no information (client decision of 2026-12-05). "Можно детям" is a general note
// instead (kidsNote in src/data/site.ts; client decision of 2026-11-23).
export const derivedLabels = {
  nutFree: 'Без\u00A0орехов',
  diabetes: 'Можно при\u00A0диабете',
} as const;
export type DerivedLabel = keyof typeof derivedLabels;

export type Label = DerivedLabel;
export const labels: Record<Label, string> = { ...derivedLabels };
/** Order of the "suitable for" filter and of chips on cards. */
export const labelOrder: Label[] = ['nutFree', 'diabetes'];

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

// No "without allergen" filters: allergens are negotiated individually, soy lecithin
// is in every dessert (sunflower replacement on request) and all desserts are
// oat-free, so those filters promised what the catalog cannot guarantee
// (client decision of 2026-12-05). Allergen facts stay on cards and dessert pages.
