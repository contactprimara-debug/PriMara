import type { Metadata } from "next";
import Link from "next/link";
import MoneyPage from "@/components/MoneyPage";

const T = "SEO for Private Practices: What It Is and What It Includes | Primara";
const D = "SEO for private practices explained: Google Business Profile, service pages and call tracking that bring in new patient calls. Free strategy call with the founders.";
const path = "/seo-for-private-practices";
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
  { q: "What is SEO for a private practice?", a: "It is the work of making your practice appear when people near you search for the care you offer. That means a complete Google Business Profile, a website with a clear page for each service, consistent practice details across the web, and tracking that shows which searches lead to calls and forms." },
  { q: "Is SEO different for a private practice than for a hospital group?", a: "Yes. A large system can rely on its name and a big website. An independent practice wins on local detail: the right Google categories, accurate services, real reviews and a page that answers what a patient wants to know before calling. Our local SEO service page lays out that work step by step.", link: { href: "/services/local-seo-for-medical-practices", label: "Local SEO for medical practices" } },
  { q: "Do you work with therapists and psychiatrists as well as medical practices?", a: "Yes. Therapy, psychiatry, primary care and other independent practices are all private practices, but patients search for each differently, so the pages and the Google profile are built around how your kind of practice is actually found.", link: { href: "/therapist-seo", label: "SEO for therapists" } },
  { q: "How will I know if it is working?", a: "We count calls and form submissions, not impressions. Each call and form is tied to the page or Google listing it came from, and you see the counts each week. Rankings and traffic are shown too, but the call count is the number that matters." },
  { q: "How long does SEO take for a private practice?", a: "It builds over months, not days, and it depends on your area, how many practices compete there and the state of your profile and site today. Profile and tracking fixes can show up sooner than new pages. We will tell you plainly what we expect after we look at your practice.", link: { href: "/blog/how-long-does-local-seo-take-for-medical-practices", label: "How long does local SEO take?" } },
  { q: "Do you follow HIPAA and healthcare advertising rules?", a: "We keep patient information out of marketing and tracking, we make no clinical or outcome claims, and review requests follow the rules for healthcare. You review anything written about your practice before it goes live.", link: { href: "/hipaa", label: "How we handle HIPAA" } },
];

export default function Page() {
  return (
    <MoneyPage
      path={path}
      breadcrumb="SEO for Private Practices"
      eyebrow="Independent practices"
      h1="SEO for private practices that need more new-patient calls."
      lead="SEO for a private practice means showing up when people nearby search for the care you offer. It combines a complete Google Business Profile, a website with a page for each service, and call and form tracking, so you can see which searches bring in new patients."
      sections={[
        {
          heading: "What SEO for a private practice includes",
          paragraphs: [
            "A private practice has three places where a new patient can find you: the map results on Google, the regular search results, and the answers that AI tools give when someone asks for a provider nearby. Good SEO covers all three with the same groundwork, so we start there instead of chasing each one separately.",
            "The groundwork is a Google Business Profile with the right primary category, a full list of services, accurate hours and a link to the right page. Next comes a website where each service and each location you serve has its own page, written in plain language a patient can read in a minute. The last piece is measurement: a phone number and a form that are tracked, so every call and request can be traced back to where it started.",
            <>The same approach applies whether you run a medical, therapy or psychiatry practice, though the searches differ. See our pages on <Link prefetch={false} href="/therapist-seo" style={a}>SEO for therapists</Link> and <Link prefetch={false} href="/psychiatrist-marketing" style={a}>psychiatrist marketing</Link> for how those differ, or the full <Link prefetch={false} href="/services/local-seo-for-medical-practices" style={a}>local SEO service</Link> for the complete list.</>,
          ],
        },
        {
          heading: "Why independent practices need a different plan",
          paragraphs: [
            "A hospital system can lean on a recognised name and a large website. An independent practice cannot, and does not need to. Google describes local results as a mix of relevance, distance and prominence, and a small practice can do well on all three by being specific: a precise category, a page for each thing you do, and a steady flow of genuine reviews.",
            "That is also why generic marketing falls short. A page that says you offer quality care gives Google and patients nothing to act on. A page that says which visits you offer, who they are for, how to book and what to expect gives both of them something to use. We write pages that answer the question a patient typed in, with no clinical claims and no promises about outcomes.",
          ],
        },
        {
          heading: "How you judge whether it is working",
          paragraphs: [
            <>The measure is calls and forms from new patients. Rankings and traffic are useful for diagnosis, but they do not pay for a practice. We set up call and form tracking first, show you the counts every week, and look at which pages and Google listings the calls came from. If you are weighing paid ads against SEO, we explain the trade-offs in <Link prefetch={false} href="/google-ads-vs-seo-for-medical-practices" style={a}>Google Ads vs SEO for medical practices</Link>.</>,
          ],
        },
      ]}
      after={[
        {
          heading: "Local SEO for private practices, step by step",
          paragraphs: [
            "Local SEO for private practices is the part that decides whether you appear in the map results for nearby searches. It begins with one accurate profile per real location, the same name, address and phone on every listing, and a website page that matches each service on the profile.",
            "A solo counselor and a four-provider medical office need different amounts of work, but the order is the same. Fix wrong details first, because a patient who calls a dead number is lost however well you rank. Then fill the gaps in services and pages, then ask real patients for reviews in a way that protects their privacy.",
            <>Once a practice grows to several providers or a second office, the work changes from one listing to many; our page on <Link prefetch={false} href="/group-practice-marketing" style={a}>marketing for group practices</Link> covers that stage.</>,
            "If patients see you only by video, or you work from a home address you do not publish, the map rules differ. Say so early, so the plan leans on your website and service area rather than on a street pin you cannot show.",
          ],
        },
      ]}
      searches={[
        { heading: "Looking for a provider", terms: ["[specialty] near me accepting new patients", "private practice [specialty] in [city]", "[specialty] open this week", "[specialty] who takes my insurance"] },
        { heading: "Looking for a marketing partner", terms: ["seo for private practices", "local seo for private practices", "medical practice seo company", "seo agency for independent practices"] },
        { heading: "Comparing options", terms: ["google ads vs seo for a practice", "how to get more patients online", "how to rank on google maps for a practice"] },
      ]}
      problems={[
        { heading: "The Google profile is half filled in.", body: "Many practices have one category, no services and an old description. Google cannot match you to searches it cannot read on your profile." },
        { heading: "One page tries to cover everything.", body: "When every service sits on a single page, none of them can rank on its own. Each service and each location you serve needs its own page." },
        { heading: "Reviews are thin or unanswered.", body: "A steady flow of genuine reviews, answered in a way that respects patient privacy, is part of how Google judges a local practice." },
        { heading: "Nobody counts the calls.", body: "Without call and form tracking you are guessing. We tie each call and form to the page or listing behind it before we change anything else." },
      ]}
      steps={[
        { heading: "Look", body: "We review your Google profile, your website and the practices ranking above you, and send you what we found." },
        { heading: "Fix the profile and the pages", body: "Categories, services, hours and descriptions on the profile, plus a clear page for each service and location." },
        { heading: "Track every call and form", body: "Call and form tracking set up before anything else, so the weekly counts are real." },
        { heading: "Keep it moving", body: "Weekly Google posts, review requests that follow healthcare rules, and a monthly look at what moved." },
      ]}
      faqs={faqs}
      related={[
        { href: "/services/local-seo-for-medical-practices", label: "Local SEO for medical practices" },
        { href: "/seo-for-doctors", label: "SEO for doctors" },
        { href: "/services/google-business-profile", label: "Google Business Profile management" },
        { href: "/group-practice-marketing", label: "Group practice marketing" },
        { href: "/new-medical-practice-marketing", label: "Marketing a new practice" },
      ]}
      serviceName="SEO for Private Practices"
      serviceDescription="Local SEO, Google Business Profile optimization and call tracking for independent medical, therapy and psychiatry practices."
    />
  );
}
