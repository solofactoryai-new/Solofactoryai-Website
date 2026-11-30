/* The guides, in the order the guides page shows them (added 2026-11-30). To add a guide: write
 * its file in this folder (the rules are in types.ts), import it here and add it to `guides`.
 * Its page, its card on the guides page and its sitemap entry follow from this file.
 * public/llms.txt is plain text and needs its own line. */
import { routes } from "../../config/site";
import { aiToolsForSoloFounders } from "./ai-tools-for-solo-founders";
import { builtAnAppNobodyUsesIt } from "./built-an-app-nobody-uses-it";
import { customerDiscoveryInterviews } from "./customer-discovery-interviews";
import { customerInterviewQuestions } from "./customer-interview-questions";
import { customerInterviewRequestEmailTemplates } from "./customer-interview-request-email-templates";
import { customersWithNoAudience } from "./customers-with-no-audience";
import { findEarlyAdoptersAndBetaUsers } from "./find-early-adopters-and-beta-users";
import { firstPayingCustomers } from "./first-paying-customers";
import { howManyCustomerInterviews } from "./how-many-customer-interviews";
import { momTestQuestions } from "./mom-test-questions";
import { validationSprint } from "./validation-sprint";
import { vibeCodedAppNoUsers } from "./vibe-coded-app-no-users";
import type { Guide, Topic } from "./types";

export const guides: Guide[] = [
  builtAnAppNobodyUsesIt,
  vibeCodedAppNoUsers,
  firstPayingCustomers,
  customersWithNoAudience,
  findEarlyAdoptersAndBetaUsers,
  customerInterviewRequestEmailTemplates,
  customerDiscoveryInterviews,
  customerInterviewQuestions,
  momTestQuestions,
  howManyCustomerInterviews,
  validationSprint,
  aiToolsForSoloFounders,
];

/* The topics, in order, with the heading and the line each gets on the guides page. */
export const topics: { topic: Topic; id: string; title: string; text: string }[] = [
  {
    topic: "No users yet",
    id: "no-users-yet",
    title: "You built it, and nobody came",
    text: "Start here if the product is live and the users are not.",
  },
  {
    topic: "First customers",
    id: "first-customers",
    title: "Finding your first customers",
    text: "Where the first ten come from when you have no audience and no budget.",
  },
  {
    topic: "Customer interviews",
    id: "customer-interviews",
    title: "Customer interviews",
    text: "Who to ask, how to ask, what to ask, and when you have asked enough.",
  },
  {
    topic: "Validation",
    id: "validation",
    title: "Validating demand",
    text: "Decide in advance what would count as a yes, and by when.",
  },
  {
    topic: "Tools",
    id: "tools",
    title: "Tools",
    text: "What to use for each job, and what no tool does for you.",
  },
];

export const guideHref = (slug: string) => `${routes.guides}/${slug}`;

export const guideBySlug = (slug: string): Guide => {
  const guide = guides.find((g) => g.slug === slug);
  if (!guide) throw new Error(`No guide with the slug "${slug}" (src/data/guides/index.ts)`);
  return guide;
};

/* The guides page carries the dates of its oldest and newest guide. */
export const guidesPublished = guides.map((g) => g.published).sort()[0];
export const guidesUpdated = guides.map((g) => g.updated).sort().reverse()[0];
