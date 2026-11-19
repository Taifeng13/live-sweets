import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { dessertFields } from './lib/dessert-schema';

const desserts = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/desserts' }),
  schema: ({ image }) => dessertFields.extend({ photos: z.array(image()).min(1) }),
});

export const collections = { desserts };
