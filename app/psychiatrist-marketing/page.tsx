import type { Metadata } from "next";
import Link from "next/link";
import MoneyPage from "@/components/MoneyPage";

const T = "Psychiatrist Marketing and SEO for Private Practices | Primara";
const D = "SEO and Google Business Profile marketing for independent psychiatrists and psychiatric nurse practitioners. More new-patient calls, tracked to the call. Free strategy call.";
export const metadata: Metadata = {
  title: T,
  description: D,
  alternates: { canonical: "https://primara365.com/psychiatrist-marketing" },
  robots: { index: true, follow: true },
  openGraph: { title: T, description: D, type: "website", url: "https://primara365.com/psychiatrist-marketing", images: [{ url: "/opengraph-image", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", images: ["/opengraph-image"] },
};

const faqs = [
  { q: "How is marketing a psychiatry practice different from a therapy practice?", a: "People looking for a psychiatrist search for the medication visit itself: a psychiatrist, a medication evaluation, an ADHD evaluation, a nurse practitioner who prescribes. Many also ask whether you take their insurance or are cash pay, and whether you offer telehealth. The page, the Google profile and the phone script have to answer those first questions fast.", link: { href: "/therapist-seo", label: "Therapist SEO: how it differs" } },
  { q: "Can you write about conditions and treatments?", a: "We keep marketing copy to what your practice offers and how to book. We do not make clinical or outcome claims, and we never use patient stories or details. Anything you want said about care is written from your own words and reviewed by you before it goes live." },
  { q: "Do you handle telehealth and in-person searches both?", a: "Yes. Telehealth searches are tied to your state, in-person searches to your office and nearby towns. We set up the Google Business Profile, the service pages and the call tracking so each kind of visit is counted separately." },
  { q: "How do I know the calls are real new patients?", a: "Every call and form is tracked back to the page or Google listing it came from, and you see the counts each week. We count calls and forms, not impressions." },
  { q: "Do I need an SEO agency that works only with psychiatrists?", a: "Not necessarily. Ask whether the company works with independent medical or mental health practices, keeps clinical and outcome claims out of the copy, and reports calls and forms by source. Primara works with primary care and mental health practices, and psychiatry is one of them." },
  { q: "Is there a contract?", a: "We explain how engagements work on the free call, and whether we are a fit for your practice. There is no obligation to hire us." },
];

export default function Page() {
  return (
    <MoneyPage
      path="/psychiatrist-marketing"
      breadcrumb="Psychiatrist Marketing"
      eyebrow="Psychiatry practices"
      h1="More new-patient calls for your psychiatry practice."
      lead="SEO, Google Business Profile and call tracking for independent psychiatrists and psychiatric nurse practitioners. Patients find you when they search, and every call and form is counted."
      searches={[
        { heading: "Ready to book", terms: ["psychiatrist near me accepting new patients", "psychiatric nurse practitioner near me", "psychiatrist who takes my insurance", "psychiatrist telehealth in [state]"] },
        { heading: "Visit type", terms: ["medication management psychiatrist [city]", "adult ADHD evaluation [city]", "psychiatric evaluation near me", "cash pay psychiatrist [city]"] },
        { heading: "Local and urgent", terms: ["psychiatrist open this week [city]", "psychiatrist [neighborhood]", "private practice psychiatrist [city]"] },
      ]}
      problems={[
        { heading: "The profile says too little.", body: "Many psychiatry profiles list one category and no services. Google cannot match you to a medication or evaluation search it cannot read on your profile or site." },
        { heading: "Insurance and telehealth are hard to find.", body: "Patients leave when they cannot tell in ten seconds whether you take their plan or see patients by video. Those answers belong high on the page and on the profile." },
        { heading: "Directories get the call.", body: "Large directories rank above most practice sites. A complete profile and a page for each visit type gives your practice its own place in the results." },
        { heading: "Nobody counts the calls.", body: "If calls are not tracked to a source, you cannot tell what is working. We tie each call and form to the page or listing behind it." },
      ]}
      steps={[
        { heading: "Look", body: "We review your Google profile, website and the practices ranking above you in your area, and send you what we found." },
        { heading: "Fix the profile and the pages", body: "Categories, services, hours, insurance and telehealth details on the profile, plus a clear page for each visit type you offer." },
        { heading: "Track every call and form", body: "Call tracking and form tracking set up before anything else, so the counts you see each week are real." },
        { heading: "Keep it moving", body: "Weekly Google posts, review requests that follow the rules for healthcare, and a monthly look at what moved." },
      ]}
      after={[
        {
          heading: "What should an SEO company for psychiatrists do?",
          paragraphs: [
            <>An SEO agency for psychiatrists has a narrow job: help people who are looking for a psychiatric evaluation or medication care near them find your practice, then show you which calls came from that work. The parts are your Google Business Profile, a page for each visit type and office, and tracking on the phone and the form. Our page on <Link prefetch={false} href="/services/local-seo-for-medical-practices" style={{ color: "var(--gold)" }}>local SEO for medical practices</Link> explains the profile side.</>,
            <>Before you hire anyone, including us, ask for these in writing: who owns the profile, website and analytics accounts, which pages will be written and who approves the wording, how calls are counted without recording anything clinical, and how you leave. Google says in its <a href="https://support.google.com/business/answer/7091" rel="noopener" target="_blank" style={{ color: "var(--gold)" }}>local ranking guide</a> that you cannot request or pay for a better local position, so treat a promised spot as a warning sign.</>,
            <>Psychiatry adds its own checks. The company should publish only what you have confirmed: the ages you see, the kinds of evaluation you offer, the plans you take and whether visits are by video. If a psychiatric nurse practitioner sees patients, the page should give that title exactly, never a looser one.</>,
          ],
        },
      ]}
      faqs={faqs}
      related={[
        { href: "/therapist-seo", label: "SEO for therapists" },
        { href: "/mental-health", label: "Mental health practice marketing" },
        { href: "/services/google-business-profile", label: "Google Business Profile management" },
        { href: "/hipaa", label: "How we handle HIPAA" },
      ]}
      serviceName="Psychiatrist Marketing and SEO"
      serviceDescription="Local SEO, Google Business Profile optimization and call tracking for independent psychiatry practices."
    />
  );
}
