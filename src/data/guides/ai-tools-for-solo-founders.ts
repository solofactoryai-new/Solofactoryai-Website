/* Keywords (research of 2026-11-30): ai tools for solo founders; ai tools for solopreneurs;
   solopreneur tech stack; ai tools for non technical founders; ai tools for startup founders.

   Rules for this guide, as for the comparison pages (src/data/compare.ts):
   - Every line about a product comes from that product's own website, read on `checked`, said in
     our own words. `url` is the page that was read. No prices, ratings or user counts.
   - `free` records only whether the site stated a free plan or tier on that date.
   - Not a ranking: we have not tested these tools side by side, and the text says so.
   - Re-check before changing `checked`. Two tools (Perplexity, Canva) are left out because their
     sites would not load for the check; add them only after reading their sites.
   - The AI business platforms come from src/data/compare.ts, so the two never disagree. */
import { compareRoutes } from "../../config/site";
import { platforms } from "../compare";
import type { Guide, Source } from "./types";

const checked = "30 November 2026";

interface Tool {
  name: string;
  says: string;
  free: string;
  url: string;
}

const YES = "Yes";

const build: Tool[] = [
  { name: "Lovable", says: "Calls itself an AI software engineer: you chat, and it builds websites and web apps. Its site says no technical knowledge is needed.", free: YES, url: "https://lovable.dev/pricing" },
  { name: "Bolt", says: "A chat-driven AI builder for websites, apps and prototypes, with hosting, a database and sign-in included.", free: YES, url: "https://bolt.new/" },
  { name: "Replit", says: "You describe what you want in plain language, and it builds and launches apps, sites and tools in one place.", free: "Its homepage mentions a free mode; no plan named Free", url: "https://replit.com/" },
  { name: "v0 by Vercel", says: "Builds full-stack web apps from a prompt, makes interfaces from wireframes or mock-ups, and deploys on Vercel.", free: YES, url: "https://v0.app/" },
  { name: "Cursor", says: "A coding agent for building software, aimed at people and teams who build software.", free: YES, url: "https://cursor.com/" },
];

const assistants: Tool[] = [
  { name: "ChatGPT", says: "OpenAI's general AI assistant: chat for questions and everyday help, producing documents, slides and spreadsheets, and coding.", free: YES, url: "https://chatgpt.com/overview/" },
  { name: "Claude", says: "Anthropic's AI assistant for working through problems: it handles large amounts of information, brainstorms, and writes text and code.", free: YES, url: "https://claude.com/" },
  { name: "Gemini", says: "Google's AI assistant: chat, live voice, image and video generation, deep research and multi-step tasks.", free: "Yes, with a Google Account", url: "https://gemini.google/us/about/?hl=en" },
];

const calls: Tool[] = [
  { name: "Granola", says: "An AI notepad for meetings. It transcribes from your computer's audio, without a bot joining the call, and produces notes and follow-ups.", free: YES, url: "https://www.granola.ai/" },
  { name: "Otter", says: "An AI notetaker that records and transcribes meetings into searchable notes, summaries and action items.", free: YES, url: "https://otter.ai/" },
  { name: "Fireflies.ai", says: "An AI notetaker that records, transcribes and summarises meetings and makes them searchable.", free: YES, url: "https://fireflies.ai/" },
];

const booking: Tool[] = [
  { name: "Calendly", says: "Meeting scheduling software, now with an AI scheduling assistant and meeting recaps.", free: YES, url: "https://calendly.com/" },
  { name: "Cal.com", says: "Scheduling software that reads your availability from your calendars and lets people book through a shared link.", free: "Yes, for individuals", url: "https://cal.com/" },
];

const pages: Tool[] = [
  { name: "Carrd", says: "A builder for simple one-page sites, such as a profile or a landing page that collects email addresses.", free: YES, url: "https://carrd.com/" },
  { name: "Framer", says: "A website builder with an AI design agent. Hosting, a content system, analytics and SEO are built in.", free: YES, url: "https://www.framer.com/" },
];

const payments: Tool[] = [
  { name: "Stripe Payment Links", says: "Creates a checkout page hosted by Stripe, without code, that you share as a link.", free: "No free plan as such. Its pricing page says there are no set-up or monthly fees", url: "https://stripe.com/payments/payment-links" },
  { name: "Gumroad", says: "A platform for selling digital products, subscriptions and lessons through a storefront or your own site.", free: "No free plan as such. Its pricing page says it charges no monthly fee and charges on each sale", url: "https://gumroad.com/" },
];

const automation: Tool[] = [
  { name: "Zapier", says: "A platform for building and running automated AI workflows and agents across the apps you connect.", free: YES, url: "https://zapier.com/" },
  { name: "Make", says: "A visual AI automation platform for connecting apps, data and AI models. Its site says no coding is needed.", free: YES, url: "https://www.make.com/" },
  { name: "n8n", says: "A platform for building AI agents and automated workflows you can inspect step by step, with an option to host it yourself.", free: "Not stated. Paid cloud plans with a free trial, and a self-hosted Community Edition", url: "https://n8n.io/" },
];

const notes: Tool[] = [
  { name: "Notion", says: "A workspace that brings documents, projects and meetings together.", free: YES, url: "https://www.notion.com/" },
];

const all = [...build, ...assistants, ...calls, ...booking, ...pages, ...payments, ...automation, ...notes];
const withFreePlan = all.filter((t) => t.free.startsWith(YES)).length;

const head = ["Tool", "What its own site says it does", "Free plan stated?"];
const link = (t: Tool) => `<a href="${t.url}" target="_blank" rel="noopener">${t.name}</a>`;
const rows = (tools: Tool[]) => tools.map((t) => [link(t), t.says, t.free]);
const table = (caption: string, tools: Tool[]) => ({ type: "table" as const, caption, head, rows: rows(tools) });

const others = (["polsia", "cofounder", "nanocorp", "marblism"] as const).map((id) => platforms[id]);
/* "Tools and..." becomes "tools and..." inside a sentence; "AI employees" stays as it is. */
const lower = (s: string) => (/^[A-Z][a-z]/.test(s) ? s.charAt(0).toLowerCase() + s.slice(1) : s);

const sources: Source[] = [
  ...all.map((t) => ({ label: `${t.name}: its own website`, url: t.url })),
  ...others.map((p) => ({ label: `${p.name}: its own website`, url: p.url })),
  { label: "Lemon Squeezy: notice that sign-ups are closed", url: "https://www.lemonsqueezy.com/" },
];

export const aiToolsForSoloFounders: Guide = {
  slug: "ai-tools-for-solo-founders",
  topic: "Tools",
  title: "AI Tools for Solo Founders: A Stack by Job (2026)",
  description:
    "AI tools for solo founders, grouped by job: building, research, customer calls, payments and automation. What each tool's own site says it does.",
  h1: "AI tools for solo founders: a stack by job",
  card: `${all.length} tools grouped by the job each one does, described from their own websites, and what no tool does for you.`,
  answer: [
    `A solo founder needs fewer tools than long lists suggest. Choose by job, not by popularity: one tool to build the product, one general AI assistant, one way to keep notes on customer calls, one way to be paid, and automation only when something repeats. Below are ${all.length} tools grouped by job, each described from its own website on ${checked}.`,
    "The tools below help you make, run or prepare something. Finding out who will pay for it is a separate job, and the easiest one to leave until last.",
  ],
  takeaways: [
    "Pick one tool for each job you have today. Add another only when something is blocked.",
    "A general AI assistant covers research, writing and planning for a long time before you need a specialist tool.",
    `${withFreePlan} of the ${all.length} tools here stated a free plan on their own site on ${checked}. Plans change, so check each pricing page.`,
    "No tool on this list has the customer conversation for you.",
    "This is not a ranking. We read each product's own site; we have not tested the tools side by side.",
  ],
  sections: [
    {
      id: "how-to-choose",
      title: "How to choose AI tools as a solo founder",
      blocks: [
        {
          type: "list",
          items: [
            `<strong>Start from the job that is blocked this week.</strong> If the product does not exist, you need a builder. If it exists and nobody uses it, another builder will not help.`,
            `<strong>One tool for each job.</strong> Comparing five builders is a way of not building.`,
            `<strong>Try the free plan on one real task.</strong> Keep the tool you finished the task with.`,
            `<strong>Check that you can get your work out.</strong> Code, notes, customer lists: before you depend on a tool, find out how to export from it.`,
            `<strong>Add tools when work repeats.</strong> Automate the thing you have done by hand five times, not the thing you imagine doing.`,
          ],
        },
      ],
    },
    {
      id: "the-stack",
      title: "The solopreneur tech stack, by job",
      blocks: [
        {
          type: "p",
          html: `Each description is what the product's own website said on ${checked}, in our words. "Free plan stated" means the site listed a free plan or tier on that date. We give no prices, because they change.`,
        },
        { type: "h3", text: "1. Build the product" },
        table("AI tools for building a product, as described on their own websites", build),
        { type: "h3", text: "2. Think, write and research" },
        table("General AI assistants, as described on their own websites", assistants),
        { type: "h3", text: "3. Find out who will pay" },
        {
          type: "table",
          caption: "A tool for finding first customers and validating demand",
          head,
          rows: [
            [
              `<a href="/platform">SoloFactory AI</a> (ours)`,
              "An AI business team for solo founders: it researches who needs the product, finds companies and public posts to approach, drafts first messages for you to send, analyses your interview notes and tracks whether customers commit.",
              "In early access. Pricing has not been announced",
            ],
          ],
        },
        {
          type: "p",
          html: `A different group of platforms offers to run business work for you: ${others.map((p) => `${p.name} (${lower(p.positioning)})`).join(", ")}. We compare them with SoloFactory AI, with sources, on the <a href="${compareRoutes.hub}">comparison pages</a>.`,
        },
        { type: "h3", text: "4. Keep notes on customer calls" },
        table("AI note-taking tools for calls, as described on their own websites", calls),
        {
          type: "note",
          title: "Ask before you record",
          html: `Tell the person at the start of the call that you would like to record or transcribe it, and accept a no. Notes in their own words, written straight after the call, are enough.`,
        },
        { type: "h3", text: "5. Book the calls" },
        table("Scheduling tools, as described on their own websites", booking),
        { type: "h3", text: "6. Put up a page" },
        table("Website and landing page builders, as described on their own websites", pages),
        { type: "h3", text: "7. Take payment" },
        table("Tools for taking a first payment, as described on their own websites", payments),
        {
          type: "note",
          title: "Check that a tool is still open",
          html: `Lists go out of date. If one recommends Lemon Squeezy for payments: on ${checked} its own site said that sign-ups are closed and that it will shut down on 31 March 2027.`,
        },
        { type: "h3", text: "8. Automate what repeats, and keep your notes" },
        table("Automation and note-keeping tools, as described on their own websites", [...automation, ...notes]),
      ],
    },
    {
      id: "by-stage",
      title: "A minimal stack for each stage",
      blocks: [
        {
          type: "table",
          caption: "The smallest useful set of tools at each stage of a solo business",
          head: ["Where you are", "What you need", "What can wait"],
          rows: [
            ["Just an idea", "A general AI assistant, somewhere to keep notes, and a way to book calls", "A builder, payments, automation"],
            ["Building", "One builder and the assistant", "Automation, a polished website"],
            ["Built, with no customers", "A way to find and contact the right people, notes on each call, and a payment link", "More features, adverts, automation"],
            ["First customers", "The same, plus automation for whatever you now do by hand every week", "A second tool for any job"],
          ],
        },
        {
          type: "p",
          html: `If you are in the third row, start with <a href="/guides/built-an-app-nobody-uses-it">what to do when nobody uses the app you built</a>.`,
        },
      ],
    },
    {
      id: "non-technical",
      title: "AI tools for non-technical founders",
      blocks: [
        {
          type: "p",
          html: `Going by what each site says, the builders fall into two groups. Lovable, Bolt, Replit and v0 describe building from a description or a chat; Lovable's site says no technical knowledge is needed, and Replit's says you describe what you want in plain language. Cursor describes itself as a coding agent for people who build software.`,
        },
        {
          type: "p",
          html: `So a founder who does not code would normally start in the first group. We have not tested them against each other, so we do not name a best one. Use the free plan or free mode to build the same small thing in two of them, and keep the one you got furthest with.`,
        },
      ],
    },
    {
      id: "what-tools-do-not-do",
      title: "What no tool on this list does for you",
      blocks: [
        {
          type: "p",
          html: `Every tool above helps you make, run or prepare something. None of them sits across from a customer, hears what the problem costs them and asks them to pay. That conversation is still yours.`,
        },
        {
          type: "p",
          html: `AI helps on both sides of it: before, by working out who to approach and what to ask, and after, by pulling out what was said. The guides on <a href="/guides/first-paying-customers">first paying customers</a> and <a href="/guides/customer-discovery-interviews">customer discovery interviews</a> cover the part in the middle.`,
        },
      ],
    },
    {
      id: "how-we-checked",
      title: "How we checked these tools",
      blocks: [
        {
          type: "list",
          items: [
            `We read each product's own website on ${checked} and described it in our own words. The pages are listed under Sources.`,
            `We did not test the tools side by side, so the order within each table means nothing.`,
            `We list no prices. "Free plan stated" records what the site said on that date and nothing more.`,
            `Two well-known tools, Perplexity and Canva, are not included because we could not read their sites on that date.`,
            `We make SoloFactory AI, which appears in one table and is marked as ours.`,
          ],
        },
      ],
    },
  ],
  product: {
    does: [
      "Built for one job: finding who needs the product and whether they will commit. A general AI assistant can help with parts of this; we have not tested them side by side.",
      "Researches your ideal customer with sources, and finds real companies and public posts to approach, each with a link.",
      "Drafts first messages for you to send, writes interview guides and analyses your notes after each conversation.",
      "Turns what customers ask for into small features, each with a requirements document to give to the builder you already use.",
    ],
    doesNot:
      "It does not write code, host your app, record calls, take payments or automate other tools, and it sends nothing on your behalf. It is in early access and its pricing has not been announced.",
  },
  faq: [
    {
      q: "What is the best AI tool for solopreneurs?",
      a: "There is no single best one, because the tools do different jobs. Start with a general AI assistant, which covers research, writing and planning, and add one tool for whichever job is blocking you this week: a builder if there is no product, a way to reach customers if there is.",
    },
    {
      q: "What AI tools do I need to start a business alone?",
      a: "Very few. A general AI assistant, one tool to build the product, a way to book and take notes on customer calls, and a payment link will take a solo founder to first customers. Automation and specialist tools can wait until something repeats.",
    },
    {
      q: "How much does a solopreneur tech stack cost?",
      a: `We do not list prices, because they change. On ${checked}, ${withFreePlan} of the ${all.length} tools in this guide stated a free plan on their own website, so a first stack can start without a budget. Check each pricing page before relying on that.`,
    },
    {
      q: "Can AI tools run a business for me?",
      a: "Some platforms are built to run business tasks with little involvement from you, and our comparison pages describe what each one says it does. Whichever you choose, someone still has to find out whether real customers will pay, and that takes conversations with them.",
    },
    {
      q: "Which AI app builder should a non-technical founder use?",
      a: "We have not tested them against each other, so we do not rank them. Lovable, Bolt, Replit and v0 each describe building from a chat or a plain-language description. Build one small, real thing on the free plan or free mode of two of them and keep the one you got furthest with.",
    },
    {
      q: "Do I need all the tools in a solopreneur tech stack?",
      a: "No. A long list describes what a business might use once it has customers. Before that, every tool you add is something else to learn. Add a tool when a job is blocked, not because it appears on a list.",
    },
  ],
  sources,
  related: ["built-an-app-nobody-uses-it", "vibe-coded-app-no-users", "first-paying-customers"],
  published: "2026-11-30",
  updated: "2026-11-30",
};
