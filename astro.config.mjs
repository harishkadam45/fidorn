// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Production domain — used for canonical URLs, sitemap, Open Graph and JSON-LD.
// Change in ONE place: src/config/site.ts reads import.meta.env.SITE from here.
const SITE_URL = process.env.SITE_URL ?? 'https://www.fidorn.com';

/** Pages that should get a higher crawl priority in sitemap.xml */
/** @type {Record<string, number>} */
const PRIORITY = {
  '/': 1.0,
  '/platform/': 0.9,
  '/solutions/': 0.9,
  '/contact/': 0.8,
  '/security/': 0.8,
  '/integrations/': 0.8,
  '/blog/': 0.7,
};

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'always',
  build: { format: 'directory' },
  compressHTML: true,
  prefetch: { prefetchAll: true, defaultStrategy: 'viewport' },
  integrations: [
    react(),
    sitemap({
      filter: (page) => !/\/(404|thank-you)\/?$/.test(page),
      changefreq: 'weekly',
      lastmod: new Date(),
      serialize(item) {
        const path = new URL(item.url).pathname;
        item.priority = PRIORITY[path] ?? (path.startsWith('/blog/') ? 0.6 : 0.7);
        if (path.startsWith('/legal/')) {
          item.priority = 0.3;
          item.changefreq = /** @type {any} */ ('yearly');
        }
        return item;
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
