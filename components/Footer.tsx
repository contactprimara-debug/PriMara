"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { siteConfig, STANDALONE_ROUTES } from "@/lib/siteConfig";
import PageStamp from "@/components/PageStamp";

/* ── Footer ────────────────────────────────────────────────────────────────
   Site-wide footer rendered in layout.tsx.

   NAP block (col 1) must match GBP character-for-character.
   Update street address and ZIP before launch.

   Three columns: Brand + NAP | Navigation | Services
   Bottom bar: copyright + legal links
*/

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "The Audit", href: "/the-audit" },
  { label: "About", href: "/about" },
  { label: "Our Motivation", href: "/motivation" },
  { label: "Results", href: "/results" },
  { label: "Contact", href: "/contact" },
];

const SERVICE_LINKS = [
  // Meta Ads and SEO are the two co-flagship services — they lead this list.
  { label: "Meta Ads", href: "/services/meta-ads" },
  { label: "SEO", href: "/services/seo" },
  { label: "GBP Optimization", href: "/services/google-business-profile" },
  { label: "Website Rebuild", href: "/services/medical-practice-website-design" },
  { label: "Review Generation", href: "/services/online-reputation-management" },
  { label: "Local SEO Content", href: "/services/local-seo-for-medical-practices" },
  { label: "Patient Acquisition Ads", href: "/services/patient-acquisition-ads" },
  { label: "AI SEO", href: "/services/ai-seo" },
];

const WHO_WE_SERVE_LINKS = [
  { label: "Primary Care", href: "/primary-care" },
  { label: "Mental Health", href: "/mental-health" },
];

const LOCATIONS_LINKS = [
  { label: "All Locations", href: "/locations" },
  { label: "Miami", href: "/locations/miami-fl" },
  { label: "Fort Lauderdale", href: "/locations/fort-lauderdale-fl" },
  { label: "Boca Raton", href: "/locations/boca-raton-fl" },
  { label: "West Palm Beach", href: "/locations/west-palm-beach-fl" },
  { label: "Palm Beach Gardens", href: "/locations/palm-beach-gardens-fl" },
  { label: "Delray Beach", href: "/locations/delray-beach-fl" },
];

const RESOURCES_LINKS = [
  { label: "Case Studies", href: "/case-studies" },
  { label: "Guides", href: "/guides" },
  { label: "Blog", href: "/blog" },
  { label: "FAQ", href: "/faq" },
  { label: "Our Work", href: "/work" },
  { label: "Practice Assessment", href: "/assessment" },
  { label: "Mental Health Audit", href: "/mental-health-audit" },
];

/* PERF (site-health #190, 2026-09-17): `cities` arrives as a PROP from the
   server layout instead of `import { footerCities } from "@/lib/location-links"`.
   Footer is a client component ("use client" for usePathname), so that import
   pulled all six lib/locations-*.ts data files (~1 MB of source) into the
   client bundle — app/layout chunk was 244 KiB. The city cluster itself is
   unchanged; only where the list is computed moved. Do NOT re-add the import. */
export default function Footer({
  cities = [],
}: {
  cities?: { city: string; slug: string; region: string; vertical?: string }[];
}) {
  // Set at build time (next.config env). A client-side new Date() here differed from the
  // prebuilt HTML on 2027-01-01 and threw React #418 on every page.
  const year = process.env.NEXT_PUBLIC_BUILD_YEAR;
  const pathname = usePathname();

  // Standalone landing pages ship their own minimal footer — no sitewide nav.
  if (STANDALONE_ROUTES.includes(pathname)) return null;

  return (
    <footer
      role="contentinfo"
      style={{
        background: "var(--surface)",
        borderTop: "1px solid var(--wire)",
        padding: "clamp(32px, 5vw, 48px) 0 clamp(16px, 3vw, 24px)",
      }}
    >
      <div style={{ padding: "0 clamp(24px, 8vw, 120px)" }}>

        {/* ── Four-column grid ──────────────────────────────────────────────── */}
        <div className="footer-grid" style={{ marginBottom: "clamp(32px, 5vw, 48px)" }}>

          {/* Col 1: Brand + description + NAP ──────────────────────────────── */}
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>

            {/* Wordmark */}
            <Link prefetch={false}
              href="/"
              style={{
                display: "inline-block",
                width: "fit-content",
              }}
            >
              {/* PERF: see Header.tsx — same unsized full-size PNG. Footer is
                  always below the fold, so no priority; next/image lazy-loads
                  it by default. 103x32 is the exact rendered size. */}
              <Image
                src="/primara-logo.png"
                alt="Primara365"
                width={103}
                height={32}
                style={{ height: "32px", width: "auto", display: "block" }}
              />
            </Link>

            {/* Motto */}
            <span
              style={{
                fontFamily: "var(--font-display), Georgia, 'Times New Roman', serif",
                fontStyle: "italic",
                fontSize: "13px",
                color: "var(--gold)",
                letterSpacing: "0.01em",
              }}
            >
              {siteConfig.motto}
            </span>

            {/* Description */}
            <p
              style={{
                fontFamily: "system-ui, sans-serif",
                fontSize: "13px",
                color: "var(--smoke)",
                lineHeight: 1.75,
                maxWidth: "260px",
              }}
            >
              We help independent medical practices get more patients by optimizing their digital presence and running their ads.
            </p>

            {/* NAP block — character-for-character GBP match */}
            <address
              style={{
                fontStyle: "normal",
                display: "flex",
                flexDirection: "column",
                gap: "4px",
              }}
            >
              <span
                style={{
                  fontFamily: "system-ui, sans-serif",
                  fontSize: "12px",
                  color: "var(--ash)",
                  letterSpacing: "0.04em",
                }}
              >
                Primara
              </span>
              <span
                style={{
                  fontFamily: "system-ui, sans-serif",
                  fontSize: "12px",
                  color: "var(--ash)",
                  letterSpacing: "0.04em",
                }}
              >
                West Palm Beach, FL 33401
              </span>
              <a
                href="tel:+15612912681"
                style={{
                  fontFamily: "system-ui, sans-serif",
                  fontSize: "12px",
                  color: "var(--gold)",
                  textDecoration: "none",
                  letterSpacing: "0.04em",
                  marginTop: "4px",
                  transition: "opacity 0.2s",
                  display: "inline-block",
                  width: "fit-content",
                }}
              >
                +1 (561) 291-2681
              </a>
              <a
                href="mailto:liam.costello@primara365.com"
                style={{
                  fontFamily: "system-ui, sans-serif",
                  fontSize: "12px",
                  color: "var(--gold)",
                  textDecoration: "none",
                  letterSpacing: "0.04em",
                  transition: "opacity 0.2s",
                  display: "inline-block",
                  width: "fit-content",
                }}
              >
                liam.costello@primara365.com
              </a>
            </address>
          </div>

          {/* Col 2: Navigation ──────────────────────────────────────────────── */}
          <nav aria-label="Footer navigation">
            <p
              style={{
                fontFamily: "system-ui, sans-serif",
                fontSize: "9px",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "var(--smoke)",
                marginBottom: "20px",
              }}
            >
              Navigation
            </p>
            <ul
              style={{
                listStyle: "none",
                padding: 0,
                margin: 0,
                display: "flex",
                flexDirection: "column",
                gap: "12px",
              }}
            >
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link prefetch={false} href={link.href} className="footer-link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Col 3: Services ────────────────────────────────────────────────── */}
          <nav aria-label="Services navigation">
            <p
              style={{
                fontFamily: "system-ui, sans-serif",
                fontSize: "9px",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "var(--smoke)",
                marginBottom: "20px",
              }}
            >
              Services
            </p>
            <ul
              style={{
                listStyle: "none",
                padding: 0,
                margin: 0,
                display: "flex",
                flexDirection: "column",
                gap: "12px",
              }}
            >
              {SERVICE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link prefetch={false} href={link.href} className="footer-link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Col 4: Who We Serve ─────────────────────────────────────────────── */}
          <nav aria-label="Who we serve navigation">
            <p
              style={{
                fontFamily: "system-ui, sans-serif",
                fontSize: "9px",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "var(--smoke)",
                marginBottom: "20px",
              }}
            >
              Who We Serve
            </p>
            <ul
              style={{
                listStyle: "none",
                padding: 0,
                margin: 0,
                display: "flex",
                flexDirection: "column",
                gap: "12px",
              }}
            >
              {WHO_WE_SERVE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link prefetch={false} href={link.href} className="footer-link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Col 5: Locations ────────────────────────────────────────────────── */}
          <nav aria-label="Locations navigation">
            <p
              style={{
                fontFamily: "system-ui, sans-serif",
                fontSize: "9px",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "var(--smoke)",
                marginBottom: "20px",
              }}
            >
              Locations
            </p>
            <ul
              style={{
                listStyle: "none",
                padding: 0,
                margin: 0,
                display: "flex",
                flexDirection: "column",
                gap: "12px",
              }}
            >
              {LOCATIONS_LINKS.map((link) => (
                <li key={link.href}>
                  <Link prefetch={false} href={link.href} className="footer-link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Col 6: Resources ────────────────────────────────────────────────── */}
          <nav aria-label="Resources navigation">
            <p
              style={{
                fontFamily: "system-ui, sans-serif",
                fontSize: "9px",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "var(--smoke)",
                marginBottom: "20px",
              }}
            >
              Resources
            </p>
            <ul
              style={{
                listStyle: "none",
                padding: 0,
                margin: 0,
                display: "flex",
                flexDirection: "column",
                gap: "12px",
              }}
            >
              {RESOURCES_LINKS.map((link) => (
                <li key={link.href}>
                  <Link prefetch={false} href={link.href} className="footer-link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

        </div>
        {/* end footer-grid */}

        {/* ── Cities we serve ────────────────────────────────────────────────
              SEO (2026-09-17, site-health #186): before this, the ONLY location
              pages linked site-wide were the six in LOCATIONS_LINKS above, so
              all 205 city pages funnelled through the single /locations hub.
              This row puts one link per real city on every page of the site.

              One page per city, not one per vertical — a 6x33 grid here would
              be link spam. The list is derived in lib/location-links.ts from
              the same data the pages are built from, so it cannot point at a
              slug that does not exist.

              prefetch={false} IS LOAD-BEARING, do not remove it: Next.js
              Link prefetches the RSC payload of every in-viewport link. PSI
              network traces on / already showed route chunks and `?_rsc=`
              fetches for /services and /contact landing inside the LCP
              window; letting ~35 more city links prefetch by default would
              turn this SEO fix into an LCP regression. These are footer
              links — nobody needs them pre-warmed. */}
        <nav
          aria-label="Cities we serve"
          style={{
            borderTop: "1px solid var(--wire)",
            paddingTop: "clamp(14px, 2vw, 20px)",
            marginBottom: "clamp(14px, 2vw, 20px)",
          }}
        >
          <p
            style={{
              fontFamily: "system-ui, sans-serif",
              fontSize: "9px",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "var(--smoke)",
              marginBottom: "14px",
            }}
          >
            Cities We Serve
          </p>
          <ul
            className="ft-cities"
            style={{
              listStyle: "none",
              padding: 0,
              margin: 0,
              display: "flex",
              flexWrap: "wrap",
              gap: "8px 18px",
            }}
          >
            {cities.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/locations/${c.slug}`}
                  prefetch={false}
                  className="footer-link"
                  style={{ fontSize: "11px" }}
                  aria-label={c.vertical ? `${c.vertical} marketing in ${c.city}` : c.city}
                >
                  {c.city}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* ── Bottom bar ─────────────────────────────────────────────────────── */}
        <div
          style={{
            borderTop: "1px solid var(--wire)",
            paddingTop: "clamp(14px, 2vw, 20px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "12px",
          }}
        >
          <div style={{ width: "100%", color: "var(--smoke)" }}>
            <PageStamp />
          </div>

          {/* Copyright */}
          <span
            style={{
              fontFamily: "system-ui, sans-serif",
              fontSize: "10px",
              color: "var(--smoke)",
              letterSpacing: "0.06em",
            }}
          >
            © {year} Primara365. All rights reserved.
          </span>

          {/* Legal links */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "8px 20px",
              minWidth: 0,
            }}
          >
            <Link prefetch={false}
              href="/privacy"
              style={{
                fontFamily: "system-ui, sans-serif",
                fontSize: "10px",
                color: "var(--smoke)",
                textDecoration: "none",
                letterSpacing: "0.06em",
                transition: "color 0.2s",
              }}
            >
              Privacy Policy
            </Link>
            <span
              aria-hidden="true"
              style={{ color: "var(--wire)", fontSize: "10px" }}
            >
              ·
            </span>
            <Link prefetch={false}
              href="/terms"
              style={{
                fontFamily: "system-ui, sans-serif",
                fontSize: "10px",
                color: "var(--smoke)",
                textDecoration: "none",
                letterSpacing: "0.06em",
                transition: "color 0.2s",
              }}
            >
              Terms
            </Link>
            <span
              aria-hidden="true"
              style={{ color: "var(--wire)", fontSize: "10px" }}
            >
              ·
            </span>
            <Link prefetch={false}
              href="/sms-terms"
              style={{
                fontFamily: "system-ui, sans-serif",
                fontSize: "10px",
                color: "var(--smoke)",
                textDecoration: "none",
                letterSpacing: "0.06em",
                transition: "color 0.2s",
              }}
            >
              SMS Terms
            </Link>
            <span
              aria-hidden="true"
              style={{ color: "var(--wire)", fontSize: "10px" }}
            >
              ·
            </span>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event("p365-consent-open"))}
              style={{
                fontFamily: "system-ui, sans-serif",
                fontSize: "10px",
                color: "var(--smoke)",
                background: "none",
                border: 0,
                padding: 0,
                cursor: "pointer",
                letterSpacing: "0.06em",
              }}
            >
              Privacy choices
            </button>
            <span
              aria-hidden="true"
              style={{ color: "var(--wire)", fontSize: "10px" }}
            >
              ·
            </span>
            <Link prefetch={false}
              href="/hipaa"
              style={{
                fontFamily: "system-ui, sans-serif",
                fontSize: "10px",
                color: "var(--smoke)",
                textDecoration: "none",
                letterSpacing: "0.06em",
                transition: "color 0.2s",
              }}
            >
              HIPAA Notice
            </Link>
            <span
              aria-hidden="true"
              style={{ color: "var(--wire)", fontSize: "10px" }}
            >
              ·
            </span>
            <span
              style={{
                fontFamily: "system-ui, sans-serif",
                fontSize: "10px",
                color: "var(--smoke)",
                letterSpacing: "0.06em",
              }}
            >
              HIPAA-Aware Agency
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}
