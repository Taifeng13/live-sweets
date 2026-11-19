// Menu filter state and matching. Pure functions shared by the browser script and unit tests.

export interface FilterState {
  category: string;
  for: string[];
  free: string[];
}

export interface FilterableItem {
  category: string;
  labels: string[];
  free: string[];
}

export function parseFilterState(search: string): FilterState {
  const params = new URLSearchParams(search);
  const list = (key: string) =>
    (params.get(key) ?? '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
  return { category: params.get('category') ?? '', for: list('for'), free: list('free') };
}

export function serializeFilterState(state: FilterState): string {
  const params = new URLSearchParams();
  if (state.category) params.set('category', state.category);
  if (state.for.length) params.set('for', state.for.join(','));
  if (state.free.length) params.set('free', state.free.join(','));
  const query = params.toString();
  return query ? `?${query}` : '';
}

export function matches(item: FilterableItem, state: FilterState): boolean {
  if (state.category && item.category !== state.category) return false;
  if (!state.for.every((l) => item.labels.includes(l))) return false;
  return state.free.every((a) => item.free.includes(a));
}
