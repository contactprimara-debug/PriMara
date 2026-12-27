// Result-timing guard (card #1412, 2026-12-27).
// Page copy never says how fast a practice will rank or grow, or what "most Primara clients" see, unless it is
// Google's own published wording. Fails the build on the shapes that were live until 2026-12-27.
import fs from "node:fs";
import path from "node:path";
const N = "(?:\\d+|two|three|four|five|six|eight|nine|twelve|thirty|sixty|ninety)";
const SPAN = `${N}(?:-plus)?(?:\\s?[–-]\\s?|\\sto\\s)${N}[ -](?:days?|weeks?|months?|quarters?)`;
const RESULT = "(?:rank(?:s|ed|ing|ings)?|local (?:3-)?pack|map pack|visibility|movement|review velocity|results|caseload|search leader|competitors)";
const BAD = [
  /\bmost primara clients\b/gi,
  /\bmost practices onboarded with primara\b/gi,
  /\bpatterns look like across every engagement\b/gi,
  new RegExp(`${RESULT}[^.\\n"]{0,140}\\b(?:within|in|takes?|at|by)\\s(?:about\\s)?${SPAN}`, "gi"),
];
const SOURCED = /google(?:'s|’s)?[^.]{0,60}\bsays\b/i;
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) =>
  e.isDirectory() ? walk(path.join(d, e.name)) : /\.tsx?$/.test(e.name) ? [path.join(d, e.name)] : []);
export const scan = (text) => BAD.flatMap((re) => [...text.matchAll(re)].map((m) => m[0])).filter((h) => !SOURCED.test(h));
const bad = ["app", "components", "lib"].flatMap(walk).flatMap((f) => scan(fs.readFileSync(f, "utf8")).map((h) => `${f}: "${h.slice(0, 160)}"`));
if (bad.length) {
  console.error("RESULT-TIMING CHECK FAILED (no promised speed of results; quote Google or remove)\n" + bad.map((b) => " - " + b).join("\n"));
  process.exit(1);
}
console.log("Result-timing check passed.");
