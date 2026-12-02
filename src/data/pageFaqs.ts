/* Questions answered on the inner pages (the SEO, AEO and GEO pass, 2026-11-30). They are the
 * questions founders ask in their own words on Hacker News, Indie Hackers and Q&A sites (the
 * research for this pass), answered with what SoloFactory AI really does today. Each list is
 * shown on its page by Faq.astro, every answer visible under its question.
 *
 * Rules, as for src/data/faq.ts: answer first, in plain words; say only what is true today
 * (checked against the product's STATUS.md, up to D-218, on 2026-11-30); no price, no promise of
 * results, nothing planned presented as available; never claim a number we cannot support. */

export interface Qa {
  q: string;
  a: string;
}

/* /how-it-works: validating an idea and finding the first customers. */
export const howItWorksFaq: Qa[] = [
  {
    q: "Where do I find people to validate my idea?",
    a: "Look where the problem already shows up: companies that fit your ideal customer, and public posts where people describe the problem in their own words. SoloFactory AI researches your ideal customer with sources, lists real companies to approach and finds public posts, each with a link. You choose who to contact and you contact them yourself.",
  },
  {
    q: "How many people should I talk to before I build more?",
    a: "SoloFactory AI's starting advice is to talk to 10 people who have the problem. The count matters less than what they give you: time, an introduction or money is a commitment; a compliment is not. If nobody commits after real conversations, that is an answer too.",
  },
  {
    q: "How do I run a customer interview without leading the person?",
    a: "Ask about what they have done, not what they would do: the last time the problem happened, what it cost them and what they tried. Do not describe your solution first. SoloFactory AI writes an interview guide for each conversation and, afterwards, pulls out what the customer actually said from your notes.",
  },
  {
    q: "How do I know when to keep going, change course or stop?",
    a: "Decide in advance what evidence would count, and set a date. SoloFactory AI runs a validation sprint, 21 days by default, with a pass line for each risky assumption. The sprint ends in a decision you record, and a weekly review tells you where you stand.",
  },
  {
    q: "Does SoloFactory AI cover all eight stages today?",
    a: "No. Today it covers the first three: Discover, Validate and Build. Connect, Acquire, Operate, Grow and Sustain are planned, and each is marked as planned on this page.",
  },
];

/* /platform: what the product does and does not do. */
export const platformFaq: Qa[] = [
  {
    q: "Can AI replace talking to real customers?",
    a: "No, and SoloFactory AI does not try to. It does not invent customer opinions or simulate users. It prepares the conversations (who to approach, what to say first, what to ask) and analyses your notes afterwards. You have the conversations.",
  },
  {
    q: "How do I know people will actually pay?",
    a: "Watch what they give up, not what they say. SoloFactory AI places each customer on one ladder: a compliment, a fact, time, an introduction, money. Compliments and facts are not commitments. A waitlist sign-up or \"that sounds interesting\" is not proof of demand either.",
  },
  {
    q: "Does SoloFactory AI send messages or post for me?",
    a: "No. It drafts first messages, follow-ups and replies; you copy them and send them yourself. It connects to no email, messaging or payment account, and it never posts, replies or contacts anyone on your behalf.",
  },
  {
    q: "What works today, and what is planned?",
    a: "Available today: the Business Brain, the Research Worker and the Product Worker. Planned: a Founder Brain; Marketing, Sales, Finance, Operations and Customer Success Workers; and connections to the tools you already use, each with your permission.",
  },
  {
    q: "Is SoloFactory AI just a chatbot?",
    a: "No. A general AI assistant answers whatever you ask it. SoloFactory AI is built around one job, getting a founder to first paying customers: it keeps one record of your business, researches with cited sources, finds real companies and public posts, tracks each customer's commitment and suggests your next step.",
  },
];

/* /ai-workforce: what an AI Worker is and which ones exist. */
export const workforceFaq: Qa[] = [
  {
    q: "What is an AI Worker?",
    a: "An AI Worker is a specialised AI that does one part of a business's work, such as research or product planning. Every Worker starts from the same shared understanding of your business, the Business Brain, and its results become part of your business only when you accept them.",
  },
  {
    q: "Which AI Workers are available today?",
    a: "Two, available now. The Research Worker proposes customer segments and an ideal customer profile with sources, lists companies to approach and prepares interview guides. The Product Worker turns evidence into small features and writes a requirements document for each. Marketing, Sales, Finance, Operations and Customer Success Workers are planned.",
  },
  {
    q: "What does an AI business team actually do day to day?",
    a: "In SoloFactory AI today it researches who your customers are, lists companies and public posts to approach, drafts messages, prepares interview guides, analyses your notes and suggests your next step. It does not run the business for you: you approve the work and act on it.",
  },
  {
    q: "Can an AI Worker act without my approval?",
    a: "No. A Worker runs only when you start or approve it, after you see what it will do and what it may cost. Nothing is sent to anyone on your behalf.",
  },
];

/* /early-access: availability and price. */
export const earlyAccessFaq: Qa[] = [
  {
    q: "Is SoloFactory AI available now?",
    a: "Yes. Sign-up is open: press Start now, type what you are building, then create a free account. If you are not ready, leave your details on this page and we will email you news.",
  },
  {
    q: "How much does SoloFactory AI cost?",
    a: "Pricing has not been announced. There is no charge to create an account or to join the list on this page.",
  },
  {
    q: "Who is SoloFactory AI for?",
    a: "Founders building alone or with a very small team. It fits best today if you have built software or a digital product, often with AI tools, and do not have paying customers yet. Founders with only an idea, or a partly built product, are welcome too.",
  },
  {
    q: "What do I get when I sign up?",
    a: "An account in the SoloFactory app, starting with the Business Brain and the Research and Product Workers: an idea brief, ideal-customer research, companies and public posts to approach, message drafts, interview guides and analysis, commitment tracking and a validation sprint.",
  },
];
