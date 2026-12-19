import { siteConfig } from "@/lib/siteConfig";

/* In-content conversion block for /guides/*. Added 2026-11-14 (growth-hunter):
   guides earned the clicks but the only CTA sat below FAQ + Sources + Keep reading.
   variant "top"  = compact strip under the byline (above the fold, phone + desktop)
   variant "mid"  = full block after the opening sections
   Tel links are tracked by the global phone_call listener in app/layout.tsx.
   No prices, no clinical claims. */
export default function GuideCta({ variant, formHref = "#contact-form" }: { variant: "top" | "mid"; formHref?: string }) {
  const phone = siteConfig.phoneDisplay.replace(/ /g, " ");
  const btn = {
    display: "inline-block",
    background: "var(--ember-btn)",
    color: "#fff",
    fontFamily: "system-ui, sans-serif",
    fontWeight: 700,
    fontSize: "13px",
    letterSpacing: "0.08em",
    textTransform: "uppercase" as const,
    padding: "14px 22px",
    borderRadius: "3px",
    textDecoration: "none",
    minHeight: "48px",
  };
  const call = { color: "var(--chalk)", whiteSpace: "nowrap" as const, fontWeight: 600 };

  if (variant === "top") {
    return (
      <div
        data-cta="guide-top"
        style={{ display: "flex", alignItems: "center", gap: "14px 20px", flexWrap: "wrap", marginTop: "1.25rem" }}
      >
        <a href="/book-a-call" style={btn} data-cta="guide-top-book">
          Book a free strategy call
        </a>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.85rem", color: "var(--smoke)" }}>
          or call <a href={`tel:${siteConfig.phone}`} style={call}>{phone}</a>
        </span>
        <a href="/the-audit" style={{ ...call, fontFamily: "var(--font-mono)", fontSize: "0.85rem", textDecoration: "underline" }} data-cta="guide-top-audit">Free practice audit</a>
      </div>
    );
  }

  return (
    <aside
      data-cta="guide-mid"
      style={{
        border: "1px solid var(--wire)",
        borderLeft: "3px solid var(--ember)",
        background: "var(--surface-2)",
        borderRadius: "0 8px 8px 0",
        padding: "1.25rem 1.5rem",
        margin: "2.25rem 0",
      }}
    >
      <p style={{ color: "var(--chalk)", fontWeight: 700, fontSize: "1.1rem", lineHeight: 1.4, margin: "0 0 0.4rem" }}>
        Get more patient calls from Google. Book a free 30 minute call.
      </p>
      <p style={{ color: "var(--color-text-muted)", lineHeight: 1.65, margin: "0 0 1rem" }}>
        We review your Google profile and website before we talk, then show you the first fixes. Founders only, free, a yes or a no is fine.
      </p>
      <div style={{ display: "flex", alignItems: "center", gap: "12px 20px", flexWrap: "wrap" }}>
        <a href="/book-a-call" style={btn} data-cta="guide-mid-book">
          Book a free strategy call
        </a>
        <a href="/the-audit" style={call} data-cta="guide-mid-audit">Or get the free audit</a>
        <a href={`tel:${siteConfig.phone}`} style={call}>Call {phone}</a>
      </div>
    </aside>
  );
}
