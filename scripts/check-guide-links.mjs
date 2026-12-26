// Fails when anything links to a /guides/ slug that does not exist (2026-12-26: a shortened slug
// in guides-batch95 shipped a live 404). Covers [text](/guides/x), "/guides/x" and g("x", ...) links.
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join } from "node:path";
const root = new URL("..", import.meta.url).pathname;
const files = [];
(function walk(d) {
  for (const f of readdirSync(d)) {
    if (f === "node_modules" || f.startsWith(".")) continue;
    const p = join(d, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.tsx?$/.test(f)) files.push(p);
  }
})(join(root, "lib"));
const libCount = files.length;
for (const dir of ["app", "components"]) {
  (function walk(d) {
    for (const f of readdirSync(d)) {
      const p = join(d, f);
      if (statSync(p).isDirectory()) walk(p);
      else if (/\.tsx?$/.test(f)) files.push(p);
    }
  })(join(root, dir));
}
const slugs = new Set(["slug"]); // "slug" is the word used in code comments
for (const k of Object.keys(JSON.parse(readFileSync(join(root, "lib/slug-lastmod.json"), "utf8")))) if (k.startsWith("guides/")) slugs.add(k.slice(7));
// some batches keep the slug in a constant: const S_NAME = "the-slug"
for (const f of files) for (const m of readFileSync(f, "utf8").matchAll(/\bconst S_[A-Z0-9_]+ = "([a-z0-9-]+)"/g)) slugs.add(m[1]);
for (const r of JSON.parse(readFileSync(join(root, "lib/niche-redirects.json"), "utf8"))) {
  const m = r.from_.match(/^\/guides\/([a-z0-9-]+)$/); if (m) slugs.add(m[1]);
}
if (existsSync(join(root, "app/guides"))) for (const f of readdirSync(join(root, "app/guides"))) slugs.add(f);
const bad = new Set(); let n = 0;
for (const f of files) {
  const t = readFileSync(f, "utf8");
  const hits = [...t.matchAll(/["'(`]\/guides\/([a-z0-9-]+)(?=["')`#?/])/g)];
  if (/lib\/guides-batch/.test(f)) hits.push(...t.matchAll(/\bg\(\s*"([a-z0-9-]+)"\s*,/g));
  for (const m of hits) { n++; if (!slugs.has(m[1])) bad.add(`${f.replace(root, "")} -> /guides/${m[1]}`); }
}
if (libCount < 20 || slugs.size < 300 || n < 1000) { console.error(`guide-links: scanned too little (${libCount} files, ${slugs.size} slugs, ${n} links)`); process.exit(1); }
if (bad.size) { console.error("guide-links FAILED:\n" + [...bad].join("\n")); process.exit(1); }
console.log(`guide-links: ${n} links to ${slugs.size} known slugs ok`);
