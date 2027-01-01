import { readFileSync } from "node:fs";

// Merged /locations/ pages (same service + city as a hand-built page). The
// list lives in lib/location-merges.json so the page code, the sitemap guard
// and these redirects all read ONE source. statusCode 301 explicitly: Next's
// `permanent: true` emits 308.
const locationMerges = JSON.parse(
  readFileSync(new URL("./lib/location-merges.json", import.meta.url), "utf8")
);

// Niche merge (Gio, 2026-10-08): Primara serves primary care + mental health
// only. Every retired non-focus URL 301s to its closest focus page, so no
// indexed URL ever 404s. Source of truth: lib/niche-redirects.json
// (from -> to). scripts/check-niche-redirects.mjs guards it.
const nicheRedirects = JSON.parse(
  readFileSync(new URL("./lib/niche-redirects.json", import.meta.url), "utf8")
);

/** @type {import('next').NextConfig} */
const nextConfig = {
  // One year value for both the prebuilt HTML and the browser bundle (see Footer.tsx).
  env: { NEXT_PUBLIC_BUILD_YEAR: String(new Date().getFullYear()) },

  async redirects() {
    return [
      // Older WPB merges point straight at the final focus page (no chains).
      ...locationMerges.map((m) => ({
        source: `/locations/${m.from}`,
        destination: m.to_final || `/locations/${m.to}`,
        statusCode: 301,
      })),
      ...nicheRedirects.map((r) => ({
        source: r.from_,
        destination: r.to,
        statusCode: 301,
      })),
    ];
  },

  // ── React StrictMode ────────────────────────────────────────────────────
  // Disabled in dev because StrictMode double-mounts useEffect, which
  // double-initialises GSAP/Lenis/ScrollTrigger and leaves the preloader
  // stuck + entrance animations locked at opacity:0. StrictMode is dev-only
  // anyway — production behaviour is unaffected by this flag.
  reactStrictMode: false,

  // ── Compression ─────────────────────────────────────────────────────────
  compress: true,

  // ── Remove X-Powered-By header (minor security + perf) ──────────────────
  poweredByHeader: false,

  // ── Image optimisation ───────────────────────────────────────────────────
  // next/image will serve AVIF first, then WebP, then the original format.
  // minimumCacheTTL: 1 year for optimised images.
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 31536000,
    deviceSizes: [375, 640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256],
  },

  // ── HTTP cache-control headers ───────────────────────────────────────────
  // /_next/static/ is already immutable-cached by Next.js/Vercel.
  // These rules add long-lived caching for user-uploaded assets once /public is used.
  async headers() {
    return [
      // Static image assets in /public
      {
        source: "/:path*\\.(jpg|jpeg|png|webp|avif|gif|svg|ico)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      // Font files in /public (next/font serves from /_next/static/ — already cached)
      {
        source: "/:path*\\.(woff|woff2|ttf|eot)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      // Plain-text/manifest files: cache a day at the CDN
      {
        source: "/llms.txt",
        headers: [{ key: "Cache-Control", value: "public, max-age=3600, s-maxage=86400" }],
      },
      // HTML pages: same Cache-Control Vercel already sends, plus no-transform.
      // Cloudflare (in front of primara365.com) otherwise injects its Web
      // Analytics beacon + email-decode scripts from a cold third-party origin,
      // which PSI mobile charges to FCP/LCP (~+0.75s, score 99 instead of 100;
      // measured 100 x4 on the Cloudflare-free vercel.app host, card #1187).
      // no-transform tells Cloudflare not to rewrite the body.
      {
        source: "/((?!_next/|api/)[^.]*)",
        headers: [
          { key: "Cache-Control", value: "public, max-age=0, must-revalidate, no-transform" },
        ],
      },
      // All pages: security + perf headers
      {
        source: "/(.*)",
        headers: [
          // Prevents MIME-type sniffing
          { key: "X-Content-Type-Options", value: "nosniff" },
          // Clickjacking protection
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          // Referrer policy — reduces third-party leakage
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          // Permissions policy — disable unused browser APIs
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(self)",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
