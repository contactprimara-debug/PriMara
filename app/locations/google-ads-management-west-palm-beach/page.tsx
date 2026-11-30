import type { Metadata } from "next";
import Link from "next/link";
import { toJsonLd, SITE_URL } from "@/lib/schema";
import RelatedLinks from "@/components/RelatedLinks";
import LocationDepth from "@/components/LocationDepth";

const PAGE_URL = `${SITE_URL}/locations/google-ads-management-west-palm-beach`;

export const metadata: Metadata = {
  title: "Google Ads (AdWords) Management in West Palm Beach | Primara",
  description:
    "Google Ads (AdWords) management for West Palm Beach medical practices: search campaigns, Local Service Ads, HIPAA-conscious tracking. (561) 291-2681.",
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Google Ads (AdWords) Management in West Palm Beach | Primara",
    description:
      "Google Ads management for independent medical practices in West Palm Beach — search campaigns, Local Service Ads, and HIPAA-conscious tracking from a West Palm Beach agency.",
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
    { "@type": "ListItem", position: 3, name: "Google Ads Management West Palm Beach", item: PAGE_URL },
  ],
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Google Ads Management in West Palm Beach",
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
    name: "West Palm Beach",
    containedInPlace: { "@type": "State", name: "Florida" },
  },
  serviceType: "Google Ads Management for Medical Practices",
  description:
    "Google Ads campaign management for independent medical practices in West Palm Beach, Florida — search campaigns, Local Service Ads, keyword and landing-page strategy, and HIPAA-conscious conversion tracking.",
};

const faqs = [
  {
    q: "Is Google AdWords the same as Google Ads?",
    a: "Yes. Google Ads is the current name for the advertising platform Google used to call AdWords. A search for AdWords management leads to the same service, the same campaign types and the same account.",
  },
  {
    q: "Do you manage Google Ads for practices in West Palm Beach?",
    a: "Yes — Primara is based in West Palm Beach. We manage Google Ads for independent practices nationwide, but this is our home market: we know which searches local patients make, how far they'll travel, and what the local cost-per-click landscape looks like.",
  },
  {
    q: "What ad budget should a West Palm Beach practice plan for?",
    a: "The right budget depends on your specialty, your competition in West Palm Beach and how many patients you want to add. We build the figure from a market analysis before recommending one, and in the winter months a larger budget can be justified than in summer, so we usually plan the year in two parts and review the split after the first quarter.",
  },
  {
    q: "Should my practice run Search Ads or Local Service Ads?",
    a: "Often both. Search Ads are text ads you pay for per click. Local Service Ads appear above them with a Google Screened badge and charge per verified lead, meaning a call or message from a prospective patient. Not every specialty is eligible in every area, so before building anything for a West Palm Beach practice we check what Google offers for your category in Palm Beach County, then handle the credential verification.",
  },
  {
    q: "Is HIPAA compliance an issue with Google Ads?",
    a: "It can be. Standard conversion tracking implementations can inadvertently capture search queries or URL parameters that contain health-related information, which may constitute PHI under HIPAA. Primara configures all tracking to count conversion events without capturing the content of those events.",
  },
  { q: "Is there a long-term contract?", a: "No long-term contracts. Service is month-to-month after initial campaign setup, which typically takes 7–10 days from signed agreement to first live ad. Every engagement gets a monthly report showing what changed and why, and we walk new practices through the first report on a call instead of just sending it. Everything is put in writing before you commit." },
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
    body: "Campaigns targeting the searches West Palm Beach patients actually make — by condition, service, and neighborhood — with negative keywords to keep spend off searches that never convert into patients.",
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
    body: "A monthly report that shows spend, leads and cost per lead, with the winter and summer months compared so that a seasonal swing is not mistaken for a problem. We test headlines and descriptions and adjust bids and budget as the data comes in.",
  },
];

export default function GoogleAdsManagementWestPalmBeachPage() {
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
            <li style={{ color: "var(--chalk)" }}>Google Ads Management West Palm Beach</li>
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
            West Palm Beach, Florida
          </div>
          <h1
            style={{
              fontFamily: "var(--font-display), Georgia, serif",
              fontSize: "clamp(2.25rem, 5vw, 3.75rem)", fontWeight: 400,
              color: "var(--chalk)", lineHeight: 1.1, letterSpacing: "-0.02em",
              maxWidth: "800px", marginBottom: "24px",
            }}
          >
            Google Ads Management in West Palm Beach
          </h1>
          <p style={{ fontSize: "1.0625rem", color: "var(--ash)", lineHeight: 1.75, maxWidth: "640px", marginBottom: "40px" }}>
            Primara is a West Palm Beach medical marketing agency built for independent
            practices. We plan, build, and manage Google Ads (formerly called Google AdWords) campaigns — search ads,
            Local Service Ads, and HIPAA-conscious conversion tracking — so your ad
            budget turns into booked patients instead of wasted clicks.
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
              Ads are the fastest way to get in front of West Palm Beach patients.
            </h2>
            <p style={{ fontSize: "1rem", color: "var(--ash)", lineHeight: 1.8, marginBottom: "20px" }}>
              SEO builds durable visibility, but it takes months to mature. Google Ads
              put your practice at the top of the results page the day the campaign goes
              live — which matters when you&rsquo;ve opened a new practice, added a
              provider, or need to fill a schedule now. The catch is that healthcare
              advertising is easy to do badly: broad keywords burn budget, and careless
              tracking setups can create HIPAA exposure.
            </p>
            <p style={{ fontSize: "1rem", color: "var(--ash)", lineHeight: 1.8 }}>
              We manage this from West Palm Beach, for independent primary care and mental
              health practices — the same campaign discipline we
              run for practices nationwide, applied to the market we know best.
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
        eyebrow="Home Market"
        heading="Running ads in the market where the agency is based."
        blocks={[{"type": "p", "text": "Primara works from West Palm Beach, which changes the setup in one practical way: we can check the things an ad account depends on against the real streets. The address shown in the ads, the entrance patients use and the drive between your office and a neighborhood are things we can verify in person instead of assuming from a map."}, {"type": "h3", "text": "Seasonal residents and the winter months"}, {"type": "p", "text": "Palm Beach County has residents who live here only part of the year, and many of them look for a local doctor soon after they arrive. We plan the budget around that, so spend is not flat across the year, and we make sure the ads, the Business Profile and the website all say whether the practice is accepting new patients before the season starts."}, {"type": "h3", "text": "Neighborhoods and neighboring cities"}, {"type": "p", "text": "A West Palm Beach practice draws from downtown and the waterfront, Northwood, SoSo and Flamingo Park, and from neighboring cities such as Lake Worth Beach, Greenacres and Royal Palm Beach. We usually start with one ad group for the neighborhoods closest to the office and add each neighboring city as its own ad group, so you can see which one pays for itself. Where a neighborhood has many Spanish-speaking households, a Spanish-language ad group is worth testing."}, {"type": "h3", "text": "Storm season"}, {"type": "p", "text": "Hurricane season runs from June 1 to November 30. If the office closes for a storm, ads that keep sending calls to a closed office waste money and frustrate patients. We agree a short procedure in advance: who tells us, how quickly we pause or adjust the schedule, and what the call extension and voicemail say until the office reopens."}, {"type": "h3", "text": "What we check from here"}, {"type": "ul", "items": ["That the address and entrance in the ads and call extension match the real building.", "Which neighboring cities deserve a separate ad group, and which are better left out.", "That the front desk answers during the hours the ads are scheduled to run.", "That the phone number is the same on the ads, the Business Profile and the website."]}, {"type": "pl", "parts": ["Ads send people to a profile and a website that have to hold up, so we also write about ", {"href": "/locations/gbp-optimization-west-palm-beach", "text": "Google Business Profile optimization"}, ", ", {"href": "/locations/medical-seo-west-palm-beach", "text": "medical SEO"}, " and ", {"href": "/locations/review-generation-west-palm-beach", "text": "review generation"}, " for West Palm Beach practices, and about the statewide ", {"href": "/locations/google-ads-management-florida", "text": "Google Ads management for Florida practices"}, "."]}]}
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
          { href: "/locations/google-ads-management-florida", label: "Google Ads Management in Florida", description: "The statewide picture — Google Ads management for Florida practices." },
          { href: "/locations/medical-seo-west-palm-beach", label: "Medical SEO in West Palm Beach", description: "The organic side — the full SEO stack for practices in our home market." },
          { href: "/services/meta-ads", label: "Meta Ads Management", description: "The demand-creation side of paid, including in-person creative days." },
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
