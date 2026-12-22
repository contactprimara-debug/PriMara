import type { Metadata } from "next";
import Link from "next/link";
import FaqSection from "@/components/FaqSection";
import { toJsonLd } from "@/lib/schema";
import ServicePageAnimation from "@/components/ServicePageAnimation";
import PullQuote from "@/components/PullQuote";
import RelatedLinks from "@/components/RelatedLinks";

export const metadata: Metadata = {
  title: "Digital Marketing for Independent Doctors | Primara",
  description:
    "Primara helps independent medical practices compete online — local SEO, GBP, reputation, and patient acquisition ads. Call (561) 291-2681.",
  alternates: {
    canonical:
      "https://primara365.com/services/digital-marketing-for-independent-medical-practices",
  },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Digital Marketing for Independent Doctors | Primara",
    description:
      "Primara helps independent medical practices compete online. Call (561) 291-2681.",
    type: "website",
    url: "https://primara365.com/services/digital-marketing-for-independent-medical-practices",
    images: [{ url: '/opengraph-image', width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image', images: ['/opengraph-image'] },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://primara365.com" },
    {
      "@type": "ListItem",
      position: 2,
      name: "Digital Marketing for Independent Medical Practices",
      item: "https://primara365.com/services/digital-marketing-for-independent-medical-practices",
    },
  ],
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Digital Marketing for Independent Medical Practices",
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
    "Comprehensive digital marketing for independent physician-owned medical practices — local SEO, Google Business Profile management, reputation strategy, and patient acquisition advertising.",
};

const faqs = [
  { q: "Where should an independent practice start if it’s doing no digital marketing at all?", a: "Google Business Profile, every time. It’s free, it’s the highest-leverage asset for local search, and a complete, accurate profile is the first thing a patient sees on Google Maps, and it can start producing calls and direction requests before a website rebuild or ad campaign is even necessary. Results vary by market and we do not promise a number." },
  { q: "Do we need a new website before starting SEO or ads?", a: "Not always. We can optimize an existing site and run ads to it while a rebuild is planned, if needed at all. We’ll tell you honestly whether your current site is holding you back or whether the budget is better spent on GBP and local SEO first." },
  { q: "How do you decide the right mix of SEO, ads, and reputation work for our practice?", a: "It starts with a free audit of your current Google Business Profile, website, and review profile, benchmarked against your named local competitor. The gaps we find there — not a generic package — determine whether SEO, paid ads, or reputation work gets prioritized first." },
  { q: "We’re a small practice with one provider — is full digital marketing overkill?", a: "No — a single-provider practice often benefits most, since even a small increase in new patient volume has an outsized effect on schedule and revenue relative to a large multi-provider group. We scale the engagement to your size and budget rather than applying one package to every practice." },
  { q: "How is Primara different from a generic marketing agency?", a: "We work exclusively with independent primary care and mental health practices — no hospital systems, no unrelated industries. That focus means the strategy, keyword research, and compliance awareness (HIPAA-safe tracking, no outcome promises) are built specifically for how medical practices actually get found and chosen." },
  { q: "What does a practice owner need to do each month?", a: "Confirm any change in hours, providers or accepted insurance, and read the report. The rest of the routine, from profile updates to page fixes, is ours. Reports name what changed so you can check it against your own office." },
];


export default function DigitalMarketingPage() {
  return (
    <main style={{ backgroundColor: "var(--void)" }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(serviceSchema) }}
      />

      {/* ── Breadcrumb ────────────────────────────────────────────────────── */}
      <nav
        aria-label="Breadcrumb"
        style={{ padding: "76px clamp(24px, 8vw, 120px) 0" }}
      >
        <ol
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            flexWrap: "wrap",
            listStyle: "none",
            margin: 0,
            padding: 0,
            fontFamily: "system-ui, sans-serif",
            fontSize: "10px",
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "var(--smoke)",
          }}
        >
          <li>
            <Link prefetch={false} href="/" className="breadcrumb-link">
              Home
            </Link>
          </li>
          <li aria-hidden="true" style={{ color: "var(--wire)", fontSize: "12px" }}>
            /
          </li>
          <li aria-current="page" style={{ color: "var(--ash)" }}>
            Digital Marketing
          </li>
        </ol>
      </nav>

      {/* ── Hero — 70vh atmospheric ───────────────────────────────────────── */}
      <section
        aria-labelledby="dm-h1"
        style={{
          position: "relative",
          minHeight: "70vh",
          display: "flex",
          alignItems: "center",
          overflow: "hidden",
          padding:
            "clamp(48px, 6vw, 80px) clamp(24px, 8vw, 120px) clamp(72px, 10vw, 120px)",
        }}
      >
        {/* Atmospheric blobs */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            background: [
              "radial-gradient(ellipse 70vw 65vh at 8% 35%, rgba(27,110,110,0.14) 0%, transparent 60%)",
              "radial-gradient(ellipse 50vw 45vh at 92% 75%, rgba(197,165,114,0.08) 0%, transparent 60%)",
            ].join(", "),
          }}
        />

        {/* Content */}
        <div style={{ position: "relative", zIndex: 1, maxWidth: "900px" }}>
          {/* Eyebrow */}
          <div
            className="sp-eyebrow"
            style={{
              display: "inline-block",
              fontFamily: "system-ui, sans-serif",
              fontSize: "10px",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "var(--smoke)",
              border: "1px solid var(--wire)",
              padding: "6px 14px",
              borderRadius: "2px",
              marginBottom: "clamp(28px, 4vw, 44px)",
            }}
          >
            Florida · Primara
          </div>

          {/* H1 — two-line display with gold italic word */}
          <h1
            id="dm-h1"
            className="sp-h1"
            style={{
              fontFamily: "var(--font-display), Georgia, serif",
              fontSize: "clamp(52px, 8vw, 96px)",
              lineHeight: 0.95,
              letterSpacing: "-0.03em",
              color: "var(--chalk)",
              fontWeight: 400,
              marginBottom: "clamp(24px, 3vw, 40px)",
              maxWidth: "14ch",
            }}
          >
            Digital Marketing
            <br />
            for{" "}
            <em style={{ color: "var(--gold)", fontStyle: "italic" }}>
              Independent
            </em>
            <br />
            Medicine.
          </h1>

          {/* Subheadline */}
          <p
            className="sp-sub"
            style={{
              fontFamily: "system-ui, sans-serif",
              fontSize: "clamp(15px, 2vw, 18px)",
              lineHeight: 1.65,
              color: "var(--ash)",
              maxWidth: "54ch",
              margin: "0 0 clamp(32px, 4vw, 48px)",
            }}
          >
            Primara helps physician-owned practices compete with health
            systems and urgent care chains for the patients already searching for
            you — through local search, Google Business Profile, reputation
            management, and targeted patient acquisition.
          </p>

          {/* CTAs */}
          <div
            className="sp-ctas"
            style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}
          >
            <a
              href="tel:+15612912681"
              style={{
                display: "inline-flex",
                alignItems: "center",
                fontFamily: "system-ui, sans-serif",
                fontSize: "14px",
                letterSpacing: "0.06em",
                fontWeight: 600,
                color: "#ffffff",
                backgroundColor: "var(--ember-btn)",
                padding: "0 28px",
                height: "48px",
                borderRadius: "2px",
                textDecoration: "none",
              }}
            >
              Call (561) 291-2681
            </a>
            <Link prefetch={false}
              href="/contact"
              style={{
                display: "inline-flex",
                alignItems: "center",
                fontFamily: "system-ui, sans-serif",
                fontSize: "14px",
                letterSpacing: "0.06em",
                fontWeight: 600,
                color: "var(--chalk)",
                backgroundColor: "transparent",
                border: "1px solid var(--wire)",
                padding: "0 28px",
                height: "48px",
                borderRadius: "2px",
                textDecoration: "none",
              }}
            >
              Request a Free Audit
            </Link>
          </div>
        </div>
      </section>

      {/* ── Wire divider ─────────────────────────────────────────────────── */}
      <div
        aria-hidden="true"
        style={{
          borderTop: "1px solid var(--wire)",
          margin: "0 clamp(24px, 8vw, 120px)",
        }}
      />

      {/* ── Section 2: What is Digital Marketing? ────────────────────────── */}
      <section
        aria-labelledby="dm-what"
        style={{
          padding:
            "clamp(72px, 10vw, 120px) clamp(24px, 8vw, 120px)",
        }}
      >
        <div style={{ maxWidth: "680px" }}>
          <h2
            id="dm-what"
            className="split-reveal"
            style={{
              fontFamily: "var(--font-display), Georgia, serif",
              fontSize: "clamp(28px, 4vw, 48px)",
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
              color: "var(--chalk)",
              fontWeight: 400,
              marginBottom: "clamp(28px, 4vw, 44px)",
            }}
          >
            What is Digital Marketing
            <br />
            for Medical Practices?
          </h2>

          <div>
            <p
              style={{
                fontFamily: "system-ui, sans-serif",
                fontSize: "15px",
                lineHeight: 1.8,
                color: "var(--ash)",
                marginBottom: "20px",
              }}
            >
              Digital marketing for a medical practice is the set of strategies
              that determines whether a patient finds your practice — or a
              competitor — when they open Google and search for "primary care
              doctor near me," "internist Florida," or "family physician
              accepting new patients Coral Gables."
            </p>
            <p
              style={{
                fontFamily: "system-ui, sans-serif",
                fontSize: "15px",
                lineHeight: 1.8,
                color: "var(--ash)",
                marginBottom: "20px",
              }}
            >
              Independent physician-owned practices face a structural
              disadvantage in this competition. Health systems and urgent care
              chains invest substantial budgets in search optimization, paid
              placement, and brand awareness that individual clinics rarely have
              the time or internal expertise to match. The result is a visibility
              gap that directly affects appointment volume — not because your
              clinical quality is lower, but because the infrastructure connecting
              you to prospective patients is underdeveloped relative to your
              competitors.
            </p>
            <p
              style={{
                fontFamily: "system-ui, sans-serif",
                fontSize: "15px",
                lineHeight: 1.8,
                color: "var(--ash)",
              }}
            >
              Primara works exclusively with independent, physician-owned primary
              care practices to close that gap — through local SEO, active Google
              Business Profile management, reputation strategy, and targeted patient
              acquisition advertising where it is warranted by the practice&rsquo;s
              current position and growth goals.
            </p>
          </div>
        </div>
      </section>

      {/* ── Section 3: The Primara Approach ─────────────────────────────── */}
      <section
        aria-labelledby="dm-approach"
        style={{
          padding:
            "clamp(72px, 10vw, 120px) clamp(24px, 8vw, 120px)",
          backgroundColor: "var(--surface)",
        }}
      >
        <div style={{ maxWidth: "680px" }}>
          <h2
            id="dm-approach"
            className="split-reveal"
            style={{
              fontFamily: "var(--font-display), Georgia, serif",
              fontSize: "clamp(28px, 4vw, 48px)",
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
              color: "var(--chalk)",
              fontWeight: 400,
              marginBottom: "clamp(28px, 4vw, 44px)",
            }}
          >
            The Primara Approach.
          </h2>

          <div>
            <p
              style={{
                fontFamily: "system-ui, sans-serif",
                fontSize: "15px",
                lineHeight: 1.8,
                color: "var(--ash)",
                marginBottom: "20px",
              }}
            >
              Liam Costello and Gio LaRoche founded Primara to serve one market:
              independent primary care physicians who want to grow patient
              volume without surrendering the autonomy that makes independent
              practice worth preserving. Every engagement is managed directly by a
              co-founder — not assigned to junior coordinators after the initial
              call.
            </p>
            <p
              style={{
                fontFamily: "system-ui, sans-serif",
                fontSize: "15px",
                lineHeight: 1.8,
                color: "var(--ash)",
                marginBottom: "20px",
              }}
            >
              Our process begins with a full digital audit: your Google Business
              Profile completeness and ranking position across Florida ZIP
              codes, review volume and sentiment on Healthgrades, Zocdoc, WebMD, and
              Yelp, your website&rsquo;s Core Web Vitals scores, schema markup, on-page
              structure, and paid search exposure where applicable. We share the
              findings in plain language — no jargon, no upsell pressure.
            </p>
            <p
              style={{
                fontFamily: "system-ui, sans-serif",
                fontSize: "15px",
                lineHeight: 1.8,
                color: "var(--ash)",
              }}
            >
              From there we build an engagement around the specific constraints and
              goals of your practice — your patient profile, appointment capacity,
              geographic service area, and growth timeline.
            </p>
          </div>
        </div>
      </section>

      {/* ── Section 3b: Order of work, what the owner gets, limits ───────── */}
      <section
        aria-labelledby="dm-order"
        style={{ padding: "clamp(72px, 10vw, 120px) clamp(24px, 8vw, 120px)", borderTop: "1px solid var(--wire)" }}
      >
        <div style={{ maxWidth: "680px" }}>
          <h2
            id="dm-order"
            className="split-reveal"
            style={{
              fontFamily: "var(--font-display), Georgia, serif",
              fontSize: "clamp(28px, 4vw, 48px)",
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
              color: "var(--chalk)",
              fontWeight: 400,
              marginBottom: "clamp(28px, 4vw, 44px)",
            }}
          >
            What we do first, and in what order.
          </h2>
          <p style={{ fontFamily: "system-ui, sans-serif", fontSize: "15px", lineHeight: 1.8, color: "var(--ash)", marginBottom: "20px" }}>
            Digital marketing for a practice is not one service. It is five or six pieces that depend on each other, so the order matters more than the length of the list. This is the order we use for a primary care or counseling practice.
          </p>
          <ol style={{ fontFamily: "system-ui, sans-serif", fontSize: "15px", lineHeight: 1.8, color: "var(--ash)", marginBottom: "20px", paddingLeft: "1.2rem" }}>
            <li>Measure: the Business Profile as Google shows it, the website, the reviews, and where the practice appears for the searches patients use.</li>
            <li>Fix the Business Profile: categories, services, hours and the same phone number everywhere. See <Link prefetch={false} href="/services/google-business-profile" style={{ color: "var(--gold)" }}>Google Business Profile management</Link>.</li>
            <li>Build or repair the website pages patients land on, covered under <Link prefetch={false} href="/services/seo" style={{ color: "var(--gold)" }}>medical practice SEO</Link>.</li>
            <li>Make sure calls and form requests are counted, without recording anything clinical.</li>
            <li>Add reviews and, only when the numbers support it, paid search through <Link prefetch={false} href="/services/google-ads" style={{ color: "var(--gold)" }}>Google Ads</Link>.</li>
          </ol>
          <p style={{ fontFamily: "system-ui, sans-serif", fontSize: "15px", lineHeight: 1.8, color: "var(--ash)", marginBottom: "20px" }}>
            Practices in this state that want one team for every step can read about our <Link prefetch={false} href="/medical-marketing-agency-florida" style={{ color: "var(--gold)" }}>medical marketing agency work in Florida</Link>. Before a first call, it helps to gather <Link prefetch={false} href="/guides/what-to-send-a-marketing-agency-before-the-first-call" style={{ color: "var(--gold)" }}>a short summary of your practice for the agency</Link>.
          </p>
          <h3 style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: "24px", fontWeight: 400, color: "var(--chalk)", margin: "0 0 14px" }}>What the practice owner gets</h3>
          <p style={{ fontFamily: "system-ui, sans-serif", fontSize: "15px", lineHeight: 1.8, color: "var(--ash)", marginBottom: "20px" }}>
            A written baseline at the start, then a monthly report with the ranking changes, the Search Console numbers, the calls and form requests, and a plain list of what we did. If a month brings no movement, the report says so.
          </p>
          <h3 style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: "24px", fontWeight: 400, color: "var(--chalk)", margin: "0 0 14px" }}>What digital marketing will not do</h3>
          <p style={{ fontFamily: "system-ui, sans-serif", fontSize: "15px", lineHeight: 1.8, color: "var(--ash)", marginBottom: "0" }}>
            It will not promise a ranking, a date or a number of new patients, and it will not fix a schedule problem that comes from scheduling. It also cannot work from facts we do not have: hours, providers and accepted insurance come from your front desk in writing.
          </p>
        </div>
      </section>

      {/* ── Section 4: When to Seek Digital Marketing ────────────────────── */}
      <section
        aria-labelledby="dm-when"
        style={{
          padding:
            "clamp(72px, 10vw, 120px) clamp(24px, 8vw, 120px)",
        }}
      >
        <div style={{ maxWidth: "680px" }}>
          <h2
            id="dm-when"
            className="split-reveal"
            style={{
              fontFamily: "var(--font-display), Georgia, serif",
              fontSize: "clamp(28px, 4vw, 48px)",
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
              color: "var(--chalk)",
              fontWeight: 400,
              marginBottom: "clamp(28px, 4vw, 44px)",
            }}
          >
            When to Seek Digital Marketing.
          </h2>

          <div>
            <p
              style={{
                fontFamily: "system-ui, sans-serif",
                fontSize: "15px",
                lineHeight: 1.8,
                color: "var(--ash)",
                marginBottom: "32px",
              }}
            >
              Digital marketing investment is most likely to produce a measurable
              return when one or more of the following applies to your practice:
            </p>

            <ul
              style={{
                listStyle: "none",
                margin: 0,
                padding: 0,
                display: "flex",
                flexDirection: "column",
                gap: "20px",
              }}
            >
              {[
                "Your practice is not appearing in Google’s local map pack for primary care searches, despite serving patients in that area.",
                "You have open appointment capacity but referral volume, walk-ins, and organic search are not filling the schedule.",
                "Your Google Business Profile shows incorrect hours, unclaimed status, or unresponded patient reviews.",
                "Your practice recently opened, relocated to Florida, expanded to a new location, or added a provider and needs to build patient volume quickly.",
                "Competing practices with comparable clinical quality appear above yours in local search results because they have invested in visibility infrastructure you have not.",
                "You want to understand which digital activities are driving new patient inquiries — and which are not — so you can make informed budget decisions.",
              ].map((item) => (
                <li
                  key={item}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "16px",
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      color: "var(--gold)",
                      fontFamily: "Georgia, serif",
                      fontSize: "22px",
                      lineHeight: 1.3,
                      flexShrink: 0,
                      marginTop: "1px",
                      userSelect: "none",
                    }}
                  >
                    ·
                  </span>
                  <span
                    style={{
                      fontFamily: "system-ui, sans-serif",
                      fontSize: "14px",
                      lineHeight: 1.75,
                      color: "var(--ash)",
                    }}
                  >
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── Section 5: Pull Quote ─────────────────────────────────────────── */}
      <PullQuote
        text="The first time a patient finds you on Google should not be an accident."
        cite="— Liam Costello, Co-Founder, Primara"
      />

      {/* ── Section 6: CTA — teal glow atmosphere ────────────────────────── */}
      {/* Related links (contextual internal linking) */}
      <FaqSection faqs={faqs} />

      <RelatedLinks
        eyebrow="Related"
        heading="Related Services & Resources"
        items={[
          { href: "/services/seo", label: "SEO", description: "The full SEO service — technical, on-page, and content — behind every specialty page like this one." },
          { href: "/services/google-ads", label: "Google Ads", description: "Paid search and Maps ads for practices that want patients faster than organic SEO alone." },
          { href: "/services/google-business-profile", label: "Google Business Profile", description: "Category selection, service menus, and posting cadence — the highest-leverage lever for local visibility." },
        ]}
      />
      <section
        aria-labelledby="dm-cta"
        style={{
          position: "relative",
          overflow: "hidden",
          padding:
            "clamp(88px, 12vw, 148px) clamp(24px, 8vw, 120px)",
          textAlign: "center",
          backgroundColor: "var(--void)",
        }}
      >
        {/* Teal glow atmosphere */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            background: [
              "radial-gradient(ellipse 80vw 65vh at 50% 50%, rgba(27,110,110,0.20) 0%, transparent 65%)",
              "radial-gradient(ellipse 40vw 30vh at 15% 85%, rgba(197,165,114,0.07) 0%, transparent 60%)",
            ].join(", "),
          }}
        />

        <div style={{ position: "relative", zIndex: 1 }}>
          <h2
            id="dm-cta"
            className="split-reveal"
            style={{
              fontFamily: "var(--font-display), Georgia, serif",
              fontSize: "clamp(32px, 5vw, 64px)",
              lineHeight: 1.0,
              letterSpacing: "-0.025em",
              color: "var(--chalk)",
              fontWeight: 400,
              marginBottom: "clamp(16px, 2vw, 24px)",
            }}
          >
            Talk through your
            <br />
            practice marketing.
          </h2>

          <p
            style={{
              fontFamily: "system-ui, sans-serif",
              fontSize: "15px",
              lineHeight: 1.7,
              color: "var(--ash)",
              maxWidth: "44ch",
              margin: "0 auto clamp(36px, 5vw, 56px)",
            }}
          >
            Primara works exclusively with independent, physician-owned primary
            care practices.
          </p>

          <div
            style={{
              display: "flex",
              gap: "16px",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <a
              href="tel:+15612912681"
              style={{
                display: "inline-flex",
                alignItems: "center",
                fontFamily: "system-ui, sans-serif",
                fontSize: "14px",
                letterSpacing: "0.06em",
                fontWeight: 600,
                color: "#ffffff",
                backgroundColor: "var(--ember-btn)",
                padding: "0 32px",
                height: "52px",
                borderRadius: "2px",
                textDecoration: "none",
              }}
            >
              Call (561) 291-2681
            </a>
            <Link prefetch={false}
              href="/contact"
              style={{
                display: "inline-flex",
                alignItems: "center",
                fontFamily: "system-ui, sans-serif",
                fontSize: "14px",
                letterSpacing: "0.06em",
                fontWeight: 600,
                color: "var(--chalk)",
                backgroundColor: "transparent",
                border: "1px solid var(--wire)",
                padding: "0 32px",
                height: "52px",
                borderRadius: "2px",
                textDecoration: "none",
              }}
            >
              Request a Free Audit
            </Link>
          </div>
        </div>
      </section>

      {/* Animation controller — hero entrance only */}
      <ServicePageAnimation />
    </main>
  );
}
