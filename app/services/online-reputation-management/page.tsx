import type { Metadata } from "next";
import Link from "next/link";
import FaqSection from "@/components/FaqSection";
import { toJsonLd } from "@/lib/schema";
import RelatedLinks from "@/components/RelatedLinks";

export const metadata: Metadata = {
  title: "Physician Reputation Management for Medical Practices",
  description:
    "Physician reputation and review management for independent medical practices: asking for reviews the right way and answering them. Call (561) 291-2681.",
  alternates: { canonical: "https://primara365.com/services/online-reputation-management" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Physician Reputation Management for Medical Practices",
    description:
      "Primara manages online reviews and reputation for independent medical practices. Call (561) 291-2681.",
    type: "website",
    url: "https://primara365.com/services/online-reputation-management",
    images: [{ url: '/opengraph-image', width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image', images: ['/opengraph-image'] },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://primara365.com" },
    { "@type": "ListItem", position: 2, name: "Services", item: "https://primara365.com/services" },
    {
      "@type": "ListItem",
      position: 3,
      name: "Online Reputation Management",
      item: "https://primara365.com/services/online-reputation-management",
    },
  ],
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Online Reputation Management for Medical Practices",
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
  areaServed: { "@type": "Country", name: "United States" },
  serviceType: "Digital Marketing",
  description:
    "Online reputation management and review strategy for independent medical practices.",
};

const bullets = [
  "Full review audit across Google, Healthgrades, Zocdoc, WebMD, and Yelp",
  "HIPAA-compliant response strategy — professional replies that never confirm or deny a patient relationship",
  "Ethical review generation process aligned with Google's guidelines (no incentivized or purchased reviews)",
  "Monthly review volume and sentiment tracking across all active platforms",
  "Duplicate and unverified listing identification and cleanup",
  "Escalation protocol for reviews that may involve genuine operational concerns",
];

const faqs = [
  { q: "How do you generate more reviews without violating Google’s policies?", a: "Through NFC tap cards and QR codes given to every patient at checkout, requesting a review with no incentive, no gating by star rating, and no selective filtering of who gets asked — all of which Google explicitly prohibits. Every patient gets the same request." },
  { q: "Do you respond to reviews on our behalf?", a: "Yes, to every review — positive and negative — within a few business days, using a response voice that matches your practice. Negative reviews get a measured, professional response; we never argue with a patient publicly or disclose any protected health information in a reply." },
  { q: "What do you do about a negative or unfair review?", a: "We respond professionally and, where the review violates Google’s policies (fake, posted by a non-patient, or contains someone else’s private information), we file a formal removal request. We never offer to pay for review removal or engage in a public dispute with the reviewer." },
  { q: "How fast can we improve a low star rating?", a: "It depends on your current review volume and rating, but a consistent request system typically shifts the average within 60–90 days as new, mostly positive reviews dilute older negative ones. We track rating and volume monthly so the trend is visible, not just assumed." },
  { q: "Does reputation management help with more than just Google?", a: "Primarily, yes, since Google reviews carry the most weight for local search ranking and patient trust. We can extend review requests to Healthgrades and other directories relevant to healthcare specifically, but Google remains the priority because it’s what most patients actually check first." },
];


export default function ReputationPage() {
  return (
    <main className="pt-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(serviceSchema) }} />

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mx-auto max-w-content px-6 lg:px-8 py-4">
        <ol
          className="flex items-center gap-2 flex-wrap"
          style={{ color: "var(--color-text-muted)", fontFamily: "var(--font-mono)", fontSize: "0.8rem" }}
        >
          <li><Link prefetch={false} href="/" className="hover:underline">Home</Link></li>
          <li aria-hidden="true">›</li>
          <li><Link prefetch={false} href="/services" className="hover:underline">Services</Link></li>
          <li aria-hidden="true">›</li>
          <li aria-current="page" style={{ color: "var(--color-text)" }}>Reputation Management</li>
        </ol>
      </nav>

      {/* Hero */}
      <section className="mx-auto max-w-content px-6 lg:px-8 pt-8 pb-12" aria-labelledby="rep-h1">
        <div
          className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-white mb-6"
          style={{ backgroundColor: "var(--color-success)", fontFamily: "var(--font-mono)", fontSize: "0.8rem" }}
        >
          ✓ Now Accepting New Clients
        </div>
        <h1
          id="rep-h1"
          className="font-serif font-bold text-balance"
          style={{ fontFamily: "var(--font-fraunces)", fontSize: "clamp(2rem, 5vw, 3.5rem)", color: "var(--color-text)" }}
        >
          Online Reputation Management for Medical Practices — Primara
        </h1>
        <p
          className="mt-4"
          style={{ color: "var(--color-text-muted)", fontFamily: "var(--font-mono)", fontSize: "0.875rem" }}
        >
          Liam Costello &amp; Gio LaRoche, Co-Founders · Primara
        </p>
        <div className="mt-6 flex gap-4 flex-wrap">
          <a
            href="tel:+15612912681"
            className="inline-flex items-center gap-2 rounded-lg px-6 font-bold text-white"
            style={{ backgroundColor: "var(--ember-btn)", height: "48px", fontSize: "1rem" }}
          >
            Call (561) 291-2681
          </a>
          <Link prefetch={false}
            href="/the-audit"
            className="inline-flex items-center gap-2 rounded-lg border-2 px-6 font-bold"
            style={{ borderColor: "var(--ember)", color: "var(--ember)", height: "48px", fontSize: "1rem" }}
          >
            Request a Free Audit
          </Link>
        </div>
      </section>

      {/* Content */}
      <section className="mx-auto max-w-content px-6 lg:px-8 pb-16">
        <div className="max-w-prose">
          <h2
            className="font-serif font-bold mb-4"
            style={{ fontFamily: "var(--font-fraunces)", fontSize: "1.5rem", color: "var(--color-text)" }}
          >
            What is Online Reputation Management?
          </h2>
          <p className="leading-relaxed mb-4" style={{ color: "var(--color-text-muted)" }}>
            For a primary care physician, your review profile across Google, Healthgrades, Zocdoc,
            and Yelp shapes patient decisions before any personal contact is made. Patients searching for a new
            primary care doctor regularly consult online reviews as part of their selection
            process — and practices with fewer, older, or unresponded reviews may lose prospective patients to
            competitors with more active profiles, even when clinical quality is comparable.
          </p>
          <p className="leading-relaxed mb-12" style={{ color: "var(--color-text-muted)" }}>
            Online reputation management for medical practices involves monitoring these platforms, developing a
            strategy for responding to all reviews in a professional and HIPAA-compliant manner, and building a
            systematic approach to collecting authentic, unsolicited patient feedback that accurately reflects the
            care your practice provides.
          </p>

          <h2
            className="font-serif font-bold mb-4"
            style={{ fontFamily: "var(--font-fraunces)", fontSize: "1.5rem", color: "var(--color-text)" }}
          >
            How Primara Approaches Reputation Management
          </h2>
          <p className="leading-relaxed mb-4" style={{ color: "var(--color-text-muted)" }}>
            Our approach begins with a full review audit — inventorying your current rating and review volume across
            every active platform, and identifying any duplicate or unverified listings that may be diluting your
            profile or displaying incorrect information. We then develop professional response templates for positive
            reviews and a HIPAA-compliant response framework for critical feedback that protects your practice while
            demonstrating care and professionalism to prospective patients reading the exchange.
          </p>
          <ul className="mb-6 space-y-3" style={{ color: "var(--color-text-muted)" }}>
            {bullets.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                  aria-hidden="true"
                  style={{ flexShrink: 0, marginTop: "3px" }}
                >
                  <path
                    d="M3 9l4 4 8-8"
                    stroke="var(--color-success)"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span style={{ fontSize: "0.9375rem" }}>{item}</span>
              </li>
            ))}
          </ul>
          <p className="leading-relaxed mb-12" style={{ color: "var(--color-text-muted)" }}>
            We work with practices to build review velocity over time through ethical outreach — not by gaming the
            system. The goal is a review profile that accurately reflects the quality of care your practice provides,
            and that gives prospective patients the confidence to call.
          </p>

          <h2
            className="font-serif font-bold mb-4"
            style={{ fontFamily: "var(--font-fraunces)", fontSize: "1.5rem", color: "var(--color-text)" }}
          >
            When to Consider Reputation Management?
          </h2>
          <p className="leading-relaxed" style={{ color: "var(--color-text-muted)" }}>
            If your practice&rsquo;s average rating is below 4.0 stars on Google, your review volume is significantly
            lower than competing practices, or you have critical reviews that have gone without a
            professional response, reputation management may help stabilize your online presence. This is particularly
            relevant for practices competing in high-density corridors like Palm Beach Lakes Boulevard or the medical
            office cluster near Palm Beach International Airport, where prospective patients have many visible
            alternatives within a short drive. Primara works exclusively with independent, physician-owned primary
            care practices.
          </p>
          <p className="leading-relaxed mt-4" style={{ color: "var(--color-text-muted)" }}>
            Review work looks different by practice type, so the same approach is written up for <Link prefetch={false} href="/primary-care" className="underline" style={{ color: "var(--gold)", textUnderlineOffset: "3px" }}>primary care practices</Link> and <Link prefetch={false} href="/mental-health" className="underline" style={{ color: "var(--gold)", textUnderlineOffset: "3px" }}>mental health practices</Link>, alongside our <Link prefetch={false} href="/locations/review-generation-florida" className="underline" style={{ color: "var(--gold)", textUnderlineOffset: "3px" }}>review generation guide for Florida practices</Link>. The same review process, run in the market where our team is based, is described on our page for <Link prefetch={false} href="/locations/review-generation-west-palm-beach" className="underline" style={{ color: "var(--gold)", textUnderlineOffset: "3px" }}>review generation in West Palm Beach</Link>.
          </p>
        </div>
      </section>

      {/* Industry stat */}
      <section className="mx-auto max-w-content px-6 lg:px-8 pb-16">
        <blockquote
          className="p-8 rounded-xl max-w-prose"
          style={{
            backgroundColor: "var(--color-card)",
            boxShadow: "0 2px 12px rgba(0,0,0,0.07)",
            borderLeft: "4px solid var(--color-gold)",
          }}
        >
          <p className="leading-relaxed" style={{ fontSize: "1.05rem", color: "var(--color-text)", fontStyle: "italic" }}>
            &ldquo;88% of consumers trust online reviews as much as a personal recommendation. For a
            primary care practice, a review profile with fewer than 10 reviews — or unanswered negative
            reviews — is a visible liability to every prospective patient who finds you on Google.&rdquo;
          </p>
          <cite
            className="block mt-4"
            style={{
              fontSize: "0.85rem",
              color: "var(--color-text-muted)",
              fontStyle: "normal",
              fontFamily: "var(--font-mono)",
            }}
          >
            — BrightLocal Consumer Review Survey, 2023
          </cite>
        </blockquote>
      </section>

      {/* Related links (contextual internal linking) */}
      <FaqSection faqs={faqs} />

      <RelatedLinks
        eyebrow="Related"
        heading="Related Services & Resources"
        items={[
          { href: "/services/google-business-profile", label: "Google Business Profile", description: "Category selection, service menus, and posting cadence — the highest-leverage lever for local visibility." },
          { href: "/blog/hipaa-compliant-google-review-responses", label: "HIPAA-Compliant Review Responses", description: "How to respond to Google reviews — including negative ones — without violating HIPAA." },
          { href: "/blog/how-many-google-reviews-does-a-medical-practice-need", label: "How Many Google Reviews Do You Need?", description: "How many reviews it actually takes to rank in a competitive Florida market." },
          { href: "/locations/review-generation-west-palm-beach", label: "Review Generation in West Palm Beach", description: "Ethical review generation for practices in our home market." },
          { href: "/locations/review-generation-florida", label: "Review Generation in Florida", description: "The same review generation system, for practices statewide." },
        ]}
      />
      <section style={{ backgroundColor: "var(--color-primary)", borderTop: "3px solid var(--ember)" }} aria-labelledby="rep-cta">
        <div className="mx-auto max-w-content px-6 lg:px-8 py-16 text-center">
          <h2
            id="rep-cta"
            className="font-serif font-bold text-white mb-6"
            style={{ fontFamily: "var(--font-fraunces)", fontSize: "clamp(1.5rem, 3vw, 2.25rem)" }}
          >
            Schedule — Call (561) 291-2681
          </h2>
          <div className="flex justify-center gap-4 flex-wrap">
            <a
              href="tel:+15612912681"
              className="inline-flex items-center gap-2 rounded-lg px-6 font-bold text-white"
              style={{ backgroundColor: "var(--ember-btn)", height: "52px", fontSize: "1rem" }}
            >
              Call (561) 291-2681
            </a>
            <Link prefetch={false}
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg border-2 border-white px-6 font-bold text-white"
              style={{ height: "52px", fontSize: "1rem" }}
            >
              Request Your Free Audit
            </Link>
          </div>
          <p className="mt-6 text-sm" style={{ color: "rgba(255,255,255,0.6)" }}>
            Part of our{" "}
            <Link prefetch={false} href="/services" className="underline hover:opacity-80 text-white">
              digital marketing services
            </Link>{" "}
            for independent primary care practices.
          </p>
        </div>
      </section>
    </main>
  );
}
