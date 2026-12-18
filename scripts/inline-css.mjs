// Post-build: inline the built CSS into every prerendered HTML page so no
// stylesheet is render-blocking (card #1187, PSI mobile 99 -> 100).
// next.config `experimental.optimizeCss` does nothing for the App Router, so we
// swap each `<link rel="stylesheet" data-precedence="next">` for the exact
// `<style data-href data-precedence>` form React 18 itself emits for inline
// precedence styles. Idempotent; a missing/oversized file leaves its link alone.
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join } from "node:path";

const root = ".next/server/app";
const MAX = 60 * 1024;
const cache = new Map();
let pages = 0, inlined = 0, kept = 0;

function walk(dir) {
  for (const n of readdirSync(dir)) {
    const p = join(dir, n);
    if (statSync(p).isDirectory()) walk(p);
    else if (n.endsWith(".html")) fix(p);
  }
}

function css(href) {
  if (!cache.has(href)) {
    const f = join(".next", href.replace(/^\/_next\//, "").split("?")[0]);
    const ok = existsSync(f) && statSync(f).size <= MAX;
    cache.set(href, ok ? readFileSync(f, "utf8") : null);
  }
  return cache.get(href);
}

function fix(file) {
  const html = readFileSync(file, "utf8");
  const out = html.replace(
    /<link rel="stylesheet" href="([^"]+\.css[^"]*)" data-precedence="next"\/>/g,
    (m, href) => {
      const body = css(href);
      if (body === null || /<\/style/i.test(body)) { kept++; return m; }
      inlined++;
      return `<style data-href="${href}" data-precedence="next">${body}</style>`;
    }
  );
  pages++;
  if (out !== html) writeFileSync(file, out);
}

if (!existsSync(root)) { console.log("inline-css: no", root); process.exit(0); }
walk(root);
console.log(`inline-css: ${pages} pages, ${inlined} stylesheets inlined, ${kept} left as links`);
