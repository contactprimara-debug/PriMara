import type { Metadata } from "next";
import Link from "next/link";
import { toJsonLd, SITE_URL } from "@/lib/schema";
import RelatedLinks from "@/components/RelatedLinks";
import LocationDepth from "@/components/LocationDepth";

const PAGE_URL = `${SITE_URL}/locations/medical-website-design-florida`;

export const metadata: Metadata = {
  title: "Medical Website Design in Florida for Practices | Primara",
  description:
    "Medical website design in Florida: fast, HIPAA-aware, mobile-first websites for physicians and counselors, with careful redesigns. Call (561) 291-2681.",
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Medical Website Design in Florida for Practices | Primara",
    description:
      "Florida medical website design — fast, HIPAA-aware, mobile-first practice websites built to convert new patients statewide.",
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
    { "@type": "ListItem", position: 3, name: "Medical Website Design Florida", item: PAGE_URL },
  ],
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Medical Website Design for Florida Practices",
  url: PAGE_URL,
  provider: {
    "@type": "LocalBusiness",
    name: "Primara",
    telephone: "+15612912681",
    address: {
      "@type": "PostalAddress",
      addressLocality: "West Palm Beach",
      addressRegion: "FL",
      addressCountry: "US",
    },
  },
  areaServed: { "@type": "State", name: "Florida" },
  serviceType: "Website Design and Development for Medical Practices",
  description:
    "Website design and development for independent medical practices across Florida — mobile-first, performance-optimized, HIPAA-aware sites with schema markup, accessibility, and clear new-patient conversion paths.",
};

const faqs = [
  { q: "Is a Florida physician website different from a counseling practice website?", a: "The build is the same, the pages differ. A physician site leads with insurance, hours and same-week appointments, while a counseling site leads with approach, availability and whether video visits are offered. Neither collects symptoms or diagnoses in a form." },
  { q: "Do you build websites for practices outside West Palm Beach?", a: "Yes — we're based in West Palm Beach and build for independent practices across Florida. Website work doesn't require us to be down the street; the build, compliance review, and launch process is the same statewide." },
  { q: "What does a Primara practice website include?", a: "Mobile-first, performance-optimized development targeting Core Web Vitals; clear new-patient conversion paths (click-to-call, forms, optional Zocdoc); HIPAA-aware form configuration; Physician and MedicalClinic schema markup; WCAG 2.1 AA accessibility; and a real photography strategy instead of stock medical imagery." },
  { q: "Why does HIPAA matter for a marketing website?", a: "Because contact forms, intake tools, and even analytics pixels can capture protected health information if configured carelessly. A medical site must route those channels in a HIPAA-aware manner — something general business site builders rarely account for." },
  { q: "Can you redesign our current site without losing our Google rankings?", a: "Nobody can promise that. We list every existing address, redirect each one permanently to its closest new page, keep the content patients already find, and watch Search Console after launch. Google says to expect some temporary movement while it recrawls a site whose addresses changed." },
  { q: "Can the website connect to our online scheduler or patient portal?", a: "Usually, yes, by linking to the booking tool or portal your vendor provides. Patient information stays in that system, not in the website form, and we keep tracking tools off portal and intake pages." },
  {
    "q": "When is a redesign actually worth it?",
    "a": "When your site is hard to read or tap on a phone, loads in over three seconds on mobile, lacks HTTPS, has no clear new-patient action path, or was last updated more than three years ago — before Google's Core Web Vitals standards. If none of those apply, we'll tell you to keep what you have."
  },
  { q: "Does a Florida medical practice website have to meet WCAG?", a: "It depends on the practice. The HHS section 504 rule applies WCAG 2.1 AA to recipients of its federal financial assistance, with compliance dates of May 11, 2027 for those with 15 or more employees and May 10, 2028 for smaller ones. Ask your attorney whether you are covered." },
  {
    "q": "Does the new site come with SEO?",
    "a": "The foundation does — every build includes title tags, meta descriptions, canonical URLs, structured data, and sitemap submission so search engines index it accurately from day one. Ongoing SEO campaigns and content are a separate service that the new site makes far more effective."
  }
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
    "title": "Performance Built for Mobile Florida Searches",
    "body": "Mobile-first development targeting Core Web Vitals — LCP under 2.5 seconds, CLS near zero — because most Florida patients find and judge a practice from their phone."
  },
  {
    "title": "Conversion Paths, Not Digital Brochures",
    "body": "Click-to-call, compliant contact forms, and optional Zocdoc integration on every build — each page moves a prospective patient one step closer to your front desk."
  },
  {
    "title": "HIPAA-Aware by Default",
    "body": "Contact form configurations assessed for compliance and no tracking pixels that may capture PHI — the compliance considerations a general web agency typically misses."
  },
  {
    "title": "Schema and SEO Foundation Included",
    "body": "Physician and MedicalClinic structured data, title tags, canonical URLs, and sitemap submission ship with every site, so it can rank accurately in your city from launch."
  },
  {
    "title": "Accessible, Honest Design",
    "body": "WCAG 2.1 AA accessibility and a real photography strategy — no stock medical imagery — with a content review process to confirm clinical descriptions are accurate before launch."
  }
];

export default function MedicalWebsiteDesignFloridaPage() {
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
            <li style={{ color: "var(--chalk)" }}>Medical Website Design Florida</li>
          </ol>
        </div>
      </nav>

      {/* Hero */}
      <section style={{ backgroundColor: "var(--void)", padding: "clamp(24px, 8vw, 96px) 0 clamp(40px, 6vw, 72px)", borderBottom: "1px solid var(--wire)" }}>
        <div className="mx-auto max-w-content px-6 lg:px-8 flex flex-col items-start">
          <div
            style={{
              display: "inline-flex", alignItems: "center", gap: "8px",
              background: "rgba(197,165,114,0.12)", border: "1px solid rgba(197,165,114,0.3)",
              borderRadius: "3px", padding: "5px 14px", marginBottom: "32px",
              fontFamily: "system-ui, sans-serif", fontSize: "11px", letterSpacing: "0.14em",
              textTransform: "uppercase" as const, color: "var(--gold)",
            }}
          >
            Statewide · Florida
          </div>
          <h1
            style={{
              fontFamily: "var(--font-display), Georgia, serif",
              fontSize: "clamp(2.25rem, 5vw, 3.75rem)", fontWeight: 400,
              color: "var(--chalk)", lineHeight: 1.1, letterSpacing: "-0.02em",
              maxWidth: "800px", marginBottom: "24px",
            }}
          >
            Medical website design in Florida for practices
          </h1>
          <p className="order-2 sm:order-1" style={{ fontSize: "1.0625rem", color: "var(--ash)", lineHeight: 1.75, maxWidth: "640px", marginBottom: "40px" }}>
            Primara builds websites for independent medical practices across Florida from our home base in West Palm Beach — fast, HIPAA-aware, mobile-first sites with clear new-patient conversion paths, backed by an SEO foundation that works from day one.
          </p>
          <div className="order-1 sm:order-2 mb-6 sm:mb-0" style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            <a href="tel:+15612912681" style={{ display: "inline-flex", alignItems: "center", backgroundColor: "var(--ember-btn)", color: "#fff", fontWeight: 700, padding: "0 clamp(0.7rem, 3vw, 1.5rem)", height: "52px", borderRadius: "6px", textDecoration: "none", fontSize: "clamp(0.875rem, 3.8vw, 1rem)" }}>
              Call (561) 291-2681
            </a>
            <Link prefetch={false} href="/book-a-call" style={{ display: "inline-flex", alignItems: "center", border: "2px solid var(--wire)", color: "var(--chalk)", fontWeight: 600, padding: "0 clamp(0.7rem, 3vw, 1.5rem)", height: "52px", borderRadius: "6px", textDecoration: "none", fontSize: "clamp(0.875rem, 3.8vw, 1rem)" }}>
              Book a Call
            </Link>
            <Link prefetch={false} href="/the-audit" style={{ display: "inline-flex", alignItems: "center", border: "2px solid var(--wire)", color: "var(--chalk)", fontWeight: 600, padding: "0 clamp(0.7rem, 3vw, 1.5rem)", height: "52px", borderRadius: "6px", textDecoration: "none", fontSize: "clamp(0.875rem, 3.8vw, 1rem)" }}>
              Get a Free Audit
            </Link>
          </div>
          <p className="order-3" style={{ marginTop: "20px", fontSize: "0.8125rem", color: "var(--smoke)" }}>
            Liam Costello &amp; Gio LaRoche, Co-Founders · Based in West Palm Beach · No long-term contracts
          </p>
        </div>
      </section>

      {/* Direct answer, steps, deliverables, limits */}
      <section style={{ backgroundColor: "var(--void)", padding: "clamp(48px, 7vw, 80px) 0", borderBottom: "1px solid var(--wire)" }}>
        <div className="mx-auto max-w-content px-6 lg:px-8">
          <div style={{ maxWidth: "760px" }}>
            <h2 style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: "clamp(1.5rem, 3vw, 2.25rem)", fontWeight: 400, color: "var(--chalk)", lineHeight: 1.2, marginBottom: "24px" }}>
              What medical website design means for a Florida practice
            </h2>
            <p style={{ fontSize: "1rem", color: "var(--ash)", lineHeight: 1.8, marginBottom: "20px" }}>
              Medical website design in Florida means building or rebuilding a practice website so that a patient on a phone can see who you are, where you are and how to reach the front desk on the first screen, with forms and tracking that collect nothing clinical.
            </p>
            <p style={{ fontSize: "1rem", color: "var(--ash)", lineHeight: 1.8, marginBottom: "20px" }}>
              The build is the same in Miami as in Jacksonville, and the pages are written for the city you serve.
            </p>
            <h3 style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: "1.375rem", fontWeight: 400, color: "var(--chalk)", margin: "0 0 12px" }}>How a Florida build runs</h3>
            <ol style={{ fontSize: "1rem", color: "var(--ash)", lineHeight: 1.8, margin: "0 0 20px", paddingLeft: "1.2rem", listStyle: "decimal" }}>
              <li>We take inventory of the providers, services, photos, hours and insurance plans the practice confirms in writing.</li>
              <li>We plan one page for each service and provider, with the phone number and appointment request on the first screen.</li>
              <li>We build on a system the front desk can edit, then test every page on a phone and send a test inquiry to confirm it reaches the right inbox.</li>
              <li>We launch on the existing domain with a redirect for every old address, then watch Search Console for errors.</li>
            </ol>
            <p style={{ fontSize: "1rem", color: "var(--ash)", lineHeight: 1.8, marginBottom: "20px" }}>
              The practice owner ends up with a site that the office can edit, call and form counts to read, and a short written note after the first month. The full service, with all five stages, is on <Link prefetch={false} href="/services/medical-practice-website-design" style={{ color: "var(--gold)" }}>medical practice website design</Link>.
            </p>
            <h3 style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: "1.375rem", fontWeight: 400, color: "var(--chalk)", margin: "0 0 12px" }}>What the practice gets</h3>
            <ul style={{ fontSize: "1rem", color: "var(--ash)", lineHeight: 1.8, margin: "0 0 20px", paddingLeft: "1.2rem", listStyle: "disc" }}>
              <li>A page for each service and each provider, with a short bio the provider has approved.</li>
              <li>Phone tap, appointment request, hours, address and a map link that are easy to find on a phone.</li>
              <li>A link to the online scheduler or patient portal your office already uses.</li>
              <li>Accessibility work to WCAG 2.1 AA, structured data and a sitemap.</li>
            </ul>
            <h3 style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: "1.375rem", fontWeight: 400, color: "var(--chalk)", margin: "0 0 12px" }}>Florida web design for medical practices: the accessibility date</h3>
            <p style={{ fontSize: "1rem", color: "var(--ash)", lineHeight: 1.8, marginBottom: "20px" }}>
              Ask any designer which accessibility standard the site is built to. Practices that receive federal financial assistance from the Department of Health and Human Services are covered by its section 504 web accessibility rule, which uses WCAG 2.1 AA. A <a href="https://www.federalregister.gov/documents/2026/05/11/2026-09266/extension-of-compliance-dates-for-nondiscrimination-on-the-basis-of-disability-accessibility-of-web" target="_blank" rel="noopener" style={{ color: "var(--gold)" }}>May 2026 interim final rule</a> moved the compliance date to May 11, 2027 for those with 15 or more employees and May 10, 2028 for smaller ones.
            </p>
            <p style={{ fontSize: "1rem", color: "var(--ash)", lineHeight: 1.8, marginBottom: "20px" }}>
              Whether your practice is covered is a question for your attorney. Either way, building to the standard now costs less than rebuilding later, and it helps patients who use a screen reader, a keyboard or large text.
            </p>
            <h3 style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: "1.375rem", fontWeight: 400, color: "var(--chalk)", margin: "0 0 12px" }}>Redesigning without losing search traffic</h3>
            <p style={{ fontSize: "1rem", color: "var(--ash)", lineHeight: 1.8, marginBottom: "20px" }}>
              Before a redesign goes live, every old address is matched to its new one with a permanent redirect. Google says <a href="https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes" rel="noopener noreferrer" style={{ color: "var(--gold)" }}>permanent redirects do not lose PageRank</a>, and also to expect temporary ranking movement while it recrawls a site whose addresses changed.
            </p>
            <h3 style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: "1.375rem", fontWeight: 400, color: "var(--chalk)", margin: "0 0 12px" }}>What a new website cannot do alone</h3>
            <p style={{ fontSize: "1rem", color: "var(--ash)", lineHeight: 1.8, margin: 0 }}>
              A new site does not promise a ranking or a number of calls, because Google decides how and when to show it. It also cannot replace the Business Profile, which many Florida patients see first. If you only want to find out what is wrong with your current site, the free audit says so and tells you when keeping it is the better choice. A site is the base for the search work, which we describe in <Link prefetch={false} href="/locations/medical-seo-florida" style={{ color: "var(--gold)" }}>Florida SEO for medical practices</Link>.
            </p>
          </div>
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
              Florida patients judge your practice by your website first.
            </h2>
            <p style={{ fontSize: "1rem", color: "var(--ash)", lineHeight: 1.8, marginBottom: "20px" }}>
              Florida is one of the most competitive healthcare markets in the country — large hospital systems, heavy urgent-care density, and seasonal population swings. In that environment, a slow site with no clear way to book or call doesn&rsquo;t just look dated; it quietly hands new patients to whichever competitor made calling easier. Most practice sites fail the basics: mobile speed, clear insurance information, and an obvious next step.
            </p>
            <p style={{ fontSize: "1rem", color: "var(--ash)", lineHeight: 1.8 }}>
              Medical websites also carry compliance obligations general sites don&rsquo;t — HIPAA-aware forms and no tracking pixels that may capture protected health information. We build to that standard for practices statewide, from Miami and Fort Lauderdale up through Tampa, Orlando, and Jacksonville.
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
        eyebrow="Where The Website Fits"
        heading="A website is one of several places a patient checks before calling."
        blocks={[{"type": "p", "text": "Before calling, a patient usually looks at more than the website: the Business Profile, the reviews and sometimes a directory listing. The site should agree with all of them, with the same hours, the same phone number and the same list of services, so that nothing makes a patient hesitate."}, {"type": "h3", "text": "What we keep consistent"}, {"type": "ul", "items": ["Hours, including holidays and storm closures.", "The phone number and address, written the same way everywhere.", "Whether the practice is accepting new patients, and for which providers.", "The services listed, in the words patients actually search."]}, {"type": "pl", "parts": ["For a single-market example, see how we approach ", {"href": "/locations/medical-website-design-west-palm-beach", "text": "medical website design in West Palm Beach"}, ", where the agency and the practice are in the same market, and how the site connects to ", {"href": "/locations/gbp-optimization-florida", "text": "Google Business Profile optimization across Florida"}, "."]}]}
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
          {
                    "href": "/services/medical-practice-website-design",
                    "label": "Medical Practice Website Design Service",
                    "description": "The full website design service — what every build includes and when a redesign is worth it."
          },
          {
                    "href": "/locations/medical-website-design-west-palm-beach",
                    "label": "Medical Website Design in West Palm Beach",
                    "description": "The same service in our home market, where we can meet in person."
          },
          {
                    "href": "/locations/medical-seo-florida",
                    "label": "Medical SEO for Florida Practices",
                    "description": "The statewide SEO work a fast, well-structured site unlocks."
          }
]}
      />

      {/* CTA */}
      <section style={{ backgroundColor: "var(--color-primary)", borderTop: "3px solid var(--ember)" }}>
        <div className="mx-auto max-w-content px-6 lg:px-8 py-16 text-center">
          <h2 style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: "clamp(1.5rem, 3vw, 2.25rem)", fontWeight: 400, color: "var(--chalk)", marginBottom: "1rem" }}>
            Ready for a Practice Website That Works Statewide?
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
