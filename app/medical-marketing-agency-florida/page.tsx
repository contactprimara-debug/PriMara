import type { Metadata } from "next";
import Link from "next/link";
import MoneyPage from "@/components/MoneyPage";

const path = "/medical-marketing-agency-florida";
const url = `https://primara365.com${path}`;
const title = "Medical Marketing Agency in Florida | Primara";
const description =
  "A Florida medical marketing agency for independent primary care and mental health practices: search, Google profile, ads, website and tracking.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  robots: { index: true, follow: true },
  openGraph: { title, description, url, type: "website", images: [{ url: "/opengraph-image", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", images: ["/opengraph-image"] },
};

const a = { color: "var(--gold)", textDecoration: "underline" } as const;
const In = ({ href, children }: { href: string; children: string }) => (
  <Link prefetch={false} href={href} style={a}>{children}</Link>
);
const Out = ({ href, children }: { href: string; children: string }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" style={a}>{children}</a>
);

export default function MedicalMarketingAgencyFloridaPage() {
  return (
    <MoneyPage
      path={path}
      breadcrumb="Medical Marketing Agency Florida"
      eyebrow="Florida · Primary care and mental health"
      h1="Medical Marketing Agency for Florida Practices."
      lead="One small team in West Palm Beach that runs the whole job for an independent practice: how you appear on Google, what your website does with a visitor, which ads run, and how calls and forms get counted. You deal with the two founders."
      sections={[
        {
          heading: "What does a medical marketing agency do for a Florida practice?",
          paragraphs: [
            "A medical marketing agency handles the parts that decide whether a new patient finds your practice and contacts it: Google Search and Maps, your Business Profile, your website, paid ads when they make sense, and the tracking that counts calls and forms. Primara does this for independent primary care and mental health practices in Florida.",
            "These parts depend on each other. An ad that sends people to a slow page wastes the click. A profile with last year's hours loses the caller after they found you. A website that ranks but hides the phone number collects visits and no appointments. One team looking at all of it can see which link is broken.",
          ],
        },
        {
          heading: "The whole service, part by part.",
          paragraphs: [
            <>Search. We work on the pages and technical basics that let Google show your practice for the services you offer and the places you serve. That is covered in <In href="/services/seo">SEO for medical practices</In> and, for searches with a town in them, <In href="/services/local-seo-for-medical-practices">local SEO for medical practices</In>.</>,
            <>Google Business Profile. Categories, services, hours, photos and posts are checked against what your front desk says is true today. See <In href="/services/google-business-profile">Google Business Profile management</In> for the routine.</>,
            <>Website. We fix what you have when it is sound and rebuild when it is not, with a tap-to-call button on the first screen and forms that ask nothing clinical. Details are on <In href="/services/medical-practice-website-design">medical practice website design</In>.</>,
            <>Ads. <In href="/services/google-ads">Google Ads</In> and <In href="/services/meta-ads">Meta ads</In> are added when you have open appointments and the site can handle the visitor. Ad spend is paid to the platform and is separate from our work.</>,
          ],
        },
        {
          heading: "Tracking that you can check yourself.",
          paragraphs: [
            "Before anything is judged, calls and form requests have to be counted. We set up call and form tracking so a monthly report can say how many inquiries arrived and from where, without recording symptoms, diagnoses or anything else clinical.",
            <>Search results come from Google's own tools. The <Out href="https://support.google.com/webmasters/answer/7576553">Search Console Performance report</Out> shows clicks, impressions and position for your own site, so you never have to take our word for the numbers.</>,
            "If a month brings no movement, the report says so and names what we will change next.",
          ],
        },
        {
          heading: "What to expect from any agency, including us.",
          paragraphs: [
            <>Google publishes <Out href="https://developers.google.com/search/docs/fundamentals/do-i-need-seo">advice on hiring search help</Out>. It says nobody can guarantee a first place ranking, and it warns against companies that will not explain what they intend to do. We agree with both, so we make no ranking promise.</>,
            <>Your accounts stay yours. Google's <Out href="https://support.google.com/business/answer/7353941">third-party policies for Business Profile</Out> require that the business keep ownership of its profile and be able to remove the outside company. Ask any agency, us included, who will be the owner of each account before work starts.</>,
          ],
        },
        {
          heading: "Where in Florida we work.",
          paragraphs: [
            <>We are based in West Palm Beach and work with practices around the state, meeting by phone and video. City by city detail sits on our <In href="/locations/medical-seo-florida">Florida medical search page</In> and the pages it links to. If you are still comparing firms, start with <In href="/guides/how-to-pick-a-healthcare-marketing-agency">how to pick a healthcare marketing agency</In> before you sign anything.</>,
          ],
        },
      ]}
      searches={[
        { heading: "Primary care", terms: ["primary care doctor near me", "family doctor accepting new patients", "annual physical near me", "internal medicine doctor [town]"] },
        { heading: "Mental health", terms: ["therapist near me", "counseling for anxiety [town]", "psychiatrist accepting new patients", "couples counseling [town]"] },
      ]}
      problems={[
        { heading: "Several vendors, no owner", body: "One company has the website, another the ads and a third the listing. When calls drop, each points at the others and nobody checks the whole path." },
        { heading: "Reports without calls", body: "Pages of rankings and impressions, and no plain count of how many people called or sent a form last month." },
        { heading: "Accounts you cannot reach", body: "The profile, the domain or the ad account sits under someone else's login, so changing vendors feels risky." },
      ]}
      steps={[
        { heading: "Look before we sell", body: "We review your Google profile, website and search visibility and tell you what we find, including anything you can fix yourself." },
        { heading: "Get access and counting in place", body: "You stay the owner. We are added as a user, and call and form tracking is tested with a flagged test before launch." },
        { heading: "Fix the basics first", body: "Profile facts, the first screen on a phone, broken forms and missing service pages come before new campaigns." },
        { heading: "Report every month", body: "Calls, forms, search numbers and a plain list of what changed, followed by what we plan to do next." },
      ]}
      faqs={[
        { q: "Which practices do you work with?", a: "Independent primary care and mental health practices, including family medicine, internal medicine, psychiatry and counseling. We do not work with hospital systems or unrelated industries." },
        { q: "Do you need to run ads for us?", a: "No. Ads are one tool. If your profile and website are not ready, or your schedule is already full, we would rather say so and work on those first." },
        { q: "Who owns the website, the profile and the ad account?", a: "The practice should own all of them. We are added as a manager or user, and our access can be removed without affecting your ownership." },
        { q: "Can you work with our current website?", a: "Often, yes. We check speed, structure, the phone path and the forms, then recommend a repair or a rebuild and give the reason." },
        { q: "Do you guarantee new patients or rankings?", a: "No. Google does not let anyone guarantee a position, and patient numbers depend on things outside marketing, such as your schedule and how calls are answered." },
        { q: "What does it cost to talk?", a: "The first strategy call and the practice audit are free. A yes or a no at the end is fine." },
      ]}
      related={[
        { href: "/services", label: "All services" },
        { href: "/locations/medical-seo-florida", label: "Medical SEO in Florida" },
        { href: "/guides/how-to-pick-a-healthcare-marketing-agency", label: "How to pick an agency" },
        { href: "/the-audit", label: "Free practice audit" },
      ]}
      serviceName="Medical marketing agency services for Florida practices"
      serviceDescription="Search, Google Business Profile, website, ads and lead tracking for independent primary care and mental health practices in Florida."
    />
  );
}
