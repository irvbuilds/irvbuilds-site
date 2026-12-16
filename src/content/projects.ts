/**
 * Project content for the home page.
 * Descriptions are placeholders: never invent project facts.
 * Real copy and media get dropped in here once approved.
 * NeonStuntArena's repo is private, so never add a repo link for it.
 */
export type ProjectMedia =
  | { kind: "placeholder" }
  | { kind: "image"; src: string; alt: string; width: number; height: number };

export type Project = {
  slug: string;
  name: string;
  /** Placeholder text until the real description is supplied. */
  description: string;
  media: ProjectMedia;
  /** Optional public links. Leave empty unless approved. */
  links?: readonly { label: string; href: string }[];
};

export const projects: readonly Project[] = [
  {
    slug: "neonstuntarena",
    name: "NeonStuntArena",
    description: "Description coming soon",
    media: { kind: "placeholder" },
  },
  {
    slug: "airplayreceiver",
    name: "AirPlayReceiver",
    description: "Description coming soon",
    media: { kind: "placeholder" },
  },
];
