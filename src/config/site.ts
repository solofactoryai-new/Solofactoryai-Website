/* The site's pages, in one place, so every link and the sitemap agree (the rebuild brief,
   part 2). The articles the brief called Insights are the guides, under /guides.

   HOME is "/" on solofactory.ai. The S3 test link has no page at "/", so its build sets
   PUBLIC_HOME_PATH=index.html (scripts/publish-aws.sh preview). It is given without the leading
   slash because Git Bash on Windows rewrites "/index.html" into a Windows path. */
const homeEnv = (import.meta.env.PUBLIC_HOME_PATH ?? "").trim().replace(/^\/+/, "");
export const HOME = homeEnv ? `/${homeEnv}` : "/";

export const routes = {
  home: HOME,
  platform: "/platform",
  howItWorks: "/how-it-works",
  workforce: "/ai-workforce",
  vision: "/vision",
  about: "/about",
  earlyAccess: "/early-access",
  investors: "/investors",
  privacy: "/privacy",
  compare: "/compare",
  guides: "/guides",
} as const;

/* The comparison pages (2026-11-30), under /compare. Their facts live in src/data/compare.ts. */
export const compareRoutes = {
  hub: routes.compare,
  polsia: "/compare/solofactory-vs-polsia",
  cofounder: "/compare/solofactory-vs-cofounder",
  marblism: "/compare/solofactory-vs-marblism",
  polsiaAlternatives: "/compare/polsia-alternatives",
} as const;

/* The app (production, D-219 in solofactory-ai): sign-up is open there, so the main buttons
   start a founder straight away. Since 2026-12-02 (D-283 in solofactory-ai) the app's front
   page shows a message box before the account: Start now goes there, so a visitor types what
   they are building first and creates the account after. Sign in goes straight to sign-in.
   The early-access page stays for anyone not ready yet. */
export const APP_URL = "https://app.solofactory.ai";
export const app = {
  signIn: `${APP_URL}/accounts/login/`,
  start: `${APP_URL}/`,
} as const;

/* The guides (2026-11-30) are under /guides. Each guide's address comes from its slug
   (src/data/guides), and the sitemap adds them itself (src/pages/sitemap.xml.ts). */

/* The top bar: six pages in the middle (Investors added 2026-11-29), early access on the right. */
export const mainNav = [
  { href: routes.platform, label: "Platform" },
  { href: routes.howItWorks, label: "How It Works" },
  { href: routes.workforce, label: "AI Workforce" },
  { href: routes.vision, label: "Vision" },
  { href: routes.about, label: "About" },
  { href: routes.investors, label: "Investors" },
];

/* Pages listed in sitemap.xml (paths on solofactory.ai). */
export const sitemapPaths = [
  "/",
  routes.platform,
  routes.howItWorks,
  routes.workforce,
  routes.vision,
  routes.about,
  routes.earlyAccess,
  routes.investors,
  routes.privacy,
  ...Object.values(compareRoutes),
];
