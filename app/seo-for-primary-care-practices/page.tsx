import type { Metadata } from "next";
import Link from "next/link";
import MoneyPage from "@/components/MoneyPage";

const T = "Primary Care SEO: Get Found by Local Patients | Primara";
const D = "SEO for primary care practices: Google Business Profile, a page for each service and tracked calls so more local patients find you. Free strategy call.";
const path = "/seo-for-primary-care-practices";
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
  { q: "What is primary care SEO?", a: "It is the work of making a primary care practice easy to find when people nearby search for a family doctor, an internist or a new primary care provider. It covers your Google Business Profile, a website page for each service, consistent practice details and tracking for calls and forms." },
  { q: "Which Google category should a primary care practice use?", a: "The primary category should match the main kind of care you provide, such as family practice or internal medicine, with other categories added only where they are true. Our guide to primary care categories walks through the choices.", link: { href: "/blog/gbp-categories-for-primary-care-doctors", label: "GBP categories for primary care doctors" } },
  { q: "How is primary care SEO different from marketing a specialist?", a: "People searching for primary care are usually looking for a long-term provider, so they check insurance, location, hours and how quickly they can be seen. The pages and the profile need to answer those quickly, and reviews matter more." },
  { q: "Does this work for direct primary care or concierge practices?", a: "Yes. Those models search differently, because patients are comparing membership options rather than insurance networks. We build the pages around how your model works, and we cover each on its own page.", link: { href: "/specialties/direct-primary-care", label: "Direct primary care marketing" } },
  { q: "Will you make clinical claims or use patient stories?", a: "No. We write about what your practice offers and how to book, never about outcomes, and we never use patient details. You review anything written about your practice before it goes live." },
  { q: "How will I know it is working?", a: "We count calls and forms and tie each to the page or Google listing it came from. You see the counts every week, and we look at what moved each month." },
];

export default function Page() {
  return (
    <MoneyPage
      path={path}
      breadcrumb="SEO for Primary Care Practices"
      eyebrow="Primary care"
      h1="Primary care SEO that fills your schedule with local patients."
      lead="Primary care SEO makes your practice show up when nearby people search for a family doctor or a new primary care provider. It rests on a complete Google Business Profile, a page for each service, accurate insurance and hours, and tracked calls, so you see which searches become booked visits."
      sections={[
        {
          heading: "What primary care patients search for",
          paragraphs: [
            "Someone looking for a primary care provider is usually choosing a long-term relationship, so they compare carefully. They search for a doctor near them, check whether the practice takes their insurance, look at hours and read recent reviews. The practices that win are the ones that make those answers easy to find on the Google profile and on the first screen of the website.",
            <>Primary care also splits into distinct search patterns: <Link prefetch={false} href="/specialties/family-medicine" style={a}>family medicine</Link>, <Link prefetch={false} href="/specialties/internal-medicine" style={a}>internal medicine</Link>, <Link prefetch={false} href="/specialties/pediatrics" style={a}>pediatrics</Link> and <Link prefetch={false} href="/specialties/geriatrics" style={a}>geriatrics</Link> each draw different people with different questions. We build pages around the people your practice actually sees.</>,
          ],
        },
        {
          heading: "The three pieces of primary care SEO",
          paragraphs: [
            <>First, the Google Business Profile: the right primary category, a complete services list, correct hours and a link to the right page. Our guide to <Link prefetch={false} href="/blog/gbp-categories-for-primary-care-doctors" style={a}>primary care GBP categories</Link> covers this in detail. Second, the website: one page per service and per area you serve, written in plain language with insurance and booking details placed high. Third, measurement: call and form tracking so you know which pages and listings produce new patients.</>,
            <>This is the same foundation we describe on our <Link prefetch={false} href="/primary-care" style={a}>primary care marketing</Link> page, and the full scope sits in our <Link prefetch={false} href="/services/local-seo-for-medical-practices" style={a}>local SEO service</Link>. If you are deciding between paid ads and SEO, see <Link prefetch={false} href="/google-ads-vs-seo-for-medical-practices" style={a}>Google Ads vs SEO for medical practices</Link>.</>,
          ],
        },
        {
          heading: "What we do not do",
          paragraphs: [
            "We do not promise rankings, we do not make clinical or outcome claims, and we do not use patient details in marketing or tracking. Everything written about your practice is based on what you tell us and is reviewed by you before it goes live. If we are not a fit for your practice, we will say so on the free call.",
          ],
        },
      ]}
      after={[
        {
          heading: "A primary care SEO checklist for this month",
          paragraphs: [
            "Start with the Google profile. Confirm that the primary category matches the care most patients come for, that every service you really offer is listed, and that the hours match the hours someone picks up the phone. Then search your own practice from a phone and tap the number, to make sure it rings the front desk.",
            "Next, look at the website with a new patient in mind. Within the first screen they should learn whether you are accepting new patients, which plans you take, where the office is and how to book. A family practice with one page for adults and children alike often loses both searches, so give each real service its own page.",
            <>Last, count. Write down calls and form requests for one month, and note which came from the profile. Our <Link prefetch={false} href="/guides/primary-care-patient-acquisition-playbook" style={a}>primary care patient acquisition playbook</Link> shows how to read those numbers against booked first visits.</>,
          ],
        },
      ]}
      searches={[
        { heading: "Ready to book", terms: ["primary care doctor near me accepting new patients", "family doctor [city]", "primary care physician who takes my insurance", "same-week primary care appointment"] },
        { heading: "Practices comparing marketing help", terms: ["primary care seo", "primary care practice seo agency", "primary care marketing", "seo for family medicine practices"] },
        { heading: "Care model", terms: ["direct primary care [city]", "concierge doctor [city]", "internal medicine near me", "pediatrician near me"] },
      ]}
      problems={[
        { heading: "The profile lists only one thing.", body: "A single category and no services leaves Google guessing. A complete profile tells it exactly which primary care searches you fit." },
        { heading: "Insurance answers are hard to find.", body: "Patients leave when they cannot tell quickly whether you take their plan. Put it high on the page and on the profile." },
        { heading: "One page for every kind of care.", body: "Family medicine, internal medicine, pediatrics and annual visits each need their own page if you want each to be found." },
        { heading: "Calls go uncounted.", body: "Without call and form tracking you cannot tell which pages and listings bring in patients. We set that up first." },
      ]}
      steps={[
        { heading: "Look", body: "We review your Google profile, website and the practices ranking above you in your area, and send you what we found." },
        { heading: "Fix the profile and the pages", body: "Categories, services, insurance and hours on the profile, plus a clear page for each kind of visit you offer." },
        { heading: "Track every call and form", body: "Call and form tracking set up before anything else, so the weekly counts are real." },
        { heading: "Keep it moving", body: "Weekly Google posts, review requests that follow healthcare rules, and a monthly look at what moved." },
      ]}
      faqs={faqs}
      related={[
        { href: "/primary-care", label: "Primary care marketing" },
        { href: "/seo-for-doctors", label: "SEO for doctors" },
        { href: "/services/local-seo-for-medical-practices", label: "Local SEO for medical practices" },
        { href: "/specialties/family-medicine", label: "Family medicine marketing" },
        { href: "/blog/gbp-categories-for-primary-care-doctors", label: "GBP categories for primary care" },
      ]}
      serviceName="SEO for Primary Care Practices"
      serviceDescription="Local SEO, Google Business Profile optimization and call tracking for independent primary care practices."
    />
  );
}
