import type { Metadata } from "next";
import Link from "next/link";
import FaqSection from "@/components/FaqSection";
import RelatedLinks from "@/components/RelatedLinks";

export const metadata: Metadata = {
  title: "Marketing for Direct Primary Care (DPC) Practices | Primara",
  description:
    "Primara helps independent Direct Primary Care practices rank online, explain the DPC model to new patients, and attract the self-employed and uninsured who are actively searching. Free audit. Call (561) 291-2681.",
  alternates: { canonical: "https://primara365.com/specialties/direct-primary-care" },
  robots: { index: true, follow: true },
  openGraph: {
    images: [{ url: '/opengraph-image', width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image', images: ['/opengraph-image'] },
};

const challenges = [
  {
    title: "Most patients have never heard of DPC",
    body: "Direct Primary Care has grown quickly, but many people searching for care still don't know it exists. A DPC practice must rank for both model-education searches ('what is direct primary care') and traditional care searches ('primary care near me') simultaneously.",
  },
  {
    title: "Overcoming the 'no insurance' misconception",
    body: "Patients often assume 'no insurance billing' means expensive or inaccessible. The opposite is true — but that message has to be clear, prominent, and convincing before a prospective patient ever reads past the headline.",
  },
  {
    title: "Florida's self-employed patients are a natural audience",
    body: "Self-employed people and small business owners often choose and pay for their own coverage. A page that explains plainly what a DPC membership includes, and what it does not, speaks to the decision they are already making.",
  },
  {
    title: "Competing with traditional insurance-based practices",
    body: "A patient searching 'primary care near me' sees traditional practices first by default. A DPC practice needs strong local SEO, a clear value proposition, and targeted content to interrupt that search and explain why the flat-fee model is better for them.",
  },
];

const services = [
  "GBP optimization targeting 'direct primary care [city],' 'DPC doctor near me,' 'primary care no insurance [city],' and 'flat fee doctor'",
  "Website content that educates patients on the DPC model, addresses the cost misconception, and converts skeptics to members",
  "Local SEO strategy ranking for both model-specific searches and traditional 'primary care [city]' keywords",
  "Review generation calibrated for a membership model — patient loyalty stories and long-term relationship emphasis",
  "Competitor analysis comparing your DPC practice to both traditional primary care and other DPC practices in your market",
  "Content strategy for high-intent searches: self-employed healthcare options, uninsured primary care, and healthcare cost comparisons",
];

const faqs = [
  { q: "Most people have never heard of DPC — how do you market something unfamiliar?", a: "With dedicated educational content that explains the model plainly — flat monthly fee, no insurance billing, direct physician access — before asking for the call. A prospective DPC patient almost always needs to understand what they’re buying before they’ll book, so we build that explanation into the page itself." },
  { q: "How do you overcome the ‘this must not take insurance’ hesitation?", a: "By addressing it directly and early in the page copy, rather than avoiding it. DPC not billing insurance is a feature we explain clearly — many patients still keep a high-deductible plan for emergencies — because a prospect left to guess usually assumes the worst and leaves." },
  { q: "Is Florida’s self-employed population actually a real market for DPC?", a: "It is a sensible audience to write for, because self-employed people pick their own coverage. How large it is near you is something to check in your own search data and calls, and we target it with terms like ‘direct primary care for self-employed [city].’" },
  { q: "How do we compete with traditional insurance-based practices online?", a: "By not competing on the same terms. Traditional practices rank for volume-based, insurance-focused searches; we instead target people already searching for membership medicine, flat-fee healthcare, or an alternative to insurance-based care — a smaller but far more qualified audience for a DPC practice." },
  { q: "Do you help explain pricing on the website?", a: "Yes — and we recommend it. DPC prospects respond better to clear, upfront membership pricing than to a ‘contact us for pricing’ page, since ambiguity about cost is one of the biggest reasons an interested visitor never calls a direct primary care practice." },
  { q: "What is DPC marketing?", a: "It is the marketing of a direct primary care practice: explaining the membership in plain words and getting that explanation in front of people nearby who are looking for a doctor. It covers the Google profile, the website, reviews and tracking, and it cannot lean on an insurer directory to bring patients in." },
];


const h2s = { fontFamily: "var(--font-display), Georgia, serif", fontStyle: "italic", fontSize: "clamp(1.75rem, 3vw, 2.5rem)", color: "var(--chalk)", fontWeight: 400, marginBottom: "24px" } as const;
const h3s = { fontFamily: "system-ui, sans-serif", fontWeight: 700, fontSize: "1rem", color: "var(--chalk)", margin: "24px 0 12px" } as const;
const prose = { fontFamily: "system-ui, sans-serif", fontSize: "0.9375rem", color: "var(--ash)", lineHeight: 1.75, margin: "0 0 16px" } as const;

export default function DirectPrimaryCarePage() {
  return (
    <main style={{ background: "var(--void)", minHeight: "100vh" }} className="pt-16">
      <nav aria-label="Breadcrumb" className="mx-auto max-w-content px-6 lg:px-8 py-4">
        <ol className="flex items-center gap-2" style={{ color: "var(--color-text-muted)", fontFamily: "var(--font-mono)", fontSize: "0.8rem" }}>
          <li><Link prefetch={false} href="/" className="hover:underline">Home</Link></li>
          <li aria-hidden="true">›</li>
          <li><Link prefetch={false} href="/specialties" className="hover:underline">Specialties</Link></li>
          <li aria-hidden="true">›</li>
          <li style={{ color: "var(--color-text)" }}>Direct Primary Care</li>
        </ol>
      </nav>

      <section className="mx-auto max-w-content px-6 lg:px-8 pt-12 pb-16">
        <div style={{ fontFamily: "system-ui, sans-serif", fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--smoke)", display: "flex", alignItems: "center", gap: "16px", marginBottom: "20px" }}>
          <span style={{ display: "block", width: "32px", height: "1px", background: "var(--gold)", flexShrink: 0 }} />
          Direct Primary Care · Florida
        </div>
        <h1 style={{ fontFamily: "var(--font-display), Georgia, serif", fontStyle: "italic", fontSize: "clamp(2rem, 5vw, 3.5rem)", color: "var(--chalk)", fontWeight: 400, lineHeight: 1.05, letterSpacing: "-0.02em", marginBottom: "24px", maxWidth: "820px" }}>
          Marketing for Direct Primary Care Practices
        </h1>
        <p style={{ fontFamily: "system-ui, sans-serif", fontSize: "1.0625rem", color: "var(--ash)", lineHeight: 1.8, maxWidth: "660px", marginBottom: "32px" }}>
          Concierge and direct primary care practice sites grew from 1,658 in 2018 to 3,036 in 2023, according to a study in
          Health Affairs. Many patients still don&rsquo;t know what the model is. Primara helps DPC
          practices show up for both education-driven searches and traditional care searches,
          so the right patients find you before they default to an insurance-based practice.
        </p>
        <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
          <a href="tel:+15612912681" style={{ display: "inline-flex", alignItems: "center", background: "var(--ember-btn)", color: "#fff", fontFamily: "system-ui, sans-serif", fontWeight: 700, fontSize: "13px", letterSpacing: "0.08em", textTransform: "uppercase", padding: "14px 28px", borderRadius: "3px", textDecoration: "none" }}>
            Call (561) 291-2681
          </a>
          <Link prefetch={false} href="/the-audit" style={{ display: "inline-flex", alignItems: "center", border: "1px solid var(--wire)", color: "var(--chalk)", fontFamily: "system-ui, sans-serif", fontWeight: 600, fontSize: "13px", letterSpacing: "0.08em", textTransform: "uppercase", padding: "14px 28px", borderRadius: "3px", textDecoration: "none" }}>
            Get a Free Practice Audit
          </Link>
        </div>
      </section>

      <section aria-labelledby="challenges-heading" style={{ borderTop: "1px solid var(--wire)", background: "var(--surface)" }}>
        <div className="mx-auto max-w-content px-6 lg:px-8 py-16">
          <h2 id="challenges-heading" style={{ fontFamily: "var(--font-display), Georgia, serif", fontStyle: "italic", fontSize: "clamp(1.75rem, 3vw, 2.5rem)", color: "var(--chalk)", fontWeight: 400, marginBottom: "48px" }}>
            Why DPC practices face a unique marketing challenge
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(280px, 100%), 1fr))", gap: "clamp(24px, 3vw, 40px)" }}>
            {challenges.map(({ title, body }) => (
              <div key={title} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                <div style={{ width: "24px", height: "2px", background: "var(--ember-btn)" }} />
                <h3 style={{ fontFamily: "system-ui, sans-serif", fontWeight: 700, fontSize: "0.9375rem", color: "var(--chalk)", margin: 0 }}>{title}</h3>
                <p style={{ fontFamily: "system-ui, sans-serif", fontSize: "0.9rem", color: "var(--ash)", lineHeight: 1.75, margin: 0 }}>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="services-heading" style={{ borderTop: "1px solid var(--wire)" }}>
        <div className="mx-auto max-w-content px-6 lg:px-8 py-16">
          <h2 id="services-heading" style={{ fontFamily: "var(--font-display), Georgia, serif", fontStyle: "italic", fontSize: "clamp(1.75rem, 3vw, 2.5rem)", color: "var(--chalk)", fontWeight: 400, marginBottom: "12px" }}>
            How Primara helps DPC practices grow their membership
          </h2>
          <p style={{ fontFamily: "system-ui, sans-serif", fontSize: "0.9375rem", color: "var(--ash)", lineHeight: 1.75, maxWidth: "640px", marginBottom: "40px" }}>
            We audit where your DPC practice currently stands online, compare you to the top-ranking
            practice in your market, and build a strategy that makes your model visible — to the patients
            most likely to value it.
          </p>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "16px" }}>
            {services.map((item) => (
              <li key={item} style={{ display: "flex", alignItems: "flex-start", gap: "14px" }}>
                <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true" style={{ flexShrink: 0, marginTop: "3px" }}>
                  <path d="M4 10l4 4 8-8" stroke="var(--color-success)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span style={{ fontFamily: "system-ui, sans-serif", fontSize: "0.9375rem", color: "var(--ash)", lineHeight: 1.7 }}>{item}</span>
              </li>
            ))}
          </ul>
          <div style={{ marginTop: "40px", padding: "24px 28px", background: "var(--surface-2)", borderLeft: "3px solid var(--gold)" }}>
            <p style={{ fontFamily: "system-ui, sans-serif", fontSize: "0.9rem", color: "var(--ash)", lineHeight: 1.75, margin: "0 0 12px" }}>
              <strong style={{ color: "var(--chalk)" }}>Concierge and direct primary care practice sites grew 83.1% from 2018 to 2023.</strong>{" "}
              The practices that own local search now will own the market as awareness of the model grows.
              Primara builds that foundation for independent DPC practices.
            </p>
            <cite style={{ fontFamily: "var(--font-mono, 'Courier New', monospace)", fontSize: "9px", letterSpacing: "0.06em", color: "var(--smoke)", lineHeight: 1.4, fontStyle: "normal", display: "block" }}>
              — <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12965179" target="_blank" rel="noopener" style={{ color: "inherit", textDecoration: "underline" }}>Zhu et al., Health Affairs, December 2025</a>
            </cite>
          </div>
        </div>
      </section>

      <section aria-labelledby="dpc-mkt-heading" style={{ borderTop: "1px solid var(--wire)", background: "var(--surface)" }}>
        <div className="mx-auto max-w-content px-6 lg:px-8 py-16">
          <div style={{ maxWidth: "720px" }}>
            <h2 id="dpc-mkt-heading" style={h2s}>DPC marketing: how it differs from other primary care marketing</h2>
            <p style={prose}>
              Most primary care marketing leans on two things: being listed with an insurer and being found nearby. A direct primary care practice gets little from the first, so DPC marketing has to do more of the explaining itself. The page a searcher lands on should answer what the monthly fee includes, what it leaves out, how to reach the doctor and how to join.
            </p>
            <p style={prose}>
              Work in this order. Fix the Google profile so the name, address, phone and category are right. Publish a membership page and a plain comparison with insurance-based care. Add a bio page for each clinician. Then ask every member for a review in the same way, and count calls and join requests by the page or listing they came from.
            </p>
            <h3 style={h3s}>Wording to check for a Florida practice</h3>
            <p style={prose}>
              Florida&rsquo;s{" "}
              <a href="https://www.flsenate.gov/Laws/Statutes/2026/624.27" target="_blank" rel="noopener" style={{ color: "var(--gold)" }}>direct health care agreement statute, section 624.27</a>,{" "}
              says such an agreement is not insurance, and requires the signed agreement to state that it is not health insurance. The website should never say anything that reads the other way. Have your attorney compare the membership page with the agreement.
            </p>
            <h3 style={h3s}>Health savings accounts since 2026</h3>
            <p style={prose}>
              The{" "}
              <a href="https://www.irs.gov/newsroom/treasury-irs-provide-guidance-on-new-tax-benefits-for-health-savings-account-participants-under-the-one-big-beautiful-bill" target="_blank" rel="noopener" style={{ color: "var(--gold)" }}>IRS says</a>{" "}
              that from January 1, 2026, an otherwise eligible person enrolled in certain direct primary care arrangements may contribute to a health savings account and use it to pay the periodic fee. The conditions matter, so say that some patients may qualify and point them to their tax adviser rather than promising it.
            </p>
          </div>
        </div>
      </section>

      <FaqSection faqs={faqs} />

      {/* Related links (contextual internal linking) */}
      <RelatedLinks
        eyebrow="Related"
        heading="Related Specialties & Resources"
        items={[
          { href: "/specialties/concierge-medicine", label: "Concierge Medicine", description: "Marketing for concierge/boutique practices targeting a smaller, higher-value patient base." },
          { href: "/specialties/family-medicine", label: "Family Medicine", description: "Broad-scope primary care marketing — the strategy for family physicians." },
          { href: "/services/seo", label: "SEO", description: "The full SEO service — technical, on-page, and content — behind every specialty page like this one." },
        ]}
      />
      <section style={{ borderTop: "1px solid var(--wire)", background: "var(--surface)" }}>
        <div className="mx-auto max-w-content px-6 lg:px-8 py-16">
          <h2 style={{ fontFamily: "var(--font-display), Georgia, serif", fontStyle: "italic", fontSize: "clamp(1.75rem, 3vw, 2.5rem)", color: "var(--chalk)", fontWeight: 400, marginBottom: "16px" }}>
            See where your DPC practice stands online
          </h2>
          <p style={{ fontFamily: "system-ui, sans-serif", fontSize: "0.9375rem", color: "var(--ash)", lineHeight: 1.75, maxWidth: "560px", marginBottom: "32px" }}>
            Free audit, custom-built for your DPC practice. We&rsquo;ll show you exactly what patients find
            when they search for the care you offer — and what to fix first.
          </p>
          <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
            <Link prefetch={false} href="/the-audit" style={{ display: "inline-flex", alignItems: "center", background: "var(--ember-btn)", color: "#fff", fontFamily: "system-ui, sans-serif", fontWeight: 700, fontSize: "13px", letterSpacing: "0.08em", textTransform: "uppercase", padding: "14px 28px", borderRadius: "3px", textDecoration: "none" }}>
              Request Free Audit
            </Link>
            <Link prefetch={false} href="/specialties" style={{ display: "inline-flex", alignItems: "center", border: "1px solid var(--wire)", color: "var(--chalk)", fontFamily: "system-ui, sans-serif", fontSize: "13px", letterSpacing: "0.08em", textTransform: "uppercase", padding: "14px 28px", borderRadius: "3px", textDecoration: "none" }}>
              All Specialties
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
