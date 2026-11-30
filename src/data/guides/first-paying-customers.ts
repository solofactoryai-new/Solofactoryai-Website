/* Keywords (research of 2026-11-30): how to get first paying customers; how to get first
   customers; how to get first customers for saas; how to get your first 10 customers; how to get
   first users for app; how to get first 100 users; how long does it take to get your first
   paying customer; how to get first 100 customers. */
import type { Guide } from "./types";

export const firstPayingCustomers: Guide = {
  slug: "first-paying-customers",
  topic: "First customers",
  title: "How to Get Your First Paying Customers: A Step-by-Step Guide",
  description:
    "Your first paying customers come from one-to-one contact, not marketing. A step-by-step method for the first ten, and how to ask for money.",
  h1: "How to get your first paying customers",
  card: "The first ten are found by hand. A step-by-step method, how to ask for money, and what changes on the way to a hundred.",
  answer: [
    "Your first paying customers come from direct, one-to-one contact with people who have the problem, not from marketing. Name one specific kind of customer, list thirty real people or companies, write to each of them personally about the problem, have the conversation, and ask the ones who feel it most to pay for a first version or a pilot.",
    "Do this by hand until about ten have paid. Only then look for the channel that will bring the next hundred, because by then you will know who buys and what makes them say yes.",
  ],
  takeaways: [
    "The first ten customers are found one at a time. This does not scale, and it is not meant to.",
    "Start from a list of named people, not from an audience, an advert or a launch.",
    "Talk about their problem before your product, then ask for money plainly.",
    "Payment is the proof of demand. A waitlist sign-up or a compliment is not.",
    "No reliable figure exists for how long it takes. What you control is how many real conversations you have each week.",
  ],
  sections: [
    {
      id: "by-hand",
      title: "Why the first customers are found by hand",
      blocks: [
        {
          type: "p",
          html: `A new product has no reputation, no reviews and no search traffic. Nothing will bring customers to it yet, so you go to them. Paul Graham's essay <a href="https://paulgraham.com/ds.html" target="_blank" rel="noopener">Do Things that Don't Scale</a> makes the same point about startups in general: the most common thing founders have to do at the start that does not scale is to recruit users by hand, and nearly all startups have to.`,
        },
        {
          type: "p",
          html: `This is not a stopgap until the marketing works. It is how you find out what the marketing should say. The words your first customers use to describe the problem become your homepage.`,
        },
      ],
    },
    {
      id: "steps",
      title: "How to get your first paying customers, step by step",
      blocks: [
        {
          type: "steps",
          items: [
            {
              title: "Name one customer",
              html: `One sentence: a specific kind of person or company, the problem they have, and what they do about it today. If the sentence fits half the world, narrow it until you could recognise the customer in a list.`,
            },
            {
              title: "Build a list of thirty",
              html: `Real names: companies that fit, people who have described the problem in public, people one introduction away. Our guide to <a href="/guides/customers-with-no-audience">getting customers with no audience</a> covers where to look.`,
            },
            {
              title: "Write to each one personally",
              html: `Say why you chose them, ask about the problem and ask for twenty minutes. Do not pitch. There are templates in <a href="/guides/customer-interview-request-email-templates">customer interview request emails</a>.`,
            },
            {
              title: "Listen before you show anything",
              html: `Ask about the last time the problem happened, what it cost and what they have tried. The <a href="/guides/customer-interview-questions">questions to ask</a> are in a separate guide.`,
            },
            {
              title: "Show the smallest thing that solves it",
              html: `If they described the problem in their own words, ask for a second conversation to show the product on their own example, and watch them use it. Where they hesitate is what to fix first.`,
            },
            {
              title: "Ask for money",
              html: `A paid pilot, the first month or a deposit. Ask in that second conversation, not in the call you requested as research. Say the price and stop talking. The next section has the wording.`,
            },
            {
              title: "Deliver by hand, then ask for an introduction",
              html: `Set each early customer up yourself. Then ask who else they know with the same problem. Someone who arrives through a customer already has a reason to trust you.`,
            },
          ],
        },
      ],
    },
    {
      id: "ask-for-money",
      title: "How to ask for money",
      blocks: [
        {
          type: "p",
          html: `It is easy to stall here. The conversation went well, and asking for money feels as if it might spoil it. Ask anyway. A clear ask is the only way to learn whether the interest was real, and someone who has the problem will not be surprised by it. Three common shapes:`,
        },
        {
          type: "list",
          items: [
            `<strong>A paid pilot.</strong> A fixed price for a fixed period, with one result you will deliver. Usual for products sold to companies.`,
            `<strong>The first month, paid.</strong> Your normal price from the first day, with a refund if it does not do the job.`,
            `<strong>A pre-order or deposit.</strong> For a product that is not finished: a smaller amount now, credited against the full price later.`,
          ],
        },
        {
          type: "template",
          label: "Offering a paid pilot after a good conversation",
          subject: "A pilot for [their problem]",
          body: `Hi [Name],

Thank you for walking me through how you handle [problem] today. The part that stood out was [their own words: the cost, the time, the workaround].

I would like to solve exactly that for you. Here is what I propose:

- For [four weeks], I set up [product] for [their specific case] and you use it on real work.
- By the end, [the one result they said would matter].
- The price for the pilot is [amount]. If it does not do the job, I refund it.

If that works for you, I can start on [date]. Shall I send the invoice?

[Your name]`,
          note: "Set the amount yourself. We give no figure, because the right price depends on what the problem costs your customer, and your conversations will tell you that.",
        },
        {
          type: "p",
          html: `If the answer is no, ask what would need to be true for it to be a yes. The reason is worth nearly as much as the sale: it points to a different customer, a different problem or a missing piece.`,
        },
      ],
    },
    {
      id: "ten-and-hundred",
      title: "The first 10 customers and the first 100 are different jobs",
      blocks: [
        {
          type: "table",
          caption: "How winning the first 10 customers differs from going from 10 to 100",
          head: ["", "The first 10", "From 10 to 100"],
          rows: [
            ["Goal", "Proof that one specific kind of customer will pay, and the words they use", "A way of finding customers that repeats"],
            ["How", "By hand: lists, personal messages, calls", "One channel that worked for the first ten, now done on purpose"],
            ["What you measure", "Commitments: time, introductions, money", "The time and cost of winning each customer through that channel"],
            ["What to avoid", "Adverts, automation and launches to strangers", "Adding a second channel before the first one works"],
          ],
        },
        {
          type: "p",
          html: `Look for the channel for the next ninety in how you found the first ten. If most of them came from one community or one kind of introduction, start there.`,
        },
      ],
    },
    {
      id: "saas",
      title: "How to get your first customers for a SaaS product",
      blocks: [
        { type: "p", html: `Selling software to companies changes the details, not the method.` },
        {
          type: "list",
          items: [
            `List companies first, then find the person inside each one who lives with the problem. It is often not the most senior person.`,
            `Expect more than one conversation. A second meeting with a colleague is a commitment, so count it.`,
            `Offer a paid pilot with one result, not an open-ended free trial. In our view, a company that will not pay a small amount for a pilot is unlikely to pay a larger amount later.`,
            `Do the set-up yourself for each early customer. What you learn while doing it is the product's next version.`,
          ],
        },
      ],
    },
    {
      id: "app-users",
      title: "How to get the first users for a consumer app",
      blocks: [
        {
          type: "p",
          html: `If the product is for individuals and the price is small or nothing, the first signal is use, not payment. The method still starts with named people.`,
        },
        {
          type: "list",
          items: [
            `Go where they already talk about the problem: one community, not ten. Read before you write, and follow its rules on promotion.`,
            `Invite people one by one, and watch a few of them use the app. Where they stop is your to-do list.`,
            `Count the people who come back without being reminded. Ten people who use it every week tell you more than a hundred sign-ups who never return.`,
            `Ask each early user to introduce one person like them. Consumer products spread through people, so test that early.`,
          ],
        },
      ],
    },
    {
      id: "how-long",
      title: "How long does it take to get your first paying customer?",
      blocks: [
        {
          type: "p",
          html: `We have not found a reliable figure, and we will not invent one. It depends on the price, on who buys and on how quickly you can get in front of them. A product one person can buy with a card can be sold in the first conversation. A product a company has to approve takes longer.`,
        },
        {
          type: "p",
          html: `What you control is the number of real conversations you have each week. As a starting rhythm, try twenty personal messages and five conversations a week, with one clear ask at the end of each. Then fix a period, such as a <a href="/guides/validation-sprint">21-day validation sprint</a>, and decide in advance what result would make you continue.`,
        },
      ],
    },
    {
      id: "mistakes",
      title: "Mistakes that delay the first sale",
      blocks: [
        {
          type: "list",
          items: [
            `<strong>Waiting until the product is ready.</strong> It is ready enough when it solves one problem for one person.`,
            `<strong>Counting sign-ups as demand.</strong> A waitlist costs nothing to join.`,
            `<strong>Pitching first.</strong> Once you pitch, people respond to the pitch and stop telling you about their problem.`,
            `<strong>Selling to friends and other founders.</strong> They are kind, and they may not be the customer.`,
            `<strong>Never asking.</strong> A conversation that ends without an ask cannot end in a sale.`,
          ],
        },
      ],
    },
  ],
  product: {
    does: [
      "Researches your ideal customer, with sources you can check.",
      "Lists real companies to approach and public posts where people describe the problem, each with a link.",
      "Drafts your first messages and follow-ups for you to send yourself.",
      "Writes an interview guide for each conversation, and afterwards pulls out what the customer said from your notes.",
      "Tracks each customer's commitment on one ladder: compliment, fact, time, introduction, money.",
    ],
    doesNot:
      "It does not send messages, take payments or contact anyone for you. You have the conversations and you make the sale. It cannot promise that anyone will buy.",
  },
  faq: [
    {
      q: "How do I get my first customer with no money?",
      a: "The method in this guide costs time, not money: a list of named people, personal messages and conversations. You do not need to spend on adverts before the first sale, and in our view doing so can delay the conversations that would produce it.",
    },
    {
      q: "Should my first customers pay, or use the product free?",
      a: "Ask them to pay, even a small amount. Payment is the proof that the problem matters enough. If you do give the product away, set an end date and say what happens after it, so you still learn whether they would pay.",
    },
    {
      q: "How do I get my first 100 users?",
      a: "Get the first ten by hand, then repeat what worked. Look at where those ten came from and do more of exactly that before trying anything new. A hundred users from one working channel is a stronger position than a hundred from ten scattered experiments.",
    },
    {
      q: "How do I get my first 10 customers for a B2B product?",
      a: "List thirty companies that fit, find the person in each who lives with the problem, and write to them personally to ask about it. Offer a paid pilot with one clear result to those who describe the problem in their own words. Expect several conversations with each company.",
    },
    {
      q: "Do I need a website to get my first customers?",
      a: "No. You need a way to show the product and a way to be paid. A website helps people check that you are real, so one clear page is enough at this stage.",
    },
    {
      q: "What counts as a paying customer?",
      a: "Someone who has paid money, or signed a commitment to pay, for the product itself. A free trial, a waitlist sign-up, a kind email and a verbal yes are not payments. They are steps on the way to one.",
    },
  ],
  sources: [{ label: "Paul Graham, Do Things that Don't Scale (July 2013)", url: "https://paulgraham.com/ds.html" }],
  related: ["customers-with-no-audience", "find-early-adopters-and-beta-users", "customer-interview-request-email-templates"],
  published: "2026-11-30",
  updated: "2026-11-30",
};
