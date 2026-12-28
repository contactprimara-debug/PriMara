import type { ReactNode } from "react";
import Link from "next/link";
import FaqSection, { type Faq } from "@/components/FaqSection";
import { toJsonLd } from "@/lib/schema";

/* Template for high-intent service-by-audience pages (2026-12-19, card: p365 conversion).
   Layout only; every page writes its own copy (PAGE-STANDARD). Primary CTA = /book-a-call, secondary = /the-audit,
   plus tel. No prices, no outcome or clinical claims, no invented clients. */
export type MoneyPageProps = {
  path: string;
  breadcrumb: string;
  eyebrow: string;
  h1: string;
  lead: string;
  /* Optional answer-depth prose placed right after the hero (added 2026-12-19 for the 4 query pages). */
  sections?: { heading: string; paragraphs: ReactNode[] }[];
  /* Optional prose after "How we work", well below the fold (added 2026-12-28). */
  after?: { heading: string; paragraphs: ReactNode[] }[];
  searches: { heading: string; terms: string[] }[];
  problems: { heading: string; body: string }[];
  steps: { heading: string; body: string }[];
  faqs: Faq[];
  related: { href: string; label: string }[];
  serviceName: string;
  serviceDescription: string;
};

const pad = "clamp(48px, 7vw, 88px) clamp(24px, 8vw, 120px)";
const label = { fontFamily: "system-ui, sans-serif", fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase" as const, color: "var(--smoke)", margin: "0 0 14px" };
const h2s = { fontFamily: "var(--font-display), Georgia, serif", fontSize: "clamp(26px, 3.6vw, 42px)", lineHeight: 1.08, letterSpacing: "-0.02em", color: "var(--chalk)", fontWeight: 400, margin: "0 0 clamp(28px, 4vw, 44px)", maxWidth: "24ch" };
const body = { fontFamily: "system-ui, sans-serif", fontSize: "15px", lineHeight: 1.75, color: "var(--ash)", margin: 0 };
const btnA = { display: "inline-flex", alignItems: "center", fontFamily: "system-ui, sans-serif", fontSize: "13px", letterSpacing: "0.08em", fontWeight: 700, color: "#fff", backgroundColor: "var(--ember-btn)", padding: "0 28px", minHeight: "52px", borderRadius: "3px", textDecoration: "none" } as const;
const btnB = { ...btnA, backgroundColor: "transparent", color: "var(--chalk)", border: "1px solid var(--wire)", fontWeight: 600, whiteSpace: "nowrap" } as const;

function Ctas({ where }: { where: string }) {
  return (
    <div style={{ display: "flex", gap: "14px", flexWrap: "wrap" }}>
      <Link prefetch={false} href="/book-a-call" style={btnA} data-cta={`${where}-book`}>Book a free strategy call</Link>
      <Link prefetch={false} href="/the-audit" style={btnB} data-cta={`${where}-audit`}>Get the free practice audit</Link>
      <a href="tel:+15612912681" style={btnB} data-cta={`${where}-call`}>Call&nbsp;(561)&nbsp;291-2681</a>
    </div>
  );
}

export default function MoneyPage(p: MoneyPageProps) {
  const url = `https://primara365.com${p.path}`;
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: p.h1,
      url,
      description: p.lead,
      breadcrumb: {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://primara365.com" },
          { "@type": "ListItem", position: 2, name: p.breadcrumb, item: url },
        ],
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: p.serviceName,
      description: p.serviceDescription,
      provider: { "@type": "LocalBusiness", name: "Primara", telephone: "+15612912681", address: { "@type": "PostalAddress", addressLocality: "West Palm Beach", addressRegion: "FL", addressCountry: "US" } },
      areaServed: { "@type": "Country", name: "United States" },
    },
  ];
  return (
    <main style={{ backgroundColor: "var(--void)" }}>
      {schema.map((s, i) => (<script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(s) }} />))}
      <nav aria-label="Breadcrumb" style={{ padding: "76px clamp(24px, 8vw, 120px) 0" }}>
        <ol style={{ display: "flex", gap: "10px", listStyle: "none", margin: 0, padding: 0, fontFamily: "system-ui, sans-serif", fontSize: "10px", letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--smoke)" }}>
          <li><Link prefetch={false} href="/" className="breadcrumb-link">Home</Link></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" style={{ color: "var(--ash)" }}>{p.breadcrumb}</li>
        </ol>
      </nav>

      <section aria-labelledby="mp-h1" style={{ padding: "clamp(28px, 5vw, 64px) clamp(24px, 8vw, 120px) clamp(48px, 6vw, 80px)" }}>
        <div style={{ maxWidth: "860px" }}>
          <p style={label}>{p.eyebrow}</p>
          <h1 id="mp-h1" style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: "clamp(36px, 5.6vw, 68px)", lineHeight: 1.02, letterSpacing: "-0.03em", color: "var(--chalk)", fontWeight: 400, margin: "0 0 24px", maxWidth: "20ch" }}>{p.h1}</h1>
          <p style={{ ...body, fontSize: "clamp(16px, 2vw, 19px)", maxWidth: "58ch", margin: "0 0 28px" }}>{p.lead}</p>
          <Ctas where="mp-hero" />
          <p style={{ ...body, fontSize: "13px", color: "var(--smoke)", margin: "16px 0 0" }}>Free. Founders only. A yes or a no is fine.</p>
        </div>
      </section>

      {p.sections && p.sections.map((sec, i) => (
        <section key={sec.heading} aria-labelledby={`mp-sec-${i}`} style={{ padding: pad, borderTop: "1px solid var(--wire)" }}>
          <div style={{ maxWidth: "760px" }}>
            <h2 id={`mp-sec-${i}`} style={{ ...h2s, maxWidth: "26ch" }}>{sec.heading}</h2>
            <div style={{ display: "grid", gap: "18px" }}>
              {sec.paragraphs.map((para, j) => (<p key={j} style={body}>{para}</p>))}
            </div>
          </div>
        </section>
      ))}

      <section aria-labelledby="mp-search" style={{ padding: pad, borderTop: "1px solid var(--wire)", backgroundColor: "var(--surface)" }}>
        <p style={label}>What people search</p>
        <h2 id="mp-search" style={h2s}>The searches that bring in new patients.</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))", gap: "28px 40px", maxWidth: "980px" }}>
          {p.searches.map((g) => (
            <div key={g.heading}>
              <h3 style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: "20px", fontWeight: 400, color: "var(--chalk)", margin: "0 0 10px" }}>{g.heading}</h3>
              <ul style={{ ...body, margin: 0, paddingLeft: "1.1rem" }}>{g.terms.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="mp-problems" style={{ padding: pad, borderTop: "1px solid var(--wire)" }}>
        <p style={label}>Where practices lose calls</p>
        <h2 id="mp-problems" style={h2s}>What usually holds a practice back.</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))", gap: "32px 40px", maxWidth: "980px" }}>
          {p.problems.map((x) => (
            <div key={x.heading}>
              <h3 style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: "20px", fontWeight: 400, color: "var(--chalk)", margin: "0 0 10px", lineHeight: 1.25 }}>{x.heading}</h3>
              <p style={body}>{x.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="mp-steps" style={{ padding: pad, borderTop: "1px solid var(--wire)", backgroundColor: "var(--surface)" }}>
        <p style={label}>How we work</p>
        <h2 id="mp-steps" style={h2s}>What we do, in order.</h2>
        <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: "24px", maxWidth: "760px" }}>
          {p.steps.map((x, i) => (
            <li key={x.heading} style={{ display: "grid", gridTemplateColumns: "44px 1fr", gap: "0 16px" }}>
              <span style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: "28px", color: "var(--gold)", lineHeight: 1.1 }}>{i + 1}</span>
              <div>
                <h3 style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: "20px", fontWeight: 400, color: "var(--chalk)", margin: "0 0 6px" }}>{x.heading}</h3>
                <p style={body}>{x.body}</p>
              </div>
            </li>
          ))}
        </ol>
        <div style={{ marginTop: "36px" }}><Ctas where="mp-mid" /></div>
      </section>

      {p.after && p.after.map((sec, i) => (
        <section key={sec.heading} aria-labelledby={`mp-after-${i}`} style={{ padding: pad, borderTop: "1px solid var(--wire)" }}>
          <div style={{ maxWidth: "760px" }}>
            <h2 id={`mp-after-${i}`} style={{ ...h2s, maxWidth: "26ch" }}>{sec.heading}</h2>
            <div style={{ display: "grid", gap: "18px" }}>
              {sec.paragraphs.map((para, j) => (<p key={j} style={body}>{para}</p>))}
            </div>
          </div>
        </section>
      ))}

      <FaqSection faqs={p.faqs} />

      <section style={{ padding: pad, borderTop: "1px solid var(--wire)" }} aria-label="Related pages">
        <p style={label}>Keep reading</p>
        <ul style={{ ...body, listStyle: "none", margin: "0 0 32px", padding: 0, display: "flex", flexWrap: "wrap", gap: "10px 24px" }}>
          {p.related.map((r) => (<li key={r.href}><Link prefetch={false} href={r.href} style={{ color: "var(--gold)" }}>{r.label}</Link></li>))}
        </ul>
        <h2 style={{ ...h2s, maxWidth: "26ch" }}>Pick a time and we will look at your practice first.</h2>
        <Ctas where="mp-close" />
      </section>
    </main>
  );
}
