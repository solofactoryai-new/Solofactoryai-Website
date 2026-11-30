/* sitemap.xml: the public pages (src/config/site.ts) and the guides (src/data/guides), on the
   site's address. The privacy page is left out while it is a draft. */
import type { APIRoute } from "astro";
import { compareRoutes, sitemapPaths, routes } from "../config/site";
import { lastChecked } from "../data/compare";
import { guideHref, guides, guidesUpdated } from "../data/guides";

const privacyIsDraft = false; // Keep in step with `draft` in src/pages/privacy.astro.

/* A page carries a date only where the date is true. The comparison pages say when their facts
   were last checked; each guide says when it was last updated, and the guides page takes the
   newest of those. The other pages have no reliable date, and a made-up one would be worse than
   none. */
const dated = new Map<string, string>([
  ...Object.values(compareRoutes).map((p) => [p, lastChecked] as [string, string]),
  [routes.guides, guidesUpdated],
  ...guides.map((g) => [guideHref(g.slug), g.updated] as [string, string]),
]);

export const GET: APIRoute = ({ site }) => {
  const base = (site ?? new URL("https://solofactory.ai")).origin;
  const paths = [...sitemapPaths, routes.guides, ...guides.map((g) => guideHref(g.slug))];
  const urls = paths
    .filter((p) => !(privacyIsDraft && p === routes.privacy))
    .map((p) => `  <url><loc>${base}${p === "/" ? "/" : p}</loc>${dated.has(p) ? `<lastmod>${dated.get(p)}</lastmod>` : ""}</url>`)
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { "Content-Type": "application/xml" } });
};
