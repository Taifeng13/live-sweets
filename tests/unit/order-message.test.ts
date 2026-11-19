import { describe, expect, it } from 'vitest';
import {
  buildOrderMessage,
  contextFromDataset,
  telegramChatUrl,
} from '../../src/lib/order-message';

describe('buildOrderMessage', () => {
  it('includes dessert name and weight', () => {
    expect(buildOrderMessage({ kind: 'dessert', name: 'Прага', weight: '1 кг' })).toBe(
      'Здравствуйте, Елена! Хочу заказать: Прага, 1 кг. Дата: … Самовывоз или доставка: …',
    );
  });

  it('works without weight', () => {
    expect(buildOrderMessage({ kind: 'dessert', name: 'Прага' })).toContain(
      'Хочу заказать: Прага.',
    );
  });

  it('uses the special-occasion text', () => {
    expect(buildOrderMessage({ kind: 'occasion' })).toBe(
      'Здравствуйте! Хочу обсудить торт на праздник',
    );
  });

  it('has a general text', () => {
    expect(buildOrderMessage({ kind: 'general' })).toContain('Хочу заказать десерт');
  });
});

describe('contextFromDataset', () => {
  it('reads dessert and weight', () => {
    expect(contextFromDataset({ orderDessert: 'Тирамису', orderWeight: '1 кг' })).toEqual({
      kind: 'dessert',
      name: 'Тирамису',
      weight: '1 кг',
    });
  });
  it('reads the occasion kind', () => {
    expect(contextFromDataset({ orderKind: 'occasion' })).toEqual({ kind: 'occasion' });
  });
  it('falls back to general', () => {
    expect(contextFromDataset({ orderKind: 'general' })).toEqual({ kind: 'general' });
  });
});

describe('telegramChatUrl', () => {
  it('encodes Cyrillic text and special characters', () => {
    const url = telegramChatUrl('elen_raw', 'Хочу: «Прага» & чай?');
    expect(url.startsWith('https://t.me/elen_raw?text=')).toBe(true);
    const text = new URL(url).searchParams.get('text');
    expect(text).toBe('Хочу: «Прага» & чай?');
  });

  it('prepends a space to text starting with "@"', () => {
    const text = new URL(telegramChatUrl('elen_raw', '@hello')).searchParams.get('text');
    expect(text).toBe(' @hello');
  });
});
