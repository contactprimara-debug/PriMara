import type { Metadata } from "next";
import Link from "next/link";
import { toJsonLd, SITE_URL } from "@/lib/schema";
import RelatedLinks from "@/components/RelatedLinks";
import LocationDepth from "@/components/LocationDepth";

const PAGE_URL = `${SITE_URL}/locations/medical-seo-lakeland`;

export const metadata: Metadata = {
  title: "Medical SEO in Lakeland, FL | Primara",
  description:
    "Medical SEO for Lakeland practices: Google Business Profile, local rankings, and on-page and technical SEO from a Florida agency. Call (561) 291-2681.",
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Medical SEO in Lakeland, FL | Primara",
    description:
      "Medical SEO for independent practices in Lakeland and Polk County — GBP optimization, local rankings, on-page and technical SEO from a Florida agency.",
    type: "website",
    url: PAGE_URL,
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image", images: ["/opengraph-image"] },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Locations", item: `${SITE_URL}/locations` },
    { "@type": "ListItem", position: 3, name: "Medical SEO Lakeland", item: PAGE_URL },
  ],
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Medical SEO in Lakeland",
  url: PAGE_URL,
  provider: {
    "@type": "LocalBusiness",
    name: "Primara",
    telephone: "+15612912681",
    address: {
      "@type": "PostalAddress",
      addressLocality: "West Palm Beach",
      addressRegion: "FL",
      postalCode: "33401",
      addressCountry: "US",
    },
  },
  areaServed: {
    "@type": "City",
    name: "Lakeland",
    containedInPlace: { "@type": "State", name: "Florida" },
  },
  serviceType: "Search Engine Optimization for Medical Practices",
  description:
    "Local and organic SEO for independent medical practices in Lakeland, Florida — Google Business Profile optimization, on-page optimization, technical SEO, and content strategy across Polk County.",
};

const faqs = [
  {
    q: "Do you work with medical practices in Lakeland?",
    a: "Yes. Primara is a Florida-based medical marketing agency — headquartered in West Palm Beach — and Lakeland is a market we actively serve. We work with independent practices nationwide, and the entire service is delivered remotely: rank grids, Google Business Profile management, and monthly reporting work exactly the same whether your practice is on South Florida Avenue or in North Lakeland.",
  },
  {
    q: "What does medical SEO include for a Lakeland practice?",
    a: "The same full stack we run everywhere: complete Google Business Profile configuration, local rank tracking across your real Polk County service area, on-page optimization (titles, headings, schema markup, internal linking), technical SEO fixes, and content built around the searches Lakeland patients actually make.",
  },
  {
    q: "What makes Lakeland different from other Florida markets?",
    a: "Lakeland sits on the I-4 corridor between Tampa and Orlando, and it's one of the fastest-growing metro areas in Florida. New residents arrive without an established doctor and start with a Google search. Large regional health systems dominate those results by default — but that also means an independent practice with a properly optimized presence can stand out quickly.",
  },
  { q: "How long until a Lakeland practice sees SEO results?", a: "There is no fixed number of days. Google says some changes take effect in a few hours and others take several months, and suggests waiting a few weeks before judging. We show progress monthly through rank grids and Google Search Console, so movement is always visible." },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const deliverables = [
  {
    title: "Google Business Profile, Fully Built",
    body: "For a Lakeland practice, the Maps pack is the front door. We configure categories, services, attributes, and a posting cadence so your listing competes with the large health-system clinics that dominate Polk County results by default.",
  },
  {
    title: "On-Page & Technical SEO",
    body: "Title tags, headings, schema markup, internal linking, Core Web Vitals, and mobile performance — every page of your site audited and optimized so Google can find, understand, and rank it.",
  },
  {
    title: "Local Content That Matches Patient Searches",
    body: "Patients in Lakeland search by condition, insurance, and neighborhood — not by your practice name. We build service and location pages that meet those searches, grounded in what your practice actually offers.",
  },
  {
    title: "Transparent Monthly Reporting",
    body: "Rank tracking across your Polk County service area plus Google Search Console and GA4 data every month. You see exactly which keywords moved and what we did — no vanity metrics.",
  },
];

export default function MedicalSeoLakelandPage() {
  return (
    <main className="pt-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(faqSchema) }} />

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" style={{ backgroundColor: "var(--surface)", borderBottom: "1px solid var(--wire)" }}>
        <div className="mx-auto max-w-content px-6 lg:px-8 py-3">
          <ol className="flex items-center gap-2 flex-wrap" style={{ color: "var(--smoke)", fontSize: "0.8125rem" }}>
            <li><Link prefetch={false} href="/" style={{ color: "var(--ash)", textDecoration: "none" }}>Home</Link></li>
            <li aria-hidden="true" style={{ color: "var(--wire)" }}>/</li>
            <li><Link prefetch={false} href="/locations" style={{ color: "var(--ash)", textDecoration: "none" }}>Locations</Link></li>
            <li aria-hidden="true" style={{ color: "var(--wire)" }}>/</li>
            <li style={{ color: "var(--chalk)" }}>Medical SEO Lakeland</li>
          </ol>
        </div>
      </nav>

      {/* Hero */}
      <section style={{ backgroundColor: "var(--void)", padding: "clamp(56px, 8vw, 96px) 0 clamp(40px, 6vw, 72px)", borderBottom: "1px solid var(--wire)" }}>
        <div className="mx-auto max-w-content px-6 lg:px-8">
          <div
            style={{
              display: "inline-flex", alignItems: "center", gap: "8px",
              background: "rgba(197,165,114,0.12)", border: "1px solid rgba(197,165,114,0.3)",
              borderRadius: "3px", padding: "5px 14px", marginBottom: "32px",
              fontFamily: "system-ui, sans-serif", fontSize: "11px", letterSpacing: "0.14em",
              textTransform: "uppercase" as const, color: "var(--gold)",
            }}
          >
            Lakeland, Florida
          </div>
          <h1
            style={{
              fontFamily: "var(--font-display), Georgia, serif",
              fontSize: "clamp(2.25rem, 5vw, 3.75rem)", fontWeight: 400,
              color: "var(--chalk)", lineHeight: 1.1, letterSpacing: "-0.02em",
              maxWidth: "800px", marginBottom: "24px",
            }}
          >
            Medical SEO in Lakeland
          </h1>
          <p style={{ fontSize: "1.0625rem", color: "var(--ash)", lineHeight: 1.75, maxWidth: "640px", marginBottom: "40px" }}>
            Primara is a Florida medical marketing agency built for independent
            practices. We handle the full SEO stack — Google Business Profile, local
            rankings, on-page optimization, technical health, and content — so patients
            searching in Lakeland and across Polk County find your practice instead of
            the big health systems.
          </p>
          <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
            <a href="tel:+15612912681" style={{ display: "inline-flex", alignItems: "center", backgroundColor: "var(--ember-btn)", color: "#fff", fontWeight: 700, padding: "0 1.5rem", height: "52px", borderRadius: "6px", textDecoration: "none", fontSize: "1rem" }}>
              Call (561) 291-2681
            </a>
            <Link prefetch={false} href="/the-audit" style={{ display: "inline-flex", alignItems: "center", border: "2px solid var(--wire)", color: "var(--chalk)", fontWeight: 600, padding: "0 1.5rem", height: "52px", borderRadius: "6px", textDecoration: "none", fontSize: "1rem" }}>
              Get a Free Audit
            </Link>
          </div>
          <p style={{ marginTop: "20px", fontSize: "0.8125rem", color: "var(--smoke)" }}>
            Liam Costello &amp; Gio LaRoche, Co-Founders · Florida-based · No long-term contracts
          </p>
        </div>
      </section>

      {/* Local context */}
      <section style={{ backgroundColor: "var(--surface)", padding: "clamp(48px, 7vw, 80px) 0", borderBottom: "1px solid var(--wire)" }}>
        <div className="mx-auto max-w-content px-6 lg:px-8">
          <div style={{ maxWidth: "760px" }}>
            <p style={{ fontFamily: "system-ui, sans-serif", fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--smoke)", marginBottom: "24px" }}>
              Why It Matters Here
            </p>
            <h2 style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: "clamp(1.5rem, 3vw, 2.25rem)", fontWeight: 400, color: "var(--chalk)", lineHeight: 1.2, marginBottom: "24px" }}>
              Lakeland is growing fast — and new patients start with Google.
            </h2>
            <p style={{ fontSize: "1rem", color: "var(--ash)", lineHeight: 1.8, marginBottom: "20px" }}>
              Lakeland sits on the I-4 corridor between Tampa and Orlando, and Polk County
              keeps adding residents who arrive without an established doctor. When someone
              new to Lakeland searches &ldquo;primary care doctor near me&rdquo; or
              &ldquo;therapist accepting new patients,&rdquo; Google decides in real time
              which practices appear — based on the strength of the Google Business
              Profile, the relevance of the website, and the consistency of the
              practice&rsquo;s information online. Independent practices lose that contest
              by default, because the large regional health systems here have dedicated
              marketing teams working on it daily.
            </p>
            <p style={{ fontSize: "1rem", color: "var(--ash)", lineHeight: 1.8 }}>
              That gap is fixable. We do this work for independent primary care and mental
              health practices — the same disciplined SEO process
              we run for practices nationwide, applied to the Lakeland market.
            </p>
          </div>
        </div>
      </section>

      {/* Deliverables */}
      <section style={{ backgroundColor: "var(--void)", padding: "clamp(48px, 7vw, 80px) 0" }}>
        <div className="mx-auto max-w-content px-6 lg:px-8">
          <p style={{ fontFamily: "system-ui, sans-serif", fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--smoke)", marginBottom: "48px" }}>
            What We Do
          </p>
          <div style={{ display: "flex", flexDirection: "column" }}>
            {deliverables.map((d, idx) => (
              <div key={d.title} style={{ borderTop: "1px solid var(--wire)", padding: "clamp(28px, 4vw, 44px) 0", display: "grid", gridTemplateColumns: "auto 1fr", gap: "clamp(20px, 4vw, 56px)" }}>
                <div style={{ fontFamily: "system-ui, sans-serif", fontSize: "11px", letterSpacing: "0.14em", color: "var(--smoke)" }}>0{idx + 1}</div>
                <div>
                  <h2 style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: "clamp(1.25rem, 2.5vw, 1.75rem)", fontWeight: 400, color: "var(--chalk)", lineHeight: 1.2, marginBottom: "12px" }}>
                    {d.title}
                  </h2>
                  <p style={{ fontSize: "0.9375rem", color: "var(--ash)", lineHeight: 1.75, maxWidth: "680px", margin: 0 }}>{d.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <LocationDepth
        eyebrow="The First Quarter"
        heading="What a Lakeland practice gets in the first three months."
        blocks={[{"type": "p", "text": "Lakeland practices usually start from one of three places: a Google listing that was never claimed, a listing claimed years ago and left alone, or a good website that Google has barely read. The first week is an audit that tells us which one it is, because the plan is different for each."}, {"type": "h3", "text": "Month one: the listing and the base"}, {"type": "ul", "items": ["Name, address, phone and hours checked so they match on the website, the Google profile and the main directories.", "Primary and secondary categories set, and services written in the words patients type into a search box.", "Google Search Console connected, the sitemap submitted, and every important page confirmed readable."]}, {"type": "h3", "text": "Months two and three: pages and proof"}, {"type": "p", "text": "Each new page covers one service and uses the practice's own details, not a template with a town name swapped in. A rank grid across the Lakeland and Polk County service area shows where the practice appears on the map and where it does not, and that tells us which page to write next."}, {"type": "p", "text": "The monthly report puts the numbers in order: Google profile views, calls and direction requests, rank movement and pages Google has read. Where a number did not move, the report says so."}, {"type": "h3", "text": "What we cannot promise"}, {"type": "p", "text": "We cannot promise a position or a number of new patients, because Google decides who appears and patients decide whom to call. We can promise careful work, plain reporting and a direct line to the two founders."}]}
      />

      {/* FAQ */}
      <section style={{ backgroundColor: "var(--surface)", borderTop: "1px solid var(--wire)", padding: "clamp(48px, 7vw, 80px) 0", borderBottom: "1px solid var(--wire)" }}>
        <div className="mx-auto max-w-content px-6 lg:px-8">
          <p style={{ fontFamily: "system-ui, sans-serif", fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--smoke)", marginBottom: "40px" }}>
            Common Questions
          </p>
          <div style={{ maxWidth: "720px", display: "flex", flexDirection: "column" }}>
            {faqs.map((faq, idx) => (
              <div key={idx} style={{ borderTop: "1px solid var(--wire)", padding: "24px 0" }}>
                <h3 style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: "1.0625rem", fontWeight: 400, color: "var(--chalk)", marginBottom: "12px", lineHeight: 1.3 }}>{faq.q}</h3>
                <p style={{ fontFamily: "system-ui, sans-serif", fontSize: "0.9375rem", color: "var(--ash)", lineHeight: 1.75, margin: 0 }}>{faq.a}</p>
              </div>
            ))}
            <div style={{ borderTop: "1px solid var(--wire)" }} />
          </div>
        </div>
      </section>

      <RelatedLinks
        eyebrow="Related"
        heading="Related Services & Locations"
        items={[
          { href: "/services/seo", label: "SEO for Medical Practices", description: "The full SEO service — what's included, timelines, and how we report progress." },
          { href: "/locations/google-ads-management-lakeland", label: "Google Ads Management in Lakeland", description: "The paid side — search campaigns and Local Service Ads for Lakeland practices." },
          { href: "/locations/gbp-optimization-lakeland", label: "GBP Optimization in Lakeland", description: "Business Profile optimization for practices competing in the Lakeland Maps pack." },
          { href: "/locations/lakeland-fl", label: "Primary Care Marketing — Lakeland", description: "Our full marketing service for Lakeland primary care practices." },
          { href: "/locations/medical-seo-florida", label: "Medical SEO for Florida Practices", description: "Statewide medical SEO from Miami to Jacksonville." },
        ]}
      />

      {/* CTA */}
      <section style={{ backgroundColor: "var(--color-primary)", borderTop: "3px solid var(--ember)" }}>
        <div className="mx-auto max-w-content px-6 lg:px-8 py-16 text-center">
          <h2 style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: "clamp(1.5rem, 3vw, 2.25rem)", fontWeight: 400, color: "var(--chalk)", marginBottom: "1rem" }}>
            Ready to Get Found in Lakeland?
          </h2>
          <p style={{ color: "var(--ash)", marginBottom: "2rem", fontSize: "1rem" }}>
            We start with a free audit of your current Google presence — delivered in 3–5 business days.
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: "1rem", flexWrap: "wrap" }}>
            <a href="tel:+15612912681" style={{ display: "inline-flex", alignItems: "center", backgroundColor: "var(--ember-btn)", color: "#fff", fontWeight: 700, padding: "0 1.5rem", height: "52px", borderRadius: "6px", textDecoration: "none", fontSize: "1rem" }}>
              Call (561) 291-2681
            </a>
            <Link prefetch={false} href="/the-audit" style={{ display: "inline-flex", alignItems: "center", border: "2px solid #fff", color: "#fff", fontWeight: 700, padding: "0 1.5rem", height: "52px", borderRadius: "6px", textDecoration: "none", fontSize: "1rem" }}>
              Get My Free Audit
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
