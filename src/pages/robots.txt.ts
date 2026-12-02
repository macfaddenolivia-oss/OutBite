// robots.txt: lets every search engine in and names the sitemap (made by @astrojs/sitemap,
// see astro.config.mjs). This does not depend on "preview" in src/config/site.json: preview
// only shows the preview banner.
import { siteAddress } from '../i18n';

export function GET() {
  const body = `User-agent: *\nAllow: /\n\nSitemap: ${siteAddress('/sitemap-index.xml')}\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
