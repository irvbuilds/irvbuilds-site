/**
 * Site-wide copy. Status tags follow the design spec (spec.md §3, §13):
 * DRAFT = copy Bird or Irving can replace; PLACEHOLDER = waiting on an asset.
 */
export const site = {
  name: "irvbuilds",
  url: "https://irvbuilds.vercel.app",
  wordmark: "irvbuilds",
  /** Hero h1, confirmed by Irving Dec 16. */
  heroTitle: "Irv Builds",
  heroLede: { text: "Indie Apple and AI builder, building with Grok.", status: "DRAFT" },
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
  /**
   * TODO(share image): og.png (1200x630) is not designed yet. Add public/og.png
   * and set this to "/og.png" once it exists. Left unset so crawlers never hit a missing file.
   */
  ogImage: null as string | null,
  /**
   * TODO(favicon): not designed yet. The create-next-app default favicon was removed.
   * Add src/app/icon.png (or favicon.ico) once the design exists.
   */
  favicon: null as string | null,
} as const;
