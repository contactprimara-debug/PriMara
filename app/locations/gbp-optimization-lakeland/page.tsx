import type { Metadata } from "next";
import Link from "next/link";
import { toJsonLd, SITE_URL } from "@/lib/schema";
import RelatedLinks from "@/components/RelatedLinks";
import LocationDepth from "@/components/LocationDepth";

const PAGE_URL = `${SITE_URL}/locations/gbp-optimization-lakeland`;

export const metadata: Metadata = {
  title: "GBP Optimization in Lakeland, FL | Primara",
  description:
    "Google Business Profile optimization for Lakeland medical practices: categories, posting cadence, and Maps-pack visibility. Call (561) 291-2681.",
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: {
    title: "GBP Optimization in Lakeland, FL | Primara",
    description:
      "Google Business Profile optimization and management for independent medical practices in Lakeland — categories, posting cadence, photos, and Maps-pack visibility.",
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
    { "@type": "ListItem", position: 3, name: "GBP Optimization Lakeland", item: PAGE_URL },
  ],
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "GBP Optimization in Lakeland",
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
  serviceType: "Google Business Profile Optimization for Medical Practices",
  description:
    "Google Business Profile optimization and management for independent medical practices in Lakeland, Florida — categories, services, attributes, posting cadence, photo strategy, and Maps-pack visibility across Polk County.",
};

const faqs = [
  {
    q: "Do you optimize Business Profiles for Lakeland practices?",
    a: "Yes. Primara is a Florida-based agency — headquartered in West Palm Beach — and we manage Google Business Profiles for independent practices nationwide, including Lakeland. GBP work is fully remote by nature: the profile, the posts, the photos, and the rank tracking all happen in Google's tools, wherever your practice is.",
  },
  { q: "What does GBP optimization include?", a: "Complete profile configuration: primary and secondary categories, the full services list, attributes, business description, hours (including holiday hours), a consistent posting cadence, and photo strategy. Then ongoing management — profiles that go quiet lose ground in the Maps pack." },
  {
    q: "Why does the Maps pack matter so much for a Lakeland practice?",
    a: "For local searches like \"primary care doctor near me,\" the map results appear above the traditional organic listings. Patients call directly from those listings without ever visiting a website. Lakeland's population is growing fast along the I-4 corridor, and the new arrivals searching for a doctor see the large health-system clinics first — unless your profile is configured to compete there.",
  },
  {
    q: "How long until GBP work shows results?",
    a: "There is no fixed number of days. Google says some changes take effect in a few hours and others take several months, and suggests waiting a few weeks before judging. We track it with rank grids across your real Polk County service area, so you can see exactly where your profile shows up across Lakeland, not just from one spot.",
  },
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
    title: "Complete Profile Configuration",
    body: "Primary and secondary categories chosen deliberately, the full services list built out, attributes set, hours accurate (including holidays), and a business description written for what Lakeland patients actually search.",
  },
  {
    title: "Posting Cadence & Photo Strategy",
    body: "A consistent schedule of posts and fresh photos — signals Google reads as an active, trustworthy business. Profiles that go quiet lose ground to the listings that don't.",
  },
  {
    title: "Rank-Grid Tracking Across Your Service Area",
    body: "We track your Maps visibility on a geographic grid across your real Polk County service area — not a single ranking number from one location — so you see exactly which neighborhoods you're winning and where the gaps are.",
  },
  {
    title: "Suspension-Risk Hygiene",
    body: "Duplicate-listing checks, category-creep trimming, and hours consistency between your profile and your website — the quiet maintenance that keeps a medical profile from getting flagged or suspended.",
  },
];

export default function GbpOptimizationLakelandPage() {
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
            <li style={{ color: "var(--chalk)" }}>GBP Optimization Lakeland</li>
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
            Google Business Profile Optimization in Lakeland
          </h1>
          <p style={{ fontSize: "1.0625rem", color: "var(--ash)", lineHeight: 1.75, maxWidth: "640px", marginBottom: "40px" }}>
            Primara builds and manages Google Business Profiles for independent medical
            practices. For a Lakeland practice, the Maps pack is where new Polk County
            residents pick a doctor — we configure and maintain your profile so it
            competes there instead of sitting invisible below the big health systems.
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
              In Lakeland, the Maps pack is the front door to your practice.
            </h2>
            <p style={{ fontSize: "1rem", color: "var(--ash)", lineHeight: 1.8, marginBottom: "20px" }}>
              Lakeland sits halfway between Tampa and Orlando on the I-4 corridor, and
              Polk County keeps adding residents who need a doctor before they know a
              single practice name. Their first move is a Google search, and the map
              listings appear above everything else. Which three profiles show up there
              is decided by configuration, activity, and consistency — things the large
              health systems have staff working on, and most independent practices set
              up once and never touch again.
            </p>
            <p style={{ fontSize: "1rem", color: "var(--ash)", lineHeight: 1.8 }}>
              That gap is fixable. We do this work for independent primary care and mental
              health practices — the same disciplined GBP process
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
        eyebrow="Working From A Distance"
        heading="How we manage a Lakeland profile and what we measure."
        blocks={[{"type": "p", "text": "Primara is based in West Palm Beach, and a Business Profile lives online, so we manage a Lakeland practice's listing through screen sharing and phone calls instead of site visits. The work is the same, with one difference: the things only someone standing at the office can confirm, such as the entrance, the signage and the parking, come from you, and we write them down so they stay accurate."}, {"type": "h3", "text": "Why the I-4 corridor changes how we measure"}, {"type": "p", "text": "Lakeland sits between Tampa and Orlando, and Google weighs how close a searcher is to the practice. A patient on the north side of the city and a patient near the southern edge may see different results for the same search. That is why we measure on a grid across the areas you want to serve, so you can see whether the profile appears across Lakeland or only close to the office."}, {"type": "h3", "text": "What we ask of a Lakeland practice"}, {"type": "ul", "items": ["Confirm the entrance and parking description once, in writing, and tell us when it changes.", "Send photos of the building and team, with permission, and nothing that shows a patient.", "Tell us about schedule changes, new providers and days the office will close, before they happen.", "Forward review alerts you get, and keep a name on file for who may reply in the practice's voice."]}, {"type": "h3", "text": "Hours that match the website"}, {"type": "p", "text": "A common problem for independent practices is hours that differ between the profile, the website and the front desk voicemail. We compare the three each month and fix whichever one is wrong, because a patient who arrives at a locked door leaves a review about it."}, {"type": "p", "text": "We work with primary care and mental health practices only, and we do not promise a specific position in the map results."}, {"type": "pl", "parts": ["A Business Profile and a paid campaign support each other, since an ad that sends a caller to a listing with the wrong hours wastes the click, so the setup described here pairs with ", {"href": "/locations/google-ads-management-lakeland", "text": "Google Ads management in Lakeland"}, " and the pages-and-rankings work covered under ", {"href": "/locations/medical-seo-lakeland", "text": "medical SEO in Lakeland"}, "."]}]}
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
          { href: "/services/google-business-profile", label: "GBP Optimization for Medical Practices", description: "The full service — profile configuration, posting cadence, and Maps-pack strategy." },
          { href: "/locations/medical-seo-lakeland", label: "Medical SEO in Lakeland", description: "The full SEO stack — GBP is one layer; this is the rest." },
          { href: "/locations/google-ads-management-lakeland", label: "Google Ads Management in Lakeland", description: "The paid side — search campaigns and Local Service Ads for Lakeland practices." },
          { href: "/locations/lakeland-fl", label: "Primary Care Marketing — Lakeland", description: "Our full marketing service for Lakeland primary care practices." },
          { href: "/locations/gbp-optimization-florida", label: "GBP Optimization in Florida", description: "How we build and manage Business Profiles for Florida practices statewide." },
        ]}
      />

      {/* CTA */}
      <section style={{ backgroundColor: "var(--color-primary)", borderTop: "3px solid var(--ember)" }}>
        <div className="mx-auto max-w-content px-6 lg:px-8 py-16 text-center">
          <h2 style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: "clamp(1.5rem, 3vw, 2.25rem)", fontWeight: 400, color: "var(--chalk)", marginBottom: "1rem" }}>
            Ready to Win the Lakeland Maps Pack?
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
