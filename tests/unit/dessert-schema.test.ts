import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { parse } from 'yaml';
import { dessertFields } from '../../src/lib/dessert-schema';

const valid = {
  name: 'Тестовый торт',
  category: 'cakes',
  summary: 'Тестовое описание вкуса',
  description: 'Тестовый текст.',
  ingredients: ['миндаль'],
  sweeteners: ['dates'],
  allergens: ['almond'],
  price: { type: 'perKg' },
  photoAlt: 'Тестовое фото',
  source: { telegramPosts: [1], confirmedByOwner: false },
};

describe('dessert schema with fixtures', () => {
  it('accepts a valid dessert', () => {
    expect(dessertFields.safeParse(valid).success).toBe(true);
  });

  it.each([
    ['missing name', { name: undefined }],
    ['unknown category', { category: 'bread' }],
    ['summary over 60 characters', { summary: 'x'.repeat(61) }],
    ['no ingredients', { ingredients: [] }],
    ['no sweetener', { sweeteners: [] }],
    ['unknown sweetener', { sweeteners: ['sugar'] }],
    ['unknown allergen', { allergens: ['gluten'] }],
    ['diabetes label stored by hand', { labels: ['diabetes'] }],
    ['nut-free label stored by hand', { labels: ['nutFree'] }],
    ['per-item price without minimum', { price: { type: 'perItem', rub: 100 } }],
    ['box without options', { price: { type: 'box', options: [] } }],
    ['negative price', { price: { type: 'fixed', rub: -1 } }],
    ['source without posts', { source: { telegramPosts: [], confirmedByOwner: false } }],
  ])('rejects %s', (_name, patch) => {
    expect(dessertFields.safeParse({ ...valid, ...patch }).success).toBe(false);
  });
});

describe('catalog files', () => {
  const dir = join(process.cwd(), 'src/content/desserts');
  const files = readdirSync(dir).filter((f) => f.endsWith('.yaml'));

  it('has dessert files', () => {
    expect(files.length).toBeGreaterThan(0);
  });

  it.each(files)('%s matches the schema', (file) => {
    const data = parse(readFileSync(join(dir, file), 'utf8'));
    const result = dessertFields.safeParse(data);
    expect(result.success, JSON.stringify(result.error?.issues)).toBe(true);
  });
});
