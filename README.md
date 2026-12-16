# irvbuilds

One-page "about me + projects" site for **irvbuilds** (X: [@irvbuilds](https://x.com/irvbuilds)), featuring NeonStuntArena and AirPlayReceiver.

Status: bare placeholder scaffold. Copy, media, and design come later.

## Stack
Next.js (App Router), TypeScript (strict), Tailwind CSS, ESLint. Fully static.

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
Edit `src/content/site.ts` and `src/content/projects.ts`. See `AGENTS.md` for content rules (no personal info, no invented facts).

## Deploy
Not deployed. Planned for https://irvbuilds.vercel.app once approved.
