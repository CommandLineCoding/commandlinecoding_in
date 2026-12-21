import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://commandlinecoding.in',
  output: 'static',
  trailingSlash: 'always',
  // Keep normal HTML whitespace rules between inline elements.
  compressHTML: true,
  integrations: [sitemap()],
  build: {
    inlineStylesheets: 'never',
  },
  vite: {
    build: {
      // Emit scripts as files so the CSP can use script-src 'self'.
      assetsInlineLimit: 0,
    },
  },
});
