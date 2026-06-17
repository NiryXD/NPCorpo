# NP Corporation — Company Website

Minimalist, black-and-white, **mono-brutalist** company site for **NP
Corporation**, a deliberately neutral parent company holding three
in-development products: **LetsTouchBase** (a LinkedIn-themed dating app),
**BenchHoard** (a bench-finding app), and **SomeEats** (order from the cook next
door).

## Stack
Next.js 16 (TS, App Router, React Compiler), Tailwind CSS 4, shadcn/ui,
next-themes. English-only. No auth, no database, no backend.
Infra: Ubuntu + Cloudflare Tunnel + Nginx (see `deployment/`).

## React Compiler Enabled ⚡
**CRITICAL:** Next.js 16 uses React Compiler for automatic optimization.

**DO NOT use manual memoization:**
- ❌ NO `useMemo`
- ❌ NO `useCallback`
- ❌ NO `React.memo`

**Write plain, un-memoized React code.** Only use manual memoization if profiling
shows a specific, documented issue the compiler cannot resolve.

## Project layout
The website lives at the repository root.

| Path | What |
|------|------|
| `app/` | App Router routes (home, about, products, contact, legal, 404) |
| `components/` | Header, footer, command palette, product card, contact form, UI |
| `lib/` | Centralized content (see below) |
| `scripts/` | Vanilla-Node CI guards |
| `deployment/` | Nginx + systemd unit + deploy runbook |

## Where content lives
All copy is centralized — edit data, not markup:
- `lib/site.ts` — company name, tagline, contact email, spec rows.
- `lib/products.ts` — the three products.
- `lib/legal-content.ts` — `LEGAL_DOCS` (privacy, terms).

## Conventions
- **React:** Plain components, no manual memoization (React Compiler enabled).
- **Design:** Mono-brutalist B/W — grayscale only, square corners (`--radius: 0`),
  monospace display font, `//` eyebrow labels, numbered spec lists.
- **Forms:** React Hook Form + Zod (see `components/contact-form.tsx`).
- **CI guards:** `npm run check:content` (no stale tokens) + `check:links`
  (no dead links), vanilla-Node scripts in `scripts/`.

## Verify before pushing
`npm run check:content` · `npm run check:links` · `npx eslint app components lib
--max-warnings 0` · `npm run build`.
