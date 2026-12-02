// @ts-check
import { readdirSync, readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Languages are not listed here: they come from src/i18n/locales/*.json (the sitemap reads
// them too, so each page's sitemap entry links its versions in every language).
const localesDir = new URL('./src/i18n/locales/', import.meta.url);
const sitemapLocales = Object.fromEntries(
  readdirSync(localesDir)
    .filter((f) => f.endsWith('.json'))
    .map((f) => [f.replace(/\.json$/, ''), JSON.parse(readFileSync(new URL(f, localesDir), 'utf8'))._meta.htmlLang]),
);
const site = JSON.parse(readFileSync(new URL('./src/config/site.json', import.meta.url), 'utf8'));

export default defineConfig({
  // Published on GitHub Pages at the custom domain https://outbite.org: the host (used for
  // canonical and hreflang links and the sitemap), with no sub-folder. Keep base in step with
  // siteUrl in src/config/site.json. (Old /OutBite/... addresses are sent on by the 404 page.)
  site: 'https://outbite.org',
  base: '/',
  output: 'static',
  build: {
    format: 'directory',
  },
  // Sitemap: https://outbite.org/sitemap-index.xml (named in robots.txt). Every page in every
  // language; not the bare root "/" (it only sends visitors on to /en/ or /es/) or the 404 page.
  integrations: [
    sitemap({
      i18n: { defaultLocale: site.defaultLocale, locales: sitemapLocales },
      filter: (page) => {
        const path = new URL(page).pathname;
        return path !== '/' && !/^\/404\/?$/.test(path);
      },
    }),
  ],
});
