# irvbuilds

One-page intro site for **irvbuilds** (X: [@irvbuilds](https://x.com/irvbuilds)), featuring ThrustRun, NeonStuntArena, and AirPlayReceiver. Retro pixel design.

Live at https://irvbuilds.vercel.app.

## Stack
Next.js (App Router), TypeScript (strict), plain CSS, self-hosted Press Start 2P and VT323 fonts (OFL, see `src/fonts/`). Fully static.

## Develop
```bash
npm ci
npm run dev        # http://localhost:3000
```

## Checks
```bash
npm run lint
npm run typecheck
npm run build
npm audit --audit-level=high
```

## Content
Edit `src/content/site.ts` and `src/content/projects.ts`. See `AGENTS.md` for content rules.

## Deploy
Hosted on Vercel at https://irvbuilds.vercel.app. See "How to edit" below.

## How to edit

Most changes only need the content files. After editing, run `npm run dev` to check, then open a pull request.

### Where the copy lives
- `src/content/site.ts`: wordmark, hero title and one-liner, "Projects" label, footer GitHub link, X handle and link, page title and meta description, share image path, skip-link text.
- Referral link: the top-left "Try Grok Bot" button's link is `headerCta.href` in `src/content/site.ts`; swap it for the real referral link there.
- `src/content/projects.ts`: the list of projects, in page order. Each project has `slug`, `eyebrow`, `name`, `description`, `orientation` (`landscape` or `portrait`), `demo` (clip), `shots` (screenshots) and an optional `shotsCaption`.
- Copy marked `status: "DRAFT"` can be replaced. Keep the status field up to date.

### Swap or add media
Put files in `public/` and refer to them by path without `public` (for example `public/neonstuntarena/clip-web.mp4` is `/neonstuntarena/clip-web.mp4`).

| Slot | Where | Size now | Aspect ratio |
|---|---|---|---|
| NeonStuntArena clip | `public/neonstuntarena/clip-web.mp4` + `poster.webp` | 1280x768, 6.7 MB, H.264 MP4, no audio | 2560/1534 (landscape screen) |
| NeonStuntArena screenshots (5) | `public/neonstuntarena/shot-*.webp` | 1600x1000 | 16:10 |
| AirPlayReceiver screenshots (3 mockups) | `public/mockups/*.png` | 804x1748 | 402/874 |
| ThrustRun clip | `public/thrustrun/clip-web.mp4` + `poster.webp` | 1206x2622, 8.0 MB, H.264 MP4, no audio | 402/874 (portrait screen) |
| ThrustRun screenshots (6, sunset to day) | `public/thrustrun/shot-*.webp` | 1206x2622 | 402/874 (portrait) |
| Share image | `public/og.png` | 1200x630 | ~1.9:1 |
| Icons | `src/app/favicon.ico`, `src/app/icon.svg`, `src/app/apple-icon.png` | 16/32, scalable, 180x180 | square |

- **Screenshot:** add `{ kind: "image", src, alt, width, height }` to the project's `shots`. Use the file's real pixel width and height. Landscape projects show a swipe strip on phones and a 3-per-row grid from 768px; portrait projects show a strip on phones and a centered row from 768px.
- **Clip:** use `{ kind: "video", src, poster, label, width, height }`. Export MP4 (H.264), muted, ideally a few MB, and a poster image with the same aspect ratio. If the clip's shape changes, update the screen aspect ratio in `src/app/globals.css` (`.phone-landscape .phone-screen` or `.phone-screen`).
- **Placeholder:** use `{ kind: "placeholder", label, note, ariaLabel }` until the real file exists.
- **Add a project:** add another object to `projects` in `src/content/projects.ts`. Check the screenshots after adding one. **Swap:** replace its fields or reorder the list.
- **Remove the AirPlayReceiver mockups:** replace the three `shots` and update `shotsCaption`.

### Colors and fonts
- Colors: CSS variables at the top of `src/app/globals.css` (`--px-bg`, `--px-panel`, `--px-ink`, `--px-muted`, `--px-accent`, `--px-shadow`).
- Fonts: Press Start 2P (headings, labels) and VT323 (body) in `src/fonts/`, loaded in `src/app/layout.tsx` with `next/font/local`, and used through `--font-pixel` and `--font-body` in `globals.css`.

### Publishing
- Every change merged into `main` goes live automatically at https://irvbuilds.vercel.app.
- Every pull request gets its own Vercel preview link, posted on the PR, so changes can be reviewed before merging.
- CI runs lint, typecheck, build, audit and a secret scan on every push and PR.
