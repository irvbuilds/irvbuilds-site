/**
 * Project content. Status tags follow the design spec:
 * DRAFT = copy that can still change; PLACEHOLDER = slot waiting on a final asset.
 * Never invent project facts. NeonStuntArena's repo is private: never add a repo link.
 * NeonStuntArena uses its real clip and screenshots.
 * AirPlayReceiver screenshots are temporary mockups.
 */
export type Status = "DRAFT" | "PLACEHOLDER" | "FINAL";

export type Media =
  | { kind: "placeholder"; label: string; note?: string; ariaLabel: string }
  | { kind: "image"; src: string; alt: string; width: number; height: number }
  | { kind: "video"; src: string; poster: string; label: string; width: number; height: number };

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
  /** Omitted when the design has no caption (NeonStuntArena). */
  shotsCaption?: { text: string; status: Status };
  /** Optional public links. Never a repo link for NeonStuntArena. */
  links?: readonly { label: string; href: string }[];
};

export const projects: readonly Project[] = [
  {
    slug: "thrustrun",
    eyebrow: "01 · iOS game",
    name: "ThrustRun",
    description: {
      text: "ThrustRun is an iOS hyperspeed 3D runner built in Swift, SwiftUI, and RealityKit by Irv Builds. Drive a custom roadster down a three-lane Sunset Skyway suspension bridge flanked by towering coastal canyon cliffs and glowing arches, through a six-phase time-of-day cycle from sunset through night, dawn, and day, with a reactive synthwave soundtrack and sound effects. Swipe left or right for sideways thruster dashes, swipe up to backflip over low barriers, hold the bottom of the screen to fire four cold-gas rear boost jets, and fly through rings to add time and refill your thruster meter.",
      status: "FINAL",
    },
    orientation: "portrait",
    demo: {
      kind: "video",
      src: "/thrustrun/clip-web.mp4",
      poster: "/thrustrun/poster.webp",
      label:
        "ThrustRun gameplay: the white roadster drives across the Sunset Skyway suspension bridge between coastal canyon cliffs, passes under glowing arches, boosts with cold-gas vapor plumes, and backflips over low barriers.",
      width: 1206,
      height: 2622,
    },
    shots: [
      {
        media: {
          kind: "image",
          src: "/thrustrun/shot-1.webp",
          alt: "Sunset on the Sunset Skyway: the white roadster boosts at 558 km/h with cold-gas vapor plumes behind it, heading toward glowing suspension arches between coastal canyon cliffs under a pink-orange sky, distance 2,607 m.",
          width: 1206,
          height: 2622,
        },
      },
      {
        media: {
          kind: "image",
          src: "/thrustrun/shot-2.webp",
          alt: "Dusk: the roadster at 561 km/h with red taillights glowing, driving toward suspension arches lit in pink and red, with the cliffs turning purple under a deep violet sky, distance 9,630 m.",
          width: 1206,
          height: 2622,
        },
      },
      {
        media: {
          kind: "image",
          src: "/thrustrun/shot-3.webp",
          alt: "Night, tier 2: the roadster at 432 km/h with bright headlights lighting the bridge deck and red taillights glowing, passing under white-lit suspension arches, with cyan-lit rails and stars in the dark sky, distance 17,135 m.",
          width: 1206,
          height: 2622,
        },
      },
      {
        media: {
          kind: "image",
          src: "/thrustrun/shot-4.webp",
          alt: "Dawn, tier 3: seen from behind, the roadster at 483 km/h with red taillights glowing under a tall suspension arch, heading toward pink-lit arches between the cliffs under a purple-to-pink sky, distance 24,612 m.",
          width: 1206,
          height: 2622,
        },
      },
      {
        media: {
          kind: "image",
          src: "/thrustrun/shot-5.webp",
          alt: "Sunrise: the roadster at 884 km/h with vapor plumes behind it, approaching a ring and a low-barrier sign, with low sunlight glaring across the bridge deck and peach-colored cliffs and arches ahead, distance 32,756 m.",
          width: 1206,
          height: 2622,
        },
      },
      {
        media: {
          kind: "image",
          src: "/thrustrun/shot-6.webp",
          alt: "Day, speed tier 5 at 40 km: the roadster at 740 km/h with vapor plumes behind it on the sunlit bridge, passing between pale canyon cliffs and arches under a clear blue sky with the sun overhead, distance 40,305 m.",
          width: 1206,
          height: 2622,
        },
      },
    ],
    links: [{ label: "View ThrustRun on GitHub", href: "https://github.com/irvbuilds/ThrustRun" }],
  },
  {
    slug: "neonstuntarena",
    eyebrow: "02 · Swift game",
    name: "NeonStuntArena",
    // Final description.
    description: {
      text: "Neon Stunt Arena is a macOS stunt-car game built in Swift, SwiftUI, and RealityKit. Its physics core is a pure Swift package tested with Swift Testing. Inspired by Roadster Stunt Arena.",
      status: "FINAL",
    },
    orientation: "landscape",
    demo: {
      kind: "video",
      src: "/neonstuntarena/clip-web.mp4",
      poster: "/neonstuntarena/poster.webp",
      label:
        "Neon Stunt Arena gameplay: a white and gold low-poly car drives across a red neon grid arena with rings and ramps, lands a backflip, and a BACKFLIP score popup appears.",
      width: 1280,
      height: 768,
    },
    shots: [
      {
        media: {
          kind: "image",
          src: "/neonstuntarena/shot-1-hero.webp",
          alt: "Neon Stunt Arena in a macOS window: a white and gold low-poly car parked on a red grid floor under a black sky, speed 0 MPH, with a checklist of challenges at the top left.",
          width: 1600,
          height: 1000,
        },
      },
      {
        media: {
          kind: "image",
          src: "/neonstuntarena/shot-2-air.webp",
          alt: "The car flipped upside down in mid-air above a ramp, with red rings around the arena and an AIR 2.1s readout.",
          width: 1600,
          height: 1000,
        },
      },
      {
        media: {
          kind: "image",
          src: "/neonstuntarena/shot-3-overview.webp",
          alt: "High overhead view of the whole arena: a red grid floor with grey ramps and red rings, and the small car near the right edge.",
          width: 1600,
          height: 1000,
        },
      },
      {
        media: {
          kind: "image",
          src: "/neonstuntarena/shot-4-boost.webp",
          alt: "Rear view of the car with four glowing blue boost lights and a large rear wing, facing red rings and ramps.",
          width: 1600,
          height: 1000,
        },
      },
      {
        media: {
          kind: "image",
          src: "/neonstuntarena/shot-5-hud.webp",
          alt: "A BACKFLIP popup showing AIRTIME 2.9s and +4,373 points, with the score at 4,373 and a x2 multiplier, and two challenges checked off.",
          width: 1600,
          height: 1000,
        },
      },
    ],
  },
  {
    slug: "airplayreceiver",
    eyebrow: "03 · SwiftUI app",
    name: "AirPlayReceiver",
    description: {
      text: "Turns an iPhone into an AirPlay speaker for a Mac over Wi‑Fi. Pick the iPhone as the sound output on the Mac, and the audio plays through the iPhone.",
      status: "DRAFT",
    },
    orientation: "portrait",
    demo: {
      kind: "placeholder",
      label: "Demo clip · 9:19 · coming soon",
      note: "Placeholder",
      ariaLabel: "Demo clip placeholder, portrait 9:19, coming soon",
    },
    // Temporary mockups; real screenshots replace them later.
    shots: [
      {
        media: {
          kind: "image",
          src: "/mockups/03-playing-now-playing.png",
          alt: "AirPlay Receiver playing: connected to a Mac, Now Playing shows the song title, artist, and progress.",
          width: 804,
          height: 1748,
        },
        tag: "Mockup",
      },
      {
        media: {
          kind: "image",
          src: "/mockups/01-waiting-for-sender.png",
          alt: "AirPlay Receiver waiting for a sender: on Wi‑Fi, ready and visible to the Mac.",
          width: 804,
          height: 1748,
        },
        tag: "Mockup",
      },
      {
        media: {
          kind: "image",
          src: "/mockups/02-connected.png",
          alt: "AirPlay Receiver connected to a Mac, with nothing playing yet.",
          width: 804,
          height: 1748,
        },
        tag: "Mockup",
      },
    ],
    shotsCaption: {
      text: "Mockup preview. Real screenshots coming soon.",
      status: "PLACEHOLDER",
    },
  },
];
