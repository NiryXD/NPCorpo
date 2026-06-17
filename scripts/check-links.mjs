#!/usr/bin/env node
/**
 * Dead-link guard.
 *
 * Collects every internal href hard-coded in the header, footer, and command
 * palette, plus the dynamic routes generated from the product and legal
 * catalogs, and asserts each resolves to a real route file under app/. A dead
 * link compiles fine but 404s at runtime — this catches it in CI before build.
 *
 *   node scripts/check-links.mjs
 *
 * Exits 0 when every link resolves, 1 (with the offenders) otherwise.
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const appDir = join(root, "app");

/** Pull `"/..."` string literals out of the nav-bearing components. */
function literalHrefs() {
  const files = [
    "components/site-header.tsx",
    "components/site-footer.tsx",
    "components/command-palette.tsx",
  ];
  const found = new Set();
  for (const rel of files) {
    const src = readFileSync(join(root, rel), "utf8");
    for (const m of src.matchAll(/["'`](\/[a-z0-9\-/]*)["'`]/gi)) {
      found.add(m[1]);
    }
  }
  return found;
}

/** Slugs declared in lib/products.ts (slug: "…"). */
function productSlugs() {
  const src = readFileSync(join(root, "lib/products.ts"), "utf8");
  return [...src.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]);
}

/** Top-level keys of LEGAL_DOCS in lib/legal-content.ts. */
function legalDocs() {
  const src = readFileSync(join(root, "lib/legal-content.ts"), "utf8");
  const body = src.slice(src.indexOf("LEGAL_DOCS"));
  // Keys are the identifiers / quoted strings two-space-indented under the map.
  return [...body.matchAll(/^ {2}(?:"([\w-]+)"|([\w-]+)):\s*\{/gm)].map(
    (m) => m[1] ?? m[2]
  );
}

const productSet = new Set(productSlugs());
const legalSet = new Set(legalDocs());

/**
 * Resolve a route path to an app/ page file. Each segment must match a literal
 * folder, or a single [param] folder — and when it lands in a known dynamic
 * folder, the value must exist in the matching catalog.
 */
function resolves(route) {
  const segments = route.split("/").filter(Boolean);
  let dir = appDir;
  for (const seg of segments) {
    const literal = join(dir, seg);
    if (existsSync(literal)) {
      dir = literal;
      continue;
    }
    const dynamic = readdirSync(dir).find(
      (e) => e.startsWith("[") && e.endsWith("]")
    );
    if (!dynamic) return false;
    if (dynamic === "[slug]" && !productSet.has(seg)) return false;
    if (dynamic === "[doc]" && !legalSet.has(seg)) return false;
    dir = join(dir, dynamic);
  }
  return existsSync(join(dir, "page.tsx"));
}

const routes = new Set([
  ...literalHrefs(),
  ...productSlugs().map((s) => `/products/${s}`),
  ...legalDocs().map((d) => `/legal/${d}`),
]);

const dead = [...routes].filter((r) => !resolves(r));

if (dead.length) {
  console.error(`\n✗ dead internal links (${dead.length}):`);
  for (const r of dead) console.error(`  ${r}`);
  console.error("\nlink check FAILED");
  process.exit(1);
}
console.log(`✓ all ${routes.size} internal links resolve to a route file`);
