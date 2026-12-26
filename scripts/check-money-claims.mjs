// Dollar and percent claim guard (card #1401, 2026-12-26).
// A dollar or percent figure in page copy must be listed, per file, in scripts/money-sourced.json.
// Add an entry only for a figure with a source opened that day (linked on the page), a measured number, or a
// clearly labelled example. Unlisted = exit 1. `--seed` rewrites the list: only after reviewing every new line.
import fs from "node:fs";
import path from "node:path";
const LIST = "scripts/money-sourced.json";
const PATTERNS = [
  /\$\d{2,}[\d,.]*|\$\d[,.]\d+/g,
  /\b\d+(?:\.\d+)?%\+? [a-z]+/g,
  /\b(?:value|number|stat): *"[^"]*\d%[^"]*"/g,
  /\b\d+(?:\.\d+)? percent\b/g,
  /\b[a-z]+ (?:hundred|thousand)(?: [a-z-]+)? dollars\b/g,
];
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) =>
  e.isDirectory() ? walk(path.join(d, e.name)) : /\.(tsx?|jsx?)$/.test(e.name) ? [path.join(d, e.name)] : []);
const found = {};
for (const f of ["app", "components", "lib"].flatMap(walk)) {
  const text = fs.readFileSync(f, "utf8");
  const hits = [...new Set(PATTERNS.flatMap((p) => text.match(p) || []))].sort();
  if (hits.length) found[f] = hits;
}
if (process.argv.includes("--seed")) {
  fs.writeFileSync(LIST, JSON.stringify(found, null, 1) + "\n");
  console.log("seeded", Object.values(found).flat().length);
  process.exit(0);
}
const ok = JSON.parse(fs.readFileSync(LIST, "utf8"));
const bad = Object.entries(found).flatMap(([f, hits]) => hits.filter((h) => !(ok[f] || []).includes(h)).map((h) => `${f}: "${h}"`));
if (bad.length) {
  console.error("MONEY/PERCENT CLAIM CHECK FAILED (source it or remove it, see " + LIST + ")\n" + bad.slice(0, 30).map((b) => " - " + b).join("\n"));
  process.exit(1);
}
console.log("Money/percent claim check passed.");
