/**
 * Site-wide copy. Status tags follow the design spec (spec.md §3, §13):
 * DRAFT = copy that can still change; PLACEHOLDER = waiting on an asset.
 */
export const site = {
  name: "irvbuilds",
  url: "https://irvbuilds.vercel.app",
  /** Top-left call to action, replacing the old "irvbuilds" wordmark. */
  headerCta: {
    label: "Try Grok Bot",
    // Placeholder link; swap href for the referral link when ready.
    href: "https://grok.com",
  },
  /** Hero heading. */
  heroTitle: "Irv Builds",
  heroLede: { text: "Learning with Grok Bot. Building with Grok Build.", status: "DRAFT" },
  projectsLabel: "Projects",
  /** Bottom-left footer link to the GitHub profile. */
  footerGithub: { label: "@irvbuilds on GitHub", href: "https://github.com/irvbuilds" },
  /** DRAFT meta copy. */
  title: { text: "Irv Builds - Noob Developer", status: "DRAFT" },
  description: {
    text: "Irving is an indie Apple and AI builder who builds with Grok. Projects: NeonStuntArena and AirPlayReceiver.",
    status: "DRAFT",
  },
  xHandle: "@irvbuilds",
  xUrl: "https://x.com/irvbuilds",
  footerXLabel: "@irvbuilds on X",
  skipLinkLabel: "Skip to content",
  /** Share image, served at /og.png (public/og.png), 1200x630. */
  ogImage: "/og.png",
} as const;
