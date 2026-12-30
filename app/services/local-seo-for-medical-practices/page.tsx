import type { Metadata } from "next";
import Link from "next/link";
import FaqSection from "@/components/FaqSection";
import { toJsonLd } from "@/lib/schema";
import RelatedLinks from "@/components/RelatedLinks";

export const metadata: Metadata = {
  title: "Local SEO for Medical Practices and Doctors",
  description:
    "Local SEO for medical practices and doctors: Google Business Profile, Maps ranking, citations and reviews. Book a free call or dial (561) 291-2681.",
  alternates: { canonical: "https://primara365.com/services/local-seo-for-medical-practices" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Local SEO for Medical Practices and Doctors",
    description:
      "Primara provides local SEO for medical practices and doctors. Call (561) 291-2681.",
    type: "website",
    url: "https://primara365.com/services/local-seo-for-medical-practices",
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
      name: "Local SEO for Medical Practices",
      item: "https://primara365.com/services/local-seo-for-medical-practices",
    },
  ],
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Local SEO for Medical Practices",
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
    "Local SEO for independent medical practices — on-page optimization, schema markup, and monthly rank tracking.",
};

const bullets = [
  "On-page optimization: title tags, meta descriptions, H1/H2 structure, and internal linking",
  "Schema markup for LocalBusiness, Physician, and MedicalClinic",
  "Technical SEO audit: page speed, mobile usability, Core Web Vitals, and crawlability",
  "Rank grid reports that show where you appear across your service area",
  "Neighborhood and service-area content strategy (built only where search volume justifies it)",
];

const faqs = [
  { q: "What’s the difference between local SEO and regular SEO?", a: "Local SEO is specifically about ranking in Google Maps and the local pack for searches with location intent — ‘doctor near me,’ ‘[specialty] [city]’ — and is driven primarily by your Google Business Profile, citations, and reviews. Regular organic SEO is about ranking your website itself, which matters too but moves on a longer timeline." },
  { q: "How much does Google Business Profile completeness actually matter?", a: "It matters a great deal. Google says businesses with complete and accurate information are more likely to show up in local results, so categories, services, hours, photos and a correct phone number are worth finishing first. Completeness alone does not decide the order, because distance and popularity count too." },
  { q: "Do citations (NAP consistency) still matter for local ranking?", a: "Yes. Inconsistent name, address, or phone number across directories like Healthgrades, Yelp, and insurance databases confuses Google’s confidence in your business data and can suppress ranking. We audit and correct citations as a standard part of local SEO setup and give you the list of places we checked." },
  { q: "How many locations can you optimize local SEO for?", a: "As many as your practice has — each location gets its own Google Business Profile, its own local landing page, and its own review generation flow, since Google ranks each location independently based on its own proximity, completeness, and activity, not a shared brand-level score." },
  { q: "Will local SEO work if we’re in a competitive market with big hospital systems?", a: "It can help, though no one can promise a position. Google orders local results by relevance, distance and popularity, so an independent practice works on the parts it controls: accurate categories and services, specific pages, honest reviews and links from local organizations." },
  { q: "Do you do local SEO for practices in St. Petersburg and Tampa Bay?", a: "Yes. We work with independent practices statewide in Florida, including St. Petersburg, Tampa and the rest of Tampa Bay, and with practices outside the state. Each location gets its own Google Business Profile work and its own local landing page. Our Florida medical SEO page covers how the statewide approach is set up market by market.", link: { href: "/locations/medical-seo-florida", label: "Medical SEO in Florida" } },
  { q: "How do I choose a medical practice local SEO company?", a: "Ask each one for the same things in writing: who owns the Business Profile and website accounts, which pages will be written, which directories will be checked, how calls and forms are counted and how you cancel. Be wary of anyone who promises a map position, since Google says you cannot pay for one." },
  { q: "What is the local pack for a medical practice?", a: "The local pack is the short list of three businesses with a map that Google shows above the regular results for searches with local intent, such as a doctor or therapist near me. For a medical practice, appearing there depends mostly on the Google Business Profile, the match between the profile and the website, consistent name, address and phone details across directories, and reviews." },
];


export default function LocalSEOPage() {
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
          <li aria-current="page" style={{ color: "var(--color-text)" }}>Local SEO</li>
        </ol>
      </nav>

      {/* Hero */}
      <section className="mx-auto max-w-content px-6 lg:px-8 pt-8 pb-12" aria-labelledby="seo-h1">
        <div
          className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-white mb-6"
          style={{ backgroundColor: "#21764a", fontFamily: "var(--font-mono)", fontSize: "0.8rem" }}
        >
          ✓ Now Accepting New Clients
        </div>
        <h1
          id="seo-h1"
          className="font-serif font-bold text-balance"
          style={{ fontFamily: "var(--font-fraunces)", fontSize: "clamp(2rem, 5vw, 3.5rem)", color: "var(--color-text)" }}
        >
          Local SEO for Medical Practices and Doctors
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
            href="/book-a-call"
            data-cta="localseo-top-book"
            className="inline-flex items-center gap-2 rounded-lg border-2 px-6 font-bold"
            style={{ borderColor: "var(--ember)", color: "var(--ember)", height: "48px", fontSize: "1rem" }}
          >
            Book a Free Strategy Call
          </Link>
        </div>
        <p className="mt-6 leading-relaxed max-w-prose" style={{ color: "var(--color-text)" }}>
          Local SEO for medical practices is the work of showing up in Google Maps and local results when patients
          nearby search for a doctor or a service. It covers your Google Business Profile, a page for each service
          and location, matching practice details across directories, reviews, and tracked calls and forms.
        </p>
      </section>

      {/* Content */}
      <section className="mx-auto max-w-content px-6 lg:px-8 pb-16">
        <div className="max-w-prose">
          <h2
            className="font-serif font-bold mb-4"
            style={{ fontFamily: "var(--font-fraunces)", fontSize: "1.5rem", color: "var(--color-text)" }}
          >
            How does local SEO get a medical practice found?
          </h2>
          <p className="leading-relaxed mb-4" style={{ color: "var(--color-text-muted)" }}>
            Google says local results are ranked mainly on three things: relevance, distance and popularity. For a
            medical practice that means a complete Google Business Profile with the right categories and services,
            a website with a page for each service and location you offer, and consistent practice details and
            reviews across the web. Distance is set by where the patient is searching, so the work is relevance and
            popularity.
          </p>
          <ul className="mb-12 space-y-2 list-disc pl-6" style={{ color: "var(--color-text-muted)" }}>
            <li><strong>Relevance:</strong> categories, services and page content that match what patients type.</li>
            <li><strong>Distance:</strong> how close the practice is to the searcher; you cannot change this, so every location needs its own profile and page.</li>
            <li><strong>Popularity (often called prominence):</strong> reviews, citations and links that show the practice is well known.</li>
          </ul>

          <h2
            className="font-serif font-bold mb-4"
            style={{ fontFamily: "var(--font-fraunces)", fontSize: "1.5rem", color: "var(--color-text)" }}
          >
            What should a medical practice local SEO company do?
          </h2>
          <p className="leading-relaxed mb-4" style={{ color: "var(--color-text-muted)" }}>
            Ask any company you are comparing, including us, to show these in writing. They are the parts of medical
            practice local SEO services that you can check for yourself.
          </p>
          <ul className="mb-4 space-y-2 list-disc pl-6" style={{ color: "var(--color-text-muted)" }}>
            <li><strong>You own the profile:</strong> your practice is the primary owner of the Google Business Profile and the website accounts, and the company is added as a manager.</li>
            <li><strong>Categories and services:</strong> a written list of what will change on the profile, using only care you actually provide.</li>
            <li><strong>Pages:</strong> which service and location pages will be written, and who at your practice approves them.</li>
            <li><strong>Directories:</strong> the list of places your name, address and phone number were checked and corrected.</li>
            <li><strong>Calls and forms:</strong> a count tied to the page or listing each one came from, with nothing clinical recorded.</li>
            <li><strong>Reviews:</strong> every patient asked the same way, and replies that never confirm someone is a patient.</li>
          </ul>
          <p className="leading-relaxed mb-12" style={{ color: "var(--color-text-muted)" }}>
            Google describes how it ranks local results in its own <a href="https://support.google.com/business/answer/7091" className="underline" style={{ color: "var(--gold)", textUnderlineOffset: "3px" }} rel="noopener" target="_blank">guide to improving local ranking</a>,
            and it says there is no way to pay for a better local position.
          </p>

          <h2
            className="font-serif font-bold mb-4"
            style={{ fontFamily: "var(--font-fraunces)", fontSize: "1.5rem", color: "var(--color-text)" }}
          >
            Local SEO for doctors, primary care and private practices
          </h2>
          <p className="leading-relaxed mb-4" style={{ color: "var(--color-text-muted)" }}>
            Local SEO for doctors starts with the specialty and the town: a patient searching for an internist or a
            pediatrician needs to see that exact service on your profile and on its own page. If you want the wider
            picture, read <Link prefetch={false} href="/seo-for-doctors" className="underline" style={{ color: "var(--gold)", textUnderlineOffset: "3px" }}>SEO for doctors</Link>, <Link prefetch={false} href="/seo-for-private-practices" className="underline" style={{ color: "var(--gold)", textUnderlineOffset: "3px" }}>SEO for private practices</Link> or <Link prefetch={false} href="/seo-for-primary-care-practices" className="underline" style={{ color: "var(--gold)", textUnderlineOffset: "3px" }}>SEO for primary care practices</Link>.
          </p>
          <p className="leading-relaxed mb-8" style={{ color: "var(--color-text-muted)" }}>
            Membership models search differently, so we cover <Link prefetch={false} href="/specialties/concierge-medicine" className="underline" style={{ color: "var(--gold)", textUnderlineOffset: "3px" }}>concierge medicine marketing</Link> and <Link prefetch={false} href="/specialties/direct-primary-care" className="underline" style={{ color: "var(--gold)", textUnderlineOffset: "3px" }}>direct primary care marketing</Link> on their own pages.
            Practices in our home state can see how we approach <Link prefetch={false} href="/locations/medical-seo-florida" className="underline" style={{ color: "var(--gold)", textUnderlineOffset: "3px" }}>Florida SEO for medical practices</Link> market by market.
          </p>
          <h3
            className="font-serif font-bold mb-3"
            style={{ fontFamily: "var(--font-fraunces)", fontSize: "1.2rem", color: "var(--color-text)" }}
          >
            What does local SEO for primary care need first?
          </h3>
          <p className="leading-relaxed mb-4" style={{ color: "var(--color-text-muted)" }}>
            Primary care searches are usually someone choosing a regular doctor: family doctor, internal medicine or
            doctor accepting new patients, with a town name. Pick the profile category that matches the main business,
            list annual physicals, same-day sick visits and follow-up care only if you offer them, and say plainly
            whether you are taking new patients. Change that line the day it stops being true.
          </p>
          <p className="leading-relaxed mb-12" style={{ color: "var(--color-text-muted)" }}>
            To earn a place in the local pack, a primary care office works on the two factors it can influence:
            relevance, through an accurate category, services and pages, and popularity, through honest reviews and
            mentions from local organizations. Check progress by searching from the neighborhoods your patients live
            in, not only from your own desk, and compare profile calls month to month.
          </p>

          <h2
            className="font-serif font-bold mb-4"
            style={{ fontFamily: "var(--font-fraunces)", fontSize: "1.5rem", color: "var(--color-text)" }}
          >
            Where does local SEO for a medical practice start?
          </h2>
          <p className="leading-relaxed mb-4" style={{ color: "var(--color-text-muted)" }}>
            Start with the things a patient sees first, in this order, so later work is not built on wrong details.
          </p>
          <ol className="mb-12 space-y-2 list-decimal pl-6" style={{ color: "var(--color-text-muted)" }}>
            <li>Confirm the practice owns a verified Business Profile with the real name, address, phone and hours.</li>
            <li>Choose the primary category that describes the main business, then add only the services you provide.</li>
            <li>Give each main service and each office its own page that loads well on a phone.</li>
            <li>Make the same name, address and phone appear on the website and the directories patients use.</li>
            <li>Ask every patient for a review the same way, with no reward, and reply without confirming anyone was seen.</li>
            <li>Count calls and forms by source from the first week, so you can tell what the work produced.</li>
          </ol>

          <h2
            className="font-serif font-bold mb-4"
            style={{ fontFamily: "var(--font-fraunces)", fontSize: "1.5rem", color: "var(--color-text)" }}
          >
            What is Local SEO for Medical Practices?
          </h2>
          <p className="leading-relaxed mb-4" style={{ color: "var(--color-text-muted)" }}>
            Local SEO (Search Engine Optimization) is the process of improving a medical practice&rsquo;s visibility in
            geographically relevant search results. When a patient types "primary care doctor near
            me," "internist near me," or "physician accepting new patients" with a town name, Google returns a
            combination of map pack results and organic website listings — and local SEO directly influences both.
          </p>
          <p className="leading-relaxed mb-12" style={{ color: "var(--color-text-muted)" }}>
            For an independent practice, local SEO determines whether a prospective patient finds your name above or below practices
            operated by larger health systems and urgent care chains that typically invest heavily in digital marketing.
          </p>

          <h2
            className="font-serif font-bold mb-4"
            style={{ fontFamily: "var(--font-fraunces)", fontSize: "1.5rem", color: "var(--color-text)" }}
          >
            How Primara Approaches Local SEO
          </h2>
          <p className="leading-relaxed mb-4" style={{ color: "var(--color-text-muted)" }}>
            Our approach includes on-page optimization — ensuring each page of your website has a clear title tag, meta
            description, properly structured headings, and body copy that accurately reflects the services you provide
            and the areas you serve. We work with clients to identify the search terms most
            likely to bring qualified new patients to their specific practice — not generic national healthcare keywords,
            but the phrases patients are actually using when they need a primary care physician.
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
            Every SEO engagement also includes a technical health audit of your existing website — checking page load
            speed on mobile, Core Web Vitals scores, HTTPS configuration, crawlability, and sitemap integrity — so
            search engines can reliably index and rank your pages.
          </p>

          <h2
            className="font-serif font-bold mb-4"
            style={{ fontFamily: "var(--font-fraunces)", fontSize: "1.5rem", color: "var(--color-text)" }}
          >
            When to Consider Local SEO?
          </h2>
          <p className="leading-relaxed" style={{ color: "var(--color-text-muted)" }}>
            If patients within a few miles of your clinic are consistently finding and booking at competing practices
            rather than yours, local SEO may help address that visibility gap. This is especially relevant for
            independent practices competing against larger health system brands that carry significant
            domain authority from corporate parent websites. Primara works with independent practices, not hospital systems, urgent care franchises, or dental chains. No long-term
            contract required.
          </p>
          <p className="leading-relaxed mt-4" style={{ color: "var(--color-text-muted)" }}>
            Our AI search work is also written up for local markets, with separate pages for <Link prefetch={false} href="/locations/ai-seo-florida" className="underline" style={{ color: "var(--gold)", textUnderlineOffset: "3px" }}>AI search visibility for Florida practices</Link> and <Link prefetch={false} href="/locations/ai-seo-west-palm-beach" className="underline" style={{ color: "var(--gold)", textUnderlineOffset: "3px" }}>AI search visibility in West Palm Beach</Link>. Both build on <Link prefetch={false} href="/services/medical-practice-website-design" className="underline" style={{ color: "var(--gold)", textUnderlineOffset: "3px" }}>a medical practice website</Link> that search engines can read. The Business Profile side of local SEO is written up for practices in <Link prefetch={false} href="/locations/gbp-optimization-west-palm-beach" className="underline" style={{ color: "var(--gold)", textUnderlineOffset: "3px" }}>West Palm Beach</Link> and <Link prefetch={false} href="/locations/gbp-optimization-lakeland" className="underline" style={{ color: "var(--gold)", textUnderlineOffset: "3px" }}>Lakeland</Link>, and the wider SEO work for <Link prefetch={false} href="/locations/medical-seo-lakeland" className="underline" style={{ color: "var(--gold)", textUnderlineOffset: "3px" }}>practices in Polk County</Link>.
          </p>
        </div>
      </section>


      {/* Related links (contextual internal linking) */}
      <FaqSection faqs={faqs} />

      <RelatedLinks
        eyebrow="Related"
        heading="Related Services & Resources"
        items={[
          { href: "/services/seo", label: "SEO", description: "The full SEO service — technical, on-page, and content — behind every specialty page like this one." },
          { href: "/services/google-business-profile", label: "Google Business Profile", description: "Category selection, service menus, and posting cadence — the highest-leverage lever for local visibility." },
          { href: "/services/digital-marketing-for-independent-medical-practices", label: "Digital Marketing for Independent Practices", description: "How local SEO fits with the website, ads, and reviews work an independent practice needs." },
          { href: "/therapist-seo", label: "SEO for Therapists", description: "How local SEO applies to a private therapy practice, where the search terms differ from medical." },
          { href: "/seo-for-private-practices", label: "SEO for Private Practices", description: "What SEO covers for an independent practice, in plain language." },
          { href: "/seo-for-doctors", label: "SEO for Doctors", description: "Local SEO for physician practices, including crowded city markets." },
          { href: "/seo-for-primary-care-practices", label: "SEO for Primary Care Practices", description: "How primary care patients search, and what a practice needs to be found." },
          { href: "/blog/how-long-does-local-seo-take-for-medical-practices", label: "How Long Does Local SEO Take?", description: "A realistic timeline for local SEO results — no inflated promises." },
        ]}
      />
      <section style={{ backgroundColor: "var(--color-primary)", borderTop: "3px solid var(--ember)" }} aria-labelledby="seo-cta">
        <div className="mx-auto max-w-content px-6 lg:px-8 py-16 text-center">
          <h2
            id="seo-cta"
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
              href="/book-a-call"
              data-cta="localseo-bottom-book"
              className="inline-flex items-center gap-2 rounded-lg border-2 border-white px-6 font-bold text-white"
              style={{ height: "52px", fontSize: "1rem" }}
            >
              Book a Free Strategy Call
            </Link>
          </div>
          <p className="mt-6 text-sm" style={{ color: "rgba(255,255,255,0.6)" }}>
            Part of our{" "}
            <Link prefetch={false} href="/services" className="underline hover:opacity-80 text-white">
              digital marketing services
            </Link>{" "}
            for independent practices.
          </p>
        </div>
      </section>
    </main>
  );
}
