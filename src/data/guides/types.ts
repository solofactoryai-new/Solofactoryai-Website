/* The shape of a guide (/guides, added 2026-11-30). Each guide is one file in this folder and
 * answers one question founders search for (the keyword research of 2026-11-30). The template
 * (src/pages/guides/[slug].astro) turns these blocks into the page, so every guide has the same
 * structure: the short answer first, the method, things to copy, where SoloFactory AI helps,
 * common questions and sources.
 *
 * Rules for every guide:
 * - Answer first, in plain words. The `answer` is what a search engine or an AI tool will quote.
 * - Teach the whole method. A reader should be able to do it without SoloFactory AI.
 * - No invented numbers. A statistic or a research finding needs a source in `sources`; where
 *   no honest number exists, say so. Our own starting points (how many people to list, how long
 *   to run a test) are worded as suggestions or as our view. Examples are labelled as examples.
 * - `product` says only what SoloFactory AI does in early access today (the same facts as
 *   src/data/compare.ts and src/data/pageFaqs.ts). No price, no promise of customers or revenue.
 * - A fact about another product or a book comes from its own site, and is listed in `sources`.
 *
 * Text marked "html" may use <a>, <strong> and <em>. Everything else is plain text. */

/* A book has no address: leave `url` out and it is listed as plain text. */
export interface Source {
  label: string;
  url?: string;
}

export interface Qa {
  q: string;
  a: string;
}

export type Block =
  | { type: "p"; html: string }
  | { type: "h3"; text: string }
  /* Short points. `ordered` numbers them. */
  | { type: "list"; items: string[]; ordered?: boolean }
  /* Numbered steps, each with a short title. */
  | { type: "steps"; items: { title: string; html: string }[] }
  /* Something to copy: a message, a script or a checklist. `body` keeps its line breaks. */
  | { type: "template"; label: string; subject?: string; body: string; note?: string }
  | { type: "table"; caption: string; head: string[]; rows: string[][] }
  /* A boxed note: a caution, an example or a rule of thumb. */
  | { type: "note"; title: string; html: string };

export interface Section {
  /* The heading's address on the page (#id) and its entry in "On this page". */
  id: string;
  title: string;
  blocks: Block[];
}

export type Topic = "No users yet" | "First customers" | "Customer interviews" | "Validation" | "Tools";

export interface Guide {
  slug: string;
  topic: Topic;
  /* The page title in search results and browser tabs. */
  title: string;
  description: string;
  h1: string;
  /* One line for the guides page and the "related guides" links. */
  card: string;
  /* The short answer, shown first: two or three short paragraphs of plain text. */
  answer: string[];
  /* The points a reader should leave with. */
  takeaways: string[];
  sections: Section[];
  /* Where SoloFactory AI helps with this, today. Honest and short. */
  product: {
    does: string[];
    doesNot: string;
  };
  faq: Qa[];
  sources: Source[];
  /* Slugs of the guides to read next. */
  related: string[];
  published: string;
  updated: string;
}

const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/* "2026-11-30" as "30 November 2026". */
export const dateLabel = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${months[m - 1]} ${y}`;
};

const strip = (html: string) => html.replace(/<[^>]+>/g, " ");

/* Every word a reader sees in a guide, for the reading time. */
const words = (g: Guide) => {
  const parts: string[] = [...g.answer, ...g.takeaways, ...g.product.does, g.product.doesNot];
  for (const s of g.sections) {
    parts.push(s.title);
    for (const b of s.blocks) {
      if (b.type === "p") parts.push(strip(b.html));
      else if (b.type === "h3") parts.push(b.text);
      else if (b.type === "list") parts.push(...b.items.map(strip));
      else if (b.type === "steps") parts.push(...b.items.map((i) => `${i.title} ${strip(i.html)}`));
      else if (b.type === "template") parts.push(b.label, b.subject ?? "", b.body, b.note ?? "");
      else if (b.type === "table") parts.push(...b.head, ...b.rows.flat().map(strip));
      else if (b.type === "note") parts.push(b.title, strip(b.html));
    }
  }
  for (const f of g.faq) parts.push(f.q, f.a);
  return parts.join(" ").split(/\s+/).filter(Boolean).length;
};

export const wordCount = words;

/* Minutes to read, at about 220 words a minute. */
export const readMinutes = (g: Guide) => Math.max(2, Math.round(words(g) / 220));
