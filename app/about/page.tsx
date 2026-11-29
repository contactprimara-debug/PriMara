import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/siteConfig";
import { toJsonLd, liamSchema, gioSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "About Primara — Healthcare Marketing Agency for Independent Practices | Primara",
  description:
    "Meet Liam Costello & Gio LaRoche, co-founders of Primara. We help independent medical practices get more patients by optimizing their digital presence and running their ads.",
  alternates: { canonical: "https://primara365.com/about" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "About Primara — Healthcare Marketing Agency for Independent Practices | Primara",
    description:
      "Meet Liam Costello & Gio LaRoche, co-founders of Primara — digital marketing for independent primary care and mental health practices. Call (561) 291-2681.",
    type: "website",
    url: "https://primara365.com/about",
    images: [{ url: '/opengraph-image', width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image', images: ['/opengraph-image'] },
};

export default function AboutPage() {
  return (
    <main className="pt-16">
      {/* Person schema for founders */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(liamSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(gioSchema) }} />

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mx-auto max-w-content px-6 lg:px-8 py-4">
        <ol className="flex items-center gap-2" style={{ color: "var(--color-text-muted)", fontFamily: "var(--font-mono)", fontSize: "0.8rem" }}>
          <li><Link prefetch={false} href="/" className="hover:underline">Home</Link></li>
          <li aria-hidden="true">›</li>
          <li aria-current="page" style={{ color: "var(--color-text)" }}>About</li>
        </ol>
      </nav>

      <section className="mx-auto max-w-content px-6 lg:px-8 pt-10 pb-8" aria-labelledby="about-h1">
        <h1
          id="about-h1"
          className="font-serif font-bold text-balance"
          style={{ fontFamily: "var(--font-fraunces)", fontSize: "clamp(2rem, 5vw, 3.5rem)", color: "var(--color-text)" }}
        >
          Meet Liam Costello &amp; Gio LaRoche — Primara
        </h1>
        <p className="mt-5 text-lg max-w-2xl" style={{ color: "var(--color-text-muted)" }}>
          We help independent medical practices get more patients by optimizing their digital presence and running their ads.
        </p>
        <p className="mt-2 text-base max-w-2xl" style={{ color: "var(--color-text-muted)" }}>
          Founder-led, nationwide.
        </p>
        <ul className="ab-founders" aria-label="The founders">
          {[
            { n: "Liam Costello", f: "liam" },
            { n: "Gio LaRoche", f: "gio" },
          ].map((x) => (
            <li key={x.f}>
              <picture>
                <source srcSet={`/founders/${x.f}-480.webp 1x, /founders/${x.f}-800.webp 2x`} type="image/webp" />
                <img src={`/founders/${x.f}-480.jpg`} alt={`${x.n}, co-founder of Primara`} width={240} height={240} loading="eager" decoding="async" />
              </picture>
              <span>{x.n}</span>
              <em>Co-founder</em>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-content px-6 lg:px-8 py-10 ab-sec" aria-labelledby="ab-why">
        <div className="max-w-2xl">
          <p className="ab-eye">01 / Why</p>
          <h2 id="ab-why" className="font-serif font-bold mb-4" style={{ fontFamily: "var(--font-fraunces)", fontSize: "1.5rem" }}>
            Why We Do This
          </h2>
          <p className="leading-relaxed mb-4 text-lg" style={{ color: "var(--color-text)" }}>
            {siteConfig.why}
          </p>
          <p className="mb-4 italic" style={{ color: "var(--color-text-muted)" }}>
            {siteConfig.tagline}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-content px-6 lg:px-8 py-10 ab-sec" aria-labelledby="ab-start">
        <div className="max-w-2xl">
          <p className="ab-eye">02 / Why we started</p>
          <h2 id="ab-start" className="font-serif font-bold mb-4" style={{ fontFamily: "var(--font-fraunces)", fontSize: "1.5rem" }}>
            Why We Started Primara
          </h2>
          <p className="leading-relaxed mb-4" style={{ color: "var(--color-text-muted)" }}>
            Liam Costello and Gio LaRoche founded Primara after watching independent primary care physicians
            across Florida lose patients to larger health systems &mdash; not because of the care they provided,
            but because of a Google listing that hadn&rsquo;t been touched in three years.
          </p>
          <p className="leading-relaxed mb-4" style={{ color: "var(--color-text-muted)" }}>
            The problem isn&rsquo;t the quality of independent medicine. It&rsquo;s visibility. A
            hospital system has a full marketing department managing its digital presence. An independent
            physician running a 3-doctor practice has none of that &mdash; and no time to build it between
            patients.
          </p>
          <p className="leading-relaxed mb-4" style={{ color: "var(--color-text-muted)" }}>
            Primara exists to close that gap. We build and manage the digital infrastructure &mdash; Google
            Business Profile, local SEO, website, review system &mdash; that independent practices need to
            compete on their local search results page. We do it with the same attention to HIPAA compliance,
            patient privacy, and ethical marketing that your practice operates under every day.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-content px-6 lg:px-8 py-10 ab-sec" aria-labelledby="ab-exp">
        <div className="max-w-2xl">
          <p className="ab-eye">03 / Where we expanded</p>
          <h2 id="ab-exp" className="font-serif font-bold mb-4" style={{ fontFamily: "var(--font-fraunces)", fontSize: "1.5rem" }}>
            Where We Expanded
          </h2>
          <p className="leading-relaxed mb-4" style={{ color: "var(--color-text-muted)" }}>
            We expanded in 2026 to serve independent mental health practices for the same reason:
            demand for therapy is rising faster than independent therapists can acquire clients through
            directories alone. Psychology Today and BetterHelp intercept searches that should be reaching
            independent practitioners directly. We build the local presence that makes those directories
            optional.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-content px-6 lg:px-8 py-10 ab-sec" aria-labelledby="ab-work">
        <div className="max-w-2xl">
          <p className="ab-eye">04 / How we work</p>
          <h2 id="ab-work" className="font-serif font-bold mb-4" style={{ fontFamily: "var(--font-fraunces)", fontSize: "1.5rem" }}>
            How We Work
          </h2>
          <p className="leading-relaxed mb-4" style={{ color: "var(--color-text-muted)" }}>
            Every engagement is managed directly by Liam and Gio. No account coordinators. No offshore writing
            teams. No handoffs. When you have a question about your ranking or your report, you speak with the
            person who built the strategy and wrote the content &mdash; because that&rsquo;s us.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-content px-6 lg:px-8 py-10 ab-sec" aria-labelledby="ab-serve">
        <div className="max-w-2xl">
          <p className="ab-eye">05 / Who we serve</p>
          <h2 id="ab-serve" className="font-serif font-bold mb-4" style={{ fontFamily: "var(--font-fraunces)", fontSize: "1.5rem" }}>
            Who We Serve
          </h2>
          <p className="leading-relaxed mb-4" style={{ color: "var(--color-text-muted)" }}>
            Today, that means managing digital marketing for independent practices across primary care
            and mental health &mdash; representing more than 100 physicians and clinicians
            across 20+ patient locations.
          </p>
          <ul className="ab-stats" aria-label="Practices we serve, in numbers">
            <li><b>100+</b><span>physicians and clinicians</span></li>
            <li><b>20+</b><span>patient locations</span></li>
          </ul>
          <p className="leading-relaxed" style={{ color: "var(--color-text-muted)" }}>
            We work exclusively with independent, physician-owned practices &mdash; primary care and mental health.
            Not dental chains. Not urgent care franchises. Not hospital systems.
            Independent medicine, done well.
          </p>
          <p className="leading-relaxed mt-4" style={{ color: "var(--color-text-muted)" }}>
            <Link prefetch={false} href="/motivation" style={{ color: "var(--gold)", textDecoration: "underline" }}>
              Read what motivates the work.
            </Link>
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-content px-6 lg:px-8 pb-16" aria-label="Next step">
        <div className="mt-4 flex gap-4 flex-wrap">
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
            style={{ borderColor: "var(--chalk)", color: "var(--chalk)", height: "48px", fontSize: "1rem" }}
          >
            Get My Free Audit
          </Link>
        </div>
      </section>
    </main>
  );
}
