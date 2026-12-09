// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Set SITE_URL at build time (e.g. SITE_URL=https://www.axiqor.com npm run build).
// It drives canonical URLs, Open Graph URLs, sitemap.xml and robots.txt.
const SITE_URL = process.env.SITE_URL || 'https://www.axiqor.com';

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [
    sitemap({
      filter: (page) => !/\/(thank-you|legal|404)(\/|$)/.test(new URL(page).pathname),
    }),
  ],
});
