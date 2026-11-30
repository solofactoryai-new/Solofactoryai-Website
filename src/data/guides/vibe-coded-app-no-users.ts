/* Keywords (research of 2026-11-30): vibe coded app no users; how to market a vibe coded app;
   vibe coded an mvp now what; vibe coded apps making money; built with lovable now what. */
import type { Guide } from "./types";

export const vibeCodedAppNoUsers: Guide = {
  slug: "vibe-coded-app-no-users",
  topic: "No users yet",
  title: "Vibe-Coded App With No Users? How to Get Your First Ones",
  description:
    "You vibe coded an app and nobody is using it. Why that happens, what to check before you show it, and how to market a vibe-coded app with no audience.",
  h1: "Your vibe-coded app has no users. Here is what to do",
  card: "Building got fast; finding customers did not. What to do after you vibe code an MVP and nobody comes.",
  answer: [
    "AI tools made building fast. They did not make finding customers any faster. A vibe-coded app with no users is not surprising: the tool's job ended when the app was deployed, and nobody else has heard of it yet.",
    "Treat what you built as a prototype to show to specific people, not as a product waiting for traffic. Pick one kind of customer, find where they describe the problem, contact thirty of them directly, watch a few of them use it, and ask for a commitment. Then use your speed where it counts: build what a real customer asked for, by tomorrow.",
  ],
  takeaways: [
    "Building is no longer the hard part. Getting someone to pay still is.",
    "With no audience, marketing means one-to-one contact with people who have the problem.",
    "Other builders are your peers, not your customers. Show the app to the people it is for.",
    "Your advantage is speed: turn one customer's request into a working change within a day.",
    "No reliable figures exist on how many vibe-coded apps make money. The route to revenue is the same as for any product.",
  ],
  sections: [
    {
      id: "why",
      title: "Why vibe-coded apps end up with no users",
      blocks: [
        {
          type: "p",
          html: `"Vibe coding" is Andrej Karpathy's name, from February 2025, for building software by describing what you want to an AI and accepting what it writes. It works well enough that a product can go from idea to live in a weekend.`,
        },
        {
          type: "p",
          html: `That speed removed something useful. When building took months, founders had time, and often a need, to talk to customers along the way. Now the product can be finished before anyone has been asked whether they want it. Three things can follow:`,
        },
        {
          type: "list",
          items: [
            `<strong>Nobody may have been asked.</strong> The app can end up solving a problem the builder assumed, for a customer the builder imagined.`,
            `<strong>The tool stops at "deployed".</strong> A builder gives you a working app and a link. It does not bring anyone to it.`,
            `<strong>The first audience is other builders.</strong> Showing the app where builders gather gets reactions to how it was built, not to whether it is needed.`,
          ],
        },
      ],
    },
    {
      id: "mvp-now-what",
      title: "I vibe coded an MVP. Now what?",
      blocks: [
        {
          type: "p",
          html: `Before you show it to a possible customer, check four things. Most of this is quick. The safety check may need someone else.`,
        },
        {
          type: "list",
          ordered: true,
          items: [
            `<strong>One job works from start to finish.</strong> Not every feature: the one thing the app is for, with real data, without you standing beside it.`,
            `<strong>Sign-in, personal data and payments are safe enough.</strong> If the app stores anything a customer would mind losing or leaking, have someone who knows check that part before you take real data or money.`,
            `<strong>People can reach you.</strong> An email address or a chat link on every screen. Early users who get stuck will tell you why, if it is easy.`,
            `<strong>You can say who it is for in one sentence.</strong> A specific kind of person, their problem, and what they do about it today.`,
          ],
        },
        {
          type: "p",
          html: `Then stop building. The next step is people, and it is the same step whichever tool you used. Our guide for <a href="/guides/built-an-app-nobody-uses-it">an app nobody uses</a> has a two-week plan.`,
        },
      ],
    },
    {
      id: "marketing",
      title: "How to market a vibe-coded app",
      blocks: [
        {
          type: "p",
          html: `With no audience and no budget, marketing at this stage is not content or adverts. It is finding a small number of the right people and talking to them.`,
        },
        {
          type: "steps",
          items: [
            {
              title: "Find where the problem is already being described",
              html: `Search forums, Reddit, LinkedIn, X and review sites for the problem in the customer's words. A post that says "is there a better way to do this?" is a person to write to. See <a href="/guides/customers-with-no-audience">how to get customers with no audience</a>.`,
            },
            {
              title: "Write to thirty people about their problem",
              html: `Not about your app. Say why you chose them and ask for twenty minutes. Templates are in <a href="/guides/customer-interview-request-email-templates">customer interview request emails</a>.`,
            },
            {
              title: "Listen first, then show it live",
              html: `Ask about the last time the problem happened. If their story matches what you built, ask whether they would like to see it, now or on a second call. Then share your screen, hand over the controls and watch. Do not explain. Where they stop is what to fix.`,
            },
            {
              title: "Ask for a commitment",
              html: `A second session with their own data, an introduction to a colleague, or payment for the first month. Liking it is not a commitment.`,
            },
            {
              title: "Build what they asked for, fast",
              html: `This is where vibe coding earns its place. If a customer says "I would use this if it did X", and X is small, build it today and show them tomorrow. It shows the customer you listened, and it gives you a reason to go back and ask for a commitment.`,
            },
            {
              title: "Only then write the public post",
              html: `Once a few people use the app, you know who it is for and which words they use. A launch post written in a customer's words, with one real example, reads very differently from "I built this with AI".`,
            },
          ],
        },
      ],
    },
    {
      id: "built-with-a-builder",
      title: "Built with Lovable, Bolt or Replit. Now what?",
      blocks: [
        {
          type: "p",
          html: `A customer is less likely to ask which tool built your app than to ask three other things: does it solve my problem, can I trust it with my work, and is anyone else using it? Prepare an answer to each.`,
        },
        {
          type: "table",
          caption: "What a first customer wants to know, and what to prepare",
          head: ["What they want to know", "What to prepare"],
          rows: [
            ["Does it solve my problem?", "One example, as close to their own case as you can make it, shown working from start to finish."],
            ["Can I trust it with my work?", "A plain answer on where their data is kept, who can see it and how they get it back out."],
            ["Is anyone else using it?", "At first, nobody. Say so, and offer what a large company cannot: your direct attention and changes within days."],
          ],
        },
        {
          type: "p",
          html: `Do not rebuild the app in another tool to make it "proper" before anyone wants it. Rebuild when a paying customer needs something the current version cannot do.`,
        },
      ],
    },
    {
      id: "making-money",
      title: "Do vibe-coded apps make money?",
      blocks: [
        {
          type: "p",
          html: `It is possible. We have not found reliable figures on how many do, so we give none. What we can say is that the tool is not what decides it. An app earns money when a specific customer has a problem that costs them something and agrees to pay to have it solved. That was true before AI builders, and it is still true.`,
        },
        {
          type: "p",
          html: `So the useful question is not whether vibe-coded apps make money. It is whether one named person will pay for yours. Two or three weeks of conversations is a reasonable way to start finding out: see <a href="/guides/first-paying-customers">how to get your first paying customers</a>.`,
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
            `<strong>Launching to other builders.</strong> Their praise is about the build. It is not demand.`,
            `<strong>A feature spree.</strong> Adding features is easy now, which makes it the easiest way to avoid talking to customers.`,
            `<strong>Starting a second app.</strong> If the first has no users, the second is likely to have the same problem, because the missing step is the same.`,
            `<strong>Free for ever.</strong> If nobody is ever asked to pay, you never learn whether anyone would.`,
            `<strong>Hiding that you are one person.</strong> A founder who answers directly is something a large company cannot offer. Say so.`,
          ],
        },
      ],
    },
  ],
  product: {
    does: [
      "Works for founders with no code background: you describe the product in plain words.",
      "Researches who needs it, with sources, and finds real companies and public posts where people describe the problem, each with a link.",
      "Drafts your first messages for you to send yourself.",
      "After each conversation, pulls out what the customer said and shows whether they gave a compliment or a commitment.",
      "Turns what customers ask for into small features, each with a written requirements document to give to your own build tool.",
    ],
    doesNot:
      "It does not write or deploy code, and it does not post, send or advertise for you. You keep building in the tool you already use.",
  },
  faq: [
    {
      q: "Do I need to rewrite my vibe-coded app before I get customers?",
      a: "No. Do not rebuild before you know that someone wants it. The exception is anything that puts a customer's data or money at risk: have that part checked before you accept real data or payments. Everything else can wait for a paying customer to need it.",
    },
    {
      q: "Where should I post my vibe-coded app to get users?",
      a: "Posting is the last step, not the first. Start by writing to individual people who have described the problem. When a few of them use the app, post in the one community where your customers already talk, following its rules, and describe the problem you solved in their words.",
    },
    {
      q: "How many users do I need before I charge?",
      a: "None. You can ask the first person who has the problem to pay. Payment is the clearest sign that the problem matters, so asking early teaches you more than waiting for a larger number of free users.",
    },
    {
      q: "Should I tell customers the app was built with AI tools?",
      a: "Answer honestly if they ask. In our view, what matters more to a customer is whether the app works, whether their data is safe and whether you will be there when something breaks. Lead with those.",
    },
    {
      q: "Is a vibe-coded MVP good enough to sell?",
      a: "It is good enough to sell when it does one job reliably for one kind of customer, and the parts that hold their data or money have been checked. It does not need to be complete or beautiful. It needs to solve the problem a specific person told you they have.",
    },
  ],
  sources: [
    { label: "Andrej Karpathy, 2025 LLM Year in Review, where he says he coined the term in a post on X", url: "https://karpathy.bearblog.dev/year-in-review-2025/" },
    { label: "Andrej Karpathy's original post on X (2 February 2025)", url: "https://x.com/karpathy/status/1886192184808149383" },
  ],
  related: ["built-an-app-nobody-uses-it", "first-paying-customers", "customers-with-no-audience"],
  published: "2026-11-30",
  updated: "2026-11-30",
};
