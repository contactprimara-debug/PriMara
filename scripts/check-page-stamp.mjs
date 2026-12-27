// Build guard (2026-12-27): every content page in the built sitemap must show the
// "Updated <date>" line and carry dateModified in schema. Legal/thank-you/frozen pages are exempt.
import { readFileSync, existsSync } from "node:fs";
import cfg from "./page-dates.config.mjs";

const xml = readFileSync(".next/server/app/sitemap.xml.body", "utf8");
const today = new Date().toLocaleDateString("en-CA", { timeZone: "America/New_York" });
const exempt = new Set([...(cfg.skip || []), ...Object.entries(cfg.frozen || {}).filter(([, u]) => today <= u).map(([p]) => p)]);
const miss = [];
let n = 0;
for (const [, loc] of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
  const path = new URL(loc).pathname.replace(/\/$/, "") || "/";
  if (exempt.has(path) || (cfg.prefixSkip || []).some((x) => path.startsWith(x))) continue;
  const file = `.next/server/app${path === "/" ? "/index" : path}.html`;
  if (!existsSync(file)) continue;
  n++;
  const h = readFileSync(file, "utf8");
  if (!h.includes('class="page-stamp"') || !h.includes('"dateModified"')) miss.push(path);
}
console.log(`check-page-stamp: ${n - miss.length}/${n} content pages stamped`);
if (!n || miss.length) { console.error("MISSING page stamp (run a local build and commit lib/page-dates.json):\n " + miss.join("\n ")); process.exit(1); }
