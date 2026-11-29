import { describe, expect, it } from 'vitest';
import { matches, parseFilterState, serializeFilterState } from '../../src/lib/menu-filter';

const item = { category: 'pastries', labels: ['nutFree', 'diabetes'], free: ['peanut', 'oats'] };

describe('matches', () => {
  it('matches everything with an empty state', () => {
    expect(matches(item, { category: '', for: [], free: [] })).toBe(true);
  });
  it('filters by category', () => {
    expect(matches(item, { category: 'pastries', for: [], free: [] })).toBe(true);
    expect(matches(item, { category: 'cakes', for: [], free: [] })).toBe(false);
  });
  it('requires all selected labels', () => {
    expect(matches(item, { category: '', for: ['nutFree', 'diabetes'], free: [] })).toBe(true);
    expect(matches(item, { category: '', for: ['nutFree', 'fasting'], free: [] })).toBe(false);
  });
  it('requires all selected allergen-free flags', () => {
    expect(matches(item, { category: '', for: [], free: ['peanut'] })).toBe(true);
    expect(matches(item, { category: '', for: [], free: ['soy'] })).toBe(false);
  });
  it('combines all groups', () => {
    expect(matches(item, { category: 'pastries', for: ['diabetes'], free: ['oats'] })).toBe(true);
  });
});

describe('URL state', () => {
  it('round-trips through the query string', () => {
    const state = { category: 'bento', for: ['fasting', 'nutFree'], free: ['soy'] };
    expect(parseFilterState(serializeFilterState(state))).toEqual(state);
  });
  it('produces an empty query for the default state', () => {
    expect(serializeFilterState({ category: '', for: [], free: [] })).toBe('');
  });
  it('ignores empty list items', () => {
    expect(parseFilterState('?for=,fasting,&free=').for).toEqual(['fasting']);
  });
});
