// lib/page-dates.json = the sitemap's honest per-URL lastmod (lib/lastmod.ts, from git) for
// content pages, shown by components/PageStamp.tsx. Guide pages are left out: they already
// show their own author and Updated date. Runs as part of `npm run lastmod`.
import { execSync } from "node:child_process";
import { writeFileSync, unlinkSync } from "node:fs";
import { join } from "node:path";

export const SKIP = ["/privacy", "/terms", "/sms-terms", "/hipaa", "/thank-you"];
const probe = join(process.cwd(), ".pagedates-probe.ts");
writeFileSync(probe, `import sitemap from "./app/sitemap";\nconsole.log(JSON.stringify(sitemap().map((e) => [e.url, new Date(e.lastModified as Date).toISOString().slice(0, 10)])));\n`);
let rows;
try {
  rows = JSON.parse(execSync(`npx -y tsx ${probe}`, { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 }).trim().split("\n").pop());
} finally {
  unlinkSync(probe);
}
const out = {};
for (const [url, d] of rows) {
  const p = new URL(url).pathname.replace(/\/$/, "") || "/";
  if (!SKIP.includes(p) && !p.startsWith("/guides/")) out[p] = d;
}
writeFileSync("lib/page-dates.json", JSON.stringify(Object.fromEntries(Object.entries(out).sort(([a], [b]) => a.localeCompare(b))), null, 1) + "\n");
console.log(`page-dates: ${Object.keys(out).length} paths`);
