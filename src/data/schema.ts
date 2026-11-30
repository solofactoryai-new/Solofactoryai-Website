/* The words and identifiers used in the site's structured data (JSON-LD), in one place, so
 * every page describes SoloFactory AI the same way (the SEO, AEO and GEO pass, 2026-11-30).
 *
 * Each thing has one "@id" on the site's address; pages refer to it by that id instead of
 * describing it again:
 *   /#organization  the company           (Base.astro, every page)
 *   /#website       the website           (Base.astro, every page)
 *   /#founder       the founder           (Base.astro, every page)
 *   /#software      the product           (the homepage, Platform and the comparison pages)
 *
 * Say only what is true today: no price, rating, review or customer count. */

/* One sentence that says what SoloFactory AI is. Used wherever a machine asks. */
export const ORG_DESCRIPTION =
  "SoloFactory AI is an AI business team for solo founders. It helps a founder who has built a product find the people who need it, validate demand and win their first paying customers. The AI prepares the work; the founder approves every step and sends every message.";

export const SITE_NAME = "SoloFactory AI";
export const X_HANDLE = "@solofactoryai";

type Node = Record<string, unknown>;

export const ids = (site: URL) => {
  const abs = (path: string) => new URL(path, site).toString();
  return {
    abs,
    organization: abs("/#organization"),
    website: abs("/#website"),
    founder: abs("/#founder"),
    software: abs("/#software"),
  };
};

/* The product, as software. No "offers": pricing has not been announced. */
export const softwareNode = (site: URL): Node => {
  const id = ids(site);
  return {
    "@type": "SoftwareApplication",
    "@id": id.software,
    name: SITE_NAME,
    url: id.abs("/"),
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    description: ORG_DESCRIPTION,
    publisher: { "@id": id.organization },
  };
};

export interface Crumb {
  label: string;
  href?: string;
}

/* A page and its breadcrumb trail. `crumbs` leaves out Home, which is always first. */
export const pageNodes = (
  site: URL,
  pathname: string,
  page: { type?: string; name: string; description: string; crumbs: Crumb[]; extra?: Node },
): Node[] => {
  const id = ids(site);
  const url = id.abs(pathname);
  const trail = [{ label: "Home", href: "/" }, ...page.crumbs];
  const nodes: Node[] = [
    {
      "@type": page.type ?? "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: page.name,
      description: page.description,
      isPartOf: { "@id": id.website },
      inLanguage: "en-GB",
      ...(page.crumbs.length ? { breadcrumb: { "@id": `${url}#breadcrumb` } } : {}),
      ...page.extra,
    },
  ];
  if (page.crumbs.length) {
    nodes.push({
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: trail.map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: c.label,
        item: c.href ? id.abs(c.href) : url,
      })),
    });
  }
  return nodes;
};
