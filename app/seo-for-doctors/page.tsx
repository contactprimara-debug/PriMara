import type { Metadata } from "next";
import Link from "next/link";
import MoneyPage from "@/components/MoneyPage";

const T = "SEO for Doctors: How New Patients Find You | Primara";
const D = "SEO for doctors: a complete Google profile, a page for each service and tracked calls, so patients searching for a physician can find you. Free call.";
const path = "/seo-for-doctors";
export const metadata: Metadata = {
  title: T,
  description: D,
  alternates: { canonical: `https://primara365.com${path}` },
  robots: { index: true, follow: true },
  openGraph: { title: T, description: D, type: "website", url: `https://primara365.com${path}`, images: [{ url: "/opengraph-image", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", images: ["/opengraph-image"] },
};

const a = { color: "var(--gold)" } as const;

const faqs = [
  { q: "What does SEO for doctors involve?", a: "It is the work that helps your practice appear when people in your area search for a doctor. It centers on your Google Business Profile, a page on your website for each service and each town you serve, accurate details wherever your practice is listed, and genuine reviews." },
  { q: "Can you help a doctor in Miami, Tampa or another large city?", a: "Yes. We work with independent practices across Florida and outside the state. In a big market, competition is stronger, so the work is more specific: separate pages for the neighborhoods and services you want, a fully built profile and steady reviews. Our Florida page shows how a statewide approach is set up market by market.", link: { href: "/locations/medical-seo-florida", label: "Medical SEO in Florida" } },
  { q: "Does SEO work for doctors who are not taking new patients from every insurance?", a: "Yes. The pages and the profile can say plainly which plans you accept and which visits you offer, so the people who call are the ones you can see. Clear answers up front also cut calls you cannot use." },
  { q: "What do SEO services for doctors include?", a: "A review of your Google profile and website, fixes to the profile categories, services and hours, a page for each service and area you serve, call and form tracking, and a regular check of which searches and pages bring contact. Ask any company to list these in writing before work starts." },
  { q: "Will you make medical claims on my site?", a: "No. We write about what your practice offers and how to book. We make no clinical or outcome claims, we never use patient stories or details, and you review anything written about your practice before it goes live." },
  { q: "How do I know the calls are real new patients?", a: "Every call and form is tracked back to the page or Google listing it came from, and you see the counts each week. We count calls and forms, not impressions." },
  { q: "Should I run Google Ads or invest in SEO?", a: "They do different jobs. Ads can bring calls while you build; SEO builds visibility that does not stop when a budget does. Most practices need to look at their own market to decide. We compare the two in a separate guide.", link: { href: "/google-ads-vs-seo-for-medical-practices", label: "Google Ads vs SEO for medical practices" } },
];

export default function Page() {
  return (
    <MoneyPage
      path={path}
      breadcrumb="SEO for Doctors"
      eyebrow="Physician practices"
      h1="SEO for doctors who want more local new-patient calls."
      lead="SEO for doctors comes down to a few things: a complete Google Business Profile, a page on your website for each service and town you serve, and tracked calls and forms. Together they help people nearby find your practice when they search for a doctor, and show you which searches turn into calls."
      sections={[
        {
          heading: "How local SEO works for a doctor",
          paragraphs: [
            "When someone searches for a doctor, Google usually shows a map with three practices first, then the regular results. Both draw on your Google Business Profile and your website. A profile with the right primary category, a full list of services and current hours gives Google what it needs to match you to the search. A website with a separate page for each service, written for patients, gives it a page worth showing.",
            <>We start with those two pieces and with call tracking, then build outward. Our <Link prefetch={false} href="/services/local-seo-for-medical-practices" style={a}>local SEO for medical practices and doctors</Link> page lists the full scope, and <Link prefetch={false} href="/services/google-business-profile" style={a}>Google Business Profile management</Link> covers the profile side in detail.</>,
          ],
        },
        {
          heading: "Big cities and crowded markets",
          paragraphs: [
            "In a large metro such as Miami or Tampa, many practices compete for the same searches, and a single generic page will not be enough. The practices that win tend to be specific: a page for each service, a page for each area they want to serve, and a profile that matches what the website says. People also search by neighborhood, by insurance and by visit type, so each of those becomes its own page and its own line on the profile.",
            "We never invent local detail. A page about a town only says what is true about your practice and your address, and it answers the practical questions a patient has before calling: what you offer, who it is for and how to book.",
          ],
        },
        {
          heading: "What you can expect to see",
          paragraphs: [
            <>You see weekly counts of calls and forms, and which page or Google listing each one came from. Profile and tracking fixes usually show first, and new pages take longer to build visibility. We explain the realistic timeline in <Link prefetch={false} href="/blog/how-long-does-local-seo-take-for-medical-practices" style={a}>how long local SEO takes for medical practices</Link>, and we will give you our honest read on your market on the free call.</>,
          ],
        },
      ]}
      searches={[
        { heading: "Ready to book", terms: ["doctor near me accepting new patients", "[specialty] doctor in [city]", "doctor who takes my insurance", "same-week doctor appointment [city]"] },
        { heading: "Doctors comparing marketing help", terms: ["seo for doctors", "local seo for doctors", "medical practice local seo company", "doctor marketing in [city]"] },
        { heading: "Near me and neighborhood", terms: ["doctor [neighborhood]", "primary care physician near me", "private practice physician [city]"] },
      ]}
      problems={[
        { heading: "The profile uses the wrong category.", body: "A broad or incorrect primary category keeps you out of the searches that matter. The right category and a full services list are the first fixes." },
        { heading: "Services share one page.", body: "When every service sits on one page, none of them can rank. Each service you want patients to call about needs its own page." },
        { heading: "Insurance and booking are buried.", body: "Patients leave when they cannot tell quickly whether you take their plan or how to book. Those answers belong high on the page and on the profile." },
        { heading: "No one is counting calls.", body: "If calls are not tracked to a source, you cannot tell what is working. We tie each call and form to the page or listing behind it." },
      ]}
      steps={[
        { heading: "Look", body: "We review your Google profile, website and the practices ranking above you in your market, and send you what we found." },
        { heading: "Fix the profile and the pages", body: "Category, services, hours and insurance details on the profile, plus a clear page for each service and area you serve." },
        { heading: "Track every call and form", body: "Call tracking and form tracking set up before anything else, so the weekly counts are real." },
        { heading: "Keep it moving", body: "Weekly Google posts, review requests that follow healthcare rules, and a monthly look at what moved." },
      ]}
      after={[
        {
          heading: "SEO services for doctors: what you should be able to see",
          paragraphs: [
            "Before signing with anyone, ask to see each service as a thing you can check. The profile work should show as a list of changed categories, services, hours and photos. The website work should show as named pages with addresses you can open. The tracking work should show as a count of calls and forms that your front desk can compare with its own log.",
            <>Ask who owns the accounts. The practice should keep the domain, the website, the Business Profile and the analytics, with the company added as a user that can be removed. Our guide on <Link prefetch={false} href="/guides/who-should-own-a-medical-practices-google-accounts-and-domain" style={a}>who should own a practice&apos;s Google accounts</Link> sets this out.</>,
          ],
        },
        {
          heading: "SEO for doctors in Miami and other dense markets",
          paragraphs: [
            "A doctor in Miami competes with practices a few streets away, so the useful question is which searches your office can honestly answer. List the services you want more of, the neighborhoods your patients already come from and the languages your staff speak. Each item that is true for your practice can be stated on the profile or a page. Anything that is not true stays off.",
            <>Then watch where the calls come from for several weeks before adding more pages. Our page on <Link prefetch={false} href="/locations/miami-fl" style={a}>medical marketing in Miami</Link> covers the local setup.</>,
          ],
        },
      ]}
      faqs={faqs}
      related={[
        { href: "/services/local-seo-for-medical-practices", label: "Local SEO for medical practices" },
        { href: "/seo-for-private-practices", label: "SEO for private practices" },
        { href: "/seo-for-primary-care-practices", label: "SEO for primary care practices" },
        { href: "/blog/what-is-local-seo-for-doctors", label: "What is local SEO for doctors?" },
        { href: "/locations/miami-fl", label: "Medical marketing in Miami" },
      ]}
      serviceName="SEO for Doctors"
      serviceDescription="Local SEO, Google Business Profile optimization and call tracking for physician practices."
    />
  );
}
