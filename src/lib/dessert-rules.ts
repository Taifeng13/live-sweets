// Business rules derived from dessert data. Pure functions, unit-tested.
import {
  allergens as allergenInfo,
  diabetesSweeteners,
  labelOrder,
  type Allergen,
  type AllergenFilter,
  type Label,
  type StoredLabel,
  type Sweetener,
} from '../data/taxonomy';
import { orderTerms } from '../data/site';

export type Price =
  | { type: 'perKg'; rubPerKg?: number; minKg?: number }
  | { type: 'fixed'; rub: number; weightG?: number }
  | { type: 'perItem'; rub: number; weightG?: number; minQty: number }
  | { type: 'box'; options: { pieces: number; rub: number }[] };

/** Client rule: only allulose and/or stevia; any other sweetener disqualifies. */
export function isDiabetesFriendly(sweeteners: readonly Sweetener[]): boolean {
  return sweeteners.length > 0 && sweeteners.every((s) => diabetesSweeteners.includes(s));
}

/** Coconut is not treated as a nut (Elena's own note); peanuts are listed separately. */
export function isNutFree(allergens: readonly Allergen[]): boolean {
  return !allergens.some((a) => {
    const group = allergenInfo[a].group;
    return group === 'nuts' || group === 'peanut';
  });
}

export function labelsFor(d: {
  labels: readonly StoredLabel[];
  sweeteners: readonly Sweetener[];
  allergens: readonly Allergen[];
}): Label[] {
  const set = new Set<Label>(d.labels);
  if (isNutFree(d.allergens)) set.add('nutFree');
  if (isDiabetesFriendly(d.sweeteners)) set.add('diabetes');
  return labelOrder.filter((l) => set.has(l));
}

/** Which "without allergen" filters a dessert satisfies. */
export function allergenFreeFlags(allergens: readonly Allergen[]): AllergenFilter[] {
  const groups = new Set(allergens.map((a) => allergenInfo[a].group));
  return (['peanut', 'soy', 'oats'] as const).filter((g) => !groups.has(g));
}

const NBSP = String.fromCharCode(0x00a0);
const NARROW_NBSP = String.fromCharCode(0x202f);

/** "4 000 ₽" with a narrow no-break space between thousands and a no-break space before ₽. */
export function formatRub(n: number): string {
  return `${n.toLocaleString('ru-RU').replaceAll(NBSP, NARROW_NBSP)}${NBSP}₽`;
}
const rub = formatRub;

export interface PriceText {
  /** Main line, e.g. "4 000 ₽ за кг". */
  price: string;
  /** Weight or quantity line, e.g. "от 1 кг", "60 г · от 4 шт". */
  amount: string;
  /** Short weight for the order request, e.g. "1 кг". */
  orderWeight?: string;
}

export function formatPrice(p: Price): PriceText {
  switch (p.type) {
    case 'perKg': {
      const perKg = p.rubPerKg ?? orderTerms.cakePricePerKg;
      const minKg = p.minKg ?? orderTerms.cakeMinKg;
      return {
        price: `${rub(perKg)}\u00A0за\u00A0кг`,
        amount: `целый торт от ${minKg} кг`,
        orderWeight: `${minKg} кг`,
      };
    }
    case 'fixed':
      return {
        price: rub(p.rub),
        amount: p.weightG ? `${p.weightG} г` : '',
        orderWeight: p.weightG ? `${p.weightG} г` : undefined,
      };
    case 'perItem':
      return {
        price: `${rub(p.rub)}\u00A0за\u00A0шт.`,
        amount: [p.weightG ? `${p.weightG} г` : '', `от ${p.minQty} шт.`]
          .filter(Boolean)
          .join(' · '),
        orderWeight: `${p.minQty} шт.`,
      };
    case 'box': {
      const sorted = [...p.options].sort((a, b) => a.pieces - b.pieces);
      const first = sorted[0]!;
      return {
        price: sorted.length > 1 ? `от ${rub(first.rub)}` : rub(first.rub),
        amount: sorted.map((o) => `${o.pieces} шт. — ${rub(o.rub)}`).join(' · '),
        orderWeight: `коробка ${first.pieces} шт.`,
      };
    }
  }
}

export function listAllergens(allergens: readonly Allergen[]): string {
  return allergens.map((a) => allergenInfo[a].name).join(', ');
}
