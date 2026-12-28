// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// GitHub Pages organisation site (hangar-ops/hangar-ops.github.io), served at the root.
// main builds with base "/" (production); the dev branch builds with BASE_PATH=/dev/ (staging preview).
const raw = process.env.BASE_PATH || '/';
const base = raw.endsWith('/') ? raw : `${raw}/`;

export default defineConfig({
  site: 'https://hangar-ops.github.io',
  base,
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  build: { inlineStylesheets: 'auto' },
});
