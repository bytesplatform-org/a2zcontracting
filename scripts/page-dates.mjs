// Keeps src/data/pageDates.json up to date: the date each page's content last changed.
// It hashes each page's content and moves a page's date to today only when its hash changes.
// The pre-commit hook (.githooks/pre-commit) runs it, so dates follow real edits.
//
//   node scripts/page-dates.mjs                    update changed pages to today
//   node scripts/page-dates.mjs --set 2026-11-17   reset every page to that date
//   node scripts/page-dates.mjs --check            fail if a page changed without its date moving
//                                                  (runs before every build, so edits that skipped the hook are caught)

import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "src/data/pageDates.json");

const filesIn = (dir, ext) =>
  readdirSync(join(ROOT, dir))
    .filter((name) => ext.some((e) => name.endsWith(e)))
    .sort()
    .map((name) => `${dir}/${name}`);

// Files that hold each page's own content. Shared chrome (nav, footer, animation
// code, styles) is left out on purpose, so a design tweak doesn't move every date.
const PAGE_FILES = {
  "/": [
    "src/app/page.tsx",
    "src/components/IntroExperience.tsx",
    ...filesIn("src/components/hero", [".tsx"]),
    ...filesIn("src/components/sections", [".tsx"]),
    ...filesIn("src/data", [".ts"]),
  ],
  "/about": ["src/app/about/page.tsx"],
  "/services": ["src/app/services/page.tsx", "src/data/services.ts"],
  "/gallery": ["src/app/gallery/page.tsx", "src/data/projects.ts"],
  "/contact": ["src/app/contact/page.tsx"],
  "/privacy-policy": ["src/app/privacy-policy/page.tsx", "src/components/legal/PrivacyContent.tsx"],
  "/terms-conditions": ["src/app/terms-conditions/page.tsx", "src/components/legal/TermsContent.tsx"],
  // One page per trade, all from the same template and data.
  ...Object.fromEntries(
    [...readFileSync(join(ROOT, "src/data/services.ts"), "utf8").matchAll(/^\s{4}slug: "([^"]+)"/gm)].map(([, slug]) => [
      `/services/${slug}`,
      ["src/app/services/[slug]/page.tsx", "src/data/services.ts", "src/data/edition.ts", "src/data/projects.ts"],
    ]),
  ),
};

const hash = (text) => createHash("sha256").update(text).digest("hex").slice(0, 16);

const contents = {};
for (const [path, files] of Object.entries(PAGE_FILES)) {
  contents[path] = files
    .map((file) => {
      const full = join(ROOT, file);
      if (!existsSync(full)) throw new Error(`page-dates: ${file} (listed for ${path}) no longer exists`);
      return readFileSync(full, "utf8");
    })
    .join("\0");
}

const setIndex = process.argv.indexOf("--set");
const forced = setIndex === -1 ? null : process.argv[setIndex + 1];
if (setIndex !== -1 && !/^\d{4}-\d{2}-\d{2}$/.test(forced ?? "")) throw new Error("page-dates: --set needs a date like 2026-11-17");

// Local date, so a late-evening commit is dated the day it happened where you are.
const now = new Date();
const today = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map((n) => String(n).padStart(2, "0")).join("-");
const previous = existsSync(OUT) ? JSON.parse(readFileSync(OUT, "utf8")) : {};

const next = {};
const changed = [];
for (const [path, text] of Object.entries(contents)) {
  const digest = hash(text);
  const old = previous[path];
  if (forced) next[path] = { lastmod: forced, hash: digest };
  else if (old && old.hash === digest) next[path] = old;
  else {
    next[path] = { lastmod: today, hash: digest };
    changed.push(path);
  }
}

if (process.argv.includes("--check")) {
  if (changed.length) {
    console.error(
      `page-dates: ${changed.length} page(s) changed without their sitemap date moving: ${changed.join(", ")}\n` +
        "Run `npm run sitemap:dates` and commit src/data/pageDates.json (the pre-commit hook does this when installed with `npm install`).",
    );
    process.exit(1);
  }
  console.log(`page-dates: all ${Object.keys(next).length} page dates are up to date`);
  process.exit(0);
}

writeFileSync(OUT, `${JSON.stringify(next, null, 2)}\n`);
if (forced) console.log(`page-dates: set ${Object.keys(next).length} pages to ${forced}`);
else if (changed.length) console.log(`page-dates: ${changed.length} page(s) changed today: ${changed.join(", ")}`);
