/* The words of each comparison page (2026-11-30). The facts they rest on are in compare.ts;
 * keep the two in step. Anything here about who a product suits or which to choose is
 * SoloFactory AI's opinion, and the pages label it "Our analysis". Be fair to the other product:
 * say what it is good at, never claim it lacks something we could not confirm, and never say
 * SoloFactory AI is simply "better". FAQ answers are shown on the page as plain text under question
 * headings, so each must stand on its own. */
import { compareRoutes } from "../config/site";
import { lastCheckedLabel, type PlatformId } from "./compare";

export interface Qa {
  q: string;
  a: string;
}

export interface VsPage {
  them: Exclude<PlatformId, "solofactory">;
  slug: string;
  href: string;
  title: string;
  description: string;
  h1: string;
  lead: string;
  philosophyTitle: string;
  philosophy: string[];
  autonomy: string[];
  acquisition: { them: string; us: string };
  product: { them: string; us: string };
  pricingNote: string;
  chooseThem: string[];
  chooseUs: string[];
  faq: Qa[];
}

const slugOf = (href: string) => href.split("/").pop() as string;

export const vsPages: VsPage[] = [
  {
    them: "polsia",
    slug: slugOf(compareRoutes.polsia),
    href: compareRoutes.polsia,
    title: "SoloFactory AI vs Polsia: Which AI Business Platform Is Right for You?",
    description:
      "SoloFactory AI vs Polsia: autonomy, finding customers, product building and pricing. Polsia runs the company; SoloFactory AI helps you find who will pay.",
    h1: "SoloFactory AI vs Polsia",
    lead: "Polsia is an autonomous AI that builds and operates a company for you. SoloFactory AI is an AI business team that helps you find out who will pay for what you have already built, with you approving every step. They solve different problems, so the right choice depends on which problem is yours.",
    philosophyTitle: "Run the company for me, or help me find my customers",
    philosophy: [
      "Polsia starts from the idea that a company can be operated by AI. Give it a business, switch on what you want, and it plans, builds and markets around the clock. The founder's job is to set direction and limits.",
      "SoloFactory AI starts from a narrower belief: for a product that is already built, the scarce thing is not more output but proof that someone will pay. So it concentrates on one job, finding customers and reading their commitment honestly, and leaves the conversations to the founder.",
      "Neither view is wrong; they suit different moments. If nothing exists yet and you want it built and running, autonomy is the point. If something exists and nobody is paying, more automation rarely tells you why.",
    ],
    autonomy: [
      "With Polsia, the AI does the work and acts on it. Its Terms say scheduled operations such as advertising and outreach run on a prior, general approval, without approval for each run. You control it through settings, budgets and chat.",
      "With SoloFactory AI, the AI prepares and the founder acts. It researches, lists and drafts, and nothing is sent, posted or spent on your behalf. That is slower, deliberately: the first conversations with customers are where a founder learns the most.",
    ],
    acquisition: {
      them: "Polsia works on reach. It runs Meta ads with AI-generated image and video creatives, sends outbound email with automatic follow-ups to people you specify, and posts to your connected social accounts on a schedule. A built-in way to find prospects is not publicly confirmed.",
      us: "SoloFactory AI works on evidence. It researches your ideal customer with sources, finds real companies and public posts where people describe the problem, and drafts your first messages for you to send. Then it tracks what each person actually committed: a compliment, a fact, time, an introduction or money.",
    },
    product: {
      them: "Polsia builds. Its Terms describe creating code repositories, databases, hosted web services and mobile builds, and each company can be given a subdomain with an auto-generated landing page.",
      us: "SoloFactory AI does not build your product. It assumes you have one, or can build with a tool such as Lovable, Replit or Bolt. It suggests one small feature at a time from what customers ask for, and writes the requirements for you to build.",
    },
    pricingNote: "We list no Polsia subscription price because Polsia does not publish one.",
    chooseThem: [
      "You want an AI to build and operate a business with as little of your time as possible.",
      "You are starting from an idea and want a site, a product and marketing set up for you.",
      "You are comfortable with the AI sending email, posting and spending an ad budget within limits you set.",
      "You want code, hosting, ads and payments handled in one place.",
    ],
    chooseUs: [
      "You have built a product and do not have paying customers yet.",
      "You want to know who needs it, and whether they will pay, before you spend on ads or more features.",
      "You want to talk to customers yourself and approve everything that goes out in your name.",
      "You want an honest read on commitment, not a count of activity.",
    ],
    faq: [
      {
        q: "What is the difference between SoloFactory AI and Polsia?",
        a: "Polsia is an autonomous AI that plans, builds and markets a company for you, acting on a schedule within the settings you enable. SoloFactory AI is an AI business team that helps a founder who has already built a product find customers and test whether they will pay. It prepares research, lists and drafts, and the founder approves and sends everything.",
      },
      {
        q: "Is SoloFactory AI a Polsia alternative?",
        a: "Only partly. If you want an AI to build and run a company for you, SoloFactory AI is not a replacement: it does not write code, run ads or send email. If your real problem is that you have a product and no paying customers, SoloFactory AI is built for that. NanoCorp, Cofounder and Marblism are other alternatives, each for a different need.",
      },
      {
        q: "Does Polsia or SoloFactory AI send messages on my behalf?",
        a: "Polsia can. Its Terms describe outbound email with automatic follow-ups, and scheduled operations that run without approval for each run once you enable them. SoloFactory AI does not: it drafts messages and you send them yourself.",
      },
      {
        q: "How much do Polsia and SoloFactory AI cost?",
        a: `Polsia does not publish a subscription price. Its homepage says it is free to start, and its Terms state a 3% platform fee on customer payments and a 20% platform fee included in advertising budgets. SoloFactory AI is in early access and has not announced pricing. Both were checked on ${lastCheckedLabel}.`,
      },
      {
        q: "Which is better for a founder with a product but no customers?",
        a: "In our opinion, SoloFactory AI, because that situation is what it is built for: finding the people who need the product and learning whether they will commit. If you would rather have an AI run marketing for you automatically, Polsia is designed for that.",
      },
      {
        q: "Can I use Polsia and SoloFactory AI together?",
        a: "They do different jobs, so in principle yes: a tool like Polsia to build and operate, and SoloFactory AI to find and understand the first customers. We have not tested the two together, so treat this as a suggestion and not a tested workflow.",
      },
    ],
  },
  {
    them: "cofounder",
    slug: slugOf(compareRoutes.cofounder),
    href: compareRoutes.cofounder,
    title: "SoloFactory AI vs Cofounder: AI Business Team Comparison",
    description:
      "SoloFactory AI vs Cofounder: who each suits, autonomy and pricing. Cofounder equips your AI agent to run a company; SoloFactory AI finds first customers.",
    h1: "SoloFactory AI vs Cofounder",
    lead: "Cofounder gives your own AI agent the tools to run a company: code, hosting, email, a CRM, ads and payments. SoloFactory AI is an AI business team with one job: helping a founder who has built a product find and win first paying customers. One is a broad toolset for execution; the other is a focused path to evidence that people will pay.",
    philosophyTitle: "Every tool a company needs, or one path to first revenue",
    philosophy: [
      "Cofounder treats a company as something an AI agent can operate if it has the right tools. You connect an agent you already use, and Cofounder provides the company around it: a repository and hosting, a database, an inbox, a CRM, ads and payments. Its homepage describes departments with managers and shared context.",
      "SoloFactory AI treats the first paying customer as the thing everything else depends on. It does not try to be the whole company. It gives a founder a short, ordered path: who needs this, what did they say, and did they commit?",
      "The trade is breadth for focus. Cofounder can do far more kinds of work. SoloFactory AI does one kind, and tells you plainly where you stand.",
    ],
    autonomy: [
      "With Cofounder, how much happens on its own depends on the agent you connect and how you direct it. Its docs say the agent does the work and asks before it spends money or sets anything up; email is sent directly unless you ask for drafts.",
      "With SoloFactory AI there is no agent to configure, and nothing acts for you. The AI prepares each piece of work; you approve it and send every message. You need no technical setup, but you do the outreach yourself.",
    ],
    acquisition: {
      them: "Cofounder gives your agent the tools for the whole sales motion: finding prospects, a built-in CRM, an inbox, email campaigns to contacts whose consent is recorded, social posting and replies, and ad campaigns. What gets done depends on what you ask your agent to do.",
      us: "SoloFactory AI gives you a fixed sequence aimed at first customers: ideal-customer research with sources, real companies and public posts to approach, drafted first messages, interview guides, analysis of your interview notes, and a commitment ladder that separates compliments from money.",
    },
    product: {
      them: "This is Cofounder's ground. Your agent writes the code, and Cofounder supplies the repository, hosting and database, including for a project you bring from an existing GitHub repository.",
      us: "SoloFactory AI does not write or host code. It suggests one small feature at a time, based on what customers ask for, and writes the requirements for you to build in your own tool.",
    },
    pricingNote:
      "Cofounder's price does not include the AI agent you connect to it, and usage beyond the included credits costs extra.",
    chooseThem: [
      "You already work with an AI agent such as Claude, ChatGPT, Codex or Cursor and want it to run more of the company.",
      "You need building and operating: code, hosting, a database, email, a CRM, ads and payments.",
      "You are comfortable directing an agent and connecting it through MCP or a command line.",
      "You want published pricing and detailed documentation today.",
    ],
    chooseUs: [
      "You have a product, and your open question is who will pay for it.",
      "You want a guided path and not a toolbox: each week you are told the next sensible step.",
      "You are not technical, or do not want to set up and steer an agent.",
      "You want to send every message yourself and see honest evidence of commitment.",
    ],
    faq: [
      {
        q: "What is the difference between SoloFactory AI and Cofounder?",
        a: "Cofounder gives an AI agent the tools to run a company, including code and deploys, databases, email, a CRM, ads and payments; you connect your own agent to it. SoloFactory AI is an AI business team focused on one stage: helping a founder who has built a product find customers and learn whether they will pay, with the founder approving and sending everything.",
      },
      {
        q: "Is Cofounder an AI co-founder?",
        a: "Cofounder presents itself as a way to run an entire company with AI. According to its documentation, it is a set of company tools that your own AI agent uses, alongside what its homepage calls agentic departments. Whether that feels like a co-founder depends on the agent you connect and how you work with it.",
      },
      {
        q: "Do I need to be technical to use Cofounder or SoloFactory AI?",
        a: "Cofounder's documentation describes connecting an agent such as Claude, ChatGPT, Codex or Cursor through MCP or a command-line tool, so some comfort with AI agents helps. SoloFactory AI needs no setup or coding: you describe your business in plain words.",
      },
      {
        q: "How much do Cofounder and SoloFactory AI cost?",
        a: `Cofounder costs $40 per month per company and includes $40 in credits each month; your AI agent subscription is separate. SoloFactory AI is in early access and has not announced pricing. Both were checked on ${lastCheckedLabel}.`,
      },
      {
        q: "Which is better for finding my first paying customers?",
        a: "In our opinion it depends on how you like to work. Cofounder gives your agent prospecting, CRM, email and ad tools and leaves the approach to you. SoloFactory AI gives a founder a fixed customer-discovery path and an honest read on commitment. If you want structure and evidence, look at SoloFactory AI; if you want tools and freedom, look at Cofounder.",
      },
      {
        q: "Can I use Cofounder and SoloFactory AI together?",
        a: "They cover different work, so in principle yes: Cofounder for building and operating, SoloFactory AI for customer discovery. We have not tested the two together.",
      },
    ],
  },
  {
    them: "marblism",
    slug: slugOf(compareRoutes.marblism),
    href: compareRoutes.marblism,
    title: "SoloFactory AI vs Marblism: AI Employees vs AI Business Team",
    description:
      "SoloFactory AI vs Marblism: Marblism offers seven AI employees for daily business tasks; SoloFactory AI is an AI business team for finding first customers.",
    h1: "SoloFactory AI vs Marblism",
    lead: "Marblism gives a small business seven AI employees for daily work: the inbox, social media, SEO, lead generation, phone calls, a website and contracts. SoloFactory AI is an AI business team for an earlier moment: you have built a product and need to find out who will pay for it. Marblism helps run a business that exists; SoloFactory AI helps you prove there is one.",
    philosophyTitle: "Staff for a running business, or a team for getting to one",
    philosophy: [
      "Marblism's idea is the AI employee: a named worker with a job, such as Eva for the inbox or Stan for lead generation. You hand each one a function and it keeps doing it. That fits a business with customers, messages and calls already coming in.",
      "SoloFactory AI's idea is the AI business team for 0 to 1: one connected team working on a single question, whether anyone will pay for this product. It is organised around a journey with an end, not around job titles.",
      "The difference is the stage. AI employees multiply the work of a business that already has demand. A 0-to-1 founder has no demand to handle yet; they have to find it.",
    ],
    autonomy: [
      "Marblism's AI employees work in the background. How much you approve depends on the employee: Eva drafts replies that wait for your approval, and Stan's page says you approve what goes out and step in when a lead is ready to talk.",
      "SoloFactory AI never acts for you. It prepares research, lists and drafts; you approve each one and send every message yourself. It connects to no inbox, phone line or social account.",
    ],
    acquisition: {
      them: "Marblism covers ongoing lead generation and marketing. Stan finds leads in a contact database and writes personalised outreach from your inbox and on LinkedIn, Sonny posts on social media, Penny writes SEO articles and Rachel answers calls.",
      us: "SoloFactory AI covers customer discovery: who the ideal customer is (with sources), which real companies and public posts to approach, what to say first, what to ask in an interview, what each customer actually said, and whether they committed time, an introduction or money.",
    },
    product: {
      them: "Marblism's Walter builds a website and keeps testing its headlines, photos and buttons. Building software products or apps is not publicly confirmed.",
      us: "SoloFactory AI does not build websites or products. It assumes yours exists, suggests one small feature at a time from what customers ask for, and writes the requirements for you to build.",
    },
    pricingNote:
      "Marblism's plan includes a monthly amount of AI work measured in hours, so heavier use may need a larger tier.",
    chooseThem: [
      "You run a business that already has customers, enquiries or calls to handle.",
      "You want routine work taken off your desk: email, calendar, social posts, SEO articles and the phone.",
      "You want ongoing outbound lead generation run from your own inbox and LinkedIn.",
      "You want a published price today for a broad set of AI workers.",
    ],
    chooseUs: [
      "You have a product and no paying customers, and volume is not yet your problem.",
      "You need to learn who the customer is before you automate reaching them.",
      "You want customer conversations analysed and commitment tracked honestly.",
      "You want a 21-day sprint that ends in a decision: keep going, change course or stop.",
    ],
    faq: [
      {
        q: "What is the difference between SoloFactory AI and Marblism?",
        a: "Marblism provides seven AI employees that handle ongoing business tasks such as email, social media, SEO, lead generation, phone calls and a website. SoloFactory AI is an AI business team for founders who have built a product and need their first paying customers: it researches customers, drafts outreach for the founder to send, analyses interviews and tracks commitment.",
      },
      {
        q: "What is the difference between AI employees and an AI business team?",
        a: "An AI employee is a worker with one job, such as answering the phone or posting on social media, that keeps a running business going. An AI business team, as SoloFactory AI uses the term, works with the founder towards one outcome, here the first paying customers, and prepares the work for the founder to approve.",
      },
      {
        q: "Does Marblism or SoloFactory AI send emails for me?",
        a: "Marblism's Stan writes outreach that goes out from your inbox, and its page says you approve what goes out; Eva drafts replies for you to approve. SoloFactory AI connects to no inbox and sends nothing: it drafts messages and you send them yourself.",
      },
      {
        q: "How much do Marblism and SoloFactory AI cost?",
        a: `Marblism costs $44 per month billed monthly, or $24 per month billed yearly, for all seven AI employees, with a 7-day money-back guarantee. SoloFactory AI is in early access and has not announced pricing. Both were checked on ${lastCheckedLabel}.`,
      },
      {
        q: "Which should a solo founder choose?",
        a: "In our opinion: if your business already has customers and you are short of time, Marblism is built for that. If you have built a product and are still looking for the first people who will pay, SoloFactory AI is built for that.",
      },
      {
        q: "Can I use Marblism and SoloFactory AI together?",
        a: "Yes, at different stages. A founder could use SoloFactory AI to find and understand first customers, and AI employees later to handle the daily work those customers create. We have not tested the two together.",
      },
    ],
  },
];

/* ----- The hub: /compare ----- */

export const hub = {
  title: "SoloFactory AI Alternatives & Competitors | Compare AI Business Platforms",
  description:
    "Compare SoloFactory AI, Polsia, Cofounder, NanoCorp and Marblism. Explore AI business teams, autonomous AI agents, customer discovery and startup growth platforms.",
  h1: "AI Business Platforms Compared: Find the Right AI Team for Your Startup",
  lead: "Polsia, Cofounder, NanoCorp, Marblism and SoloFactory AI all promise to help one person do the work of a team, but they do different jobs. This page explains what each one is for, where they differ, and which kind of founder each suits.",
};

/* The four problems these platforms solve (the hub's introduction). */
export const problems: { title: string; text: string; who: string }[] = [
  {
    title: "Running a business with autonomous AI",
    text: "An AI plans, builds, markets and operates the company, acting on a schedule within limits you set.",
    who: "Polsia, NanoCorp",
  },
  {
    title: "Providing AI employees",
    text: "Named AI workers each take over one routine function of a business that already runs.",
    who: "Marblism",
  },
  {
    title: "Building business departments",
    text: "Tools and agentic departments that let an AI agent carry out the work of a whole company.",
    who: "Cofounder",
  },
  {
    title: "Finding customers and validating demand",
    text: "An AI team helps the founder find who needs the product, and whether they will pay.",
    who: "SoloFactory AI",
  },
];

export const hubFaq: Qa[] = [
  {
    q: "What is SoloFactory AI?",
    a: "SoloFactory AI is an AI business team for 0-to-1 founders. It helps a solo founder who has built a product find the people who need it, validate demand and win first paying customers. The AI prepares research, lists, message drafts and interview analysis; the founder approves every step and sends every message. It is in early access.",
  },
  {
    q: "What are the best alternatives to Polsia?",
    a: "It depends on what you want from Polsia. For an AI that builds and runs a business, NanoCorp works in a similar way. For tools your own AI agent uses to run a company, look at Cofounder. For AI employees that handle daily tasks in a small business, look at Marblism. For finding first paying customers for a product you have built, look at SoloFactory AI.",
  },
  {
    q: "What is the difference between SoloFactory AI and Polsia?",
    a: "Polsia is an autonomous AI that plans, builds and markets a company for you, acting on a schedule within the settings you enable. SoloFactory AI helps a founder who has already built a product find customers and test whether they will pay; it prepares the work and the founder approves and sends everything.",
  },
  {
    q: "What is an AI business team?",
    a: "An AI business team is a group of AI workers that share one understanding of your business and work with you towards a goal. In SoloFactory AI, the AI prepares the work, such as research, lists, drafts and analysis, and the founder approves it and acts on it. That differs from autonomous agents, which act on their own, and from AI employees, which each handle one ongoing task.",
  },
  {
    q: "Can AI help me find my first paying customers?",
    a: "Yes, with limits. AI can research who has the problem, find companies and public posts to approach, draft your first messages and analyse what customers said. It cannot make people want the product, and no tool can guarantee revenue. The conversations still work best when the founder has them.",
  },
  {
    q: "What is the best AI co-founder for a solo founder?",
    a: "There is no single best one; it depends on what you need a co-founder for. If you need the business built and operated, autonomous platforms such as Polsia and NanoCorp are designed for that. If you want tools your own AI agent can use, Cofounder is. If you need help finding customers and deciding what to do next, SoloFactory AI is. This is our opinion: choose the one that matches your biggest gap.",
  },
  {
    q: "Can I build a company without hiring employees?",
    a: "Many solo founders now do, using AI for work that used to need a team: building, marketing, support and research. What AI does not replace is the founder's judgement and the relationships with first customers. A realistic aim is to delay hiring, not to remove every human decision.",
  },
  {
    q: "What AI tools help validate startup ideas?",
    a: "Validation means finding evidence that people will pay. SoloFactory AI is built for it: an idea brief that names risky assumptions, ideal-customer research with sources, interview guides, analysis of interview notes and a 21-day validation sprint. Platforms that build and launch for you, such as Polsia and NanoCorp, take a different route: put a page or product live and see whether anyone buys.",
  },
  {
    q: "What is the difference between AI employees and AI agents?",
    a: "An AI agent is software that can take actions towards a goal, such as writing code or sending an email. An AI employee is an AI agent packaged as a job role, for example a receptionist or a social media manager, that handles one ongoing function. The label matters less than two questions: what can it do without asking you, and what do you approve?",
  },
  {
    q: "Which AI platform is best for a founder with a product but no customers?",
    a: "In our opinion, SoloFactory AI, because that is the situation it is built for: you built it, now get paid. It finds the people who need the product and shows whether they commit time, an introduction or money. If you would rather have marketing run for you, Polsia, NanoCorp, Cofounder and Marblism each offer outreach or advertising features.",
  },
];

/* ----- Polsia alternatives: /compare/polsia-alternatives ----- */

export const alternatives = {
  title: "Best Polsia Alternatives in 2026: Compare AI Business Platforms",
  description:
    "Four Polsia alternatives for solo founders in 2026: NanoCorp, Cofounder, Marblism and SoloFactory AI. What each does and costs, and when Polsia still fits.",
  h1: "Best Polsia Alternatives for Solo Founders in 2026",
  lead: "Polsia is an autonomous AI that plans, builds and markets a company for you. Founders look for alternatives when they want a different balance: more say over what goes out, tools for an agent they already use, help running an existing business, or a focus on finding the first paying customers. Here are four, including our own, and what each is for.",
  /* Our analysis: reasons a founder might compare, none of them a fault in Polsia. */
  reasons: [
    "You want to approve what is sent, posted or spent before it happens.",
    "You already use an AI agent and want to give it tools, not replace it.",
    "Your business already runs, and you need help with daily work and not a new company.",
    "You have a product and need customers, not more building.",
    "You want to see a published subscription price before you start.",
  ],
  /* In order from most like Polsia to least like it. SoloFactory AI is last because it is the
     least similar, and the page says so. */
  order: ["nanocorp", "cofounder", "marblism", "solofactory"] as PlatformId[],
  differs: {
    nanocorp:
      "The closest in approach: an agent builds the business and keeps running it. It publishes its prices, and its changelog says the agent asks before a public post, spending, a price change or a deletion.",
    cofounder:
      "You bring your own AI agent and Cofounder supplies the company tools around it, so you direct the work more closely.",
    marblism:
      "Not a company-builder. Seven AI employees take over daily tasks in a business that already runs.",
    solofactory:
      "Does not build or operate the business. It helps you find who will pay for a product you have built, and you approve and send everything.",
  } as Record<string, string>,
  choose: [
    { need: "An AI that builds and runs the business for you", pick: "Polsia or NanoCorp" },
    { need: "Company tools for the AI agent you already use", pick: "Cofounder" },
    { need: "Daily tasks handled in a business that already has customers", pick: "Marblism" },
    { need: "First paying customers for a product you have built", pick: "SoloFactory AI" },
  ],
  stay: [
    "You want one AI to build the product, market it and operate the company.",
    "You value work continuing on a schedule without waiting for you.",
    "You are comfortable controlling it through settings and budgets, not item-by-item approval.",
    "You want to start free and see something live quickly.",
  ],
  faq: [
    {
      q: "What is Polsia?",
      a: "Polsia is an autonomous AI system from Polsia, Inc. that plans, builds and markets a company on the founder's behalf. Its website presents it as a founder's first employee: one AI that plans the roadmap, ships code, runs ads, replies to customers and posts on social media.",
    },
    {
      q: "What are the best Polsia alternatives for solo founders?",
      a: "Four worth comparing are NanoCorp, where an AI agent builds and runs a business you describe; Cofounder, which gives your own AI agent the tools to run a company; Marblism, which provides seven AI employees for daily business tasks; and SoloFactory AI, which helps a founder who has built a product find first paying customers. Each solves a different problem.",
    },
    {
      q: "Is there a Polsia alternative with more human approval?",
      a: "SoloFactory AI is built so that nothing is sent, posted or spent without the founder. Cofounder's docs say its agent asks before spending money or setting anything up, and NanoCorp's changelog says its agent asks before a public post, spending, a price change or a deletion. Marblism's Eva drafts replies for your approval. Approval rules change, so check each product's current documentation.",
    },
    {
      q: "Which Polsia alternative is cheapest?",
      a: `Of those with published prices on ${lastCheckedLabel}: Marblism is $24 per month billed yearly ($44 billed monthly), NanoCorp starts at $30 per month, and Cofounder is $40 per month per company plus your own AI agent subscription. SoloFactory AI has not announced pricing. Plans include different amounts of usage, so the monthly price alone does not show the total cost.`,
    },
    {
      q: "Does Polsia publish its pricing?",
      a: `On ${lastCheckedLabel} Polsia had no public pricing page. Its homepage says it is free to start with no credit card, and its Terms state a 3% platform fee on customer payments and a 20% platform fee included in advertising budgets.`,
    },
    {
      q: "Is SoloFactory AI better than Polsia?",
      a: "Not in general; they do different jobs. Polsia builds and operates a company autonomously. SoloFactory AI helps a founder who has already built a product find first paying customers, and it does not build, run ads or send email. Which is better depends on which of those you need.",
    },
  ] as Qa[],
};
