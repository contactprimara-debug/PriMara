import type { Metadata } from "next";
import Link from "next/link";
import { toJsonLd, SITE_URL } from "@/lib/schema";
import RelatedLinks from "@/components/RelatedLinks";
import LocationDepth from "@/components/LocationDepth";

const PAGE_URL = `${SITE_URL}/locations/google-ads-management-lakeland`;

export const metadata: Metadata = {
  title: "Google Ads Management in Lakeland, FL | Primara",
  description:
    "Google Ads management for Lakeland medical practices: search campaigns, Local Service Ads, and HIPAA-conscious tracking. Call (561) 291-2681.",
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Google Ads Management in Lakeland, FL | Primara",
    description:
      "Google Ads management for independent medical practices in Lakeland — search campaigns, Local Service Ads, and HIPAA-conscious conversion tracking.",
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
    { "@type": "ListItem", position: 3, name: "Google Ads Management Lakeland", item: PAGE_URL },
  ],
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Google Ads Management in Lakeland",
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
  serviceType: "Google Ads Management for Medical Practices",
  description:
    "Google Ads campaign management for independent medical practices in Lakeland, Florida — search campaigns, Local Service Ads, keyword and landing-page strategy, and HIPAA-conscious conversion tracking.",
};

const faqs = [
  {
    q: "Do you manage Google Ads for practices in Lakeland?",
    a: "Yes. Primara is a Florida-based agency — headquartered in West Palm Beach — and we manage Google Ads for independent practices nationwide, including the Lakeland market. Campaign management is fully remote: we run a market analysis of your Polk County service area before a single dollar of ad spend goes live.",
  },
  {
    q: "How much does Google Ads cost for a Lakeland practice?",
    a: "The right budget depends on your specialty, your competition and how many new patients you want, and it is ad spend paid to Google plus Primara's management fee. Lakeland is a mid-sized market, so before recommending a number we check the real monthly search volume for your specialty, and we will tell you if a smaller budget is enough or if paid search should wait until the Business Profile is stronger.",
  },
  {
    q: "Should my practice run Search Ads or Local Service Ads?",
    a: "Often both. Search Ads are text ads you pay for per click. Local Service Ads appear above them with a Google Screened badge and charge per verified lead, meaning a call or message from a prospective patient. LSAs require credential verification, which we handle, and whether they are worth running in Lakeland depends on whether Google offers them for your specialty and area, so we check that first.",
  },
  {
    q: "Is HIPAA compliance an issue with Google Ads?",
    a: "It can be. Standard conversion tracking implementations can inadvertently capture search queries or URL parameters that contain health-related information, which may constitute PHI under HIPAA. Primara configures all tracking to count conversion events without capturing the content of those events.",
  },
  { q: "Is there a long-term contract?", a: "No long-term contracts. Service is month-to-month after initial campaign setup, which typically takes 7–10 days from signed agreement to first live ad. For a Lakeland practice the first month is mostly measurement: we watch which neighborhoods and which searches produce calls, then move the budget toward them. Everything is put in writing before you commit." },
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
    title: "Search Campaigns Built Around Local Intent",
    body: "Campaigns targeting the searches Lakeland patients actually make — by condition, service, and neighborhood — with negative keywords to keep spend off searches that never convert into patients.",
  },
  {
    title: "Local Service Ads Setup & Management",
    body: "Local Service Ads sit above standard search ads with a Google Screened badge and charge per verified lead instead of per click. We handle the credential verification, setup, and ongoing management.",
  },
  {
    title: "HIPAA-Conscious Conversion Tracking",
    body: "Tracking configured to count calls and form submissions without capturing search queries or URL parameters that could contain health-related information — so you see what's working without compliance risk.",
  },
  {
    title: "Ongoing Optimization & Plain-English Reporting",
    body: "Each month you get one page that shows spend, calls, forms and cost per lead for Lakeland, plus what we changed and why. We test headlines and descriptions, trim searches that cost money without producing calls, and move budget between neighborhoods based on where the calls actually came from.",
  },
];

export default function GoogleAdsManagementLakelandPage() {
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
            <li style={{ color: "var(--chalk)" }}>Google Ads Management Lakeland</li>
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
            Google Ads Management in Lakeland
          </h1>
          <p style={{ fontSize: "1.0625rem", color: "var(--ash)", lineHeight: 1.75, maxWidth: "640px", marginBottom: "40px" }}>
            Primara manages Google Ads for independent medical practices — search
            campaigns, Local Service Ads, and HIPAA-conscious conversion tracking. For a
            Lakeland practice, paid search is the fastest way to reach the new residents
            arriving along the I-4 corridor before the big health systems do.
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
              In a fast-growing market, paid search buys you time SEO can&rsquo;t.
            </h2>
            <p style={{ fontSize: "1rem", color: "var(--ash)", lineHeight: 1.8, marginBottom: "20px" }}>
              Organic SEO in Lakeland takes months to compound. Google Ads puts your
              practice at the top of the results page the week your campaigns go live —
              in front of the people moving into Polk County every month who don&rsquo;t
              yet have a doctor, a therapist, or a clinic they trust. Those patients
              search once, call whoever looks credible, and rarely scroll past the first
              few results.
            </p>
            <p style={{ fontSize: "1rem", color: "var(--ash)", lineHeight: 1.8 }}>
              We run this for independent primary care and mental health practices — the same campaign structure, negative-keyword
              discipline, and HIPAA-conscious tracking we use for practices nationwide,
              tuned to the searches Lakeland patients actually make.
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
        eyebrow="Working The I-4 Corridor"
        heading="How we set up a Lakeland account, and what we ask of the practice."
        blocks={[{"type": "p", "text": "Lakeland sits on the I-4 corridor between Tampa and Orlando, so a patient's search area does not stop at the city line. Someone who lives in South Lakeland may work in Winter Haven or Plant City, and a commuter heading toward Tampa may search for a doctor near the office instead of near home. We set location targeting around the neighborhoods you want to serve, such as Dixieland, South Lakeland, Grasslands and the streets around Lake Hollingsworth, then review which areas actually produce calls."}, {"type": "h3", "text": "Who the ads compete with"}, {"type": "p", "text": "Searches for a doctor in Lakeland also surface Lakeland Regional Health, Watson Clinic, Orlando Health Watson Clinic Lakeland Highlands Hospital and BayCare. An independent practice rarely wins a bidding contest against a health system on that system's own name, so we do not build the account around those names. It is built around the plain searches a patient types when they need an appointment, and around reasons a patient might pick a smaller practice: a shorter wait, a familiar clinician, and an office close to home."}, {"type": "h3", "text": "Settings that matter in a mid-sized market"}, {"type": "ul", "items": ["Location targeting set to people in or regularly in the area, not people merely researching Lakeland from elsewhere.", "Negative keywords for job-seeker searches, hospital-employee searches and medical-records requests, none of which becomes a new patient.", "A call extension showing the office hours, since many Lakeland searches happen on a phone and end in a call.", "An ad schedule matched to when the front desk can answer, so a click at 9 p.m. does not ring through to voicemail."]}, {"type": "h3", "text": "Budget in a smaller market"}, {"type": "p", "text": "Lakeland is a smaller market than Tampa or Orlando, which usually means fewer bidders on the searches that matter. That can make a modest budget go further, but it also caps how many searches exist each month. We check the real search volume for your specialty before recommending a budget, and we tell you plainly if the volume is too small to justify paid search on its own, in which case the money is better spent on the Business Profile first."}, {"type": "pl", "parts": ["Paid search works best next to a complete Business Profile, so most Lakeland practices that run ads also need ", {"href": "/locations/gbp-optimization-lakeland", "text": "Google Business Profile optimization in Lakeland"}, " and the organic work described under ", {"href": "/locations/medical-seo-lakeland", "text": "medical SEO in Lakeland"}, ". The same campaign structure at statewide scale is explained on our ", {"href": "/locations/google-ads-management-florida", "text": "Florida Google Ads page"}, "."]}]}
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
          { href: "/services/google-ads", label: "Google Ads for Medical Practices", description: "The full service — campaign structure, LSAs, budgets, and HIPAA-conscious tracking." },
          { href: "/locations/medical-seo-lakeland", label: "Medical SEO in Lakeland", description: "The organic side — the full SEO stack for Lakeland practices." },
          { href: "/locations/gbp-optimization-lakeland", label: "GBP Optimization in Lakeland", description: "Business Profile optimization for practices competing in the Lakeland Maps pack." },
          { href: "/locations/lakeland-fl", label: "Primary Care Marketing — Lakeland", description: "Our full marketing service for Lakeland primary care practices." },
          { href: "/locations/google-ads-management-florida", label: "Google Ads Management in Florida", description: "Statewide Google Ads management for Florida practices, Miami to Jacksonville." },
        ]}
      />

      {/* CTA */}
      <section style={{ backgroundColor: "var(--color-primary)", borderTop: "3px solid var(--ember)" }}>
        <div className="mx-auto max-w-content px-6 lg:px-8 py-16 text-center">
          <h2 style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: "clamp(1.5rem, 3vw, 2.25rem)", fontWeight: 400, color: "var(--chalk)", marginBottom: "1rem" }}>
            Ready for New Patients in Lakeland?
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
