/* Keywords (research of 2026-11-30): mom test questions; what is the mom test.
   The example questions here are our own, written to follow the book's rules. Do not copy lists
   or passages from the book. */
import type { Guide } from "./types";

export const momTestQuestions: Guide = {
  slug: "mom-test-questions",
  topic: "Customer interviews",
  title: "Mom Test Questions: 20 Examples and How to Fix Bad Ones",
  description:
    "What the Mom Test is, its three rules, 20 example questions that pass it, and eight common questions that fail with a better version of each.",
  h1: "Mom Test questions: examples you can use",
  card: "The three rules, 20 questions that pass the test, and eight that fail with a better version of each.",
  answer: [
    "The Mom Test is a set of rules for asking customers questions that produce honest answers, from Rob Fitzpatrick's 2013 book of the same name. The idea: ask about the person's life and what they have actually done, not about your idea, so that even someone who loves you cannot mislead you by being kind.",
    "A question passes the test if it is about them and not about your idea, about the past and not about the future, and leaves you listening and not pitching. Below are 20 questions that pass, and eight common ones that fail, each with a fix.",
  ],
  takeaways: [
    "Talk about their life, not your idea.",
    "Ask about specific things that happened, not about what they might do.",
    "Listen more than you talk.",
    "A compliment is not information. Thank them and ask another question.",
    "End with an ask. A real next step is the only reliable sign of interest.",
  ],
  sections: [
    {
      id: "what-is-the-mom-test",
      title: "What is the Mom Test?",
      blocks: [
        {
          type: "p",
          html: `<a href="https://www.momtestbook.com/" target="_blank" rel="noopener"><em>The Mom Test</em></a> is a book by Rob Fitzpatrick about how to talk to customers when everyone is inclined to be nice to you. The name comes from the worst case: you tell your mum about your business idea and ask whether she likes it. She says yes, because she loves you. You have learned nothing.`,
        },
        {
          type: "p",
          html: `The book's answer is not to find tougher people to ask. It is to ask better questions, ones so grounded in what a person has actually done that the answers are useful whoever gives them. It comes down to three rules, given here in our words:`,
        },
        {
          type: "list",
          ordered: true,
          items: [
            `<strong>Talk about their life, not your idea.</strong>`,
            `<strong>Ask about specific things that happened, not about generalities or what they might do in future.</strong>`,
            `<strong>Listen more than you talk.</strong>`,
          ],
        },
        {
          type: "p",
          html: `The example questions in this guide are ours, written to follow those rules. The book has its own, and is worth reading in full.`,
        },
      ],
    },
    {
      id: "fails-and-fixes",
      title: "Eight questions that fail the Mom Test, and how to fix them",
      blocks: [
        {
          type: "table",
          caption: "Questions that fail the Mom Test, why each fails, and a version that passes",
          head: ["Fails the test", "Why", "Passes the test"],
          rows: [
            [`"Do you think it's a good idea?"`, "It asks for an opinion about your idea. Kind people say yes.", `"How do you deal with this today?"`],
            [`"Would you use an app that did this?"`, "It asks about the future. Anyone can say yes to a future that costs nothing.", `"What do you use for this now?"`],
            [`"Would you pay $20 a month for it?"`, "A hypothetical price gets a hypothetical answer.", `"What does this cost you now? What have you already paid to fix it?"`],
            [`"Is this a problem for you?"`, "It is general. People agree that problems are problems.", `"When did this last happen? Talk me through it."`],
            [`"How often do you usually do this?"`, `"Usually" invites a guess.`, `"How many times did you do it last month?"`],
            [`"What features would you want?"`, "It collects ideas, not evidence of need.", `"What were you trying to get done the last time it went wrong?"`],
            [`"Wouldn't it be easier if...?"`, "It leads. The only polite answer is yes.", `"What is the hardest part of doing it the way you do?"`],
            [`"Would you recommend it to a friend?"`, "It asks for a prediction and a compliment at once.", `"Who else do you know with this problem? Would you introduce me?"`],
          ],
        },
      ],
    },
    {
      id: "questions",
      title: "20 Mom Test questions that pass",
      blocks: [
        { type: "h3", text: "About the problem" },
        {
          type: "list",
          ordered: true,
          items: [
            `Tell me about the last time this happened.`,
            `What were you trying to do at the time?`,
            `What happened next?`,
            `What made that hard?`,
            `How often did this come up last month?`,
          ],
        },
        { type: "h3", text: "About what they do today" },
        {
          type: "list",
          ordered: true,
          items: [
            `How do you handle it at the moment?`,
            `Can you show me how you do it?`,
            `What do you like about doing it that way?`,
            `What else have you tried?`,
            `Why did you stop using that?`,
          ],
        },
        { type: "h3", text: "About whether it matters" },
        {
          type: "list",
          ordered: true,
          items: [
            `What does it cost you when this goes wrong?`,
            `Have you looked for a way to fix it? Where did you look?`,
            `What have you paid for to deal with it?`,
            `If you do nothing about it, what happens?`,
            `Where does this sit among the things you want to fix?`,
          ],
        },
        { type: "h3", text: "About buying" },
        {
          type: "list",
          ordered: true,
          items: [
            `Who else is involved when you change how something like this is done?`,
            `How did you choose the last tool you paid for?`,
          ],
        },
        { type: "h3", text: "The ask at the end (a request for a commitment, not a test question)" },
        {
          type: "list",
          ordered: true,
          items: [
            `Who else should I talk to about this?`,
            `May I come back and show you what I have when it handles your case?`,
            `Would you try it on real work for two weeks?`,
          ],
        },
      ],
    },
    {
      id: "bad-data",
      title: "What to do with compliments and vague answers",
      blocks: [
        {
          type: "p",
          html: `Even with good questions, you will hear things that sound like good news and are not. The book treats compliments as worthless for learning, and we agree. Learn to recognise three kinds of answer and bring each back to something real.`,
        },
        {
          type: "table",
          caption: "Three kinds of unhelpful answer and how to bring each back to facts",
          head: ["You hear", "What it is", "Ask next"],
          rows: [
            [`"That's a great idea. I love it."`, "A compliment", `"Thanks. How are you handling this at the moment?"`],
            [`"I would definitely use that." / "I always..." / "I never..."`, "A prediction or a generalisation", `"When did you last do that? What happened?"`],
            [`"You should add..." / "It would be cool if..."`, "A feature idea", `"What would that let you do? When did you last need to?"`],
          ],
        },
      ],
    },
    {
      id: "commitment",
      title: "How to end a Mom Test conversation",
      blocks: [
        {
          type: "p",
          html: `A conversation that ends with "this was great, keep me posted" has gone nowhere, however warm it was. The book's test of real interest is commitment and advancement: the person gives up something they value, such as time, reputation or money, and the relationship moves to a next step.`,
        },
        {
          type: "p",
          html: `We track this as a ladder. Each rung costs the customer more than the one below it:`,
        },
        {
          type: "list",
          items: [
            `<strong>Compliment:</strong> costs nothing. Not a commitment.`,
            `<strong>Fact:</strong> useful to know. Not a commitment.`,
            `<strong>Time:</strong> a second meeting, a trial on real work.`,
            `<strong>Introduction:</strong> they lend you their name with a colleague or their manager.`,
            `<strong>Money:</strong> a deposit, a pre-order, a paid pilot.`,
          ],
        },
        {
          type: "p",
          html: `So end by asking for the next rung. If they decline, you have learned that the interest was politeness, which is exactly what the test is for.`,
        },
      ],
    },
    {
      id: "example",
      title: "The same conversation, twice",
      blocks: [
        {
          type: "p",
          html: `An illustration, not a record of a real call. A founder has built an app that reminds clients to send receipts to their bookkeeper.`,
        },
        {
          type: "template",
          label: "Fails the Mom Test",
          body: `Founder: I've built an app that automatically reminds your clients to send their receipts. Would that be useful?
Bookkeeper: Oh, that sounds really useful.
Founder: Would you pay for something like that?
Bookkeeper: Probably, yes. Send me the link when it's ready.

What the founder learned: nothing. A compliment, a prediction and a polite way to end the call.`,
        },
        {
          type: "template",
          label: "Passes the Mom Test",
          body: `Founder: How did collecting receipts go last month?
Bookkeeper: Badly. I chased eleven clients. Two of them three times.
Founder: How did you chase them?
Bookkeeper: Email, then WhatsApp. I keep a spreadsheet of who has sent what.
Founder: How long does that take?
Bookkeeper: Most of two days, every month.
Founder: Have you tried anything to speed it up?
Bookkeeper: I paid for a client portal last year. Nobody logged in, so I cancelled it.
Founder: I'm working on this exact problem. Could I show you on Thursday, with your spreadsheet open?
Bookkeeper: Thursday at ten works.

What the founder learned: how often it happens, what it costs, the workaround, that she has already paid for a fix that failed, and why. She also gave her time.`,
        },
      ],
    },
  ],
  product: {
    does: [
      "Writes an interview guide for each conversation.",
      "After the call, pulls out what the customer actually said from your notes.",
      "Places each customer on the commitment ladder (compliment, fact, time, introduction, money) and says plainly when an answer was a compliment and not a commitment.",
      "Recommends a next action.",
    ],
    doesNot:
      "It does not have the conversation for you, and it does not invent customer opinions or simulate users. It is not connected to the book or its author.",
  },
  faq: [
    {
      q: "Why is it called the Mom Test?",
      a: "Because your mum is likely to tell you a kind lie about your business idea. The test is whether a question is good enough that even she could not mislead you, because it asks about her life and what she has done, not about your idea.",
    },
    {
      q: "What are the three rules of the Mom Test?",
      a: "In our words: talk about the person's life, not your idea; ask about specific things that have happened, not about generalities or the future; and listen more than you talk.",
    },
    {
      q: "Can I pitch my idea at all in a Mom Test conversation?",
      a: "Our reading: yes, at the end, once you have learned about their problem. Describe what you are working on briefly and ask for a real next step: a second meeting, an introduction or a trial. Pitching first undermines the rules, because people then react to the pitch.",
    },
    {
      q: "Is the Mom Test only for B2B products?",
      a: "No. The rules apply to any customer. With a consumer product, ask about habits, what they already spend time or money on, and the last time the problem came up. With a company, add questions about who decides and how they bought before.",
    },
    {
      q: "What is the difference between the Mom Test and customer discovery?",
      a: "Customer discovery is the stage: testing your guesses about the customer and the problem before building more. The Mom Test is a way of asking questions during that stage so that the answers are honest. You use one inside the other.",
    },
    {
      q: "Is the Mom Test still useful when AI can research a market for you?",
      a: "Yes. AI can find who to talk to and prepare the questions. It cannot tell you what a specific person did last month or whether they will commit. Only a conversation with that person can.",
    },
  ],
  sources: [
    { label: "Rob Fitzpatrick, The Mom Test (2013): the three rules, and the chapters on compliments and on commitment and advancement" },
    { label: "The Mom Test: the book's own site", url: "https://www.momtestbook.com/" },
  ],
  related: ["customer-interview-questions", "customer-discovery-interviews", "how-many-customer-interviews"],
  published: "2026-11-30",
  updated: "2026-11-30",
};
