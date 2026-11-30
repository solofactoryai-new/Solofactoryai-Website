/* Keywords (research of 2026-11-30): customer discovery interview template; customer discovery
   interviews; how to conduct customer discovery interviews; how to conduct customer interviews;
   customer discovery template; customer interview template; customer discovery vs validation;
   customer discovery. */
import type { Guide } from "./types";

export const customerDiscoveryInterviews: Guide = {
  slug: "customer-discovery-interviews",
  topic: "Customer interviews",
  title: "Customer Discovery Interviews: Template and How to Run Them",
  description:
    "How to conduct customer discovery interviews: a 20-minute interview template, a notes template, and what to do before, during and after each call.",
  h1: "Customer discovery interviews: a template and how to run them",
  card: "A 20-minute interview script, a notes template, and what to do before, during and after each conversation.",
  answer: [
    "A customer discovery interview is a short conversation of about twenty minutes about how a person deals with a problem today. You hold it before you pitch anything. Its purpose is to learn whether the problem is real, how often it happens and what it costs, from someone who lives with it.",
    "Run it in five parts: a short opening, their situation, the last time the problem happened, what they have tried and spent, and a close that asks for something. A script for each part and a notes template are below.",
  ],
  takeaways: [
    "Discovery is about their problem. Your product stays out of the conversation until the end, if it comes up at all.",
    "Ask about the last time it happened. One real story beats ten opinions.",
    "Write down their exact words. You will need them for your messages and your homepage.",
    "Close by asking for a next step. What they agree to is your evidence.",
    "Write your notes within ten minutes. After five interviews, compare them side by side.",
  ],
  sections: [
    {
      id: "what-is-customer-discovery",
      title: "What is customer discovery?",
      blocks: [
        {
          type: "p",
          html: `Customer discovery is the first of the four steps in Steve Blank's Customer Development method, set out in his book <em>The Four Steps to the Epiphany</em>: customer discovery, customer validation, customer creation and company building. Its starting point is that a founder's plan is a set of guesses, and that the facts needed to test them are outside the building, with customers. That is the idea behind "get out of the building", the advice Blank is known for.`,
        },
        {
          type: "p",
          html: `In practice, discovery means writing down your guesses about who the customer is and what problem they have, and then testing those guesses in conversations before you spend more time building.`,
        },
      ],
    },
    {
      id: "discovery-vs-validation",
      title: "Customer discovery vs customer validation",
      blocks: [
        { type: "p", html: `The table is our short version of the difference, not Blank's wording.` },
        {
          type: "table",
          caption: "Customer discovery compared with customer validation",
          head: ["", "Customer discovery", "Customer validation"],
          rows: [
            ["The question", "Is there a real problem, and for whom?", "Will these customers buy, and can I sell to them again and again?"],
            ["What you do", "Interviews about the problem and how it is handled today", "Ask for orders, pilots and payment"],
            ["Evidence", "Repeated stories, workarounds, money already spent on the problem", "Commitments: time, introductions and, above all, money"],
            ["You are done when", "One group describes the same problem in the same words", "Customers pay, and you can see how to find more of them"],
          ],
        },
        {
          type: "p",
          html: `The two overlap in a small startup. A discovery interview that goes well should end with a small validation step: an ask. A <a href="/guides/validation-sprint">validation sprint</a> puts both inside one fixed period.`,
        },
      ],
    },
    {
      id: "template",
      title: "Customer discovery interview template",
      blocks: [
        {
          type: "p",
          html: `A script for a twenty-minute call. Change the wording to sound like you, and keep the order.`,
        },
        {
          type: "template",
          label: "20-minute customer discovery interview",
          body: `BEFORE THE CALL (5 minutes)
- The guess I am testing: [customer] has [problem] and handles it by [what I think they do].
- What would surprise me: [ ]
- What I will ask for at the end: [a second call / an introduction / a trial]

1. OPENING (2 minutes)
"Thanks for making the time. I'm trying to understand how people in your position deal with [area]. I'm not selling anything today. I have a few questions, and there are no right answers. Is it all right if I take notes?"

2. THEIR SITUATION (3 minutes)
"What is your role, and where does [area] fit into your week?"
"What do you use for it today?"

3. THE LAST TIME IT HAPPENED (8 minutes)
"Tell me about the last time [problem] came up."
"What were you trying to get done?"
"What happened next?"
"What was the hardest part?"
(Stay here. Ask "what happened next?" until you understand what it cost.)

4. WHAT THEY HAVE TRIED (4 minutes)
"How do you handle it now?"
"What else have you tried? Why did you stop?"
"What have you spent on this, in time or money?"

5. CLOSE (3 minutes)
"What should I have asked that I did not?"
"Who else do you know who deals with this?"
"When I have something that handles the case you described, may I show it to you?"

STRAIGHT AFTER THE CALL (10 minutes)
Fill in the notes template while you still remember their words.`,
        },
        {
          type: "p",
          html: `For more questions for each part, see <a href="/guides/customer-interview-questions">36 customer interview questions</a>.`,
        },
      ],
    },
    {
      id: "how-to-conduct",
      title: "How to conduct a customer discovery interview",
      blocks: [
        { type: "h3", text: "Before" },
        {
          type: "list",
          items: [
            `Write down the one guess this conversation should test.`,
            `Choose five to seven questions. Do not take the whole list.`,
            `Read what the person has said in public about the problem. It gives you your first follow-up.`,
            `Decide what you will ask for at the end.`,
          ],
        },
        { type: "h3", text: "During" },
        {
          type: "list",
          items: [
            `<strong>Ask about the past.</strong> "What did you do?" and not "what would you do?".`,
            `<strong>Do not pitch.</strong> The moment you describe your idea, they start reacting to it and stop telling you about themselves.`,
            `<strong>Follow the story.</strong> "What happened next?" is the most useful question you have.`,
            `<strong>Let silences run.</strong> People often add the detail they left out after a pause.`,
            `<strong>Note their words, not your summary.</strong> "It eats my Fridays" is worth more than "time-consuming".`,
            `<strong>Listen more than you talk.</strong> If you are doing most of the talking, you are pitching.`,
          ],
        },
        { type: "h3", text: "After" },
        {
          type: "list",
          items: [
            `Write the notes within ten minutes.`,
            `Send a thank-you the same day, with the ask you agreed on.`,
            `Mark what they committed: nothing, time, an introduction or money.`,
            `After every five interviews, read all the notes together and look for what repeats.`,
          ],
        },
      ],
    },
    {
      id: "notes-template",
      title: "Customer interview notes template",
      blocks: [
        {
          type: "template",
          label: "Notes from one interview",
          body: `Who: [name, role, company or situation]
Date: [ ]
How I found them: [ ]

THE LAST TIME IT HAPPENED
[What happened, in order, in their words]

WHAT IT COST
[Time, money, a lost customer, stress: whatever they named]

WHAT THEY DO TODAY
[Tools, people, the workaround]

WHAT THEY HAVE TRIED OR PAID FOR
[ ]

EXACT WORDS WORTH KEEPING
"[ ]"
"[ ]"

WHAT THEY COMMITTED
[ ] Compliment only   [ ] A fact   [ ] Time   [ ] An introduction   [ ] Money
Details: [ ]

WHAT SURPRISED ME
[ ]

DID THIS SUPPORT MY GUESS?
[ ] Yes   [ ] Partly   [ ] No. Because: [ ]

NEXT STEP, AND BY WHEN
[ ]`,
        },
      ],
    },
    {
      id: "from-interviews-to-evidence",
      title: "Turning interviews into evidence",
      blocks: [
        {
          type: "p",
          html: `One interview is a story. A pattern across several is evidence. After five, put the notes side by side and ask:`,
        },
        {
          type: "list",
          items: [
            `Did the same problem come up without my raising it?`,
            `Did they use the same words for it?`,
            `Has more than one person already spent time or money on it?`,
            `Who committed something, and what?`,
            `What did I expect to hear and not hear?`,
          ],
        },
        {
          type: "p",
          html: `If five people in one group tell five different stories, the group is too broad. Narrow it and continue. On how far to go, see <a href="/guides/how-many-customer-interviews">how many customer interviews are enough</a>.`,
        },
      ],
    },
    {
      id: "mistakes",
      title: "Common mistakes in customer discovery interviews",
      blocks: [
        {
          type: "list",
          items: [
            `<strong>Pitching.</strong> You leave with opinions about your idea and no knowledge of their problem.`,
            `<strong>Asking "would you".</strong> Predictions are not evidence. See <a href="/guides/mom-test-questions">Mom Test questions</a>.`,
            `<strong>Interviewing friends.</strong> They want you to be happy.`,
            `<strong>Hearing what you hoped to hear.</strong> Write down the exact words, and look hardest at what contradicts your guess.`,
            `<strong>Ending without an ask.</strong> You cannot tell interest from politeness unless you ask for something.`,
            `<strong>Running a survey.</strong> A form cannot ask what happened next.`,
          ],
        },
      ],
    },
  ],
  product: {
    does: [
      "Writes an interview guide for each conversation.",
      "After the call, turns your notes into statements of what the customer actually said. They become evidence only when you accept them, and you can change them first.",
      "Places each customer's commitment on one ladder: compliment, fact, time, introduction, money.",
      "Keeps your accepted customer evidence with your brief, research and decisions, in one record of the business.",
    ],
    doesNot:
      "It does not join, record or hold the conversation, and it does not invent customer opinions or simulate users. You talk to the customer and you write the notes.",
  },
  faq: [
    {
      q: "How long should a customer discovery interview be?",
      a: "Ask for twenty minutes and keep to it. That is enough for one real story and its follow-ups. Go on only if the person offers: when they do, it suggests the problem matters to them.",
    },
    {
      q: "Should I record customer interviews?",
      a: "Only with the person's clear permission, asked at the start. A recording lets you listen instead of typing, but some people speak less freely when recorded. Notes in their own words, written straight after the call, are enough.",
    },
    {
      q: "Can I do customer discovery with a survey?",
      a: "Not at the start. A survey can only ask the questions you already thought of, and it cannot follow up. Use conversations to find out what matters, then a survey later if you need to check how common it is.",
    },
    {
      q: "Is it better to interview in person or by video call?",
      a: "Either works. Use whichever is easier for the person you are asking, because the hard part is getting the conversation at all. In person you may see their tools and workarounds. By video you can speak to people anywhere.",
    },
    {
      q: "How many customer discovery interviews do I need?",
      a: "Start with ten people in one narrow group, and review after the first five. Stop when new conversations stop telling you anything new and you can see who commits. A separate guide covers this in detail.",
    },
    {
      q: "What is the difference between customer discovery and market research?",
      a: "Market research describes a market: its size, its segments and its trends. Customer discovery tests your own guesses with individual people who have the problem. A founder with no customers needs discovery first.",
    },
  ],
  sources: [
    { label: "Steve Blank, The Four Steps to the Epiphany (the book that sets out Customer Development)" },
    { label: "Steve Blank, The Path of Warriors and Winners (2009), on the four steps of Customer Development", url: "https://steveblank.com/2009/09/17/the-path-of-warriors-and-winners/" },
    { label: "Steve Blank, Get Out of My Building (2009)", url: "https://steveblank.com/2009/10/08/get-out-of-my-building/" },
  ],
  related: ["customer-interview-questions", "mom-test-questions", "customer-interview-request-email-templates"],
  published: "2026-11-30",
  updated: "2026-11-30",
};
