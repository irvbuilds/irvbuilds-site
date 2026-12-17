/**
 * Site-wide copy. Status tags follow the design spec (spec.md §3, §13):
 * DRAFT = copy Bird or Irving can replace; PLACEHOLDER = waiting on an asset.
 */
export const site = {
  name: "irvbuilds",
  url: "https://irvbuilds.vercel.app",
  /** Top-left call to action, replacing the old "irvbuilds" wordmark. */
  headerCta: {
    label: "Try Grok Bot",
    // Placeholder link. Irving can swap href for his referral link later.
    href: "https://grok.com",
  },
  /** Hero h1, confirmed by Irving Dec 16. */
  heroTitle: "Irv Builds",
  heroLede: { text: "Learning with Grok Bot. Building with Grok Build.", status: "DRAFT" },
  projectsLabel: "Projects",
  /** Footer name and page title use Irving's first name only (approved). */
  footerName: "Irving",
  /** DRAFT meta copy from spec.md §13. */
  title: { text: "Irving · Indie Apple and AI builder", status: "DRAFT" },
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
