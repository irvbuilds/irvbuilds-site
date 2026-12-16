# AGENTS.md: irvbuilds

One-page "about me + projects" site for the handle **irvbuilds** (X: @irvbuilds).
Planned home: https://irvbuilds.vercel.app (free Vercel subdomain). Separate from direct-stays.

## Stack
- Next.js (App Router) with `src/`, TypeScript strict, Tailwind CSS, ESLint, npm.
- Fully static. No database, no auth, no API routes, no secrets.
- Node 22.

## Where things live
- `src/app/page.tsx`: the single page (header/hero, Projects, footer).
- `src/content/site.ts`: site name, URL, tagline, X link.
- `src/content/projects.ts`: typed project list (NeonStuntArena, AirPlayReceiver). Put real copy and media here.
- `next.config.ts`: security headers and CSP.
- `.github/workflows/ci.yml`: CI.

## Content rules
- **No personal info.** Never mention nursing, and never add a real name, location, family, email, or phone number. The public identity is "irvbuilds" / @irvbuilds only.
- **Never invent project facts.** Until real copy is approved, keep placeholders like "Description coming soon".
- NeonStuntArena's repo is private: never link to it.
- Never commit secrets, tokens, or `.env` files.
- Design is pending approval of the designer's build spec. Keep styling minimal until then.

## Naming
- Files and folders: kebab-case. Components: PascalCase. Variables and functions: camelCase.
- Project slugs: lowercase, no spaces (`neonstuntarena`, `airplayreceiver`).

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
