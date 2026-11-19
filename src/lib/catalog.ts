// Reads the dessert collection and adds derived fields. Used by pages, not by components.
import { getCollection, type CollectionEntry } from 'astro:content';
import { categoryIds, type Category } from '../data/taxonomy';
import { allergenFreeFlags, formatPrice, labelsFor } from './dessert-rules';

export type DessertEntry = CollectionEntry<'desserts'>;

export function withDerived(entry: DessertEntry) {
  const d = entry.data;
  return {
    id: entry.id,
    href: `/menu/${entry.id}`,
    ...d,
    derivedLabels: labelsFor(d),
    allergenFree: allergenFreeFlags(d.allergens),
    priceText: formatPrice(d.price),
  };
}
export type Dessert = ReturnType<typeof withDerived>;

export async function getDesserts(): Promise<Dessert[]> {
  const entries = await getCollection('desserts', (e) => e.data.published);
  return entries
    .map(withDerived)
    .sort(
      (a, b) =>
        categoryIds.indexOf(a.category) - categoryIds.indexOf(b.category) ||
        a.order - b.order ||
        a.name.localeCompare(b.name, 'ru'),
    );
}

export function groupByCategory(desserts: Dessert[]): { category: Category; items: Dessert[] }[] {
  return categoryIds
    .map((category) => ({ category, items: desserts.filter((d) => d.category === category) }))
    .filter((g) => g.items.length > 0);
}

/** Up to `limit` desserts from the same category, then ones sharing labels. */
export function relatedDesserts(current: Dessert, all: Dessert[], limit = 4): Dessert[] {
  const others = all.filter((d) => d.id !== current.id);
  const sameCategory = others.filter((d) => d.category === current.category);
  const sharedLabel = others.filter(
    (d) =>
      d.category !== current.category &&
      d.derivedLabels.some((l) => current.derivedLabels.includes(l)),
  );
  return [...sameCategory, ...sharedLabel].slice(0, limit);
}
