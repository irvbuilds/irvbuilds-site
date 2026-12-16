# AGENTS.md: irvbuilds

One-page "about me + projects" site for the handle **irvbuilds** (X: @irvbuilds).
Planned home: https://irvbuilds.vercel.app (free Vercel subdomain). Separate from direct-stays.

## Stack
- Next.js (App Router) with `src/`, TypeScript strict, ESLint, npm. Styling is plain CSS in `src/app/globals.css` (Tailwind is installed but not used by the retro design).
- Fully static. No database, no auth, no API routes, no secrets.
- Node 22.

## Where things live
- `src/app/page.tsx`: the single page (header/hero, Projects, footer).
- `src/content/site.ts`: site copy, meta, X link, and TODO slots for og.png and favicon.
- `src/components/`: pixel icons, X link, media slot.
- `src/fonts/`: self-hosted Press Start 2P and VT323 (woff2) with their OFL license files, loaded via `next/font/local`.
- `src/content/projects.ts`: typed project list (NeonStuntArena, AirPlayReceiver). Put real copy and media here.
- `next.config.ts`: security headers and CSP.
- `.github/workflows/ci.yml`: CI.

## Content rules
- **No personal info.** Never mention nursing, and never add a surname, location, family, email, or phone number. The only personal name allowed is the approved first name "Irving" (page title and footer). The hero says "Irv Builds".
- **Never invent project facts.** Until real copy is approved, keep placeholders like "Description coming soon".
- NeonStuntArena's repo is private: never link to it.
- Never commit secrets, tokens, or `.env` files.
- Design: the retro pixel design is approved. Keep DRAFT copy marked `status: "DRAFT"` in the content files. Clips and screenshots stay placeholders until the owner signs off on the assets.
- X links open in a new tab with `rel="noopener noreferrer"`.

## Naming
- Files and folders: kebab-case. Components: PascalCase. Variables and functions: camelCase.
- Project slugs: lowercase, no spaces (`neonstuntarena`, `airplayreceiver`).

## Editing content
See "How to edit" in `README.md` for where copy, media, colors and fonts live, and how publishing works.

## Workflow
- Work in branches and open pull requests; CI must pass. Never force-push, never delete branches.
- Don't create or link a Vercel project, deploy, or buy anything without the owner's OK.

## Done when
- `npm run lint` passes
- `npm run typecheck` passes
- `npm run build` passes
- `npm audit --audit-level=high` is clean
- Screenshots of the production build at 390px and 1440px widths reviewed for layout problems
- Content checked against the rules above
