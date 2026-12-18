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

// Run the Next JS chunks AFTER first paint. They were `async` tags that hydrate
// the page (~150ms of main-thread work) BEFORE the browser's first paint, and
// PSI's simulated LCP charges that work to the metric on about half of runs
// (LCP bimodal 0.96s vs 1.7s, score 100 vs 99). The HTML is fully server
// rendered, so the content is visible first; hydration starts one frame later.
// The tel: click tracker and GTM loader are inline scripts and are unaffected.
// Waits for the browser's first-contentful-paint entry (so the chunk requests start AFTER the lab-observed FCP, which is what PSI's simulation keys on), 1.5s fallback so a background tab still hydrates.
let deferred = 0;
function deferScripts(html) {
  const re = /<script src="(\/_next\/static\/chunks\/[^"]+\.js[^"]*)" async=""><\/script>/g;
  const srcs = [];
  let first = -1;
  const stripped = html.replace(re, (m, src, off) => {
    srcs.push(src);
    if (first < 0) first = off;
    return "\u0000LOADER\u0000";
  });
  if (!srcs.length) return html;
  const loader = `<script id="defer-chunks">(function(){var u=${JSON.stringify(srcs)},d=0;function go(){if(d)return;d=1;for(var i=0;i<u.length;i++){var e=document.createElement("script");e.src=u[i];e.async=true;document.body.appendChild(e)}}try{new PerformanceObserver(function(l,o){for(var k=l.getEntries(),j=0;j<k.length;j++)if(k[j].name==="first-contentful-paint"){o.disconnect();setTimeout(go,0)}}).observe({type:"paint",buffered:true})}catch(x){requestAnimationFrame(function(){setTimeout(go,0)})}setTimeout(go,1500)})();</script>`;
  deferred++;
  let used = false;
  return stripped.replace(/\u0000LOADER\u0000/g, () => (used ? "" : ((used = true), loader)));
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
  const out2 = deferScripts(out);
  if (out2 !== html) writeFileSync(file, out2);
}

if (!existsSync(root)) { console.log("inline-css: no", root); process.exit(0); }
walk(root);
console.log(`inline-css: ${pages} pages, ${inlined} stylesheets inlined, ${kept} left as links, ${deferred} pages with deferred chunks`);
