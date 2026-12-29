import type { Metadata } from "next";
import Link from "next/link";
import MoneyPage from "@/components/MoneyPage";

const T = "Google Ads vs SEO for Medical and Therapy Practices | Primara";
const D = "Google Ads vs SEO for a medical or therapy practice: how each brings in new patients, where each falls short and how to choose. Free strategy call with the founders.";
const path = "/google-ads-vs-seo-for-medical-practices";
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
  { q: "Should a therapy practice use Google Ads or SEO?", a: "It depends on your area, your open slots and how many practices compete near you. People searching for a therapist often compare several local options, so a strong Google profile and genuine reviews matter. Ads can add calls when you need openings filled sooner.", link: { href: "/therapist-seo", label: "SEO for therapists" } },
  { q: "Which is faster, Google Ads or SEO?", a: "Ads can start sending visitors once a campaign is approved and running. SEO builds over months, and it depends on your market and the current state of your profile and site. That is why some practices use both: ads while SEO builds." },
  { q: "What happens when I stop paying for ads?", a: "The visits and calls from the ads stop. SEO work, such as a complete profile and strong service pages, keeps working after the work is done, though it needs upkeep to hold its place." },
  { q: "Can ads and SEO work together?", a: "Yes. Ads show what searches turn into calls, and that can guide which pages SEO should build. A good website and a tracked phone number help both, because they decide how many visitors become calls.", link: { href: "/services/google-ads", label: "Google Ads for medical practices" } },
  { q: "Are there healthcare rules for advertising on Google?", a: "Yes. Google has policies for healthcare advertising, and patient privacy rules limit how you can track and retarget. We keep patient details out of ad and tracking data, and we make no clinical or outcome claims in the ads or on the pages." },
  { q: "How would I know which one is working for my practice?", a: "By counting calls and form submissions from each source, not clicks or impressions. We set up call and form tracking first, so you can see which source produced each new patient request." },
];

export default function Page() {
  return (
    <MoneyPage
      path={path}
      breadcrumb="Google Ads vs SEO"
      eyebrow="Choosing a channel"
      h1="Google Ads vs SEO for a medical or therapy practice."
      lead="Google Ads put your practice at the top of the results for chosen searches while the campaign runs, and you pay for each click. SEO builds visibility in the map and regular results over months, without a per-click charge. The right mix depends on your market, your open appointments and your website."
      sections={[
        {
          heading: "How each one brings in patients",
          paragraphs: [
            <>With <Link prefetch={false} href="/services/google-ads" style={a}>Google Ads</Link>, you bid to appear at the top of the results for chosen searches, and you pay when someone clicks. It can start sending visitors soon after launch, and you control the searches, the area and the schedule. An agency may also suggest <Link prefetch={false} href="/guides/google-ads-performance-max-medical-practice" style={a}>a Performance Max campaign</Link>, which hands more of those choices to Google. When the budget stops, the visits stop, and <Link prefetch={false} href="/guides/what-happens-to-calls-when-you-pause-google-ads" style={a}>what happens to calls when you pause Google Ads</Link> shows how to plan that gap.</>,
            <>With <Link prefetch={false} href="/services/seo" style={a}>SEO</Link>, you improve how Google reads your profile and your site so your practice appears in the map and organic results without paying per click. It takes longer to show results, but the work keeps paying after it is done, as long as you keep it current.</>,
          ],
        },
        {
          heading: "Which fits which practice",
          paragraphs: [
            <>Ads fit best when you have open appointments to fill soon, a website and phone number that already turn visitors into calls, and a service patients search for directly. SEO fits best when you want steady calls that do not depend on a budget, and when your profile and site have gaps that cost you calls today. If you go with ads, <Link prefetch={false} href="/guides/google-ads-bid-strategy-small-practice-budget" style={a}>choose the bid strategy from what you can actually count</Link>.</>,
            <>If a campaign is already live and the phone stays quiet, run the check for <Link prefetch={false} href="/guides/google-ads-clicks-but-no-calls-medical-practice" style={a}>Google Ads clicks but no calls</Link> before you change channels. A campaign also needs a clear area, so decide <Link prefetch={false} href="/guides/google-ads-location-targeting-for-a-medical-practice" style={a}>which towns should see your practice ad</Link> before it goes live. Ads can also stop for account reasons, so read <Link prefetch={false} href="/guides/google-ads-account-suspended-medical-practice" style={a}>what to do if Google Ads suspends the account</Link> before you depend on them, and check <Link prefetch={false} href="/guides/google-ads-search-partners-setting-medical-practice" style={a}>whether search partner sites should show your ad</Link>.</>,
            <>For therapy practices, many searchers compare several local providers, so a strong profile and good reviews carry weight; see <Link prefetch={false} href="/blog/psychology-today-vs-google-seo-for-therapists" style={a}>Psychology Today vs Google SEO for therapists</Link>. For medical practices, insurance and location questions decide a lot, which is why <Link prefetch={false} href="/seo-for-doctors" style={a}>SEO for doctors</Link> puts those answers high on the page.</>,
            <>Whichever channel you pick, count what it produces: <Link prefetch={false} href="/guides/cost-per-new-patient-for-a-primary-care-practice" style={a}>how to work out the cost per new patient</Link> shows how to compare ad spend and SEO fees against first visits (and if a day looks high, <Link prefetch={false} href="/guides/google-ads-spent-more-than-your-daily-budget" style={a}>why Google Ads can spend more than the daily budget</Link> explains the limit), and a therapy practice can read <Link prefetch={false} href="/guides/seo-vs-google-ads-for-a-therapy-practice" style={a}>SEO versus Google Ads for a therapy practice</Link> for the counseling version of this comparison.</>,
          ],
        },
        {
          heading: "How we help you decide",
          paragraphs: [
            <>We look at your Google profile, your site and the practices competing in your area, then tell you plainly where we would start and why. Whatever you choose, call and form tracking comes first, so you can count new-patient requests by source. Our <Link prefetch={false} href="/seo-for-private-practices" style={a}>SEO for private practices</Link> page explains the organic side in more detail.</>,
          ],
        },
      ]}
      searches={[
        { heading: "Comparing channels", terms: ["google ads vs seo for therapy practices", "seo vs google ads for doctors", "ppc or seo for a medical practice", "is google ads worth it for a therapist"] },
        { heading: "Starting with paid", terms: ["google ads for medical practices", "primary care google ads", "ppc for therapists", "medical google ads agency"] },
        { heading: "Starting with organic", terms: ["local seo for medical practices", "seo for private practices", "how to rank on google maps for a practice"] },
      ]}
      problems={[
        { heading: "Ads send clicks to a weak page.", body: "If the landing page does not answer insurance, location and booking questions quickly, the click is wasted. The page decides how many clicks turn into calls." },
        { heading: "SEO is judged on the wrong number.", body: "Traffic and rankings are not patients. The count that matters is calls and forms, so tracking has to be in place from day one." },
        { heading: "Calls are not tied to a source.", body: "Without tracking you cannot tell whether a new patient came from an ad, the map or the website. We set that up before spending on anything else." },
        { heading: "Privacy rules are ignored.", body: "Healthcare advertising has limits on what can be tracked and targeted. We keep patient details out of ad and tracking data." },
      ]}
      steps={[
        { heading: "Look", body: "We review your Google profile, website and local competition, and send you what we found." },
        { heading: "Set up tracking", body: "Call and form tracking go in first, so every channel can be counted by new-patient requests." },
        { heading: "Start where the gap is", body: "We tell you plainly whether to begin with the profile and pages, with ads, or with both, and why." },
        { heading: "Review and adjust", body: "Weekly counts, a monthly look at what moved, and changes based on calls, not clicks." },
      ]}
      faqs={faqs}
      related={[
        { href: "/services/google-ads", label: "Google Ads for medical practices" },
        { href: "/services/seo", label: "SEO for medical practices" },
        { href: "/seo-for-private-practices", label: "SEO for private practices" },
        { href: "/therapist-seo", label: "SEO for therapists" },
        { href: "/services/patient-acquisition-ads", label: "Patient acquisition ads" },
      ]}
      serviceName="Google Ads and SEO Strategy for Medical Practices"
      serviceDescription="Guidance on choosing and combining Google Ads and local SEO for independent medical and therapy practices, with call and form tracking."
    />
  );
}
