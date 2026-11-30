/* The comparison pages' facts, in one place, so the five pages never disagree (2026-11-30).
 *
 * Rules for this file:
 * - A fact about another product comes from that company's own public website, read on
 *   `lastChecked`, and its page is listed in `sources`. Say it in our own words; do not copy
 *   their marketing text.
 * - What we could not find stated publicly is written NOT_CONFIRMED, never guessed. It does not
 *   mean the product lacks the feature.
 * - `strengths` and the "choose" lists on the pages are our opinion and are labelled so.
 * - SoloFactory AI's own entry says only what is live in early access (checked against the
 *   product's STATUS.md, D-217 and D-218, on 2026-11-30). No price, no promise of revenue.
 * - Products change fast. When you re-check, update the fact, its source and `lastChecked`
 *   together. `firstPublished` stays.
 */
import { compareRoutes } from "../config/site";

export const firstPublished = "2026-11-30";
export const lastChecked = "2026-11-30";
export const lastCheckedLabel = "30 November 2026";
export const NOT_CONFIRMED = "Not publicly confirmed";

export type PlatformId = "solofactory" | "polsia" | "cofounder" | "nanocorp" | "marblism";

export interface Source {
  label: string;
  url: string;
}

export interface Platform {
  id: PlatformId;
  name: string;
  url: string;
  /* The company behind it, as its own site states. */
  maker: string;
  /* The kind of product, in two or three words (shown as a label). */
  kind: string;
  positioning: string;
  focus: string;
  /* One short paragraph that defines the product. Shown near the top of every page about it. */
  definition: string;
  audience: string;
  acquisition: string;
  productDev: string;
  marketingSales: string;
  autonomy: string;
  /* The same, in a few words, for the hub's table. */
  autonomyShort: string;
  approval: string;
  pricing: string;
  pricingShort: string;
  pricingUrl?: string;
  /* Our opinion. */
  strengths: string[];
  limits: string[];
  bestFor: string;
  sources: Source[];
}

export const platforms: Record<PlatformId, Platform> = {
  solofactory: {
    id: "solofactory",
    name: "SoloFactory AI",
    url: "https://solofactory.ai/",
    maker: "SoloFactory AI",
    kind: "AI business team",
    positioning: "An AI business team for 0-to-1 founders",
    focus: "Customer discovery and first revenue",
    definition:
      "SoloFactory AI is an AI business team for 0-to-1 founders. It helps a solo founder who has built a product find the people who need it, test whether they will commit, and win their first paying customers. The AI prepares the work (research, lists, drafts and analysis); the founder approves every step and sends every message.",
    audience:
      "Solo founders, technical or not, who have built software or a digital product, often with AI tools such as Lovable, Replit or Bolt, and do not have paying customers yet.",
    acquisition:
      "Researches the ideal customer with cited sources, finds real companies to approach and public posts where people describe the problem (each with a link), drafts first messages, writes interview guides, analyses your interview notes and tracks commitment: compliment, fact, time, intro, money.",
    productDev:
      "Does not write or deploy code. It suggests one small feature at a time from what customers ask for and writes the requirements for you to build in your own tool.",
    marketingSales:
      "First outreach only: message and follow-up drafts that you send yourself. No ads, no social posting and no email sending. Marketing and Sales AI Workers are planned, not available.",
    autonomy:
      "Low, by design. The AI prepares the work and nothing is sent, posted or run on your behalf.",
    autonomyShort: "AI prepares; the founder approves and sends",
    approval:
      "You approve each piece of work and send every message yourself. SoloFactory AI contacts no one for you.",
    pricing: "Pricing has not been announced. SoloFactory AI is in early access: you join the early-access list.",
    pricingShort: "Not announced (early access)",
    strengths: [
      "Built around one question: will anyone pay? Each step produces customer evidence, not activity.",
      "An honest read: a compliment is not counted as a commitment. Only time, an introduction or money is.",
      "Research, companies and public posts come with sources and links, so you can check them.",
      "You stay in control: nothing is sent, posted or spent for you.",
    ],
    limits: [
      "It is in early access and pricing is not announced.",
      "It does not build your product, run ads, post on social media or send email.",
      "It works best today for software and digital products.",
    ],
    bestFor: "A founder who has built something and needs to find out who will pay for it.",
    sources: [
      { label: "What SoloFactory AI does today", url: "/#first-customers" },
      { label: "Platform: what exists and what is planned", url: "/platform" },
      { label: "AI Workforce: each Worker and its status", url: "/ai-workforce" },
    ],
  },

  polsia: {
    id: "polsia",
    name: "Polsia",
    url: "https://polsia.com/",
    maker: "Polsia, Inc.",
    kind: "Autonomous AI",
    positioning: "AI that runs your company",
    focus: "Autonomous business operations",
    definition:
      "Polsia is an autonomous AI system from Polsia, Inc. that plans, builds and markets a company on the founder's behalf. Its website presents it as a founder's first employee: one AI that plans the roadmap, ships code, runs ads, replies to customers and posts on social media, around the clock.",
    audience:
      "Solo founders and people who want to start a company without hiring a team.",
    acquisition: `Meta ads with AI-generated image and video creatives, outbound email to people you specify with automatic follow-ups, and posting to connected social accounts on a schedule, according to its Terms and changelog. A built-in database for finding prospects: ${NOT_CONFIRMED}.`,
    productDev:
      "Yes. It writes and ships code and sets up the infrastructure: its Terms describe code repositories, databases, web services and mobile builds run through accounts Polsia manages or you connect.",
    marketingSales: `Ads, social posting, outbound email, customer replies and customer payments. Its homepage also says it closes deals; how that works: ${NOT_CONFIRMED}.`,
    autonomy:
      "High. Once a feature is switched on, scheduled work such as advertising and outreach runs on a prior, general approval, without approval for each run (Polsia's Terms, updated 17 September 2026).",
    autonomyShort: "Acts on its own, on a schedule, within the settings you enable",
    approval: `You set budgets, switch features on and off, connect or revoke accounts and steer by chat. A queue for approving each item before it goes out: ${NOT_CONFIRMED}.`,
    pricing: `Polsia has no public pricing page. Its homepage says it is free to start, with no credit card. Its Terms state a platform fee of 3% on customer payments received through Polsia and a 20% platform fee included in advertising budgets. Subscription price: ${NOT_CONFIRMED}.`,
    pricingShort: "Free to start; fees of 3% on payments and 20% on ad spend. Subscription price not published",
    pricingUrl: "https://polsia.com/terms",
    strengths: [
      "Breadth: product, hosting, ads, email, social posting and payments in one product.",
      "Real autonomy: it keeps working on a schedule without waiting for you.",
      "A quick start: free to begin, and built to get something live fast.",
      "Its fees are written out in its Terms.",
    ],
    limits: [],
    bestFor: "A founder who wants the AI to build and operate the whole company with little day-to-day involvement.",
    sources: [
      { label: "Polsia homepage", url: "https://polsia.com/" },
      { label: "Polsia Terms of Service (updated 17 September 2026)", url: "https://polsia.com/terms" },
      { label: "Polsia changelog", url: "https://polsia.com/changelog" },
    ],
  },

  cofounder: {
    id: "cofounder",
    name: "Cofounder",
    url: "https://cofounder.co/",
    maker: "The General Intelligence Company of New York",
    kind: "AI departments and tools",
    positioning: "Tools and agentic departments for running a company with AI",
    focus: "Business execution: build, sell and operate",
    definition:
      "Cofounder, from The General Intelligence Company of New York, gives an AI agent the tools to run a company: code and deploys, databases, domains, email, phone, payments, a CRM and ads. Its documentation describes connecting your own agent (such as Claude, ChatGPT, Codex or Cursor) to CofounderOS, and its homepage describes agentic departments with managers and shared context.",
    audience:
      "Founders who want to run a company with AI agents and are comfortable connecting and directing an agent of their own.",
    acquisition: `Finding prospects and keeping them in a built-in CRM, an email inbox, campaigns to contacts whose consent is recorded, social posting and replies, and ad campaigns (Cofounder's docs). Cold email sequences: ${NOT_CONFIRMED}.`,
    productDev:
      "Yes. The agent you connect writes the code; Cofounder provides the repository, hosting and database, and can set these up and manage them for you.",
    marketingSales:
      "A CRM, email campaigns, social posting, ads, SEO research, media generation and payments.",
    autonomy:
      "Medium to high, and it depends on the agent you connect. Its docs say the agent does the work and asks before it spends money or sets anything up. Email is sent directly unless you ask for drafts, and replies in the social inbox go out right away (Cofounder's docs).",
    autonomyShort: "Your connected agent does the work; it asks before spending money",
    approval:
      "Its docs say you make the decisions and the agent asks before spending or setting things up; its homepage says agents need approval for potentially dangerous actions. You can ask for email drafts to review before anything is sent.",
    pricing:
      "$40 per month per company, which includes $40 in credits each month; unused credits roll over and you can top up. Your own AI agent subscription (for example Claude or Codex) is separate, and metered services draw on the credits (Cofounder's pricing page).",
    pricingShort: "$40 per month per company, including $40 in credits; your AI agent subscription is separate",
    pricingUrl: "https://cofounder.co/pricing",
    strengths: [
      "A wide set of company tools behind one subscription: code, hosting, email, CRM, ads, social and payments.",
      "It works with the AI agent you already use, instead of replacing it.",
      "Clear guardrails on money: the agent asks before it spends.",
      "Detailed public documentation, including what the product does not do.",
    ],
    limits: [],
    bestFor: "A founder who already works with an AI agent and wants it to have every tool a company needs.",
    sources: [
      { label: "Cofounder homepage", url: "https://cofounder.co/" },
      { label: "Cofounder pricing", url: "https://cofounder.co/pricing" },
      { label: "Cofounder docs: introduction", url: "https://docs.cofounder.co/introduction" },
      { label: "Cofounder docs: email", url: "https://docs.cofounder.co/guide/email" },
      { label: "Cofounder docs: communicate and sell", url: "https://docs.cofounder.co/guide/communicate-and-sell" },
    ],
  },

  nanocorp: {
    id: "nanocorp",
    name: "NanoCorp",
    url: "https://nanocorp.so/",
    maker: "Phospho Inc.",
    kind: "Autonomous AI",
    positioning: "Describe a business; AI agents build and run it",
    focus: "AI business creation and operations",
    definition:
      "NanoCorp, operated by Phospho Inc., is a platform where AI agents create and run autonomous businesses. You describe a business, and one main agent per business builds it and runs it in turns. Each business comes with a website, an email address, a checkout, a code repository and a balance of earnings you can withdraw (NanoCorp's docs).",
    audience:
      "Founders who want to start a business from an idea without code, a team or operations work. Its homepage says: founders, not engineers. Existing projects can be brought in.",
    acquisition:
      "Its homepage says the agent prospects, emails customers and runs Meta ads.",
    productDev:
      "Yes. The agent builds the website or app and publishes it; each business has its own code repository.",
    marketingSales: "A checkout for products and monthly plans, email outreach, Meta ads and daily reports.",
    autonomy:
      "High. At scheduled check-ins the agent does the next useful thing by itself, including sending emails for the business and opening live sales (NanoCorp's changelog, November 2026).",
    autonomyShort: "Acts on its own at scheduled check-ins; asks before spending or posting publicly",
    approval:
      "Its changelog says the agent still asks before a public post, spending, a price change or a deletion. You steer by chat, can turn check-ins off, and approve goals.",
    pricing:
      "The founding interview is free. The Founder plan starts at $30 per month for 30 credits, with larger tiers up to 2,000 credits a month; credits roll over. NanoCorp charges a 3% fee on withdrawals (NanoCorp's pricing page).",
    pricingShort: "From $30 per month for 30 credits; 3% fee on withdrawals",
    pricingUrl: "https://www.nanocorp.so/pricing",
    strengths: [
      "One place for the whole business: site, checkout, email, ads and code.",
      "Unusually detailed public docs and a weekly changelog.",
      "Simple, published pricing.",
      "You can run it from an AI assistant you already use.",
    ],
    limits: [],
    bestFor: "A founder starting from an idea who wants an agent to build the business and keep it running.",
    sources: [
      { label: "NanoCorp homepage", url: "https://www.nanocorp.so/" },
      { label: "NanoCorp pricing", url: "https://www.nanocorp.so/pricing" },
      { label: "NanoCorp docs: how it works", url: "https://docs.nanocorp.so/how-it-works" },
      { label: "NanoCorp changelog (What's new)", url: "https://www.nanocorp.so/whats-new" },
      { label: "NanoCorp Terms of Service", url: "https://www.nanocorp.so/terms" },
    ],
  },

  marblism: {
    id: "marblism",
    name: "Marblism",
    url: "https://www.marblism.com/",
    maker: "Marblism, Inc.",
    kind: "AI employees",
    positioning: "AI employees for everyday business tasks",
    focus: "Business automation: inbox, social, SEO, leads, calls and website",
    definition:
      "Marblism is a team of AI employees for small businesses. One subscription includes seven named AI workers: Eva (executive assistant), Sonny (social media manager), Stan (lead generation), Penny (SEO writer), Rachel (phone receptionist), Walter (website builder) and Linda (legal assistant).",
    audience:
      "Owners of small businesses who are doing everything themselves. Its pricing page names solopreneurs, artisans, e-commerce, coaches, agencies and startups.",
    acquisition: `Stan finds leads in a contact database, writes personalised outreach from your own inbox and works on LinkedIn; Sonny posts on social media; Penny writes SEO articles; Rachel answers calls. Managing paid ads: ${NOT_CONFIRMED}.`,
    productDev: `Websites. Walter builds a website and keeps testing its headlines, photos and buttons. Building software products or apps: ${NOT_CONFIRMED}.`,
    marketingSales:
      "Social content, SEO articles, outbound email and LinkedIn outreach with follow-up, and phone answering.",
    autonomy:
      "Varies by AI employee. Eva drafts replies and waits for you to approve before anything is sent; Stan's page says you approve what goes out. The AI employees work in the background, around the clock.",
    autonomyShort: "AI employees work in the background; approval depends on the employee",
    approval:
      "Eva's drafts wait in your inbox for approval, and Stan's page says you approve what goes out and step in when a lead is ready to talk.",
    pricing:
      "One plan with all seven AI employees: $44 per month billed monthly, or $24 per month billed yearly, with a 7-day money-back guarantee (Marblism's pricing page). The plan includes a monthly amount of AI work measured in hours; unused hours do not roll over (Marblism's help centre).",
    pricingShort: "$44 per month, or $24 per month billed yearly, for all seven AI employees",
    pricingUrl: "https://www.marblism.com/pricing",
    strengths: [
      "Covers the daily running of a small business: inbox, calendar, social media, SEO, leads, calls and a website.",
      "One published price for all seven AI employees, with unlimited businesses and team members.",
      "Named roles that are easy to understand and hand work to.",
      "It works in tools you already use, such as your inbox and LinkedIn.",
    ],
    limits: [],
    bestFor: "A small business that already has customers and wants routine work taken off the owner's desk.",
    sources: [
      { label: "Marblism homepage", url: "https://www.marblism.com/" },
      { label: "Marblism pricing", url: "https://www.marblism.com/pricing" },
      { label: "Marblism: Eva, executive assistant", url: "https://www.marblism.com/ai-employees/eva" },
      { label: "Marblism: Stan, lead generation", url: "https://www.marblism.com/ai-employees/stan" },
      { label: "Marblism: Walter, website builder", url: "https://www.marblism.com/ai-employees/walter" },
      { label: "Marblism help centre: credits and hours", url: "https://help.marblism.com/en/articles/16013022-how-do-credits-and-hours-work" },
    ],
  },
};

/* The rows of the one-to-one feature tables, in order. */
export const vsRows: { label: string; key: "positioning" | "audience" | "acquisition" | "productDev" | "marketingSales" | "autonomy" | "approval" | "pricing" }[] = [
  { label: "Core positioning", key: "positioning" },
  { label: "Built for", key: "audience" },
  { label: "Finding customers", key: "acquisition" },
  { label: "Building the product", key: "productDev" },
  { label: "Marketing and sales", key: "marketingSales" },
  { label: "Level of autonomy", key: "autonomy" },
  { label: "Founder approval and control", key: "approval" },
  { label: "Pricing", key: "pricing" },
];

/* SoloFactory AI's customer-first journey, as it works in early access today. */
export const journey: { step: string; text: string }[] = [
  { step: "Describe what you built", text: "One answer becomes an idea brief that names the riskiest assumptions to test first." },
  { step: "Find who needs it", text: "Ideal-customer research with sources, real companies to approach, and public posts where people describe the problem." },
  { step: "Reach out and listen", text: "First messages drafted for you to send, interview guides, and AI analysis of your interview notes." },
  { step: "Get the honest read", text: "Each customer's commitment on one ladder: compliment, fact, time, intro, money." },
  { step: "Decide", text: "A 21-day validation sprint ends in a clear decision, with a weekly review and a recommended next action." },
];

/* The three kinds of product people mix up (the hub explains them). */
export const models: { name: string; text: string; examples: string }[] = [
  {
    name: "Autonomous AI agents",
    text: "Software that is given a goal and acts on it without waiting for you: it writes code, publishes pages, sends email or runs ads on a schedule. You set limits and budgets, then review what it did.",
    examples: "On this page: Polsia and NanoCorp.",
  },
  {
    name: "AI employees",
    text: "AI workers with a job title, each handling one ongoing function of a business that already runs, such as the inbox, social media, lead generation or the phone.",
    examples: "On this page: Marblism.",
  },
  {
    name: "AI business teams",
    text: "AI that works on your business with you: it prepares research, lists, drafts and analysis around one goal, and you approve each step and act on it yourself.",
    examples: "On this page: SoloFactory AI.",
  },
];

/* The comparison pages, for the links between them. */
export const comparePages: { href: string; label: string; text: string }[] = [
  { href: compareRoutes.hub, label: "All AI business platforms compared", text: "SoloFactory AI, Polsia, Cofounder, NanoCorp and Marblism in one table." },
  { href: compareRoutes.polsia, label: "SoloFactory AI vs Polsia", text: "An AI that runs the company, or an AI team that helps you find who will pay." },
  { href: compareRoutes.cofounder, label: "SoloFactory AI vs Cofounder", text: "Tools for your AI agent to run a company, or a guided path to first customers." },
  { href: compareRoutes.marblism, label: "SoloFactory AI vs Marblism", text: "AI employees for daily business tasks, or an AI business team for 0 to 1." },
  { href: compareRoutes.polsiaAlternatives, label: "Polsia alternatives", text: "Four alternatives to Polsia for solo founders, and when Polsia is still the right choice." },
];
