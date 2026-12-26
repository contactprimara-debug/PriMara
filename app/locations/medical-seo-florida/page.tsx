import type { Metadata } from "next";
import Link from "next/link";
import { toJsonLd, SITE_URL } from "@/lib/schema";
import RelatedLinks from "@/components/RelatedLinks";
import LocationDepth from "@/components/LocationDepth";

const PAGE_URL = `${SITE_URL}/locations/medical-seo-florida`;

export const metadata: Metadata = {
  title: "Florida SEO for Medical Practices | Healthcare SEO",
  description:
    "Florida SEO for medical practices: Google Business Profile, local rankings, service pages and call tracking. Based in West Palm Beach. (561) 291-2681",
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Florida SEO for Medical Practices | Healthcare SEO",
    description:
      "Florida medical SEO from a Florida-based agency — local SEO, GBP, and content strategy for independent practices statewide.",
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
    { "@type": "ListItem", position: 3, name: "Medical SEO Florida", item: PAGE_URL },
  ],
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Medical SEO for Florida Practices",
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
  serviceType: "Search Engine Optimization for Medical Practices",
  description:
    "Local and organic SEO for independent medical practices across Florida — Google Business Profile optimization, on-page optimization, technical SEO, and content strategy for practices from South Florida to Jacksonville.",
};

const faqs = [
  {
    q: "Which Florida markets do you cover?",
    a: "All of them. We're based in West Palm Beach and publish dedicated marketing pages for markets across South Florida, Tampa Bay, Orlando, and Northeast Florida — from Miami and Fort Lauderdale up to Jacksonville and St. Augustine. The process is the same statewide; the competitive landscape is what changes city to city.",
  },
  {
    q: "Does SEO work differently in Florida than elsewhere?",
    a: "The mechanics are identical, but Florida is one of the most competitive healthcare markets in the country — large hospital systems, heavy urgent-care density, and seasonal population swings that shift search volume. That makes disciplined local SEO more valuable here, not less: the practices that do the work stand out faster against competitors who rely on brand recognition alone.",
  },
  { q: "What kinds of practices do you work with?", a: "Independent practices only — primary care (family medicine, internal medicine, pediatrics, concierge and direct primary care), and mental health therapists and group practices. We don't take hospital systems, urgent care chains, or dental groups." },
  {
    q: "What does Florida medical SEO cost?",
    a: "It depends on scope — market competitiveness, number of locations, and the state of your current website. Every engagement starts with a free audit of your existing Google presence, and everything is month-to-month after the initial setup period. No long-term contracts.",
  },
  {
    q: "What is included in medical SEO services in Florida?",
    a: "The full SEO stack: Google Business Profile, local rankings, on-page optimization, technical health and content strategy, built market by market. The work starts with a baseline of your profile, your site and your rankings, then fixes the foundations, then builds pages for the searches patients actually make. Each month you receive a report of what changed.",
  },
  {
    q: "How is medical practice SEO different for a Florida practice?",
    a: "The mechanics are the same as elsewhere, but Florida is one of the most competitive healthcare markets in the country, with large hospital systems, heavy urgent-care density and seasonal population swings that shift search volume. We plan around that competition and those seasons for each market.",
  },
  {
    q: "Do you do SEO for Florida therapists and counseling practices?",
    a: "Yes. We work with mental health therapists and group practices as well as primary care. Therapy clients tend to search by approach, availability and whether video visits are offered, and we build pages around those questions without clinical claims. Our page on SEO for therapists has the details.",
    link: { href: "/therapist-seo", label: "SEO for therapists" },
  },
  { q: "What happens first after we sign?", a: "The audit and baseline come first. Changes to the Business Profile and the site follow in the order described above, and you can see each change in the monthly report." },
  { q: "Is medical SEO the same as healthcare SEO?", a: "In practice, yes. Both mean getting a practice found in search. We use medical SEO for physician offices and healthcare SEO for the wider set that includes counseling and therapy practices. The setup and the monthly report are the same for both." },
  { q: "Do you replace our website or work with what we have?", a: "We work with what you have wherever it is sound. If the site's structure is the problem, we say so in the audit and give you the choice, rather than rebuilding it by default." },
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

const regions = [
  {
    name: "South Florida",
    body: "Miami, Fort Lauderdale, Boca Raton, West Palm Beach and the surrounding Palm Beach, Broward, and Miami-Dade markets — the densest, most competitive healthcare region in the state.",
    example: { href: "/locations/miami-fl", label: "Miami primary care marketing" },
  },
  {
    name: "Tampa Bay",
    body: "Tampa, St. Petersburg, Clearwater, Brandon, and Lakeland — fast-growing suburbs where independent practices can still claim local search territory before the systems lock it up.",
    example: { href: "/locations/tampa-fl", label: "Tampa primary care marketing" },
  },
  {
    name: "Orlando & Central Florida",
    body: "Orlando, Kissimmee, Winter Park, Altamonte Springs, and Sanford — high population growth means a constant stream of new patients searching for a doctor for the first time.",
    example: { href: "/locations/orlando-fl", label: "Orlando primary care marketing" },
  },
  {
    name: "Northeast Florida",
    body: "Jacksonville, Jacksonville Beach, St. Augustine, and Orange Park — a large metro with comparatively less local-SEO sophistication, which is exactly the opening an independent practice needs.",
    example: { href: "/locations/jacksonville-fl", label: "Jacksonville primary care marketing" },
  },
];

export default function MedicalSeoFloridaPage() {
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
            <li style={{ color: "var(--chalk)" }}>Medical SEO Florida</li>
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
            Florida SEO for Medical Practices
          </h1>
          <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
            <a href="tel:+15612912681" style={{ display: "inline-flex", alignItems: "center", backgroundColor: "var(--ember-btn)", color: "#fff", fontWeight: 700, padding: "0 1.5rem", height: "52px", borderRadius: "6px", textDecoration: "none", fontSize: "1rem" }}>
              Call (561) 291-2681
            </a>
            <Link prefetch={false} href="/book-a-call" data-cta="flseo-top-book" style={{ display: "inline-flex", alignItems: "center", border: "2px solid var(--gold)", color: "var(--gold)", fontWeight: 700, padding: "0 1.5rem", height: "52px", borderRadius: "6px", textDecoration: "none", fontSize: "1rem" }}>
              Book a Free Strategy Call
            </Link>
            <Link prefetch={false} href="/the-audit" style={{ display: "inline-flex", alignItems: "center", border: "2px solid var(--wire)", color: "var(--chalk)", fontWeight: 600, padding: "0 1.5rem", height: "52px", borderRadius: "6px", textDecoration: "none", fontSize: "1rem" }}>
              Get a Free Audit
            </Link>
          </div>

          <p style={{ fontSize: "1.0625rem", color: "var(--ash)", lineHeight: 1.75, maxWidth: "640px", marginTop: "28px" }}>
            Medical practice SEO in Florida means getting your practice found when nearby patients
            search Google: a complete Business Profile, a page for each service and location,
            matching details across the web and tracked calls. We are based in West Palm Beach.
          </p>
          <p style={{ marginTop: "20px", fontSize: "0.8125rem", color: "var(--smoke)" }}>
            Liam Costello &amp; Gio LaRoche, Co-Founders · Based in West Palm Beach · No long-term contracts
          </p>
        </div>
      </section>

      {/* Florida context */}
      <section style={{ backgroundColor: "var(--surface)", padding: "clamp(48px, 7vw, 80px) 0", borderBottom: "1px solid var(--wire)" }}>
        <div className="mx-auto max-w-content px-6 lg:px-8">
          <div style={{ maxWidth: "760px" }}>
            <p style={{ fontFamily: "system-ui, sans-serif", fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--smoke)", marginBottom: "24px" }}>
              The Florida Reality
            </p>
            <h2 style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: "clamp(1.5rem, 3vw, 2.25rem)", fontWeight: 400, color: "var(--chalk)", lineHeight: 1.2, marginBottom: "24px" }}>
              Florida is where independent practices face the heaviest competition — and the biggest local-search opening.
            </h2>
            <p style={{ fontSize: "1rem", color: "var(--ash)", lineHeight: 1.8, marginBottom: "20px" }}>
              Between the hospital systems, the urgent-care chains, and the constant influx of
              new residents searching for a doctor for the first time, Florida healthcare search
              is crowded. But most of that competition runs on brand recognition, not on
              disciplined local SEO — profiles sit half-configured, service pages don&rsquo;t
              exist, and reviews go unanswered.
            </p>
            <p style={{ fontSize: "1rem", color: "var(--ash)", lineHeight: 1.8 }}>
              That is the opening. An independent practice that does the fundamentals properly —
              a complete Google Business Profile, pages that match real patient searches, and a
              technically healthy website — can outrank much larger organizations in its own
              neighborhood. That is the entire premise of our work.
            </p>
          </div>
        </div>
      </section>

      {/* What Florida medical and healthcare SEO services include */}
      <section style={{ backgroundColor: "var(--void)", padding: "clamp(48px, 7vw, 80px) 0", borderBottom: "1px solid var(--wire)" }}>
        <div className="mx-auto max-w-content px-6 lg:px-8">
          <div style={{ maxWidth: "760px" }}>
            <h2 style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: "clamp(1.5rem, 3vw, 2.25rem)", fontWeight: 400, color: "var(--chalk)", lineHeight: 1.2, marginBottom: "24px" }}>
              What medical and healthcare SEO services in Florida include
            </h2>
            <p style={{ fontSize: "1rem", color: "var(--ash)", lineHeight: 1.8, marginBottom: "20px" }}>
              Medical SEO and healthcare SEO are the same work with two names. In plain terms, it is getting a practice found when a Florida patient searches for a doctor, a therapist or a service near them. For a primary care office that means searches such as family doctor, internist or same-week appointments. For a counseling practice it means therapist searches by approach, availability and whether video visits are offered.
            </p>
            <ul style={{ fontSize: "1rem", color: "var(--ash)", lineHeight: 1.8, margin: "0 0 20px", paddingLeft: "1.2rem" }}>
              <li>Google Business Profile: the right categories, a services list, hours and a phone number that matches the website.</li>
              <li>Local rankings: a scan of the searches patients use in your service area, repeated each month.</li>
              <li>Service pages: one page for each service, specialty and provider, written from facts your front desk confirms.</li>
              <li>Technical health: speed on a phone, broken links, duplicate pages and a sitemap Google can read.</li>
              <li>Tracking: calls and form requests counted without recording anything clinical.</li>
              <li>Reviews: a request routine and replies that never mention a patient&rsquo;s care.</li>
            </ul>
            <p style={{ fontSize: "1rem", color: "var(--ash)", lineHeight: 1.8 }}>
              The limits are worth stating. SEO does not buy a position, and no agency can promise one or say how long a search will take to move. Florida searches also change with the season, so a month-to-month change can reflect the calendar as much as the work, and the report says which is likelier. Practices that want faster placement can add <Link prefetch={false} href="/locations/google-ads-management-florida" style={{ color: "var(--gold)" }}>Google Ads management in Florida</Link> alongside the organic work.
            </p>
          </div>
        </div>
      </section>

      <section style={{ backgroundColor: "var(--surface)", padding: "clamp(48px, 7vw, 80px) 0", borderBottom: "1px solid var(--wire)" }}>
        <div className="mx-auto max-w-content px-6 lg:px-8">
          <div style={{ maxWidth: "760px" }}>
            <h2 style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: "clamp(1.5rem, 3vw, 2.25rem)", fontWeight: 400, color: "var(--chalk)", lineHeight: 1.2, marginBottom: "24px" }}>
              What a Florida practice should check before hiring anyone
            </h2>
            <p style={{ fontSize: "1rem", color: "var(--ash)", lineHeight: 1.8, marginBottom: "20px" }}>
              Three checks take a few minutes and tell you where you stand. First, search your own practice name and confirm that the name, address and phone number on your Google profile match your website and the sign on your door. Second, search your main service plus your town on a phone and see whether your practice appears in the map results. Third, count how many calls and form requests your website sent you last month. If nobody can answer the third, tracking comes first.
            </p>
            <p style={{ fontSize: "1rem", color: "var(--ash)", lineHeight: 1.8, marginBottom: "20px" }}>
              Florida also has an advertising rule that reaches your website. Under <a href="https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0400-0499/0456/Sections/0456.062.html" style={{ color: "var(--gold)" }} rel="noopener" target="_blank">section 456.062 of the Florida Statutes</a>, an advertisement by a covered health care practitioner for a free, discounted or reduced-fee service, examination or treatment must carry a required statement in capital letters. If a page, post or ad of yours offers one, check the wording against the statute before it goes live. This is general information, not legal advice.
            </p>
            <p style={{ fontSize: "1rem", color: "var(--ash)", lineHeight: 1.8, marginBottom: "20px" }}>
              For the map side of the work, see <Link prefetch={false} href="/services/local-seo-for-medical-practices" style={{ color: "var(--gold)" }}>local SEO for medical practices</Link>. For the national service and what each part includes, see <Link prefetch={false} href="/services/seo" style={{ color: "var(--gold)" }}>medical practice SEO</Link>. When search is only one part of what you need, our <Link prefetch={false} href="/medical-marketing-agency-florida" style={{ color: "var(--gold)" }}>Florida medical marketing agency page</Link> covers the whole job.
            </p>
          </div>
        </div>
      </section>

      <section style={{ backgroundColor: "var(--void)", padding: "clamp(48px, 7vw, 80px) 0", borderBottom: "1px solid var(--wire)" }}>
        <div className="mx-auto max-w-content px-6 lg:px-8">
          <div style={{ maxWidth: "760px" }}>
            <h2 style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: "clamp(1.5rem, 3vw, 2.25rem)", fontWeight: 400, color: "var(--chalk)", lineHeight: 1.2, marginBottom: "24px" }}>
              Medical website SEO for a Florida practice
            </h2>
            <p style={{ fontSize: "1rem", color: "var(--ash)", lineHeight: 1.8, marginBottom: "20px" }}>
              A medical website has to be readable by Google before it can be found by a patient. On a Florida practice site we check five things first.
            </p>
            <ul style={{ fontSize: "1rem", color: "var(--ash)", lineHeight: 1.8, margin: "0 0 20px", paddingLeft: "1.2rem", listStyle: "disc" }}>
              <li>Each service and each provider has its own page, with a title that says what it is and where.</li>
              <li>The pages load and read well on a phone, with a phone number a patient can tap.</li>
              <li>Google can reach every page: a current sitemap, no accidental noindex, no broken links.</li>
              <li>Structured data describes the practice, its providers and the questions the page answers.</li>
              <li>Tracking counts calls and forms without sending health information to an ad or analytics platform.</li>
            </ul>
            <p style={{ fontSize: "1rem", color: "var(--ash)", lineHeight: 1.8, marginBottom: "20px" }}>
              If the site itself cannot do these, see <Link prefetch={false} href="/locations/medical-website-design-florida" style={{ color: "var(--gold)", textDecoration: "underline", textUnderlineOffset: "3px" }}>medical website design across Florida</Link>.
            </p>

            <h2 style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: "clamp(1.5rem, 3vw, 2.25rem)", fontWeight: 400, color: "var(--chalk)", lineHeight: 1.2, margin: "40px 0 24px" }}>
              How to compare medical SEO companies in Florida
            </h2>
            <p style={{ fontSize: "1rem", color: "var(--ash)", lineHeight: 1.8, marginBottom: "20px" }}>
              Ask each company the same questions and write the answers side by side.
            </p>
            <ul style={{ fontSize: "1rem", color: "var(--ash)", lineHeight: 1.8, margin: "0 0 20px", paddingLeft: "1.2rem", listStyle: "disc" }}>
              <li>Who does the work, and will you meet that person before you sign?</li>
              <li>What will be delivered each month, as a list you can check?</li>
              <li>Who owns the Business Profile, website, domain and analytics if you leave?</li>
              <li>Does the report show calls and form requests, or only traffic and rankings?</li>
              <li>Does anyone promise a position or a date? No one controls either.</li>
            </ul>
            <p style={{ fontSize: "1rem", color: "var(--ash)", lineHeight: 1.8, marginBottom: "20px" }}>
              Our own answers: Liam Costello and Gio LaRoche, the two founders, do the work from West Palm Beach, and there is no long-term contract. You can <Link prefetch={false} href="/book-a-call" style={{ color: "var(--gold)", textDecoration: "underline", textUnderlineOffset: "3px" }}>book a call with us</Link> and put the same questions to us, or read <Link prefetch={false} href="/guides/how-to-pick-a-healthcare-marketing-agency" style={{ color: "var(--gold)", textDecoration: "underline", textUnderlineOffset: "3px" }}>how to pick a healthcare marketing agency</Link> first.
            </p>
          </div>
        </div>
      </section>

      {/* Regions */}
      <section style={{ backgroundColor: "var(--void)", padding: "clamp(48px, 7vw, 80px) 0" }}>
        <div className="mx-auto max-w-content px-6 lg:px-8">
          <p style={{ fontFamily: "system-ui, sans-serif", fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--smoke)", marginBottom: "48px" }}>
            Markets We Cover
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(280px, 100%), 1fr))", gap: "1px", backgroundColor: "var(--wire)", border: "1px solid var(--wire)", borderRadius: "4px", overflow: "hidden" }}>
            {regions.map((r) => (
              <div key={r.name} style={{ backgroundColor: "var(--void)", padding: "clamp(24px, 3vw, 36px)", display: "flex", flexDirection: "column", gap: "12px" }}>
                <h2 style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: "1.25rem", fontWeight: 400, color: "var(--chalk)", margin: 0 }}>{r.name}</h2>
                <p style={{ fontFamily: "system-ui, sans-serif", fontSize: "0.875rem", color: "var(--ash)", lineHeight: 1.7, margin: 0 }}>{r.body}</p>
                <Link prefetch={false} href={r.example.href} style={{ fontSize: "0.8125rem", color: "var(--gold)", textDecoration: "none" }}>
                  {r.example.label} →
                </Link>
              </div>
            ))}
          </div>
          <p style={{ marginTop: "24px", fontSize: "0.875rem", color: "var(--smoke)" }}>
            Browse all city pages on the <Link prefetch={false} href="/locations" style={{ color: "var(--ash)" }}>locations hub</Link>.
          </p>
        </div>
      </section>

      <LocationDepth
        eyebrow="How An Engagement Runs"
        heading="The order we work in, from the first audit to the monthly report."
        blocks={[{"type": "p", "text": "Florida practices often ask what actually happens after they say yes. The order matters more than the length of the task list, because each step makes the next one cheaper. We start with measurement, then fix what is broken, then build what is missing, and only then report on movement."}, {"type": "h3", "text": "Step one: a baseline you can check"}, {"type": "p", "text": "Before any change, we record where the practice stands today: the Google Business Profile as Google shows it, a crawl of the website for broken links, missing titles and duplicate pages, and a ranking scan for the searches patients really use in your service area. That record is the yardstick for every month that follows, so no later claim depends on our memory."}, {"type": "h3", "text": "Step two: fix the foundations first"}, {"type": "p", "text": "Most independent practices have a few problems that hold everything else back: a primary category that does not match the practice, a phone number that differs between the site and the listing, a page that loads slowly on a phone, or tracking that does not record calls. We fix these before writing a single new page, because new content built on a shaky base is wasted."}, {"type": "h3", "text": "Step three: build for the searches that exist"}, {"type": "p", "text": "Primary care patients tend to search by insurance, same-week appointments and the service they need. Therapy clients tend to search by approach, availability and whether video visits are offered. We build pages that answer those questions in the first lines, using only facts your front desk confirms, and we avoid clinical claims entirely."}, {"type": "p", "text": "Each month you receive the ranking changes, the Search Console numbers, the calls and form requests the site produced, and a plain list of what we did. If a month brings no movement, the report says so."}, {"type": "pl", "parts": ["The statewide approach is set up market by market, as on our pages for medical SEO in ", {"href": "/locations/medical-seo-west-palm-beach", "text": "West Palm Beach"}, " and ", {"href": "/locations/medical-seo-lakeland", "text": "Lakeland and Polk County"}, "."]}]}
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
                {"link" in faq && faq.link ? (<p style={{ margin: "12px 0 0" }}><Link prefetch={false} href={faq.link.href} style={{ color: "var(--gold)" }}>{faq.link.label}</Link></p>) : null}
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
          { href: "/locations/medical-seo-west-palm-beach", label: "Medical SEO in West Palm Beach", description: "Our home market — medical SEO for West Palm Beach practices." },
          { href: "/locations/gbp-optimization-florida", label: "GBP Optimization in Florida", description: "How we build and manage Google Business Profiles for Florida practices." },
          { href: "/locations/google-ads-management-florida", label: "Google Ads Management in Florida", description: "The paid side — statewide Google Ads management for Florida practices." },
        ]}
      />

      {/* CTA */}
      <section style={{ backgroundColor: "var(--color-primary)", borderTop: "3px solid var(--ember)" }}>
        <div className="mx-auto max-w-content px-6 lg:px-8 py-16 text-center">
          <h2 style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: "clamp(1.5rem, 3vw, 2.25rem)", fontWeight: 400, color: "var(--chalk)", marginBottom: "1rem" }}>
            Ready to Get Found Across Florida?
          </h2>
          <p style={{ color: "var(--ash)", marginBottom: "2rem", fontSize: "1rem" }}>
            We start with a free audit of your current Google presence and tell you what we would fix first.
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
