/* Keywords (research of 2026-11-30): how many customer interviews are enough.
   The three studies cited were checked against the papers on 2026-11-30. Keep their numbers and
   their limits exactly as stated: none of them studied startup validation. */
import type { Guide } from "./types";

export const howManyCustomerInterviews: Guide = {
  slug: "how-many-customer-interviews",
  topic: "Customer interviews",
  title: "How Many Customer Interviews Are Enough? What Research Says",
  description:
    "There is no fixed number of customer interviews. A working rule for founders, what three well-known studies found, and the signs you have done enough.",
  h1: "How many customer interviews are enough?",
  card: "A working rule for founders, what three studies actually found, and the signs that you have done enough.",
  answer: [
    "There is no fixed number. You have done enough customer interviews when new conversations stop telling you anything new, and the commitments people make (or refuse) tell you which way to go. As a working rule, start with ten people in one narrow group and review after the first five.",
    "Research gives a rough scale, with limits. One study of sixty interviews found that most themes had appeared by the twelfth. Another estimated that twenty to thirty interviews uncover 90% or more of customer needs in one fairly uniform segment. Neither studied startups, and the famous \"five users\" figure is about usability testing, which is a different question.",
  ],
  takeaways: [
    "Count what you learn, not the calls. Stop when you can predict what the next person will say.",
    "Start with ten in one narrow group. Review after five.",
    "If ten people tell ten different stories, the group is too broad. Narrow it; do not add more calls.",
    "The \"five users\" rule is for finding usability problems, not for testing demand.",
    "Interviews show whether the problem is real. Only commitments show whether people will pay.",
  ],
  sections: [
    {
      id: "working-rule",
      title: "A working rule for founders",
      blocks: [
        {
          type: "table",
          caption: "What different numbers of customer interviews can and cannot tell you",
          head: ["Interviews, in one narrow group", "What it can tell you", "What it cannot"],
          rows: [
            ["3 to 5", "Whether you are talking to the right people and asking about a problem they recognise", "Whether the problem is common"],
            ["About 10", "Whether the same problem, in the same words, repeats across the group", "Every need the group has"],
            ["20 to 30", "A nearly complete picture of what one uniform group needs", "Whether they will pay. Only an ask tells you that"],
            ["More than 30 with no pattern", "That the group is too broad, or the problem is not one problem", "Anything more, until you narrow the group"],
          ],
        },
        {
          type: "p",
          html: `The first column matters as much as the numbers. Ten interviews spread across three kinds of customer are three small samples, and none of them will show a pattern.`,
        },
      ],
    },
    {
      id: "what-research-says",
      title: "What the research says",
      blocks: [
        {
          type: "p",
          html: `Three studies are often quoted. Each answers a narrower question than "how many customer interviews does a startup need", so read the limits as carefully as the numbers.`,
        },
        { type: "h3", text: "Twelve interviews: Guest, Bunce and Johnson (2006)" },
        {
          type: "p",
          html: `In <a href="https://doi.org/10.1177/1525822X05279903" target="_blank" rel="noopener">How Many Interviews Are Enough?</a>, the researchers analysed sixty in-depth interviews with women in two West African countries and tracked when new themes stopped appearing. Saturation occurred within the first twelve interviews, and the basic elements of the overarching themes (the authors call them metathemes) were present as early as six. The limit: this was social research with participants who had a lot in common, not a study of customers or products.`,
        },
        { type: "h3", text: "Twenty to thirty interviews: Griffin and Hauser (1993)" },
        {
          type: "p",
          html: `In <a href="https://doi.org/10.1287/mksc.12.1.1" target="_blank" rel="noopener">The Voice of the Customer</a>, a study of how companies gather customer needs for product design, the authors concluded that interviews with twenty to thirty customers should identify 90% or more of the customer needs in a relatively homogeneous segment. The limits: the estimate rests on two product categories, and the authors say they do not know how the number varies between categories. It is also about listing needs for an existing kind of product, not about whether a new one will sell.`,
        },
        { type: "h3", text: "Five users: Nielsen (2000)" },
        {
          type: "p",
          html: `Jakob Nielsen's article <a href="https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/" target="_blank" rel="noopener">Why You Only Need to Test with 5 Users</a> says a first study with five participants finds about 85% of a design's usability problems. It is often repeated as "you only need five interviews". That is not what it says. It is about watching people use a design to find its faults, and the same article says more users are needed when there are very different groups of users.`,
        },
        {
          type: "note",
          title: "What to take from this",
          html: `In one study of a uniform group, the main themes had appeared within the first six to twelve interviews. In another, a fuller picture of needs took twenty to thirty. Neither measured willingness to pay, so neither tells you when you have validated a business.`,
        },
      ],
    },
    {
      id: "count-commitments",
      title: "Count commitments, not conversations",
      blocks: [
        {
          type: "p",
          html: `Interviews answer one question: is the problem real, and for whom? They do not answer the question a founder needs answered next: will anyone give something up to have it solved? For that, look at what each person committed.`,
        },
        {
          type: "list",
          items: [
            `<strong>Compliment or fact:</strong> no commitment yet, however good the conversation felt.`,
            `<strong>Time:</strong> a second meeting, or a trial on their own work.`,
            `<strong>Introduction:</strong> they put you in front of a colleague or their manager.`,
            `<strong>Money:</strong> a deposit, a pre-order or a paid pilot.`,
          ],
        },
        {
          type: "p",
          html: `Ten interviews that end in three second meetings and one paid pilot tell you more than fifty that end in fifty compliments. Decide in advance what result you would accept: that is the pass line of a <a href="/guides/validation-sprint">validation sprint</a>.`,
        },
      ],
    },
    {
      id: "enough",
      title: "Signs you have done enough",
      blocks: [
        {
          type: "list",
          items: [
            `You can predict what the next person will say about the problem, and you are right.`,
            `People in the group use the same words for it without being prompted.`,
            `You can name the workaround most of them use.`,
            `The last three conversations added nothing new to your notes.`,
            `You know who committed and who did not, and you can say what the two groups have in common.`,
          ],
        },
      ],
    },
    {
      id: "not-enough",
      title: "Signs you have not",
      blocks: [
        {
          type: "list",
          items: [
            `Every conversation surprises you. Keep going, or narrow the group.`,
            `You have heard opinions about your idea, but no stories about the problem. Change <a href="/guides/customer-interview-questions">the questions</a>.`,
            `Everyone you spoke to is a friend, a relative or another founder. Those conversations do not count.`,
            `You have never asked anyone for a commitment. You have discovery, and no validation yet.`,
          ],
        },
      ],
    },
    {
      id: "cannot-find-ten",
      title: "What if you cannot find ten people?",
      blocks: [
        {
          type: "p",
          html: `Then you have learned something before holding a single interview. Either the customer is defined too vaguely to search for, or there are too few of them, or you cannot reach them. All three matter for the business, because the same difficulty will return when you try to sell.`,
        },
        {
          type: "p",
          html: `Rewrite the one-sentence description of the customer until it tells you where to look, then try again. See <a href="/guides/customer-interview-request-email-templates">how to ask for a customer interview</a> and <a href="/guides/customers-with-no-audience">where to find people with no audience</a>.`,
        },
      ],
    },
    {
      id: "how-long",
      title: "How long ten interviews take",
      blocks: [
        {
          type: "p",
          html: `It depends on how quickly people reply, which nobody can promise. As a plan, allow three weeks: the first to find people and send requests, then conversations through the second and third, going back to the most promising people with an ask. Five conversations in a week is a reasonable target for a founder working alone.`,
        },
      ],
    },
  ],
  product: {
    does: [
      "Starts you with the same working rule: talk to ten people who have the problem.",
      "Finds who to approach and drafts the request for each one, for you to send yourself.",
      "After each conversation, pulls out what the customer said and places their commitment on one ladder: compliment, fact, time, introduction, money.",
      "Runs a 21-day sprint with a pass line for each risky assumption, so \"enough\" is decided in advance.",
    ],
    doesNot:
      "It does not replace the interviews, and it does not invent or simulate customer answers to make up the numbers. You have each conversation yourself.",
  },
  faq: [
    {
      q: "Is five customer interviews enough?",
      a: "Enough to learn whether you are talking to the right people, and not enough to trust a pattern. The well-known five-user figure comes from usability testing, where the aim is to find faults in a design. For demand, treat five as the point to review, and ten as a first real sample.",
    },
    {
      q: "Do I need 100 customer interviews?",
      a: "Rarely before your first customers. If thirty conversations in one narrow group have not shown a pattern, a hundred are unlikely to either: the group is too broad or the problem is not one problem. Narrow the group. Later, a hundred conversations across several segments can be worth having.",
    },
    {
      q: "How many customer interviews should I do before building an MVP?",
      a: "Enough to hear the same problem, in similar words, from several people in one group, and to have at least one person commit time or money to seeing it solved. Ten conversations is a reasonable first target. If you have already built it, the same number applies before you build more.",
    },
    {
      q: "How many customer discovery interviews do I need for a B2B product?",
      a: "Count companies and roles separately. About ten conversations with people in the same role, at the same kind of company, is a reasonable first sample. If more than one person takes part in a purchase, you will need to speak to each role.",
    },
    {
      q: "What is saturation in customer interviews?",
      a: "It is the point at which new interviews stop producing new information. Researchers use it to decide when to stop. For a founder it is a practical signal: when you can predict what the next person will say, you have learned what this group can tell you about the problem.",
    },
  ],
  sources: [
    {
      label: "Guest, Bunce and Johnson (2006), How Many Interviews Are Enough? Field Methods 18(1)",
      url: "https://doi.org/10.1177/1525822X05279903",
    },
    {
      label: "Griffin and Hauser (1993), The Voice of the Customer. Marketing Science 12(1)",
      url: "https://doi.org/10.1287/mksc.12.1.1",
    },
    {
      label: "Jakob Nielsen (2000), Why You Only Need to Test with 5 Users. Nielsen Norman Group",
      url: "https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/",
    },
  ],
  related: ["customer-discovery-interviews", "validation-sprint", "customer-interview-request-email-templates"],
  published: "2026-11-30",
  updated: "2026-11-30",
};
