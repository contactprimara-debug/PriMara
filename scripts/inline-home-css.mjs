// Card #968: after `next build`, replace the render-blocking <link rel="stylesheet">
// tags in the prerendered home page with inline <style data-href data-precedence>
// (the exact form React 18 Float emits for inlined precedence styles, so
// hydration treats them as already-loaded). Removes the CSS request hop from
// first paint. Home only. Fail-safe: any surprise leaves the HTML untouched.
import { readFileSync, writeFileSync, existsSync } from "node:fs";

const htmlPath = ".next/server/app/index.html";
if (!existsSync(htmlPath)) { console.log("inline-home-css: no index.html, skipped"); process.exit(0); }
let html = readFileSync(htmlPath, "utf8");
const re = /<link rel="stylesheet" href="(\/_next\/static\/css\/[A-Za-z0-9]+\.css)(?:\?[^"]*)?" data-precedence="next"\/>/g;
let n = 0, bytes = 0;
const out = html.replace(re, (m, href) => {
  const p = ".next" + href.slice("/_next".length);
  if (!existsSync(p)) return m;
  const css = readFileSync(p, "utf8");
  if (css.includes("</style")) return m;
  n++; bytes += css.length;
  return `<style data-href="${href}" data-precedence="next">${css}</style>`;
});
if (n === 0) { console.log("inline-home-css: nothing to inline"); process.exit(0); }
writeFileSync(htmlPath, out);
console.log(`inline-home-css: inlined ${n} stylesheet(s), ${bytes} bytes`);
