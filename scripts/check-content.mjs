#!/usr/bin/env node
/**
 * Stale-content guard.
 *
 * The web app was repurposed from the Pacqit storage marketplace into the NP
 * Corporation company site. This asserts no marketplace vocabulary survives in
 * the source — a leftover token means the trim is incomplete (and usually that a
 * page still reads like the old product). Run in CI before build.
 *
 *   node scripts/check-content.mjs
 *
 * Exits 0 when clean, 1 (with file:line hits) otherwise.
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const SCAN_DIRS = ["app", "components", "lib"];
const EXTS = [".ts", ".tsx"];

// Marketplace tokens that must not appear in NP Corporation source.
const TOKENS = [
  "pacqit",
  "renter",
  "booking",
  "listing",
  "clerk",
  "stripe",
  "host",
  "storage",
  "mint",
];
const pattern = new RegExp(`\\b(${TOKENS.join("|")})\\b`, "i");

/** Recursively collect source files under a directory. */
function walk(dir) {
  const out = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      out.push(...walk(full));
    } else if (EXTS.some((ext) => full.endsWith(ext))) {
      out.push(full);
    }
  }
  return out;
}

const hits = [];
for (const scanDir of SCAN_DIRS) {
  const abs = join(root, scanDir);
  for (const file of walk(abs)) {
    const lines = readFileSync(file, "utf8").split("\n");
    lines.forEach((line, i) => {
      const m = line.match(pattern);
      if (m) {
        hits.push(`  ${relative(root, file)}:${i + 1}  →  "${m[1]}"`);
      }
    });
  }
}

if (hits.length) {
  console.error(
    `\n✗ stale marketplace tokens found (${hits.length}):\n${hits.join("\n")}`
  );
  console.error("\ncontent check FAILED");
  process.exit(1);
}
console.log(`✓ no stale marketplace tokens in ${SCAN_DIRS.join(", ")}`);
