/* Keywords (research of 2026-11-30): how to find early adopters; how to get beta users for your
   startup; how to find beta testers for your app. */
import type { Guide } from "./types";

export const findEarlyAdoptersAndBetaUsers: Guide = {
  slug: "find-early-adopters-and-beta-users",
  topic: "First customers",
  title: "How to Find Early Adopters and Beta Users for Your Startup",
  description:
    "Early adopters are people already trying to solve the problem. How to recognise them, where to find beta users for your app, and how to run a small beta.",
  h1: "How to find early adopters and beta users",
  card: "How to recognise people already trying to solve the problem, where to find them, and how to run a small beta.",
  answer: [
    "Early adopters are people who feel the problem strongly enough that they are already trying to solve it. Do not look for people who like new things. Look for behaviour: they have complained about the problem in public, built a workaround, or paid for something that only half works.",
    "Find five to ten of them by searching for those signs, invite each one personally, set each one up yourself and watch how they use the product. A small beta you can watch closely teaches you more than a large one you cannot.",
  ],
  takeaways: [
    "An early adopter is defined by what they have already done about the problem, not by their enthusiasm.",
    "One of the strongest signs, and the easiest to see from outside, is a workaround: a spreadsheet, a script or a manual routine they built themselves.",
    "Beta testers tell you whether it works. Early adopters tell you whether it matters. You need the second group first.",
    "Invite people one at a time and onboard each by hand.",
    "End the beta with an ask: keep using it and pay, or tell me why not.",
  ],
  sections: [
    {
      id: "what-is-an-early-adopter",
      title: "What is an early adopter?",
      blocks: [
        {
          type: "p",
          html: `The term comes from Everett Rogers' work on how new ideas spread. He sorted adopters into five groups by how early they take up something new; the first two are innovators, about 2.5% of adopters, and early adopters, about 13.5%.`,
        },
        {
          type: "p",
          html: `For a founder, Steve Blank's description is more useful, because it is about behaviour you can check. He calls the best early customers "earlyvangelists" and lists five characteristics:`,
        },
        {
          type: "list",
          ordered: true,
          items: [
            `They have the problem.`,
            `They know they have it.`,
            `They have been actively looking for a solution.`,
            `They have put together a solution of their own.`,
            `They have, or can get, a budget.`,
          ],
        },
        {
          type: "p",
          html: `In his book <em>The Four Steps to the Epiphany</em>, Blank presents these as a rising scale of customer pain, with true earlyvangelists at the fourth and fifth levels. Someone with a home-made solution has already spent time on the problem. That is the person to find.`,
        },
      ],
    },
    {
      id: "early-adopters-and-beta-testers",
      title: "Early adopters, beta users and beta testers: the difference",
      blocks: [
        {
          type: "table",
          caption: "Early adopters compared with beta testers",
          head: ["", "Early adopters (beta users)", "Beta testers"],
          rows: [
            ["Who they are", "People who have the problem", "People willing to try software and report faults"],
            ["What they tell you", "Whether the product matters, and what is missing", "Whether the product works"],
            ["Where they come from", "Places the problem is discussed", "Testing communities and directories of new products"],
            ["When you need them", "First", "Once people with the problem are using it"],
          ],
        },
        {
          type: "p",
          html: `Both are useful. A common mistake, in our view, is to recruit testers and read their feedback as demand. A tester who says "nice app, the button is misaligned" has told you nothing about whether anyone needs it.`,
        },
      ],
    },
    {
      id: "where-to-find-them",
      title: "Where to find early adopters",
      blocks: [
        { type: "p", html: `Search for the signs, not for a kind of person.` },
        {
          type: "table",
          caption: "Signs that someone is an early adopter, and where each sign shows up",
          head: ["The sign", "Where to look"],
          rows: [
            ["They complained about the problem", "Forum threads, Reddit, LinkedIn and X posts, support forums of the tools they use"],
            ["They asked for a recommendation", `Posts that begin "does anyone know a tool that..." or "how do you all handle..."`],
            ["They built a workaround", "Shared spreadsheets and templates, scripts, long how-to posts describing a manual routine"],
            ["They pay for something that half works", "Critical reviews of existing tools: read the three-star reviews"],
            ["They are hiring for it", "Job adverts that describe the problem as someone's whole task"],
          ],
        },
        {
          type: "p",
          html: `If you sell to companies, the same signs apply to the company: look for the firm that has assigned a person, a spreadsheet or a contractor to the problem. There is more on building the list in <a href="/guides/customers-with-no-audience">how to get customers with no audience</a>.`,
        },
      ],
    },
    {
      id: "how-to-invite",
      title: "How to get beta users: the invitation",
      blocks: [
        {
          type: "p",
          html: `Have a conversation about the problem first, and invite only the people whose story matches what you built. An invitation that follows a conversation has a reason behind it. A cold one does not.`,
        },
        {
          type: "template",
          label: "Inviting someone to a small beta, after a conversation",
          subject: "Would you try this on [the case they described]?",
          body: `Hi [Name],

When we spoke, you said [the problem, in their words] costs you [what they said it costs].

I have built a first version that handles exactly that. It is early, and I'm inviting [five] people who have this problem to use it on real work for [two weeks].

What I would ask of you: use it on [their case], and give me 15 minutes at the end of each week to tell me where it fell short.

What you get: I set it up for you myself, I fix what gets in your way within days, and [the early-user terms you are offering].

Shall I set you up on [day]?

[Your name]`,
          note: "Keep the terms simple and say them now: free during the beta and paid afterwards, or a reduced price for the first customers. A beta with no stated end leaves you with no moment to ask for payment.",
        },
      ],
    },
    {
      id: "run-a-small-beta",
      title: "How to run a small beta",
      blocks: [
        {
          type: "steps",
          items: [
            { title: "Keep it small", html: `Five to ten people you can give real attention to. You are looking for the same problem repeating, not for statistics.` },
            { title: "Set each person up yourself", html: `Do it on a call, with their real data. The questions they ask during set-up are feedback no form will give you.` },
            { title: "Watch the first use", html: `Ask them to share their screen and do the task. Say as little as you can. Note where they hesitate.` },
            { title: "Check in every week", html: `Fifteen minutes. Did you use it? For what? What did you do when it could not do something? Silence between check-ins is an answer too.` },
            { title: "Fix fast, and tell them", html: `When you fix something a beta user raised, tell that person the same day. It keeps them involved and shows you whether the fix mattered.` },
            { title: "End with an ask", html: `On the last day, ask each person to continue as a paying customer, and ask for an introduction to someone with the same problem. A no with a reason is as useful as a yes.` },
          ],
        },
      ],
    },
    {
      id: "how-many",
      title: "How many beta users do you need?",
      blocks: [
        {
          type: "p",
          html: `Fewer than you think. The aim of a first beta is to see whether the same problem and the same sticking points repeat across people in one group, and you can see that with a small number. We would rather have ten people we can watch closely than two hundred we never speak to.`,
        },
        {
          type: "p",
          html: `If the first five all behave differently, the group is too broad. Narrow it before you add more people. The same reasoning applies to interviews: see <a href="/guides/how-many-customer-interviews">how many customer interviews are enough</a>.`,
        },
      ],
    },
    {
      id: "mistakes",
      title: "Mistakes to avoid",
      blocks: [
        {
          type: "list",
          items: [
            `<strong>Recruiting friends.</strong> They will use it to be kind, and stop when you stop asking.`,
            `<strong>Recruiting other founders.</strong> They give advice on the product. They may not have the problem.`,
            `<strong>Relying only on beta directories.</strong> They bring people who enjoy trying new products, which is a different group from people who need yours.`,
            `<strong>A beta with no end.</strong> Without an end date there is never a moment to ask for money.`,
            `<strong>Collecting feedback by form only.</strong> A form tells you what people say. Watching tells you what they do.`,
          ],
        },
      ],
    },
  ],
  product: {
    does: [
      "Researches your ideal customer, with sources you can check.",
      "Finds public posts where people describe the problem in their own words, each with a link, and real companies to approach.",
      "Drafts the first message and the follow-up for each person, for you to send yourself.",
      "After each conversation, pulls out what the customer said from your notes and tracks what they committed: a compliment, a fact, time, an introduction or money.",
    ],
    doesNot:
      "It does not recruit, contact or onboard anyone for you, and it has no pool of testers. You invite each person and run the beta yourself.",
  },
  faq: [
    {
      q: "How do I find beta testers for my app?",
      a: "Decide first what you need. To find faults, testing communities and new-product directories will bring people willing to try software. To learn whether anyone needs the app, find people who have the problem: search for posts, questions and reviews that describe it, and invite those people one by one.",
    },
    {
      q: "How do I get beta users for my startup with no audience?",
      a: "Search for people who have already shown the problem in public, write to each one about what they said, and have a short conversation before you invite them. You need five to ten, not hundreds, so a following is not required.",
    },
    {
      q: "Should beta users pay?",
      a: "It is reasonable for a beta to be free or reduced in price, as long as it has an end date and you say what happens after it. Asking for payment at the end is the point: it tells you whether the product is worth money to the people who used it.",
    },
    {
      q: "What is the difference between an early adopter and an innovator?",
      a: "In Everett Rogers' model, innovators are the first small group to take up something new, and early adopters are the larger group that follows them. For a founder the practical test is the same for both: have they already tried to solve the problem?",
    },
    {
      q: "How long should a beta last?",
      a: "Long enough for each person to meet the problem a few times, and short enough to keep attention. Two to four weeks is a reasonable starting point. Set the end date before you start.",
    },
  ],
  sources: [
    { label: "Steve Blank, Perfection by Subtraction: The Minimum Feature Set (2010), on earlyvangelists", url: "https://steveblank.com/2010/03/04/perfection-by-subtraction-the-minimum-feature-set/" },
    { label: "Steve Blank, The Four Steps to the Epiphany, chapter 3 (the scale of customer pain and earlyvangelists)" },
    { label: "Sahin (2006), a review of Everett Rogers' Diffusion of Innovations, with the adopter categories (ERIC)", url: "https://files.eric.ed.gov/fulltext/ED501453.pdf" },
  ],
  related: ["first-paying-customers", "customers-with-no-audience", "customer-interview-request-email-templates"],
  published: "2026-11-30",
  updated: "2026-11-30",
};
