# NP Corporation — Company Website

Minimalist, black-and-white, **mono-brutalist** company site for **NP
Corporation**, a deliberately neutral parent company. It shows every product
(live ones first) and selected public repos. Live at https://npcorp.pacqit.com.

## Stack
Next.js 16 (TS, App Router, React Compiler), Tailwind CSS 4, shadcn/ui,
next-themes. English-only. No auth, no database, no backend.
Static export (`output: "export"`): the factory's `deploy.sh` serves `out/`.
`deployment/` is the older Nginx + systemd setup and is not used.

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
| `components/` | Header, footer, command palette, product card, UI |
| `lib/` | Centralized content (see below) |
| `scripts/` | Vanilla-Node CI guards |
| `deployment/` | Old Nginx + systemd setup (unused) |

## Where content lives
All copy is centralized — edit data, not markup:
- `lib/site.ts` — company name, tagline, contact link, spec rows.
- `lib/products.ts` — the products. `url` set = live, unset = in development.
- `lib/work.ts` — public repos under "open work". Never list a private repo.
- `lib/legal-content.ts` — `LEGAL_DOCS` (privacy, terms).

## Adding a product that just went live
1. Add it at the top of `PRODUCTS` in `lib/products.ts` (or give an existing
   entry its `url`). Copy says only what the product really does today.
2. Take its picture (1280x800) into `public/shots/<slug>.png`:
   ```bash
   $(ls ~/.cache/ms-playwright/chromium_headless_shell-*/*/chrome-headless-shell | tail -1) \
     --no-sandbox --hide-scrollbars --window-size=1280,800 --virtual-time-budget=5000 \
     --screenshot=public/shots/<slug>.png https://<slug>.pacqit.com/
   ```
3. Run the checks below, commit to `main`, deploy with the `ship` skill.

## Conventions
- **React:** Plain components, no manual memoization (React Compiler enabled).
- **Design:** Mono-brutalist B/W — grayscale only, square corners (`--radius: 0`),
  monospace display font, `//` eyebrow labels, numbered spec lists.
- **CI guards:** `npm run check:content` (no stale tokens) + `check:links`
  (no dead links), vanilla-Node scripts in `scripts/`.

## Verify before pushing
`npm run check:content` · `npm run check:links` · `npx eslint app components lib
--max-warnings 0` · `npm run build`.
