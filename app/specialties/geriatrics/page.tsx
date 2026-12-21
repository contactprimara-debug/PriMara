import type { Metadata } from "next";
import Link from "next/link";
import FaqSection from "@/components/FaqSection";
import RelatedLinks from "@/components/RelatedLinks";

export const metadata: Metadata = {
  title: "Digital Marketing for Geriatric Medicine Practices | Primara",
  description:
    "Marketing for independent geriatric and senior care practices: Google Business Profile, local SEO and reviews built for families. Call (561) 291-2681.",
  alternates: { canonical: "https://primara365.com/specialties/geriatrics" },
  robots: { index: true, follow: true },
  openGraph: {
    images: [{ url: '/opengraph-image', width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image', images: ['/opengraph-image'] },
};

const challenges = [
  {
    title: "Adult children do the searching",
    body: "The searcher is often a son or daughter looking for care for an aging parent. They search 'doctor for elderly parent,' 'senior care doctor near me,' or 'Medicare primary care physician.' Marketing that ignores this dual audience misses most of the available traffic.",
  },
  {
    title: "GBP categories don't cleanly fit geriatrics",
    body: "Google Business Profile doesn't have a perfect 'geriatrician' category. Without knowing how to correctly set and layer categories, geriatric practices default to generic classifications that bury them in search results.",
  },
  {
    title: "A geriatrician shortage means low online competition",
    body: "The US was projected short ~27,000 geriatricians by 2025. Florida's ratio of geriatricians to seniors is among the worst in the country. An independent geriatric practice with strong local SEO often faces less online competition than other specialties, though it varies by city and we check your market before saying so.",
  },
  {
    title: "Trust signals matter more than volume",
    body: "Families choosing care for a vulnerable senior weigh trust signals heavily — Google rating, review content, website professionalism, and physician biography. A practice with 15 detailed reviews often beats one with 80 generic ones.",
  },
];

const services = [
  "GBP category strategy optimized for geriatric medicine, elder care, and Medicare primary care searches",
  "Local SEO targeting 'geriatric doctor [city],' 'doctor for elderly parent [city],' 'Medicare primary care physician,' and 'senior care physician near me'",
  "Review generation strategy built for family-decision contexts — messaging, timing, and response templates",
  "Website content addressing the trust signals families look for: physician credentials, care philosophy, and accessibility information",
  "Competitor analysis — what the top-ranked senior care practice in your area is doing online",
  "Content strategy for high-intent searches: Medicare annual wellness visits, memory care, polypharmacy management, and fall prevention",
];

const faqs = [
  { q: "If the patient is elderly, why optimize for their adult children?", a: "Because adult children are usually the ones searching, comparing options, and making the first call — even when the patient makes the final decision. We write page copy and review prompts with that dual audience in mind: reassuring for a patient, informative for a caregiver doing the research." },
  { q: "Why doesn’t Google have a clean category for geriatrics?", a: "Google’s business categories weren’t built with geriatric medicine in mind, so we combine the closest available categories — Geriatrician, Internist, Family Practice Physician — with a fully built-out services list naming geriatric-specific care directly, since the category alone won’t carry the specificity a caregiver is searching for." },
  { q: "Is there less competition for geriatric-specific searches?", a: "Often, yes. A documented shortage of geriatricians in many Florida markets means fewer practices are actively competing for terms like ‘geriatric doctor near me’ or ‘memory care physician [city],’ which can make ranking more realistic without the ad spend a saturated specialty would require. We check your own city before saying so." },
  { q: "What matters most to a caregiver choosing a geriatric practice?", a: "Trust signals outweigh volume. A caregiver researching care for a parent reads reviews closely, checks how long the practice has operated, and looks for language about coordination with specialists and families. We build that trust into your Google Business Profile and website copy directly, not just your review count." },
  { q: "Do you help with review generation for elderly patients who may not use smartphones?", a: "Yes — our review request system supports both QR/NFC prompts and options that route through a caregiver or family member, since many geriatric patients don’t manage their own phone. The goal is a review request that reaches whoever is actually able to leave one." },
  { q: "What do families search for when they look for a geriatric doctor?", a: "Searches such as doctor for elderly parent, senior care doctor near me and Medicare primary care physician. The wording is often the caregiver's, not the patient's, so the profile and pages use plain family language rather than clinical terms." },
];


export default function GeriatricsPage() {
  return (
    <main style={{ background: "var(--void)", minHeight: "100vh" }} className="pt-16">
      <nav aria-label="Breadcrumb" className="mx-auto max-w-content px-6 lg:px-8 py-4">
        <ol className="flex items-center gap-2" style={{ color: "var(--color-text-muted)", fontFamily: "var(--font-mono)", fontSize: "0.8rem" }}>
          <li><Link prefetch={false} href="/" className="hover:underline">Home</Link></li>
          <li aria-hidden="true">›</li>
          <li><Link prefetch={false} href="/specialties" className="hover:underline">Specialties</Link></li>
          <li aria-hidden="true">›</li>
          <li style={{ color: "var(--color-text)" }}>Geriatrics</li>
        </ol>
      </nav>

      <section className="mx-auto max-w-content px-6 lg:px-8 pt-12 pb-16">
        <div style={{ fontFamily: "system-ui, sans-serif", fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--smoke)", display: "flex", alignItems: "center", gap: "16px", marginBottom: "20px" }}>
          <span style={{ display: "block", width: "32px", height: "1px", background: "var(--gold)", flexShrink: 0 }} />
          Geriatric Medicine · Florida
        </div>
        <h1 style={{ fontFamily: "var(--font-display), Georgia, serif", fontStyle: "italic", fontSize: "clamp(2rem, 5vw, 3.5rem)", color: "var(--chalk)", fontWeight: 400, lineHeight: 1.05, letterSpacing: "-0.02em", marginBottom: "24px", maxWidth: "820px" }}>
          Digital Marketing for Geriatric Medicine Practices
        </h1>
        <p style={{ fontFamily: "system-ui, sans-serif", fontSize: "1.0625rem", color: "var(--ash)", lineHeight: 1.8, maxWidth: "660px", marginBottom: "32px" }}>
          Marketing a geriatric practice means reaching the adult son or daughter who searches for a parent&rsquo;s doctor,
          and showing them a complete Google Business Profile, a clear website and reviews that read like real families.
          Florida has a large older population and the searches are often less crowded than in other specialties.
          Primara builds that presence, and cannot promise a position or a patient count.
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
            The geriatric medicine marketing landscape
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
            How Primara helps geriatric practices reach families online
          </h2>
          <p style={{ fontFamily: "system-ui, sans-serif", fontSize: "0.9375rem", color: "var(--ash)", lineHeight: 1.75, maxWidth: "640px", marginBottom: "40px" }}>
            We audit your current online presence, identify exactly why adult children searching for senior care
            are landing on someone else, and build the strategy to change that — starting with the fastest available win.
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
              <strong style={{ color: "var(--chalk)" }}>Over 20% of Florida residents are 65+</strong> — the highest share of any large state.
              The geriatrician shortage is severe. A well-optimized independent geriatric practice
              often finds less online competition than other specialties.
            </p>
            <cite style={{ fontFamily: "var(--font-mono, 'Courier New', monospace)", fontSize: "9px", letterSpacing: "0.06em", color: "var(--smoke)", lineHeight: 1.4, fontStyle: "normal", display: "block" }}>
              — U.S. Census Bureau, 2022 American Community Survey
            </cite>
          </div>
        </div>
      </section>

      <section aria-labelledby="geri-steps" style={{ borderTop: "1px solid var(--wire)", background: "var(--surface)" }}>
        <div className="mx-auto max-w-content px-6 lg:px-8 py-16">
          <h2 id="geri-steps" style={{ fontFamily: "var(--font-display), Georgia, serif", fontStyle: "italic", fontSize: "clamp(1.75rem, 3vw, 2.5rem)", color: "var(--chalk)", fontWeight: 400, marginBottom: "24px" }}>
            What we do, what you get, and what we cannot do
          </h2>
          <ol style={{ fontFamily: "system-ui, sans-serif", fontSize: "0.9375rem", color: "var(--ash)", lineHeight: 1.75, maxWidth: "700px", margin: "0 0 28px", paddingLeft: "1.2rem", display: "grid", gap: "10px" }}>
            <li>We record where the practice shows today for searches a family would type, and what the Business Profile says about hours, address and services.</li>
            <li>We set the Business Profile categories and services list, then match the website to it.</li>
            <li>We write website pages for what families ask: how to find a doctor for a parent, what a Medicare wellness visit is, and how the office works with specialists and caregivers.</li>
            <li>We set up a review request that can go to the patient or to a family member, and a reply routine for the reviews that come in.</li>
            <li>Each month the owner receives the ranking changes, Search Console numbers and the calls and form requests, with a plain list of the work.</li>
          </ol>
          <p style={{ fontFamily: "system-ui, sans-serif", fontSize: "0.9375rem", color: "var(--ash)", lineHeight: 1.75, maxWidth: "700px", margin: "0 0 16px" }}>
            The same approach, with different search patterns, is described for <Link prefetch={false} href="/specialties/internal-medicine" style={{ color: "var(--gold)" }}>internal medicine practices</Link>, which share many adult patients with a geriatric office.
          </p>
          <p style={{ fontFamily: "system-ui, sans-serif", fontSize: "0.9375rem", color: "var(--ash)", lineHeight: 1.75, maxWidth: "700px", margin: 0 }}>
            The limits are plain. We do not write clinical claims or outcome promises, we do not use patient stories, and we cannot guarantee a ranking or a number of new patients. Reviews come only from people who choose to write them, and every patient is asked the same way, whatever their experience was.
          </p>
        </div>
      </section>

      <FaqSection faqs={faqs} />

      {/* Related links (contextual internal linking) */}
      <RelatedLinks
        eyebrow="Related"
        heading="Related Specialties & Resources"
        items={[
          { href: "/specialties/internal-medicine", label: "Internal Medicine", description: "Marketing built around adult chronic-disease management and long-term patient relationships." },
          { href: "/specialties/direct-primary-care", label: "Direct Primary Care", description: "The membership-model playbook — different economics, different marketing." },
          { href: "/services/online-reputation-management", label: "Online Reputation Management", description: "Review generation and response systems that outpace corporate competitors." },
        ]}
      />
      <section style={{ borderTop: "1px solid var(--wire)", background: "var(--surface)" }}>
        <div className="mx-auto max-w-content px-6 lg:px-8 py-16">
          <h2 style={{ fontFamily: "var(--font-display), Georgia, serif", fontStyle: "italic", fontSize: "clamp(1.75rem, 3vw, 2.5rem)", color: "var(--chalk)", fontWeight: 400, marginBottom: "16px" }}>
            See what families find when they search for you
          </h2>
          <p style={{ fontFamily: "system-ui, sans-serif", fontSize: "0.9375rem", color: "var(--ash)", lineHeight: 1.75, maxWidth: "560px", marginBottom: "32px" }}>
            Free audit using your real numbers and your named local competitor — delivered in 3–5 business days.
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
