// Dessert data schema without the image field, so it can be unit-tested with fixtures.
// src/content.config.ts adds `photos` (needs Astro's image() helper) on top of it.
import { z } from 'astro/zod';
import { allergenIds, categoryIds, storedLabelIds, sweetenerIds } from '../data/taxonomy';

const price = z.discriminatedUnion('type', [
  z.object({
    type: z.literal('perKg'),
    rubPerKg: z.number().int().positive().optional(),
    minKg: z.number().positive().optional(),
  }),
  z.object({
    type: z.literal('fixed'),
    rub: z.number().int().positive(),
    weightG: z.number().int().positive().optional(),
  }),
  z.object({
    type: z.literal('perItem'),
    rub: z.number().int().positive(),
    weightG: z.number().int().positive().optional(),
    minQty: z.number().int().positive(),
  }),
  z.object({
    type: z.literal('box'),
    options: z
      .array(z.object({ pieces: z.number().int().positive(), rub: z.number().int().positive() }))
      .min(1),
  }),
]);

export const dessertFields = z.object({
  name: z.string().min(1),
  category: z.enum(categoryIds),
  /** One line about the taste, up to 60 characters. */
  summary: z.string().min(1).max(60),
  description: z.string().min(1),
  ingredients: z.array(z.string().min(1)).min(1),
  sweeteners: z.array(z.enum(sweetenerIds)).min(1),
  allergens: z.array(z.enum(allergenIds)),
  /** Only labels confirmed by Elena's materials. "Можно при диабете" and "Без орехов" are derived. */
  labels: z.array(z.enum(storedLabelIds)).default([]),
  price,
  nutrition: z
    .object({
      per: z.enum(['100g', 'piece']),
      kcal: z.number().positive(),
      protein: z.number().nonnegative(),
      fat: z.number().nonnegative(),
      carbs: z.number().nonnegative(),
    })
    .optional(),
  storage: z.enum(['standard', 'noFreeze', 'keepFrozen']).default('standard'),
  /** Local video file from public/, shown in the gallery and loaded on user click. */
  video: z.string().startsWith('/video/').optional(),
  photoAlt: z.string().min(1),
  order: z.number().int().default(100),
  published: z.boolean().default(true),
  /** Where the data comes from and whether Elena has confirmed it. */
  source: z.object({
    telegramPosts: z.array(z.number().int().positive()).min(1),
    confirmedByOwner: z.boolean(),
    note: z.string().optional(),
  }),
});
