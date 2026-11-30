import type { Metadata } from "next";
import Link from "next/link";
import { toJsonLd, SITE_URL } from "@/lib/schema";
import RelatedLinks from "@/components/RelatedLinks";
import LocationDepth from "@/components/LocationDepth";

const PAGE_URL = `${SITE_URL}/locations/google-ads-management-florida`;

export const metadata: Metadata = {
  title: "Google Ads Management for Florida Practices | Primara",
  description:
    "Google Ads management for independent Florida medical practices: search campaigns, Local Service Ads, and HIPAA-conscious tracking. Call (561) 291-2681.",
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Google Ads Management for Florida Practices | Primara",
    description:
      "Google Ads management for independent medical practices across Florida — search campaigns, Local Service Ads, and HIPAA-conscious tracking from a Florida-based agency.",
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
    { "@type": "ListItem", position: 3, name: "Google Ads Management Florida", item: PAGE_URL },
  ],
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Google Ads Management for Florida Practices",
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
  areaServed: { "@type": "State", name: "Florida" },
  serviceType: "Google Ads Management for Medical Practices",
  description:
    "Google Ads campaign management for independent medical practices across Florida — search campaigns, Local Service Ads, keyword and landing-page strategy, and HIPAA-conscious conversion tracking.",
};

const faqs = [
  {
    q: "Which Florida markets do you manage ads in?",
    a: "All of them. We're based in West Palm Beach and manage campaigns for independent practices statewide — the campaign structure is the same everywhere, but keyword costs and competition vary a lot between markets like Miami, Tampa, Orlando, and Jacksonville, so budgets get set per market, not from a template.",
  },
  {
    q: "How much does Google Ads cost for a Florida practice?",
    a: "Ad spend varies by market, specialty, and competition. Your budget is ad spend paid to Google plus Primara's management fee, and we size the spend from your market rather than a fixed figure. Mental health markets are often less competitive. We provide a market analysis before recommending a budget.",
  },
  {
    q: "What's the difference between Google Ads and Local Service Ads?",
    a: "Standard Google Search Ads are text ads that appear when someone searches for keywords you bid on — you pay per click. Local Service Ads appear above Search Ads, show a Google Screened badge, and charge per verified lead (a phone call or message from a prospective patient). LSAs require credential verification but typically deliver higher-quality inquiries.",
  },
  {
    q: "Is HIPAA compliance an issue with Google Ads?",
    a: "It can be. Standard conversion tracking implementations can inadvertently capture search queries or URL parameters that contain health-related information, which may constitute PHI under HIPAA. Primara configures all tracking to count conversion events without capturing the content of those events.",
  },
  {
    q: "Should I run ads before my SEO is established?",
    a: "It depends on your timeline. Ads provide immediate placement while SEO matures over months. If you have a new practice or added a provider and need to fill your schedule quickly, running both simultaneously is the most effective path. If your organic and GBP presence is already strong, ads may be less urgent.",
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
    title: "Market-Specific Campaign Builds",
    body: "Cost-per-click and competition differ sharply between Florida markets. We build each campaign around your actual service area and the searches patients make there — by condition, service, and city — with negative keywords to protect the budget.",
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
    body: "A/B testing on headlines and descriptions, bid and budget management, and a monthly report that shows spend, leads, and cost per lead — no vanity metrics.",
  },
];

export default function GoogleAdsManagementFloridaPage() {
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
            <li style={{ color: "var(--chalk)" }}>Google Ads Management Florida</li>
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
            Serving All of Florida
          </div>
          <h1
            style={{
              fontFamily: "var(--font-display), Georgia, serif",
              fontSize: "clamp(2.25rem, 5vw, 3.75rem)", fontWeight: 400,
              color: "var(--chalk)", lineHeight: 1.1, letterSpacing: "-0.02em",
              maxWidth: "800px", marginBottom: "24px",
            }}
          >
            Google Ads Management for Florida Practices
          </h1>
          <p style={{ fontSize: "1.0625rem", color: "var(--ash)", lineHeight: 1.75, maxWidth: "640px", marginBottom: "40px" }}>
            Primara is a Florida-based medical marketing agency built for independent
            practices. We plan, build, and manage Google Ads campaigns — search ads,
            Local Service Ads, and HIPAA-conscious conversion tracking — for practices
            from Miami to Jacksonville.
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
            Liam Costello &amp; Gio LaRoche, Co-Founders · Based in West Palm Beach · No long-term contracts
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
              Florida&rsquo;s ad markets don&rsquo;t behave like one market.
            </h2>
            <p style={{ fontSize: "1rem", color: "var(--ash)", lineHeight: 1.8, marginBottom: "20px" }}>
              A click that costs a few dollars in a smaller Florida market can cost
              multiples of that in Miami or Tampa, and the searches patients make differ
              city to city. Campaigns copied from a national template burn budget on
              both ends — bidding too broadly in expensive markets and missing the
              specific searches that convert in yours. Healthcare adds a second trap:
              careless conversion tracking can capture health-related information and
              create HIPAA exposure.
            </p>
            <p style={{ fontSize: "1rem", color: "var(--ash)", lineHeight: 1.8 }}>
              We run this from West Palm Beach, for independent primary care and mental
              health practices across the state — market
              analysis first, then a campaign built for your city and your specialty.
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
        eyebrow="Across The State"
        heading="How budgets and targeting differ between Florida markets."
        blocks={[{"type": "p", "text": "Florida is several markets with one state name. South Florida (Miami-Dade, Broward and Palm Beach), the Tampa Bay area, Central Florida around Orlando and Northeast Florida around Jacksonville each have their own mix of hospital systems, population and search habits, and an account that treats them alike spends money in the wrong places."}, {"type": "h3", "text": "What we adjust market by market"}, {"type": "ul", "items": ["Budget: a click costs more where more practices compete, so the same budget buys fewer clicks in a large metro than in a smaller city.", "Language: in parts of South Florida, a Spanish-language ad group can be worth testing next to the English one.", "Seasonal residents: markets with winter residents need budget and messaging that rise before the season, not after it.", "Hurricane season: every coastal market needs a plan for pausing or adjusting ads if the office closes."]}, {"type": "h3", "text": "Where we are based"}, {"type": "p", "text": "We work from West Palm Beach and run accounts remotely for practices statewide. For a practice outside our home market we ask for a few things only someone on site can confirm, such as the entrance, the parking and the hours the front desk really answers the phone. We keep that list in writing so it stays accurate when something changes."}, {"type": "pl", "parts": ["If you serve a single city, our pages on ", {"href": "/locations/google-ads-management-west-palm-beach", "text": "Google Ads management in West Palm Beach"}, " and ", {"href": "/locations/google-ads-management-lakeland", "text": "Google Ads management in Lakeland"}, " show how a one-market account is set up, from location targeting to the way the budget is paced."]}]}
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
          { href: "/services/google-ads", label: "Google Ads for Medical Practices", description: "The full Google Ads service — campaign types, budgets, and how we report results." },
          { href: "/locations/google-ads-management-west-palm-beach", label: "Google Ads Management in West Palm Beach", description: "Our home market — Google Ads management for West Palm Beach practices." },
          { href: "/locations/medical-seo-florida", label: "Medical SEO for Florida Practices", description: "The organic side — statewide medical SEO from Miami to Jacksonville." },
          { href: "/services/meta-ads", label: "Meta Ads Management", description: "The other half of paid — demand creation on Facebook and Instagram." },
        ]}
      />

      {/* CTA */}
      <section style={{ backgroundColor: "var(--color-primary)", borderTop: "3px solid var(--ember)" }}>
        <div className="mx-auto max-w-content px-6 lg:px-8 py-16 text-center">
          <h2 style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: "clamp(1.5rem, 3vw, 2.25rem)", fontWeight: 400, color: "var(--chalk)", marginBottom: "1rem" }}>
            Ready to Turn Ad Spend Into Patients?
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
