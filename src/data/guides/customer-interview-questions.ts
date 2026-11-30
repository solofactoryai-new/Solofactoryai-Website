/* Keywords (research of 2026-11-30): customer interview questions for startups; customer
   discovery questions; customer discovery interview questions; customer development interview
   questions. */
import type { Guide } from "./types";

export const customerInterviewQuestions: Guide = {
  slug: "customer-interview-questions",
  topic: "Customer interviews",
  title: "Customer Interview Questions for Startups: 36 to Ask",
  description:
    "36 customer discovery interview questions for startups, grouped by what each one tells you, plus the questions to avoid and what to ask in their place.",
  h1: "Customer interview questions for startups",
  card: "36 customer discovery questions grouped by what each one tells you, and the questions to avoid.",
  answer: [
    "The best customer interview questions ask what a person did, not what they would do. Ask about the last time the problem happened, what it cost them, what they have already tried, and who decides on a fix. Avoid hypothetical questions such as \"would you use this?\". The one exception is the ask at the end, which requests a commitment now.",
    "Below are 36 questions in six groups. Pick five to seven for each conversation. You do not need them all, and the follow-up questions matter more than the list.",
  ],
  takeaways: [
    "Past behaviour is evidence. Opinions and predictions are not.",
    "Put a \"tell me about the last time\" question early. It does most of the work.",
    "Do not ask what they would pay. Ask what the problem costs them and what they pay for today.",
    "Five to seven questions fill a twenty-minute call. The rest of the time is follow-ups.",
    "End by asking for something: a second call, an introduction or a trial.",
  ],
  sections: [
    {
      id: "the-rule",
      title: "The rule behind every good question",
      blocks: [
        {
          type: "p",
          html: `What a person did is a fact. What they say they would do is a guess, and usually a polite one. "Would you use an app for this?" gets a polite yes that means nothing. "What did you do the last time this happened?" gets a story with a date, a cost and a workaround in it.`,
        },
        {
          type: "p",
          html: `So every question below, except the closing asks, is about something that already happened, or about how things are today. This is the heart of <a href="/guides/mom-test-questions">the Mom Test</a>, and of customer discovery in general.`,
        },
      ],
    },
    {
      id: "questions",
      title: "36 customer discovery interview questions",
      blocks: [
        { type: "h3", text: "Their situation" },
        {
          type: "list",
          ordered: true,
          items: [
            `What is your role, and what does a normal week look like?`,
            `Where does [the area you are studying] fit into your work?`,
            `How many people are involved in it?`,
            `What tools do you use for it today?`,
            `What has changed about it in the last year?`,
            `What takes more of your time than it should?`,
          ],
        },
        { type: "h3", text: "The problem, and the last time it happened" },
        {
          type: "list",
          ordered: true,
          items: [
            `Tell me about the last time [the problem] happened.`,
            `What were you trying to get done?`,
            `What happened next?`,
            `How did you deal with it?`,
            `How often does this come up?`,
            `What is the hardest part of it?`,
            `Who else did it affect?`,
          ],
        },
        { type: "h3", text: "What they do about it today" },
        {
          type: "list",
          ordered: true,
          items: [
            `How do you handle this at the moment?`,
            `What do you like about doing it that way?`,
            `What do you not like about it?`,
            `What else have you tried?`,
            `Why did you stop using that?`,
            `Have you looked for a better way? What did you search for or ask?`,
          ],
        },
        { type: "h3", text: "What it costs, and how much it matters" },
        {
          type: "list",
          ordered: true,
          items: [
            `Roughly how much time does this take each week or month?`,
            `What does it cost when it goes wrong?`,
            `What have you paid for to deal with it: tools, contractors, extra hours?`,
            `Where does it sit among the things you want to fix this quarter?`,
            `What has happened when it was left alone?`,
          ],
        },
        { type: "h3", text: "How they buy" },
        {
          type: "list",
          ordered: true,
          items: [
            `Who was involved the last time you changed how something like this is done?`,
            `Tell me about the last tool you bought for your work. How did that go?`,
            `Which budget pays for what you use for this today?`,
            `Who had to be convinced that time, and what did they ask?`,
            `What stopped you the last time you thought about switching?`,
            `What did the last new tool have to prove before you trusted it with real work?`,
          ],
        },
        { type: "h3", text: "Closing the conversation" },
        {
          type: "p",
          html: `The last three are asks, not research questions: each requests a commitment now. Keep the paid one for a follow-up conversation if you asked for this call as research.`,
        },
        {
          type: "list",
          ordered: true,
          items: [
            `What should I have asked you that I did not?`,
            `Of everything we talked about, what matters most to you?`,
            `Who else do you know who deals with this?`,
            `May I show you what I'm working on when it handles the case you described?`,
            `Would you try it on your own work for two weeks and tell me where it falls short?`,
            `If it does what you described, would you start with a paid pilot?`,
          ],
        },
        {
          type: "note",
          title: "Adjust the words to the person",
          html: `With a consumer product, "this quarter" becomes "this month" and "budget" becomes "what you spend on it now". The shape of each question stays the same.`,
        },
      ],
    },
    {
      id: "questions-to-avoid",
      title: "Questions to avoid, and what to ask in their place",
      blocks: [
        {
          type: "table",
          caption: "Leading or hypothetical questions and a better version of each",
          head: ["Avoid", "Why it fails", "Ask this"],
          rows: [
            [`"Would you use a tool that did this?"`, "A yes costs nothing and predicts nothing.", `"What do you use for this today?"`],
            [`"Do you think this is a good idea?"`, "It asks for a compliment.", `"How are you dealing with this now?"`],
            [`"How much would you pay for it?"`, "People guess, and the guess is shaped by politeness.", `"What does this cost you today? What do you pay for now?"`],
            [`"Is this a big problem for you?"`, "Everyone agrees that problems are problems.", `"When did it last happen, and what did you do?"`],
            [`"Which features would you want?"`, "It collects wishes, not needs.", `"What were you trying to get done when it went wrong?"`],
            [`"Would you switch from what you use now?"`, "It asks for a prediction.", `"What made you switch the last time you changed tools?"`],
            [`"Don't you find it frustrating when...?"`, "It puts the answer in their mouth.", `"How was that for you?"`],
          ],
        },
      ],
    },
    {
      id: "follow-ups",
      title: "Follow-up questions that get the real answer",
      blocks: [
        {
          type: "p",
          html: `The first answer is often the short, tidy version. The useful part comes from the second and third question about the same thing.`,
        },
        {
          type: "list",
          items: [
            `"What happened next?"`,
            `"Can you walk me through that?"`,
            `"Why was that hard?"`,
            `"What did you do then?"`,
            `"How did you decide that?"`,
            `"What do you mean by [their word]?"`,
            `Say nothing for a few seconds. People fill a silence with the detail they left out.`,
          ],
        },
      ],
    },
    {
      id: "how-to-use",
      title: "How to use this list in a 20-minute interview",
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            `Choose five to seven questions, with at least one from each of the first four groups.`,
            `Open with one question about their situation, then go straight to "tell me about the last time".`,
            `Stay on their story. Use the follow-ups until you understand what it cost them.`,
            `Keep your product out of it until the last five minutes, if you mention it at all.`,
            `End with one closing question that asks for something.`,
            `Write your notes within ten minutes of ending the call, in their words.`,
          ],
        },
        {
          type: "p",
          html: `There is a full script and a notes template in <a href="/guides/customer-discovery-interviews">customer discovery interviews</a>.`,
        },
      ],
    },
  ],
  product: {
    does: [
      "Writes an interview guide for each conversation.",
      "After the call, pulls out what the customer actually said from your notes, as statements you can accept as evidence or change.",
      "Places each customer's commitment on one ladder: compliment, fact, time, introduction, money.",
    ],
    doesNot:
      "It does not hold the conversation, and it does not invent customer answers or simulate users. You ask the questions and you write the notes.",
  },
  faq: [
    {
      q: "How many questions should I ask in a customer interview?",
      a: "Five to seven prepared questions are enough for twenty minutes. Most of the time should go on follow-ups to their answers. If you get through fifteen prepared questions, you were running a survey, not an interview.",
    },
    {
      q: "What is the best first question in a customer discovery interview?",
      a: "After a short question about their role, ask them to tell you about the last time the problem happened. It moves the conversation from opinions to a real event, and their answer gives you the follow-up questions.",
    },
    {
      q: "Should I ask customers how much they would pay?",
      a: "No. In our view the answer is a guess. Ask what the problem costs them today and what they already pay to deal with it. Then test price directly, by naming one and asking for the order.",
    },
    {
      q: "Should I send the questions in advance?",
      a: "Send the topic, not the list. Prepared answers tend to be tidier, and in our view less useful. Saying \"I'd like to hear how you handle this today\" is enough for them to agree to the call.",
    },
    {
      q: "Are customer discovery questions different for B2B and consumer products?",
      a: "The method is the same: ask about past behaviour. For companies, add questions about who decides, budget and how they bought before. For consumers, ask more about habits and what they already spend time or money on.",
    },
    {
      q: "What is the difference between customer discovery and customer development questions?",
      a: "In practice the question lists are the same. Customer development is the name of Steve Blank's whole method, and customer discovery is its first step, so discovery questions are the ones you ask first.",
    },
  ],
  sources: [
    { label: "Steve Blank, The Path of Warriors and Winners (2009), on the four steps of Customer Development", url: "https://steveblank.com/2009/09/17/the-path-of-warriors-and-winners/" },
    { label: "Rob Fitzpatrick, The Mom Test (2013)" },
    { label: "The Mom Test: the book's own site", url: "https://www.momtestbook.com/" },
  ],
  related: ["mom-test-questions", "customer-discovery-interviews", "how-many-customer-interviews"],
  published: "2026-11-30",
  updated: "2026-11-30",
};
