/* Keywords (research of 2026-11-30): cold email template for customer interviews; customer
   interview request email; how to ask for customer interviews; how to find people to interview
   for a startup idea; cold outreach message template; linkedin cold outreach message template;
   cold email template for startup. The research found no page answering the first of these. */
import type { Guide } from "./types";

export const customerInterviewRequestEmailTemplates: Guide = {
  slug: "customer-interview-request-email-templates",
  topic: "Customer interviews",
  title: "Cold Email Templates for Customer Interviews: 8 to Copy",
  description:
    "Eight templates for asking strangers for a customer interview: cold email, LinkedIn, replies to public posts, introductions and follow-ups.",
  h1: "Cold email templates for customer interviews",
  card: "Eight messages to copy: cold email, LinkedIn, replies to public posts, introductions and follow-ups.",
  answer: [
    "A customer interview request works when it is short, says why you chose this person, asks about their experience and not your product, asks for twenty minutes, and makes it clear you are not selling. Five or six short sentences are enough.",
    "Below are eight templates to copy: a cold email, a LinkedIn note, a reply to a public post, an introduction request, a community post, a follow-up, a thank-you with an ask, and a message to people who already signed up.",
  ],
  takeaways: [
    "Say why you picked this person. One specific line does more than three paragraphs about you.",
    "Ask about their problem. Leave your product's link out, and give the product one neutral line at most.",
    "Ask for something small and exact: twenty minutes, three questions.",
    "Send one message at a time, to named people, and follow up once.",
    "Track your own reply rate. No honest general figure exists.",
  ],
  sections: [
    {
      id: "what-works",
      title: "How to ask for a customer interview",
      blocks: [
        {
          type: "p",
          html: `A stranger owes you nothing, so the message has to make saying yes easy and safe. Every template below has the same five parts.`,
        },
        {
          type: "table",
          caption: "The five parts of a customer interview request, with an example of each",
          head: ["Part", "What it does", "Example"],
          rows: [
            ["Why them", "Shows the message is not a mass mailing", `"I saw your post about reconciling invoices by hand."`],
            ["What you are studying", "Makes it about their experience, not your idea", `"I'm researching how small agencies handle this."`],
            ["Not a sales call", "Removes a likely worry", `"I'm not selling anything."`],
            ["A small, exact ask", "Makes yes cheap", `"Twenty minutes this week or next."`],
            ["An easy way out", "Lets them decline without awkwardness", `"If it is not relevant, just say so."`],
          ],
        },
      ],
    },
    {
      id: "templates",
      title: "Eight templates to copy",
      blocks: [
        {
          type: "p",
          html: `Replace everything in square brackets. The line that says why you chose this person must be true and specific to them. It is the part that matters most.`,
        },
        { type: "h3", text: "1. Cold email to someone at a company" },
        {
          type: "template",
          label: "Cold email",
          subject: "Question about how you handle [problem]",
          body: `Hi [Name],

I'm researching how [role, for example operations managers at small logistics firms] deal with [problem]. I'm writing to you because [specific reason: their post, their role, something on the company's site].

I'm not selling anything. I'm trying to understand the problem properly before deciding what to build next.

Would you have 20 minutes this week or next for a few questions about how you handle it today? I'm happy to fit around your calendar, or to send the questions by email if that is easier.

Thanks,
[Your name]
[One line on who you are]`,
        },
        { type: "h3", text: "2. LinkedIn connection note" },
        {
          type: "template",
          label: "LinkedIn note",
          body: `Hi [Name], I'm researching how [role] handle [problem] and saw that you [specific reason]. Not selling anything. Could I ask you three questions about how you deal with it today?`,
          note: "LinkedIn limits the length of connection notes (check the current limit), so keep it to two or three sentences. Send the longer version only after they accept.",
        },
        { type: "h3", text: "3. Reply to someone who posted about the problem" },
        {
          type: "template",
          label: "Direct message after a public post",
          body: `Hi [Name], your post about [problem, in their words] is exactly what I'm trying to understand. I'm talking to people who deal with this before I build anything more. Would you be open to a 20-minute call, or three questions here? No pitch.`,
        },
        { type: "h3", text: "4. Asking a mutual contact for an introduction" },
        {
          type: "template",
          label: "Introduction request, with lines to forward",
          subject: "Could you introduce me to [Name]?",
          body: `Hi [Contact],

I'm trying to learn how [role] deal with [problem]. You know [Name], who I think lives with this every week.

Would you be willing to introduce us? Here are two lines you can forward as they are:

"[Your name] is researching how [role] handle [problem] and would value 20 minutes of your experience. There is no sales pitch: they are deciding what to build next. Would you be open to a short call?"

Thank you. And no problem at all if this is not a good time.

[Your name]`,
        },
        { type: "h3", text: "5. Post in a community" },
        {
          type: "template",
          label: "Community post",
          subject: "[Role]: how do you handle [problem]? (research, not a pitch)",
          body: `I'm trying to understand how [role] deal with [problem] before I build anything more.

If you have dealt with this in the last few months, I would be grateful for 20 minutes of your experience: what happened, what you tried and what it cost. I will share a summary of what I learn back here.

Reply or message me. I'm not selling anything.`,
          note: "Read the community's rules first. Many do not allow research requests, or ask you to get a moderator's permission.",
        },
        { type: "h3", text: "6. Follow-up after no reply" },
        {
          type: "template",
          label: "One follow-up, about a week later",
          subject: "Re: Question about how you handle [problem]",
          body: `Hi [Name],

A short follow-up in case my note got buried. I would still value hearing how you handle [problem], even for ten minutes or by email.

If it is not relevant to you, just say so and I will not write again.

[Your name]`,
        },
        { type: "h3", text: "7. Thank-you after the call, with two asks" },
        {
          type: "template",
          label: "Thank-you, with a request for an introduction",
          subject: "Thank you, and two small asks",
          body: `Hi [Name],

Thank you for your time today. The part about [a specific thing they said] changed how I see the problem.

Two things, if you are willing:

1. Who else should I talk to who deals with this? I can send a short note for you to forward.
2. When I have [a first version / the next version], may I show it to you on a 20-minute call?

Thanks again,
[Your name]`,
        },
        { type: "h3", text: "8. To someone who already signed up" },
        {
          type: "template",
          label: "Message to a sign-up or waitlist member",
          subject: "You signed up for [product]. Could I ask you three questions?",
          body: `Hi [Name],

You signed up for [product] on [date]. Thank you. I'm the founder, and I'm talking to the people who signed up before I build anything more.

Could I have 20 minutes to hear what you were hoping it would do, and how you handle [problem] today? Your answers decide what gets built next.

[Your name]`,
        },
      ],
    },
    {
      id: "subject-lines",
      title: "Subject lines that sound like a person wrote them",
      blocks: [
        {
          type: "list",
          items: [
            `"Question about how you handle [problem]"`,
            `"Your post about [problem]"`,
            `"[Mutual contact] suggested I write to you"`,
            `"20 minutes on [problem]?"`,
          ],
        },
        {
          type: "p",
          html: `Avoid anything that sounds like a campaign: "Partnership opportunity", "Quick question" with nothing after it, or the name of your product. Write the subject you would use to a colleague.`,
        },
      ],
    },
    {
      id: "who-to-ask",
      title: "How to find people to interview for a startup idea",
      blocks: [
        {
          type: "list",
          items: [
            `<strong>People who described the problem in public.</strong> Posts, questions and reviews of the tools they use now. Your reason for writing is already there.`,
            `<strong>Companies that fit.</strong> List the companies, then find the person in each who lives with the problem.`,
            `<strong>Communities.</strong> One community where your customers already talk, used by its rules.`,
            `<strong>Introductions.</strong> Ask every person you interview for one more name.`,
            `<strong>Your own sign-ups.</strong> Anyone who joined a waitlist or tried the product has already raised a hand.`,
          ],
        },
        {
          type: "p",
          html: `Leave out friends and family: they will be kind, and kindness is not information. There is more on each of these in <a href="/guides/customers-with-no-audience">how to get customers with no audience</a>.`,
        },
      ],
    },
    {
      id: "how-many",
      title: "How many requests to send, and what to expect",
      blocks: [
        {
          type: "p",
          html: `Reply rates vary too much, by audience and by message, for any general figure to be honest, so we give none. Track your own. Start with twenty requests to well-chosen people. If nobody replies, the list or the ask is wrong: change one of them before you send twenty more.`,
        },
        {
          type: "p",
          html: `As for how many conversations you need, see <a href="/guides/how-many-customer-interviews">how many customer interviews are enough</a>. The short version: start with ten people in one narrow group.`,
        },
      ],
    },
    {
      id: "mistakes",
      title: "What gets a request ignored",
      blocks: [
        {
          type: "list",
          items: [
            `<strong>A pitch.</strong> If the message describes your product, it is a sales email, and it gets a sales email's response.`,
            `<strong>A link.</strong> A link turns "may I ask you something?" into "look at my thing".`,
            `<strong>Length.</strong> More than five or six sentences reads as work.`,
            `<strong>"Can I pick your brain?"</strong> It says nothing about the subject or the time you are asking for.`,
            `<strong>A survey in place of a conversation.</strong> A survey cannot ask "what happened next?".`,
            `<strong>Mass sending.</strong> The same text to two hundred people has no reason for writing to any of them.`,
          ],
        },
      ],
    },
    {
      id: "incentives",
      title: "Should you offer a gift card?",
      blocks: [
        {
          type: "p",
          html: `Our view: usually not, at this stage. A busy person agrees because the subject matters to them, and a small payment does not change that. An incentive can also bring you people who want the incentive more than they have the problem. A better thank-you is a summary of what you learned, which people in the same trade may value.`,
        },
      ],
    },
  ],
  product: {
    does: [
      "Finds the companies and the public posts to write to, each with a link, so every message has a specific reason behind it.",
      "Drafts first messages, follow-ups and replies for the people you choose to contact.",
      "Writes an interview guide for each conversation that follows.",
    ],
    doesNot:
      "It sends nothing. It connects to no email, LinkedIn or messaging account: you copy each draft, change it if you wish and send it yourself.",
  },
  faq: [
    {
      q: "How long should a customer interview request be?",
      a: "Five or six short sentences at most. Say why you chose this person, what you are trying to understand, that you are not selling, and what you are asking for. Anything longer reads as work and is easier to ignore.",
    },
    {
      q: "Should I mention my product in the request?",
      a: "At most one neutral line, and no link. The request is about their experience. Once the message describes a product, the reader treats it as a sales email. You can show the product at the end of the conversation if they ask.",
    },
    {
      q: "What should I do if nobody replies?",
      a: "Follow up once, about a week later, then stop. If a whole batch of twenty gets no reply, do not send the same message to twenty more. Change who you are writing to, or make the reason for writing more specific.",
    },
    {
      q: "Can I use AI to write customer interview requests?",
      a: "Yes, for the draft. AI is good at structure and tone. The line that says why you chose this person must be true and specific, so check it yourself, and send each message yourself, one at a time.",
    },
    {
      q: "How do I ask for a customer interview on LinkedIn?",
      a: "Send a connection note of two or three sentences: why them, what you are researching, that you are not selling, and a small ask such as three questions. Keep the longer message for after they accept.",
    },
    {
      q: "Is it better to ask for a call or to send questions by email?",
      a: "Ask for a call and offer writing as the fallback. A call lets you ask what happened next, which is where the useful detail comes from. Written answers are still better than no answer.",
    },
  ],
  sources: [],
  related: ["customer-discovery-interviews", "customer-interview-questions", "customers-with-no-audience"],
  published: "2026-11-30",
  updated: "2026-11-30",
};
