/* sitemap.xml: the public pages (src/config/site.ts), on the site's address. The privacy page is
   left out while it is a draft. */
import type { APIRoute } from "astro";
import { compareRoutes, sitemapPaths, routes } from "../config/site";
import { lastChecked } from "../data/compare";

const privacyIsDraft = false; // Keep in step with `draft` in src/pages/privacy.astro.

/* The comparison pages say when their facts were last checked, so they carry that date. The
   other pages have no reliable date, and a made-up one would be worse than none. */
const compared = new Set<string>(Object.values(compareRoutes));

export const GET: APIRoute = ({ site }) => {
  const base = (site ?? new URL("https://solofactory.ai")).origin;
  const urls = sitemapPaths
    .filter((p) => !(privacyIsDraft && p === routes.privacy))
    .map((p) => `  <url><loc>${base}${p === "/" ? "/" : p}</loc>${compared.has(p) ? `<lastmod>${lastChecked}</lastmod>` : ""}</url>`)
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { "Content-Type": "application/xml" } });
};
