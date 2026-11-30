/* Keywords (research of 2026-11-30): how to get customers with no audience; how to get
   customers without advertising. */
import type { Guide } from "./types";

export const customersWithNoAudience: Guide = {
  slug: "customers-with-no-audience",
  topic: "First customers",
  title: "How to Get Customers With No Audience, Network or Ad Budget",
  description:
    "You do not need followers to win your first customers. Five places to find them without an audience or adverts, and what to say when nobody knows you.",
  h1: "How to get customers with no audience",
  card: "Five places to find customers without followers or adverts, and what to say when nobody knows you.",
  answer: [
    "You do not need an audience to get your first customers. An audience helps at scale. The first customers come from a short list of specific people who have the problem, reached one at a time: people already describing the problem in public, companies that fit, the communities they belong to, people you have worked with, and an introduction from each conversation you have.",
    "Building a following takes a long time. A list of thirty people who have the problem can be started this afternoon.",
  ],
  takeaways: [
    "An audience is people who listen to you. A list is people who have the problem. You need the list first.",
    "Look for behaviour: people who have complained, asked for a recommendation or built a workaround.",
    "Use other people's rooms, by their rules. Help first, and mention your product only where that is welcome.",
    "End every conversation by asking who else has the problem. Introductions do the job of an audience.",
    "Adverts come later, once you know who buys and which words work.",
  ],
  sections: [
    {
      id: "audience-or-list",
      title: "An audience or a list: which do you need first?",
      blocks: [
        {
          type: "table",
          caption: "An audience compared with a list of people who have the problem",
          head: ["", "An audience", "A list"],
          rows: [
            ["What it is", "People who follow you", "Named people who have the problem"],
            ["How long it takes", "A long time", "Much less"],
            ["What it is good for", "Reaching many people once you know what to say", "Learning what to say, and winning the first customers"],
            ["What it asks of you", "Publishing regularly", "Research and personal messages"],
          ],
        },
        {
          type: "p",
          html: `Founders with a large following can launch to it. Everyone else starts with a list.`,
        },
      ],
    },
    {
      id: "where",
      title: "Five places to find customers without an audience or adverts",
      blocks: [
        { type: "h3", text: "1. People describing the problem in public" },
        {
          type: "p",
          html: `Search the places your customers talk (forums, Reddit, LinkedIn, X, review sites, community boards) for the problem in their words, not for your product category. Someone who wrote "is there a better way to do this?" last month is a better lead than a job title. Read the reviews of the tools they use today, too: the complaints are a list of unmet needs.`,
        },
        { type: "h3", text: "2. Companies that fit" },
        {
          type: "p",
          html: `If you sell to businesses, describe the company that has the problem: its size, its type and a visible sign that the problem exists, such as a job advert or a tool it uses. List thirty real ones. Then find the person in each who lives with the problem.`,
        },
        { type: "h3", text: "3. Communities they already belong to" },
        {
          type: "p",
          html: `Pick one community and take part properly. Answer questions about the problem, share what you are learning, and follow the rules on promotion. Being useful there gives people a reason to answer when you write to them. Dropping a link and leaving does not.`,
        },
        { type: "h3", text: "4. Introductions" },
        {
          type: "p",
          html: `At the end of every conversation, ask who else deals with the problem. One introduction from each conversation, and the list grows without an audience.`,
        },
        { type: "h3", text: "5. People you have worked with" },
        {
          type: "p",
          html: `Former colleagues, past clients, people in the same trade. Not friends who will be kind: people who have the problem. Ask them to be blunt.`,
        },
      ],
    },
    {
      id: "what-to-say",
      title: "What to say when nobody knows you",
      blocks: [
        {
          type: "p",
          html: `A stranger is more likely to answer a message that is clearly about them and asks for little. Give a specific reason for writing, ask about their experience of the problem, ask for twenty minutes, and leave your product out.`,
        },
        {
          type: "template",
          label: "To someone who described the problem in public",
          body: `Hi [Name],

I saw your post about [the problem, in their words]. I'm looking into how people deal with this, and what you said about [the detail that stood out] is exactly what I'm trying to understand.

Could I ask you three questions about how you handle it today? Twenty minutes by call, or in writing if that is easier. I'm not selling anything.

Thanks either way,
[Your name]`,
        },
        {
          type: "template",
          label: "Asking for an introduction at the end of a conversation",
          body: `This has been really useful, thank you. Who else do you know who deals with [problem]? If someone comes to mind, I can send you two lines to forward, so it takes you no time.`,
        },
        {
          type: "p",
          html: `There are eight templates, including a cold email and a follow-up, in <a href="/guides/customer-interview-request-email-templates">customer interview request emails</a>.`,
        },
      ],
    },
    {
      id: "without-advertising",
      title: "Getting customers without advertising",
      blocks: [
        {
          type: "p",
          html: `Advertising multiplies a message. It works when you know who the customer is, what they are looking for and which words make them act. Before your first customers you know none of those for certain, so adverts become an expensive way to run an experiment that conversations run for free.`,
        },
        {
          type: "p",
          html: `The time to start is when the same kind of customer has bought several times for the same reason, and you can describe them precisely enough to aim an advert at them.`,
        },
      ],
    },
    {
      id: "build-an-audience-anyway",
      title: "Should you build an audience anyway?",
      blocks: [
        {
          type: "p",
          html: `Yes, as a by-product and not as a precondition. Write up what you learn from customer conversations, in the place your customers read. It costs little now and matters later. Just do not wait for it: followers are not customers, and the first sale does not need them.`,
        },
      ],
    },
    {
      id: "weekly-rhythm",
      title: "A weekly rhythm",
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            `Add ten names to the list.`,
            `Send twenty personal messages.`,
            `Have the conversations that come back. Five is a good week.`,
            `End each one by asking for one commitment and one introduction.`,
            `Write down what you heard, and what you will change next week.`,
          ],
        },
        {
          type: "note",
          title: "These numbers are a starting point, not a benchmark",
          html: `Reply rates vary too much by customer and by message for us to promise one. If twenty well-aimed messages get no reply at all, change who you are writing to or what you are asking before you send twenty more.`,
        },
      ],
    },
  ],
  product: {
    does: [
      "Researches your ideal customer, with sources you can check.",
      "Lists real companies to approach, each with a website it confirmed exists.",
      "Finds public posts where people describe the problem in their own words, each with a link.",
      "Drafts first messages and follow-ups for you to send yourself.",
    ],
    doesNot:
      "It never posts, replies or contacts anyone for you, and it connects to no email or social account. You choose who to contact and you send every message.",
  },
  faq: [
    {
      q: "Can I get customers without social media?",
      a: "Yes. Social media is one place to find people, not a requirement. Direct email to companies that fit, introductions and communities outside the large platforms all work without a following or regular posting.",
    },
    {
      q: "How do I get customers when I have no network?",
      a: "Start with strangers who have shown the problem in public: posts, questions and reviews. They do not need to know you, because your message is about something they already said. Then ask each person you speak to for one introduction, and a network forms.",
    },
    {
      q: "Is cold outreach spam?",
      a: "We do not think so when it is personal, relevant and sent one at a time: a short message to one person about a problem they described is ordinary correspondence, and the same text sent to a thousand addresses is spam. The law may see it differently, so check the rules that apply to you: laws on unsolicited messages differ by country, and each community and platform has its own.",
    },
    {
      q: "How many people do I need to contact to get one customer?",
      a: "There is no honest general number. It depends on how well you chose the people and how much the problem hurts. Track your own figures: messages sent, replies, conversations and commitments. If one step produces nothing, change that step.",
    },
    {
      q: "Should I build an audience before I build a product?",
      a: "You do not need to. An audience helps later, and writing about what you learn is worth doing. But the first customers come from direct contact with people who have the problem, and that can start today.",
    },
  ],
  sources: [],
  related: ["first-paying-customers", "customer-interview-request-email-templates", "find-early-adopters-and-beta-users"],
  published: "2026-11-30",
  updated: "2026-11-30",
};
