import { describe, expect, it } from 'vitest';
import {
  allergenFreeFlags,
  formatPrice,
  formatRub,
  isDiabetesFriendly,
  isNutFree,
  labelsFor,
} from '../../src/lib/dessert-rules';

const NBSP = ' ';
const NNBSP = ' ';

describe('isDiabetesFriendly (client rule: only allulose and/or stevia)', () => {
  it('accepts allulose, stevia or both', () => {
    expect(isDiabetesFriendly(['allulose'])).toBe(true);
    expect(isDiabetesFriendly(['stevia'])).toBe(true);
    expect(isDiabetesFriendly(['allulose', 'stevia'])).toBe(true);
  });

  it.each([
    [['dates']],
    [['jerusalemArtichokeSyrup']],
    [['chicorySyrup']],
    [['erythritol']],
    [['allulose', 'jerusalemArtichokeSyrup']],
    [['stevia', 'dates']],
  ] as const)('rejects %j', (sweeteners) => {
    expect(isDiabetesFriendly(sweeteners)).toBe(false);
  });

  it('rejects an empty list', () => {
    expect(isDiabetesFriendly([])).toBe(false);
  });
});

describe('isNutFree', () => {
  it('is true without nuts and peanuts', () => {
    expect(isNutFree([])).toBe(true);
    expect(isNutFree(['soy', 'sesame', 'oats'])).toBe(true);
  });
  it('is false with any tree nut or peanut', () => {
    expect(isNutFree(['cashew'])).toBe(false);
    expect(isNutFree(['peanut'])).toBe(false);
  });
});

describe('labelsFor', () => {
  it('adds derived labels in the fixed order', () => {
    expect(labelsFor({ labels: ['fasting'], sweeteners: ['allulose'], allergens: [] })).toEqual([
      'fasting',
      'nutFree',
      'diabetes',
    ]);
  });
  it('keeps only stored labels when rules do not apply', () => {
    expect(
      labelsFor({ labels: ['fasting'], sweeteners: ['dates'], allergens: ['almond'] }),
    ).toEqual(['fasting']);
  });
});

describe('allergenFreeFlags', () => {
  it('lists filters a dessert satisfies', () => {
    expect(allergenFreeFlags(['almond', 'soy'])).toEqual(['peanut', 'oats']);
    expect(allergenFreeFlags([])).toEqual(['peanut', 'soy', 'oats']);
  });
});

describe('formatRub and formatPrice', () => {
  it('formats thousands with a narrow no-break space', () => {
    expect(formatRub(4000)).toBe(`4${NNBSP}000${NBSP}₽`);
    expect(formatRub(960)).toBe(`960${NBSP}₽`);
  });

  it('uses the shared cake price per kg by default', () => {
    const p = formatPrice({ type: 'perKg' });
    expect(p.price).toBe(`4${NNBSP}000${NBSP}₽${NBSP}за${NBSP}кг`);
    expect(p.amount).toBe('целый торт от 1 кг');
    expect(p.orderWeight).toBe('1 кг');
  });

  it('formats per-item price with minimum quantity', () => {
    const p = formatPrice({ type: 'perItem', rub: 250, weightG: 60, minQty: 4 });
    expect(p.price).toBe(`250${NBSP}₽${NBSP}за${NBSP}шт.`);
    expect(p.amount).toBe('60 г · от 4 шт.');
  });

  it('formats boxes from the smallest option', () => {
    const p = formatPrice({
      type: 'box',
      options: [
        { pieces: 12, rub: 1800 },
        { pieces: 9, rub: 1350 },
      ],
    });
    expect(p.price).toBe(`от 1${NNBSP}350${NBSP}₽`);
    expect(p.orderWeight).toBe('коробка 9 шт.');
  });
});
