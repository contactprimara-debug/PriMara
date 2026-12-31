import type { Metadata } from "next";
import Link from "next/link";
import FaqSection from "@/components/FaqSection";
import { toJsonLd } from "@/lib/schema";
import RelatedLinks from "@/components/RelatedLinks";

export const metadata: Metadata = {
  title: "Physician Reputation Management for Doctors and Practices",
  description:
    "Physician reputation management for doctors: fair review requests, replies that protect patient privacy and listing cleanup. Call (561) 291-2681.",
  alternates: { canonical: "https://primara365.com/services/online-reputation-management" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Physician Reputation Management for Doctors and Practices",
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
  { q: "What is physician reputation management?", a: "It is the ongoing work of keeping what patients read about a doctor accurate and answered: reviews, the Google Business Profile, directory listings and the bio. It includes asking for reviews fairly, replying without breaching privacy and fixing wrong details. It does not include writing reviews or hiding honest criticism." },
  { q: "How do you ask for more reviews without breaking Google’s rules?", a: "Every patient gets the same request at checkout, by NFC tap card or QR code. There is no reward, no screening question, and nobody is skipped because they seem unhappy. Google’s review policy bars incentives and bars asking only for positive reviews." },
  { q: "Do you respond to reviews on our behalf?", a: "Yes, to positive and negative reviews, usually within a few business days, in a voice that matches your practice. Replies never say whether someone was a patient and never mention a visit, a condition or a treatment. Anything personal moves to a phone call with the office." },
  { q: "Can a bad or fake review be removed?", a: "Sometimes. We can report a review that breaks Google’s policies, such as spam, a conflict of interest or someone’s private information. Google decides, and says evaluation typically takes several days. An honest review you disagree with usually stays, so we answer it instead. We never pay for removal." },
  { q: "How fast can a low star rating improve?", a: "No rating or timeline can be promised, because it depends on how many reviews you already have and what patients write. A steady, fair request process adds recent reviews, and each month you see the rating and the new review count so you can judge the change yourself." },
  { q: "Is practice reputation management different from doctor reputation management?", a: "They overlap. The office usually has the Google Business Profile, while each physician may also have profiles on Healthgrades, Zocdoc or WebMD. We check both, so a provider who joined or left, or an old address, does not send patients the wrong way." },
  { q: "What is medical reputation management?", a: "It is reputation management applied to a healthcare practice: the same work of reviews, listings and bios, done under privacy rules that other businesses do not face. A restaurant can discuss a visit in its reply. A medical practice should not confirm that there was one." },
  { q: "Can a practice offer something in return for a review?", a: "No. Google's review policy does not allow payment, discounts, free services or gifts in exchange for posting, changing or removing a review. The FTC rule also bars incentives that depend on the review saying something positive or negative." },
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
          style={{ color: "var(--ash)", fontFamily: "var(--font-mono)", fontSize: "0.8rem" }}
        >
          <li><Link prefetch={false} href="/" className="hover:underline">Home</Link></li>
          <li aria-hidden="true">›</li>
          <li><Link prefetch={false} href="/services" className="hover:underline">Services</Link></li>
          <li aria-hidden="true">›</li>
          <li aria-current="page" style={{ color: "var(--color-text)" }}>Reputation Management</li>
        </ol>
      </nav>

      {/* Hero */}
      <section className="mx-auto max-w-content px-6 lg:px-8 pt-4 sm:pt-8 pb-12" aria-labelledby="rep-h1">
        <div
          className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-white mb-6"
          style={{ backgroundColor: "#1f7a4d", fontFamily: "var(--font-mono)", fontSize: "0.8rem" }}
        >
          ✓ Now Accepting New Clients
        </div>
        <h1
          id="rep-h1"
          className="font-serif font-bold text-balance"
          style={{ fontFamily: "var(--font-fraunces)", fontSize: "clamp(2rem, 5vw, 3.5rem)", color: "var(--color-text)" }}
        >
          Physician reputation management for doctors and medical practices
        </h1>
        <div className="mt-6 flex gap-4 flex-wrap">
          <a
            href="tel:+15612912681"
            className="inline-flex items-center gap-2 rounded-lg px-6 font-bold text-white"
            style={{ backgroundColor: "var(--ember-btn)", height: "48px", fontSize: "1rem" }}
          >
            Call (561) 291-2681
          </a>
          <Link prefetch={false}
            href="/book-a-call"
            className="inline-flex items-center gap-2 rounded-lg border-2 px-6 font-bold"
            style={{ borderColor: "var(--ember)", color: "var(--ember)", height: "48px", fontSize: "1rem" }}
          >
            Book a Strategy Call
          </Link>
          <Link prefetch={false}
            href="/the-audit"
            className="inline-flex items-center gap-2 rounded-lg border-2 px-6 font-bold"
            style={{ borderColor: "var(--ember)", color: "var(--ember)", height: "48px", fontSize: "1rem" }}
          >
            Request a Free Audit
          </Link>
        </div>
        <p
          className="mt-6"
          style={{ color: "var(--ash)", fontFamily: "var(--font-mono)", fontSize: "0.875rem" }}
        >
          Liam Costello &amp; Gio LaRoche, Co-Founders · Primara
        </p>
      </section>

      {/* Content */}
      <section className="mx-auto max-w-content px-6 lg:px-8 pb-16">
        <div className="max-w-prose">
          <h2
            className="font-serif font-bold mb-4"
            style={{ fontFamily: "var(--font-fraunces)", fontSize: "1.5rem", color: "var(--color-text)", animation: "none" }}
          >
            What is physician reputation management?
          </h2>
          <p className="leading-relaxed mb-4" style={{ color: "var(--ash)", animation: "none" }}>
            Physician reputation management is the ongoing work of keeping a doctor&rsquo;s public record accurate and answered: reviews, Google Business Profile, directory listings and bio. It means asking every patient for a review the same way, replying without revealing who was a patient, and correcting wrong details before patients see them.
          </p>
          <p className="leading-relaxed mb-12" style={{ color: "var(--ash)", animation: "none" }}>
            Patients searching for a new doctor often read reviews before they call, and a practice with few, old or unanswered reviews may lose them to an office with a more current profile, even when the care is comparable.
          </p>
          <h2
            className="font-serif font-bold mb-4"
            style={{ fontFamily: "var(--font-fraunces)", fontSize: "1.5rem", color: "var(--color-text)" }}
          >
            What patients see before they call
          </h2>
          <ul className="list-disc pl-5 space-y-2 leading-relaxed mb-4" style={{ color: "var(--ash)" }}>
            <li>The Google Business Profile: hours, phone number, rating, recent reviews and the practice&rsquo;s replies.</li>
            <li>Directory pages for each provider, such as Healthgrades, Zocdoc, WebMD and Yelp.</li>
            <li>The practice website and provider bios, which should agree with every listing.</li>
          </ul>
          <p className="leading-relaxed mb-12" style={{ color: "var(--ash)" }}>
            Google says that <a href="https://support.google.com/business/answer/7091" rel="noopener noreferrer" className="underline" style={{ color: "var(--gold)", textUnderlineOffset: "3px" }}>more reviews and positive ratings can help local ranking</a>, and also that there is no way to request or pay for a better one.
          </p>
          <h2
            className="font-serif font-bold mb-4"
            style={{ fontFamily: "var(--font-fraunces)", fontSize: "1.5rem", color: "var(--color-text)" }}
          >
            How physician reputation management works
          </h2>
          <ol className="list-decimal pl-5 space-y-2 leading-relaxed mb-12" style={{ color: "var(--ash)" }}>
            <li>We search each provider and the practice name and record ratings, review counts, unanswered reviews and wrong details.</li>
            <li>We claim or correct the listings and flag duplicates.</li>
            <li>We set up one review request that every patient receives, with cards or a QR code for the front desk.</li>
            <li>We reply to reviews using wording that protects patient privacy, and pass real complaints to the person in your office who can act on them.</li>
            <li>We report on new reviews, rating and listing problems each month.</li>
          </ol>
          <h2
            className="font-serif font-bold mb-4"
            style={{ fontFamily: "var(--font-fraunces)", fontSize: "1.5rem", color: "var(--color-text)" }}
          >
            What your practice gets
          </h2>
          <p className="leading-relaxed mb-4" style={{ color: "var(--ash)" }}>
            A written audit of every profile, review request materials for the front desk, replies to reviews, a record of any review reported to Google and its outcome, and a monthly summary. The work includes:
          </p>
          <ul className="mb-6 space-y-3" style={{ color: "var(--ash)" }}>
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
          <p className="leading-relaxed mb-12" style={{ color: "var(--ash)" }}>
            The goal is a review profile that accurately reflects the care your practice provides, and that gives prospective patients the confidence to call.
          </p>
          <h2
            className="font-serif font-bold mb-4"
            style={{ fontFamily: "var(--font-fraunces)", fontSize: "1.5rem", color: "var(--color-text)" }}
          >
            What we will not do
          </h2>
          <p className="leading-relaxed mb-12" style={{ color: "var(--ash)" }}>
            We do not screen out unhappy patients, offer anything for a review, write reviews or promise to remove one. <a href="https://support.google.com/contributionpolicy/answer/7400114" rel="noopener noreferrer" className="underline" style={{ color: "var(--gold)", textUnderlineOffset: "3px" }}>Google&rsquo;s review policy</a> bars incentives and selectively asking for positive reviews, and reviews gathered that way can be removed.
          </p>
          <h2
            className="font-serif font-bold mb-4"
            style={{ fontFamily: "var(--font-fraunces)", fontSize: "1.5rem", color: "var(--color-text)" }}
          >
            Online reputation management for doctors: what the rules say
          </h2>
          <p className="leading-relaxed mb-4" style={{ color: "var(--ash)" }}>
            Two sets of rules shape medical reputation management. The first is federal: the <a href="https://www.ecfr.gov/current/title-16/chapter-I/subchapter-D/part-465" rel="noopener noreferrer" className="underline" style={{ color: "var(--gold)", textUnderlineOffset: "3px" }}>FTC rule on consumer reviews and testimonials</a> bars incentives that depend on a review being positive or negative, requires clear disclosure on reviews written by a business&rsquo;s own officers or managers, and bars using groundless legal threats or intimidation to suppress a review.
          </p>
          <p className="leading-relaxed mb-4" style={{ color: "var(--ash)" }}>
            The second is Google&rsquo;s own policy, which is stricter on one point that front desks often miss: a practice should not require or pressure people to write a review while they are still on the premises. A card with a link to use later is a safer habit than standing beside someone while they type.
          </p>
          <p className="leading-relaxed mb-12" style={{ color: "var(--ash)" }}>
            Patient privacy sits on top of both. A reply should not confirm that the reviewer was ever seen, even when the review says so itself.
          </p>
          <h2
            className="font-serif font-bold mb-4"
            style={{ fontFamily: "var(--font-fraunces)", fontSize: "1.5rem", color: "var(--color-text)" }}
          >
            When to consider reputation management
          </h2>
          <p className="leading-relaxed " style={{ color: "var(--ash)" }}>
            It is worth doing when your reviews are old, few or unanswered, when a listing shows the wrong hours or phone number, when a provider who left is still listed, or when competing practices have a much fuller profile than yours.
          </p>
          <p className="leading-relaxed mt-4" style={{ color: "var(--ash)" }}>
            Review work looks different by practice type, so the same approach is written up for <Link prefetch={false} href="/primary-care" className="underline" style={{ color: "var(--gold)", textUnderlineOffset: "3px" }}>primary care practices</Link> and <Link prefetch={false} href="/mental-health" className="underline" style={{ color: "var(--gold)", textUnderlineOffset: "3px" }}>mental health practices</Link>, alongside our <Link prefetch={false} href="/locations/review-generation-florida" className="underline" style={{ color: "var(--gold)", textUnderlineOffset: "3px" }}>review generation guide for Florida practices</Link>. The same review process, run in the market where our team is based, is described on our page for <Link prefetch={false} href="/locations/review-generation-west-palm-beach" className="underline" style={{ color: "var(--gold)", textUnderlineOffset: "3px" }}>review generation in West Palm Beach</Link>.
          </p>
        </div>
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
            Talk with us about your reviews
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
            for independent medical practices.
          </p>
        </div>
      </section>
    </main>
  );
}
