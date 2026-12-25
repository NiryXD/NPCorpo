# NP Corporation — website

Minimalist, black-and-white, mono-brutalist company site for NP Corporation, a
parent company for unrelated software products. Live at https://npcorp.pacqit.com. Next.js 16 (App Router,
React Compiler), Tailwind 4, shadcn/ui.

## Dev

```bash
npm install
npm run dev            # http://localhost:3000
npm run check:content  # fail on stale marketplace tokens
npm run check:links    # fail on dead internal links
npx eslint app components lib --max-warnings 0
npm run build
```

> React Compiler is enabled — **no** `useMemo` / `useCallback` / `React.memo`.

## Pages

| Route                | Source                          |
| -------------------- | ------------------------------- |
| `/`                  | `app/page.tsx` (home)           |
| `/about`             | `app/about/page.tsx`            |
| `/products`          | `app/products/page.tsx`         |
| `/products/[slug]`   | `app/products/[slug]/page.tsx`  |
| `/contact`           | `app/contact/page.tsx`          |
| `/legal/[doc]`       | `app/legal/[doc]/page.tsx`      |
| 404                  | `app/not-found.tsx`             |

## Where content lives

All copy is centralized — edit data, not markup:

- `lib/site.ts` — company name, tagline, contact link, founded year, spec rows.
- `lib/products.ts` — the products (name, tagline, blurb, live URL, screenshot, specs).
- `lib/work.ts` — public repos shown under "open work".
- `lib/legal-content.ts` — `LEGAL_DOCS` (privacy, terms).

Adding a product (slug → page) or legal doc updates the index, the dynamic
route, and `generateStaticParams` automatically. `npm run check:links` verifies
every nav/footer/product/legal link resolves to a real route file.
