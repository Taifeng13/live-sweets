import { describe, expect, it } from 'vitest';
import { matches, parseFilterState, serializeFilterState } from '../../src/lib/menu-filter';

const item = { category: 'pastries', labels: ['nutFree', 'diabetes'] };

describe('matches', () => {
  it('matches everything with an empty state', () => {
    expect(matches(item, { category: '', for: [] })).toBe(true);
  });
  it('filters by category', () => {
    expect(matches(item, { category: 'pastries', for: [] })).toBe(true);
    expect(matches(item, { category: 'cakes', for: [] })).toBe(false);
  });
  it('requires all selected labels', () => {
    expect(matches(item, { category: '', for: ['nutFree', 'diabetes'] })).toBe(true);
    expect(matches(item, { category: '', for: ['nutFree', 'unknown'] })).toBe(false);
  });
  it('combines category and labels', () => {
    expect(matches(item, { category: 'pastries', for: ['diabetes'] })).toBe(true);
    expect(matches(item, { category: 'cakes', for: ['diabetes'] })).toBe(false);
  });
});

describe('URL state', () => {
  it('round-trips through the query string', () => {
    const state = { category: 'bento', for: ['nutFree', 'diabetes'] };
    expect(parseFilterState(serializeFilterState(state))).toEqual(state);
  });
  it('produces an empty query for the default state', () => {
    expect(serializeFilterState({ category: '', for: [] })).toBe('');
  });
  it('ignores empty list items', () => {
    expect(parseFilterState('?for=,nutFree,&for=').for).toEqual(['nutFree']);
  });
});
