/* Keywords (research of 2026-11-30): validation sprint; validate before you build. */
import type { Guide } from "./types";

export const validationSprint: Guide = {
  slug: "validation-sprint",
  topic: "Validation",
  title: "Validation Sprint: Test a Startup Idea in 21 Days",
  description:
    "A validation sprint tests your riskiest assumptions with real customers, against a pass line set in advance. A 21-day plan, templates and how to decide.",
  h1: "The validation sprint: test a startup idea in 21 days",
  card: "A fixed period, a pass line set in advance and a decision at the end. A 21-day plan with templates.",
  answer: [
    "A validation sprint is a short, fixed period in which you test the riskiest assumptions behind a business with real customers, against a pass line you set before you start. It ends in a recorded decision: keep going, change something, or stop.",
    "The version in this guide runs for 21 days: one week to find and reach people, one week to talk and listen, and one week to ask for commitments and decide. It applies whether you have only an idea or a finished product with no customers.",
  ],
  takeaways: [
    "Write the pass line before the sprint, not after. That is what makes the result honest.",
    "Test the riskiest assumption first. In our view it is whether a specific customer cares, not whether you can build it.",
    "Count commitments (time, introductions, money), not compliments or sign-ups.",
    "The sprint must end in a decision you write down, even if the decision is to stop.",
    "If you have already built the product, the same sprint applies: validate before you build more.",
  ],
  sections: [
    {
      id: "what-it-is",
      title: "What is a validation sprint?",
      blocks: [
        {
          type: "p",
          html: `"Sprint" is borrowed from software teams, where it means a short, fixed period of work with a goal agreed at the start. A validation sprint applies the same idea to a different question. A development sprint asks "can we build this by Friday?". A validation sprint asks "by this date, will the evidence say that someone wants it?".`,
        },
        {
          type: "p",
          html: `There is no single agreed definition. Studios and startup programmes use the name for anything from a 48-hour exercise to a course of up to four weeks. This guide describes the version we use.`,
        },
        {
          type: "p",
          html: `Three things make it a sprint and not just "doing some research":`,
        },
        {
          type: "list",
          items: [
            `<strong>A fixed end date.</strong> Without one, validation stretches for as long as the founder stays hopeful.`,
            `<strong>A pass line set in advance.</strong> You decide what result would count as a yes before you see any results.`,
            `<strong>A decision at the end.</strong> Not "interesting, let's keep exploring", but keep going, change or stop.`,
          ],
        },
        {
          type: "note",
          title: "Not the same as a design sprint",
          html: `The design sprint, from Jake Knapp's book <em>Sprint</em> (2016) and used at GV, is a five-day process: map, sketch, decide, prototype, test. On the last day the prototype is tested with five target customers. It tests a solution. A validation sprint tests whether the customer and the problem are real, and whether anyone will commit. The two fit together: validate first, then design.`,
        },
      ],
    },
    {
      id: "before-day-one",
      title: "Before day one: assumptions and pass lines",
      blocks: [
        {
          type: "p",
          html: `Every business idea rests on guesses. Write yours down, pick the one or two that would sink the idea if they were wrong, and give each a pass line: a result, by a date, that you would accept as evidence.`,
        },
        {
          type: "table",
          caption: "Four assumptions behind an idea, and what evidence tests each",
          head: ["Assumption", "The question", "Evidence that tests it"],
          rows: [
            ["Customer", "Does this specific kind of person exist, and can I reach them?", "A list of real names, and replies to your messages"],
            ["Problem", "Do they have the problem, and does it cost them something?", "Stories of the last time it happened, told without prompting"],
            ["Commitment", "Will they give up something to have it solved?", "Time, an introduction, or money"],
            ["Channel", "Is there a repeatable way to find more of them?", "Several customers who arrived the same way"],
          ],
        },
        {
          type: "template",
          label: "Assumption and pass line",
          body: `Assumption: [Specific customer] has [problem] and deals with it today by [what they do now].

Why it is risky: if this is wrong, [what falls apart].

Test: [what I will do, for example: interview 10 people in this group].

Pass line: by [date], at least [number] of [number] will [observable result, for example: describe the problem without prompting, agree to a second call, pay for a pilot].

If it passes: [next step].
If it fails: [what I will change, or stop].`,
        },
        {
          type: "note",
          title: "An example pass line. It is an example, not a benchmark",
          html: `"By day 21, of 10 freelance bookkeepers interviewed, at least 5 describe chasing receipts as a monthly problem without my raising it, at least 3 agree to a second call to see the product, and at least 1 pays for a pilot." Choose numbers you would honestly accept as a no if you missed them.`,
        },
      ],
    },
    {
      id: "the-21-days",
      title: "The 21 days, week by week",
      blocks: [
        {
          type: "table",
          caption: "A 21-day validation sprint: the goal, the work and the output of each week",
          head: ["Week", "Goal", "What you do", "What you have at the end"],
          rows: [
            [
              "1 (days 1 to 7)",
              "Find and reach",
              "Write one sentence on who the customer is. List thirty real people or companies. Send personal messages asking about the problem.",
              "A list, messages sent, the first calls booked",
            ],
            [
              "2 (days 8 to 14)",
              "Talk and listen",
              "Hold most of the conversations. Ask about the last time the problem happened, its cost and what they tried. Write notes straight after each call.",
              "Notes from each conversation, in the customer's words",
            ],
            [
              "3 (days 15 to 21)",
              "Ask and decide",
              "Hold any remaining conversations. Go back to the people with the strongest stories, show what you have or describe the offer, and ask for a commitment. Compare the results with the pass line.",
              "Commitments counted, and a written decision",
            ],
          ],
        },
        {
          type: "p",
          html: `The guides to <a href="/guides/customer-interview-request-email-templates">interview request emails</a>, <a href="/guides/customer-discovery-interviews">customer discovery interviews</a> and <a href="/guides/customer-interview-questions">interview questions</a> cover each week's work in detail.`,
        },
      ],
    },
    {
      id: "weekly-review",
      title: "The weekly review",
      blocks: [
        { type: "p", html: `At the end of each week, answer four questions in writing. It takes fifteen minutes.` },
        {
          type: "list",
          ordered: true,
          items: [
            `How many people did I contact, and how many conversations did I have?`,
            `What did I hear more than once?`,
            `Who committed something, and what: time, an introduction, money?`,
            `Against the pass line, where am I, and what is the one thing to do next week?`,
          ],
        },
      ],
    },
    {
      id: "the-decision",
      title: "Day 21: the decision",
      blocks: [
        {
          type: "table",
          caption: "The three possible decisions at the end of a validation sprint",
          head: ["Decision", "When", "What happens next"],
          rows: [
            ["Keep going", "The pass line was met", "Deliver to the people who committed, then run the next sprint on the next riskiest assumption"],
            ["Change", "The problem is real for a different customer, or a different problem came up again and again", "Rewrite the assumption and run one more sprint on the new version"],
            ["Stop", "Real conversations with the right people, and nobody committed", "Record what you learned and move to the next idea with your time and money intact"],
          ],
        },
        {
          type: "p",
          html: `Write the decision down with the reason and the evidence. A decision you can re-read in three months is worth far more than one you only remember.`,
        },
      ],
    },
    {
      id: "why-21-days",
      title: "Why 21 days?",
      blocks: [
        {
          type: "p",
          html: `No research says validation takes three weeks. It is a practical length: long enough to reach people, wait for replies, hold around ten conversations and go back to the best ones, and short enough that the end date stays real. SoloFactory AI uses 21 days as its default.`,
        },
        {
          type: "p",
          html: `Change it if your customers need it. Selling to large companies, where a reply can take two weeks, may need six. A consumer product whose customers answer the same day may need ten days. What must not change is that the date is set before you start.`,
        },
      ],
    },
    {
      id: "already-built",
      title: "Already built it? Validate before you build more",
      blocks: [
        {
          type: "p",
          html: `"Validate before you build" is good advice that can arrive too late, now that a product can be built so quickly. The sprint does not depend on the order. If the product exists, run exactly the same three weeks, with one change: in week three you can show the real thing and ask people to use it or pay for it, instead of describing an offer.`,
        },
        {
          type: "p",
          html: `The discipline is the same: no new features until the sprint ends. See <a href="/guides/built-an-app-nobody-uses-it">what to do when nobody uses the app you built</a>.`,
        },
      ],
    },
    {
      id: "mistakes",
      title: "How validation sprints go wrong",
      blocks: [
        {
          type: "list",
          items: [
            `<strong>Moving the pass line afterwards.</strong> "Three said it was interesting" becomes a pass. Write the line down and show it to someone before you start.`,
            `<strong>Counting compliments.</strong> "I love it" is not on the pass line. Time, introductions and money are.`,
            `<strong>Testing everything at once.</strong> One or two assumptions for each sprint.`,
            `<strong>Extending the sprint.</strong> An extension is a way of not deciding. If the date was wrong, start a new sprint with a new pass line.`,
            `<strong>Building during the sprint.</strong> Building feels like progress, and it uses the hours the conversations needed.`,
          ],
        },
      ],
    },
  ],
  product: {
    does: [
      "Writes your idea brief from one answer and names the riskiest assumptions to test.",
      "Runs a validation sprint, 21 days by default, with a pass line for each risky assumption.",
      "Prepares the work the sprint needs: who to approach, first messages to send yourself, and an interview guide for each conversation.",
      "Places each customer's commitment on one ladder (compliment, fact, time, introduction, money), so compliments are not counted as evidence.",
      "Gives you a weekly review and a recommended next action, and the sprint ends in a decision you record.",
    ],
    doesNot:
      "It does not decide for you, contact anyone for you or promise that the sprint will pass. A sprint that ends in \"stop\" has done its job.",
  },
  faq: [
    {
      q: "How long should a validation sprint be?",
      a: "Long enough to hold about ten conversations and go back to the best ones, and short enough that the deadline stays real. Three weeks is a practical default. Selling to large companies may need longer, and a simple consumer product may need less. Set the length before you start and do not extend it.",
    },
    {
      q: "What is the difference between a validation sprint and a design sprint?",
      a: "A design sprint is a five-day process for designing and testing a solution with a prototype. A validation sprint tests whether a specific customer has the problem and will commit to having it solved. Validation comes first: there is little point designing a solution to a problem nobody will pay to fix.",
    },
    {
      q: "What if my validation sprint fails?",
      a: "Then it worked. You learned in three weeks what might otherwise have taken a year. Look at what you heard: the problem may be real for a different customer, or a different problem may have come up repeatedly. Rewrite the assumption and run one more sprint, or stop and keep your time and money for the next idea.",
    },
    {
      q: "Can I validate an idea without building anything?",
      a: "Yes. The first two weeks need no product at all: they are conversations about the problem. In the third week you can ask for a commitment against a description, a mock-up or a manual service. Money or a signed commitment for something not yet built is strong evidence.",
    },
    {
      q: "What is a good pass line for a validation sprint?",
      a: "One that names a number, a date and an observable action, and that you would accept as a no if you missed it. For example: of ten people interviewed by day 21, at least three agree to a second call and at least one pays. The right numbers depend on your price and your customer; no general benchmark exists.",
    },
    {
      q: "How many assumptions should one sprint test?",
      a: "One or two. Start with the assumption that would end the idea if it were wrong, which in our view is whether a specific customer has the problem and will commit. Leave pricing, channel and features for later sprints.",
    },
  ],
  sources: [
    { label: "The Design Sprint (GV)", url: "https://www.gv.com/sprint/" },
    { label: "The Design Sprint guide by the authors of Sprint (five target customers on the test day)", url: "https://www.character.vc/guide/design-sprint" },
    { label: "Hyper: an example of a 48-hour validation sprint", url: "https://hyperhq.com/insights/how-to-validate-your-startup-idea-in-48-hours/" },
    { label: "ACIE at USEK: validation sprints of one to four weeks", url: "https://acie-usek.org/programs/pre-incubation/validation-sprints/" },
  ],
  related: ["customer-discovery-interviews", "how-many-customer-interviews", "built-an-app-nobody-uses-it"],
  published: "2026-11-30",
  updated: "2026-11-30",
};
