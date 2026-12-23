// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The user-site repo must be named <github-username>.github.io for this URL to work.
// If you later buy a domain (e.g. sajadghadiri.com), change `site` and add public/CNAME.
export default defineConfig({
  site: 'https://sajad-ghadiri.github.io',
  trailingSlash: 'always',
  integrations: [sitemap()],
  build: { format: 'directory' },
  compressHTML: true,
});
