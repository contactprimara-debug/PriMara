// Duration-claim guard (CLIENT-STANDARD item 214, card #1099, 2026-12-07).
// A page never states a time or duration ("45-minute session", "about 50 minutes") that is not listed in
// scripts/claims-sourced.json with the page it is quoted from. Unlisted = exit 1 (build fails).
// Seeded only from claims already present on this site's own pages at rollout; adding a claim requires its source.
import fs from "node:fs";
import path from "node:path";
const DIRS = ["app","components","lib"];
const EXT = /\.(tsx?|jsx?|json|mdx?)$/;
const SKIP = /(^|\/)(node_modules|\.next|\.git|\.vercel|\.agents)(\/|$)/;
const sourced = JSON.parse(fs.readFileSync("scripts/claims-sourced.json", "utf8"));
const okClaims = new Set(sourced.claims.map((c) => c.claim.toLowerCase()));
const DUR = /\b(\d{1,3})[- ](?:minutes?|min|hours?)\b/gi;
export const norm = (s) => s.replace("-", " ").toLowerCase().replace(/minutes?|min/, "minute").replace(/hours?/, "hour");
const walk = (d) => fs.existsSync(d) ? fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => {
  const p = path.join(d, e.name);
  return SKIP.test(p) ? [] : e.isDirectory() ? walk(p) : EXT.test(e.name) ? [p] : [];
}) : [];
const problems = [];
let files = 0;
for (const d of DIRS) for (const f of walk(d)) {
  files++;
  const text = fs.readFileSync(f, "utf8");
  for (const m of text.matchAll(DUR)) {
    if (!okClaims.has(norm(m[0]))) problems.push(`${f}: unsourced duration claim "${m[0]}" (add to scripts/claims-sourced.json with its client source page, or remove)`);
  }
}
if (problems.length) {
  console.error("DURATION CLAIM CHECK FAILED\n" + problems.slice(0, 30).map((p) => " - " + p).join("\n") + (problems.length > 30 ? `\n ... ${problems.length} total` : ""));
  process.exit(1);
}
console.log(`Duration-claim check passed: ${files} files, ${okClaims.size} sourced claims.`);
