// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import process from 'node:process';

// The production domain is not decided yet (see docs/REQUIREMENTS.md, open questions).
// Set SITE_URL when building for production; the sitemap and canonical URLs need it.
const site = process.env.SITE_URL || undefined;

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'directory' },
  integrations: site ? [sitemap()] : [],
  fonts: [
    {
      name: 'Playfair Display',
      cssVariable: '--font-heading',
      provider: fontProviders.fontsource(),
      weights: [500, 600],
      styles: ['normal', 'italic'],
      subsets: ['latin', 'cyrillic'],
      fallbacks: ['Georgia', 'serif'],
    },
    {
      name: 'Roboto',
      cssVariable: '--font-body',
      provider: fontProviders.fontsource(),
      weights: [400, 500],
      styles: ['normal', 'italic'],
      subsets: ['latin', 'cyrillic'],
      fallbacks: ['Arial', 'sans-serif'],
    },
    {
      name: 'Great Vibes',
      cssVariable: '--font-signature',
      provider: fontProviders.fontsource(),
      weights: [400],
      styles: ['normal'],
      subsets: ['latin', 'cyrillic'],
      fallbacks: ['cursive'],
    },
  ],
});
