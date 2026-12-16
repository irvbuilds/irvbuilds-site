/**
 * Project content. Status tags follow the design spec:
 * DRAFT = copy Bird or Irving can replace; PLACEHOLDER = slot waiting on Bird's asset.
 * Never invent project facts. NeonStuntArena's repo is private: never add a repo link.
 * Real clips and screenshots wait for Irving's sign-off; until then every media slot is a placeholder.
 */
export type Status = "DRAFT" | "PLACEHOLDER" | "FINAL";

export type Media =
  | { kind: "placeholder"; label: string; note?: string; ariaLabel: string }
  | { kind: "image"; src: string; alt: string; width: number; height: number }
  | { kind: "video"; src: string; poster: string; label: string };

export type Shot = {
  media: Media;
  /** Small tag under the shot, e.g. "Mockup". */
  tag?: string;
};

export type Project = {
  slug: string;
  eyebrow: string;
  name: string;
  description: { text: string; status: Status };
  orientation: "landscape" | "portrait";
  demo: Media;
  shots: readonly Shot[];
  shotsCaption: { text: string; status: Status };
  /** Optional public links. Never a repo link for NeonStuntArena. */
  links?: readonly { label: string; href: string }[];
};

const placeholderShot = (n: number, note: string, ariaLabel: string): Shot => ({
  media: { kind: "placeholder", label: `Screenshot ${n}`, note, ariaLabel },
});

export const projects: readonly Project[] = [
  {
    slug: "neonstuntarena",
    eyebrow: "01 · iOS game",
    name: "NeonStuntArena",
    description: {
      text: "A stunt-driving game for iPhone. Drive through a neon arena, hit the ramps, and land flips and tricks to build your score.",
      status: "DRAFT",
    },
    orientation: "landscape",
    demo: {
      kind: "placeholder",
      label: "Demo clip · 19:9 landscape · coming from Bird",
      note: "Placeholder",
      ariaLabel: "Demo clip placeholder, landscape 19:9, coming from Bird",
    },
    shots: [1, 2, 3].map((n) => placeholderShot(n, "19:9 · from Bird", `Screenshot ${n} placeholder`)),
    shotsCaption: { text: "Screenshots coming from Bird.", status: "PLACEHOLDER" },
  },
  {
    slug: "airplayreceiver",
    eyebrow: "02 · SwiftUI app",
    name: "AirPlayReceiver",
    description: {
      text: "Turns an iPhone into an AirPlay speaker for a Mac over Wi‑Fi. Pick the iPhone as the sound output on the Mac, and the audio plays through the iPhone.",
      status: "DRAFT",
    },
    orientation: "portrait",
    demo: {
      kind: "placeholder",
      label: "Demo clip · 9:19 · coming from Bird",
      note: "Placeholder",
      ariaLabel: "Demo clip placeholder, portrait 9:19, coming from Bird",
    },
    // The retro mockup shows temporary AirPlay mockups here; they stay placeholders until Irving signs off on assets.
    shots: [1, 2, 3].map((n) => placeholderShot(n, "9:19 · from Bird", `Screenshot ${n} placeholder`)),
    shotsCaption: { text: "Screenshots coming from Bird.", status: "PLACEHOLDER" },
  },
];
