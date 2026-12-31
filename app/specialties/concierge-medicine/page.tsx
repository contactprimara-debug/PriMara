import type { Metadata } from "next";
import Link from "next/link";
import FaqSection from "@/components/FaqSection";
import RelatedLinks from "@/components/RelatedLinks";

export const metadata: Metadata = {
  title: "Marketing for Concierge Medicine Practices | Primara",
  description:
    "Primara helps independent concierge medicine practices attract the right membership patients, stand out from MDVIP and One Medical, and build a premium digital presence. Free audit. Call (561) 291-2681.",
  alternates: { canonical: "https://primara365.com/specialties/concierge-medicine" },
  robots: { index: true, follow: true },
  openGraph: {
    images: [{ url: '/opengraph-image', width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image', images: ['/opengraph-image'] },
};

const challenges = [
  {
    title: "Competing with national concierge chains",
    body: "MDVIP, One Medical, and Atria have large marketing budgets and brand recognition. An independent concierge physician has one advantage they don't — a genuinely personal relationship with every patient. That story has to be told online before a prospective member ever picks up the phone.",
  },
  {
    title: "Smaller patient panel means every lead matters",
    body: "A concierge practice keeps a much smaller panel than a volume-based primary care office, so each open membership place counts and marketing spend that brings the wrong inquiries is felt quickly.",
  },
  {
    title: "Educating prospective patients on the model",
    body: "Many prospective members have never heard of concierge medicine or don't fully understand the value proposition. Ranking for 'what is concierge medicine' and 'MDVIP alternative [city]' captures educated, high-intent searchers before they commit to a national chain.",
  },
  {
    title: "Florida's high-income markets are concentrated",
    body: "Miami, Palm Beach, Naples, Sarasota, and Tampa Bay are natural markets for concierge medicine — affluent, often retired, with strong preferences for personalized care. A practice that dominates local search in those markets captures the highest-intent audience in the state.",
  },
];

const services = [
  "GBP positioning for 'concierge medicine [city],' 'concierge doctor near me,' 'membership-based primary care,' and 'private doctor [city]'",
  "Website content that explains the concierge model, communicates premium positioning, and converts prospective members",
  "Review strategy for a smaller, more selective patient base — volume is secondary to content quality and physician response",
  "Local SEO targeting model-education searches and direct competitor terms like 'MDVIP alternative [city]'",
  "Competitor analysis comparing your online presence to both national chains and local independent concierge practices",
  "Content strategy addressing high-intent searches: membership pricing comparisons, what's included, and why independent beats corporate",
];

const prose = { fontFamily: "system-ui, sans-serif", fontSize: "0.9375rem", color: "var(--ash)", lineHeight: 1.8, marginBottom: "20px" } as const;

const faqs = [
  { q: "How do we compete with national concierge medicine chains?", a: "National chains have brand recognition but often lack the personal, single-physician relationship that’s the actual selling point of concierge medicine. We build your marketing around that difference directly — named provider, direct-access messaging, and a smaller panel — rather than trying to out-advertise a chain on generic terms." },
  { q: "With such a small patient panel, does every lead really matter that much?", a: "Yes — a concierge practice typically needs far fewer new patients per month than a volume-based practice, so a single missed or mishandled inquiry is a meaningfully larger cost. We build a lead-response process alongside the SEO work specifically because your close rate per lead matters more than lead volume." },
  { q: "Most people don’t understand the concierge model — how do you address that?", a: "Through dedicated educational content explaining what concierge medicine actually includes — same-day access, longer visits, direct physician contact — and what it costs, since prospective patients who don’t understand the model rarely convert. Clear, upfront pricing on the page reduces wasted inquiries." },
  { q: "Does it matter that we’re in a high-income Florida market?", a: "It does — concierge medicine’s target market is concentrated in specific high-income areas, so we target neighborhood- and city-level searches precisely rather than broad regional terms, which keeps your ad spend and content focused on the ZIP codes where prospective concierge patients actually live." },
  { q: "Where does marketing for concierge medical practices start?", a: "With the membership page and the physician bio, because those are what a prospective member reads before asking. Then the Google profile and call tracking, so you can tell which pages and searches lead to inquiries. Paid ads come after that, when the pages can answer the visitor." },
  { q: "Can a concierge practice website say the membership covers Medicare services?", a: "It should not. Medicare.gov states that Medicare does not cover concierge membership fees and that a doctor who accepts assignment cannot charge extra for covered services. Describe what the membership adds, and have an attorney compare the page with the agreement before publishing." },
  { q: "How long before a concierge practice sees new patient inquiries?", a: "There is no fixed number of days. Google says some changes take effect in a few hours and others take several months, and suggests waiting a few weeks before judging. Because concierge practices need a small number of high-quality patients rather than high volume, we also weight paid search more heavily than we would for a high-volume specialty, since a handful of well-targeted clicks can fill a concierge panel." },
];


export default function ConciergeMedicinePage() {
  return (
    <main style={{ background: "var(--void)", minHeight: "100vh" }} className="pt-16">
      <nav aria-label="Breadcrumb" className="mx-auto max-w-content px-6 lg:px-8 py-4">
        <ol className="flex items-center gap-2" style={{ color: "var(--color-text-muted)", fontFamily: "var(--font-mono)", fontSize: "0.8rem" }}>
          <li><Link prefetch={false} href="/" className="hover:underline">Home</Link></li>
          <li aria-hidden="true">›</li>
          <li><Link prefetch={false} href="/specialties" className="hover:underline">Specialties</Link></li>
          <li aria-hidden="true">›</li>
          <li style={{ color: "var(--color-text)" }}>Concierge Medicine</li>
        </ol>
      </nav>

      <section className="mx-auto max-w-content px-6 lg:px-8 pt-12 pb-16">
        <div style={{ fontFamily: "system-ui, sans-serif", fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--smoke)", display: "flex", alignItems: "center", gap: "16px", marginBottom: "20px" }}>
          <span style={{ display: "block", width: "32px", height: "1px", background: "var(--gold)", flexShrink: 0 }} />
          Concierge Medicine · Florida
        </div>
        <h1 style={{ fontFamily: "var(--font-display), Georgia, serif", fontStyle: "italic", fontSize: "clamp(2rem, 5vw, 3.5rem)", color: "var(--chalk)", fontWeight: 400, lineHeight: 1.05, letterSpacing: "-0.02em", marginBottom: "24px", maxWidth: "820px" }}>
          Marketing for Concierge Medicine Practices
        </h1>
        <p style={{ fontFamily: "system-ui, sans-serif", fontSize: "1.0625rem", color: "var(--ash)", lineHeight: 1.8, maxWidth: "660px", marginBottom: "32px" }}>
          Concierge and direct primary care practice sites grew 83.1% from 2018 to 2023, and Florida was among the four states
          with the most (<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12965179" target="_blank" rel="noopener" style={{ color: "var(--gold)" }}>Health Affairs, December 2025</a>). The market is growing, but so is the competition from national chains.
          Independent concierge physicians who establish a premium digital presence now will own the
          patient relationships that define long-term practice health.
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
            What makes concierge medicine marketing unique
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
            How Primara builds a premium digital presence for concierge practices
          </h2>
          <p style={{ fontFamily: "system-ui, sans-serif", fontSize: "0.9375rem", color: "var(--ash)", lineHeight: 1.75, maxWidth: "640px", marginBottom: "40px" }}>
            Concierge medicine marketing is about quality and positioning, not just search volume. We build
            your online presence to attract the members who are right for your practice and convert them
            before the national chains do.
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
        </div>
      </section>

      <section aria-labelledby="how-heading" style={{ borderTop: "1px solid var(--wire)", background: "var(--surface)" }}>
        <div className="mx-auto max-w-content px-6 lg:px-8 py-16">
          <div style={{ maxWidth: "720px" }}>
            <h2 id="how-heading" style={{ fontFamily: "var(--font-display), Georgia, serif", fontStyle: "italic", fontSize: "clamp(1.75rem, 3vw, 2.5rem)", color: "var(--chalk)", fontWeight: 400, marginBottom: "24px" }}>
              Concierge medical practice marketing, in order
            </h2>
            <p style={prose}>
              Marketing for concierge medical practices has to answer a question ordinary practice marketing does not: why pay a membership when a plan already covers a doctor. Say what a member gets in plain terms, such as how visits are booked, how the physician is reached and what is and is not included. Write only what the practice actually delivers, and keep it the same on the website, the Google profile and the enrollment papers.
            </p>
            <p style={prose}>
              Then make the physician easy to find by name and by need. That means a bio page with licensed credentials, a page that explains the membership, a page for each service and a clear way to ask for a meet-the-doctor conversation. Someone considering a membership often reads several of these before calling, so none of them should be a dead end.
            </p>
            <p style={prose}>
              Count inquiries separately from calls by current members, or the numbers will mislead you. A tracked number or a form that asks whether the person is already a member does this without collecting health details. Review the count monthly with open membership places beside it, so marketing effort rises or pauses with real capacity. The <Link prefetch={false} href="/specialties/direct-primary-care" style={{ color: "var(--gold)" }}>direct primary care page</Link> covers the related membership model.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="claims-heading" style={{ borderTop: "1px solid var(--wire)" }}>
        <div className="mx-auto max-w-content px-6 lg:px-8 py-16">
          <div style={{ maxWidth: "720px" }}>
            <h2 id="claims-heading" style={{ fontFamily: "var(--font-display), Georgia, serif", fontStyle: "italic", fontSize: "clamp(1.75rem, 3vw, 2.5rem)", color: "var(--chalk)", fontWeight: 400, marginBottom: "24px" }}>
              What to check before the membership page goes live
            </h2>
            <p style={prose}>
              Read the page the way a Medicare patient would. Medicare&rsquo;s own{" "}
              <a href="https://www.medicare.gov/coverage/concierge-care" target="_blank" rel="noopener" style={{ color: "var(--gold)" }}>concierge care page</a>{" "}
              says Medicare does not cover membership fees, and that a doctor who accepts assignment cannot charge extra for services Medicare already covers. Wording that suggests the fee buys covered visits or tests can mislead the reader and cause trouble for the practice.
            </p>
            <p style={prose}>
              So list what the membership adds in ordinary words, say plainly that it is not health insurance if that is true of your agreement, and have your attorney read the page beside the agreement itself. Then check that the Google profile and any ad use the same wording, because a prospective member may see those first.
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
          { href: "/specialties/direct-primary-care", label: "Direct Primary Care", description: "The membership-model playbook — different economics, different marketing." },
          { href: "/specialties/internal-medicine", label: "Internal Medicine", description: "Marketing built around adult chronic-disease management and long-term patient relationships." },
          { href: "/services/google-business-profile", label: "Google Business Profile", description: "Category selection, service menus, and posting cadence — the highest-leverage lever for local visibility." },
        ]}
      />
      <section style={{ borderTop: "1px solid var(--wire)", background: "var(--surface)" }}>
        <div className="mx-auto max-w-content px-6 lg:px-8 py-16">
          <h2 style={{ fontFamily: "var(--font-display), Georgia, serif", fontStyle: "italic", fontSize: "clamp(1.75rem, 3vw, 2.5rem)", color: "var(--chalk)", fontWeight: 400, marginBottom: "16px" }}>
            Find out what prospective members find when they search
          </h2>
          <p style={{ fontFamily: "system-ui, sans-serif", fontSize: "0.9375rem", color: "var(--ash)", lineHeight: 1.75, maxWidth: "560px", marginBottom: "32px" }}>
            We&rsquo;ll audit your concierge practice online, compare you to your top local competitor and
            the nearest national chain, and deliver a free custom report in 3–5 business days.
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
