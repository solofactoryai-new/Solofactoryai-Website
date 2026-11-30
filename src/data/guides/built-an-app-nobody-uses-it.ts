/* Keywords (research of 2026-11-30): i built an app and nobody uses it; why is nobody using my
   app; i built an app now what; saas no customers; how to get traction for your startup. */
import type { Guide } from "./types";

export const builtAnAppNobodyUsesIt: Guide = {
  slug: "built-an-app-nobody-uses-it",
  topic: "No users yet",
  title: "I Built an App and Nobody Uses It: What to Do Next",
  description:
    "Nobody uses the app you built? Before adding features, look at who it is for. How to find out why, what to do next, and how to spot real interest.",
  h1: "I built an app and nobody uses it. What now?",
  card: "Why it happens, what to do in the next two weeks, and how to tell real interest from polite praise.",
  answer: [
    "Stop building. In our view, an app nobody uses seldom needs another feature first. Look for a customer problem: it is for nobody in particular, the people it is for have never heard of it, or the problem it solves does not hurt enough to change a habit. More code fixes none of these.",
    "Pick one specific kind of person, find thirty of them by name, and ask about their problem before you change anything in the product. Two weeks of conversations are likely to tell you more than two more months of features.",
  ],
  takeaways: [
    "Treat no users as a customer problem before you treat it as a product problem.",
    "Freeze the features. Spend the next two weeks on people, not code.",
    "Name one specific customer and list thirty real ones. If you cannot, that is the first finding.",
    "Ask about their problem before you show the app, then ask for a commitment.",
    "Judge interest by what people give up (time, an introduction, money), not by what they say.",
  ],
  sections: [
    {
      id: "why",
      title: "Why is nobody using my app?",
      blocks: [
        { type: "p", html: `There are four usual causes. An app can have more than one of them.` },
        {
          type: "table",
          caption: "Four reasons an app has no users, what each looks like and what to check first",
          head: ["Cause", "What it looks like", "What to check first"],
          rows: [
            [
              "Nobody knows it exists",
              "Almost no visitors. The few who come are friends or other builders.",
              "Have you told thirty people who have the problem, one by one? A launch post is not that.",
            ],
            [
              "It is for everyone",
              "You cannot name five real people who should be using it this week.",
              "Write one sentence: who it is for, and what they do about the problem today.",
            ],
            [
              "The problem is real but mild",
              "People agree it is annoying, and do nothing about it.",
              "Has anyone paid for a fix, built a workaround or spent real time on it? If not, it may not hurt enough.",
            ],
            [
              "People try it and leave",
              "Sign-ups, then silence. Nobody comes back a second time.",
              "Watch three people use it. Where do they stop? Did they get what they came for in the first few minutes?",
            ],
          ],
        },
        {
          type: "p",
          html: `Only the last of these is about the product, and even that one is answered by watching people, not by guessing which feature is missing.`,
        },
      ],
    },
    {
      id: "now-what",
      title: "I built an app. Now what? A plan for the next two weeks",
      blocks: [
        {
          type: "steps",
          items: [
            {
              title: "Stop adding features",
              html: `Freeze the product for two weeks. Fix only what stops someone using it at all. Every hour of building now is an hour not spent finding out who wants it.`,
            },
            {
              title: "Write down who it is for",
              html: `One sentence: a specific kind of person, the problem they have, and what they do about it today. "Freelance bookkeepers who chase clients for receipts by email every month" is a customer. "Small businesses" is not.`,
            },
            {
              title: "List thirty real people",
              html: `Names, not a description: companies that fit, people who have posted about the problem, people one introduction away. If you cannot find thirty, the customer is too vague or too rare, and it is better to know that now. <a href="/guides/customers-with-no-audience">Where to find them without an audience</a>.`,
            },
            {
              title: "Write to each one personally",
              html: `Ask about their experience of the problem, not for feedback on your app, and ask for twenty minutes. There are templates in our guide to <a href="/guides/customer-interview-request-email-templates">customer interview request emails</a>.`,
            },
            {
              title: "Have the conversations",
              html: `Ask about the last time the problem happened, what it cost and what they tried. Do not show the app until they have told you their story. Here are <a href="/guides/customer-interview-questions">the questions to ask</a>.`,
            },
            {
              title: "Ask for something real",
              html: `End each conversation by asking for a commitment that costs the person something: a second call to see the product, or an introduction. Keep a paid offer for that second conversation, because you asked for the first one as research. What people give up tells you more than what they say.`,
            },
            {
              title: "Decide on a date you set in advance",
              html: `Before you start, write down what result would make you continue, change the customer or stop. Then keep to it. This plan is the first two weeks of a <a href="/guides/validation-sprint">validation sprint</a>; the third week is for going back to the best conversations with an offer.`,
            },
          ],
        },
      ],
    },
    {
      id: "what-does-not-fix-it",
      title: "What does not fix it",
      blocks: [
        {
          type: "p",
          html: `These all feel like progress, which is why they are tempting. None of them answers the question that matters: who wants this?`,
        },
        {
          type: "list",
          items: [
            `<strong>More features.</strong> If nobody uses the ten features you have, an eleventh will not change that.`,
            `<strong>A redesign.</strong> People who never arrive do not see the new design.`,
            `<strong>A big launch.</strong> A launch post can bring a burst of visitors, often other builders and not customers. It works better once you know who the product is for and what to say to them.`,
            `<strong>Paid adverts.</strong> Adverts multiply a message that already works. Before you have one, you are paying to learn slowly what a conversation would tell you for free.`,
            `<strong>Making it free.</strong> Free removes the signal that matters most: whether anyone will pay.`,
          ],
        },
      ],
    },
    {
      id: "real-interest",
      title: "How to tell real interest from polite praise",
      blocks: [
        {
          type: "p",
          html: `People are kind. Ask what they think of your app and many will say it looks great. That costs them nothing and tells you nothing. Judge interest by what a person gives up. This is the ladder we use:`,
        },
        {
          type: "table",
          caption: "The commitment ladder: five levels of interest and what each is worth",
          head: ["Level", "What it sounds like", "What it is worth"],
          rows: [
            ["Compliment", `"This is great. I love it."`, "Nothing. It costs them nothing to say."],
            ["Fact", `"We spend two days a month on this."`, "Useful information, but not a commitment."],
            ["Time", `"Show me again on Thursday, with my co-founder."`, "The first real commitment."],
            ["Introduction", `"You should talk to our head of finance. I will connect you."`, "They are putting their name behind you."],
            ["Money", `"Send me the invoice for the pilot."`, "The strongest signal there is."],
          ],
        },
        {
          type: "p",
          html: `If two weeks of conversations produce only compliments and facts, nobody has committed yet, however friendly the calls were.`,
        },
      ],
    },
    {
      id: "keep-change-stop",
      title: "Is the idea bad? When to keep going, change course or stop",
      blocks: [
        {
          type: "p",
          html: `No users is not proof of a bad idea. It may only mean the idea has not been tested with the right people. It is not proof of a good idea either. Decide what would count as an answer before you start:`,
        },
        {
          type: "list",
          items: [
            `<strong>Keep going</strong> if people in one group describe the same problem without being prompted, and some of them give you time, an introduction or money.`,
            `<strong>Change the customer</strong> if the problem turns out to be real for a different group than you expected. That is progress.`,
            `<strong>Change the problem</strong> if people keep steering the conversation to something else that hurts more.`,
            `<strong>Stop</strong> if you have had real conversations with the right people and nobody commits. That is an honest result, and far cheaper than another year of building.`,
          ],
        },
      ],
    },
    {
      id: "founder-story",
      title: "A founder who built first, for four years",
      blocks: [
        {
          type: "p",
          html: `SoloFactory AI exists because its founder built first, at full size. Rajesh Dayalan bootstrapped MindPLM, a startup that built an inventory product, for four years and spent about $100K without building a sustainable business. Looking back, he names what blocked him: he built the full product before a small first version, did not improve it with customers week by week, and never had five to ten early customers working with him. <a href="/about">His story is on our About page</a>.`,
        },
        {
          type: "p",
          html: `If you built your app in a weekend with AI tools, you have done the same thing at a far lower price. That is good news: you can start the customer work now, with most of your time and money intact.`,
        },
      ],
    },
  ],
  product: {
    does: [
      "Writes up what you built from one answer, and names the riskiest guesses to test first.",
      "Researches who your ideal customer is, with sources you can check.",
      "Finds real companies to approach and public posts where people describe the problem, each with a link.",
      "Drafts your first messages and follow-ups for you to send yourself.",
      "After each conversation, pulls out what the customer said from your notes and places their commitment on the ladder above.",
      "Runs a 21-day sprint that ends in a decision you record.",
    ],
    doesNot:
      "It does not send messages, post or contact anyone for you, and it cannot promise that customers exist. It shows you, honestly, whether the people you spoke to are committing.",
  },
  faq: [
    {
      q: "Should I add more features to get users?",
      a: "No. If people are not using what exists, a feature is unlikely to be the missing piece, in our view. Find out who has the problem and talk to them first. Build the next thing only when a specific person asks for it and it would change what they are willing to commit.",
    },
    {
      q: "Is my idea bad if nobody uses my app?",
      a: "Not necessarily. No users may only mean the product has not reached the right people yet. You find out by talking to one specific group and watching whether anyone commits time, an introduction or money. If nobody does after real conversations, treat that as an answer.",
    },
    {
      q: "How long should I keep trying before I give up?",
      a: "There is no universal number of weeks. Set a short, fixed period before you start, decide what result would count as a yes, and judge against that. SoloFactory AI uses 21 days by default. The point is to decide on evidence, not on how tired you are.",
    },
    {
      q: "Should I run ads to get my first users?",
      a: "Not yet. Adverts work when you already know who the customer is and which words make them act. Until then, personal messages to thirty specific people cost nothing and teach you both.",
    },
    {
      q: "My SaaS is live and has no customers. Where do I start?",
      a: "Start with a list, not a campaign. Name the kind of company that has the problem, list thirty real ones, find the person in each who lives with it, and write to them personally to ask about it. Offer a paid pilot to those who describe the problem in their own words.",
    },
    {
      q: "Is it too late to validate an idea after building it?",
      a: "No. A working product makes validation easier, because you can show something real at the end of a conversation. The order changes; the method does not. Talk about their problem first, show the product second, and ask for a commitment.",
    },
  ],
  sources: [],
  related: ["vibe-coded-app-no-users", "first-paying-customers", "customer-interview-request-email-templates"],
  published: "2026-11-30",
  updated: "2026-11-30",
};
