# irvbuilds

One-page intro site for **irvbuilds** (X: [@irvbuilds](https://x.com/irvbuilds)), featuring NeonStuntArena and AirPlayReceiver. Retro pixel design.

Status: retro design built. Clips, screenshots, share image (og.png) and favicon are still to come.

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
Not deployed. Planned for https://irvbuilds.vercel.app once approved.
