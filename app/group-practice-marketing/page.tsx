import type { Metadata } from "next";
import Link from "next/link";
import MoneyPage from "@/components/MoneyPage";

const T = "Marketing for Multi-Provider and Multi-Location Medical Practices | Primara";
const D = "SEO and Google Business Profile management for independent group practices with several providers or locations. One plan, every listing and call tracked. Free strategy call.";
export const metadata: Metadata = {
  title: T,
  description: D,
  alternates: { canonical: "https://primara365.com/group-practice-marketing" },
  robots: { index: true, follow: true },
  openGraph: { title: T, description: D, type: "website", url: "https://primara365.com/group-practice-marketing", images: [{ url: "/opengraph-image", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", images: ["/opengraph-image"] },
};

const a = { color: "var(--gold)" } as const;

const faqs = [
  { q: "Does every location need its own Google profile?", a: "Each location with a staffed address that patients visit can have its own profile, and each needs its own page on the website with the same name, address and phone as the profile. We map which locations qualify and which providers should be listed.", link: { href: "/guides", label: "Practice owner guides" } },
  { q: "Should each provider have a profile too?", a: "It depends on the practice and on Google's rules for individual listings. We check each provider and only create a listing where it is allowed and useful, never duplicates." },
  { q: "How do you report across locations?", a: "One weekly count per location: calls, forms and profile actions, so you can see which office is getting patients and which needs work." },
  { q: "What about reviews across several offices?", a: "Each office asks its own patients for reviews, using a request that follows healthcare rules. We never screen who is asked, and we answer reviews without confirming anyone is a patient.", link: { href: "/services/online-reputation-management", label: "Reputation management" } },
  { q: "How do we market a group practice without the offices competing with each other?", a: "Give each office its own page and profile details, and let each one describe what happens at that address. Shared topics, such as a service the whole group offers, get one page that points to the offices. That way two of your own pages are not written to answer the same search." },
  { q: "Who do we work with?", a: "The founders, Liam Costello and Gio LaRoche, directly. No account managers." },
];

export default function Page() {
  return (
    <MoneyPage
      path="/group-practice-marketing"
      breadcrumb="Group Practice Marketing"
      eyebrow="Group and multi-location practices"
      h1="More patient calls from every location of your practice."
      lead="One plan for the listings, pages and call tracking of an independent group practice, with a weekly count for each office."
      searches={[
        { heading: "Near me", terms: ["primary care near me", "family medicine [neighborhood]", "doctor open Saturday [city]", "therapist [neighborhood]"] },
        { heading: "By provider", terms: ["Dr. [name] [city]", "nurse practitioner [city]", "female primary care doctor [city]"] },
        { heading: "By access", terms: ["doctor accepting new patients [city]", "primary care that takes [insurance] [city]", "telehealth visit [state]"] },
      ]}
      problems={[
        { heading: "Listings disagree with each other.", body: "Different phone numbers, old suites and duplicate profiles confuse Google and patients. We find every mismatch and fix it." },
        { heading: "One office gets the calls.", body: "When every location shares one page, the busiest office wins the searches. Each location needs its own page and profile details." },
        { heading: "Provider changes break the data.", body: "A provider who leaves or joins changes who accepts patients. We keep profiles and pages current." },
        { heading: "Reports hide the weak office.", body: "A single total for the practice hides where calls are coming from. We count each location separately." },
      ]}
      steps={[
        { heading: "Map every listing", body: "We list every location and provider, find duplicates and mismatches, and decide what each profile should say." },
        { heading: "Build a page per location", body: "Clear address, phone, hours, services and providers on each page, matched to the profile." },
        { heading: "Track each office", body: "Call and form tracking by location so the weekly counts are separate." },
        { heading: "Keep it current", body: "Weekly posts, review requests and updates whenever a provider or hours change." },
      ]}
      after={[
        {
          heading: "How to market a group practice office by office",
          paragraphs: [
            "To market a group practice, start with a simple inventory rather than a campaign. Write down every office, its address as it appears on the door, its phone number, its hours, the services offered there and the clinicians who see patients there. Most gaps show up in this table before any search tool is opened: an old suite number, a clinician listed at the wrong office or two offices sharing one phone line that nobody can count separately.",
            "Next, give each office a page of its own. A useful location page says who can be seen there, what can be booked, which plans the office says it accepts, how to get in touch and what a first visit involves. It should not be a copy of the next office with the town name changed, because a patient comparing two addresses needs to see the real differences.",
            <>Then match each page to its profile. Google&apos;s guidelines say there should be only one profile per business location, and they set separate conditions for individual practitioners. Read <Link prefetch={false} href="/guides/individual-practitioner-profile-versus-the-practice-profile-on-google-for-a-counseling-practice-with-several-clinicians" style={a}>practitioner profile versus practice profile</Link> before anyone creates a listing for a clinician.</>,
          ],
        },
        {
          heading: "Where group marketing usually goes wrong",
          paragraphs: [
            "The first failure is one shared phone number and one shared form. Calls arrive, the front desk is busy, and no one can say which office the caller wanted. Separate tracked numbers or a clear location choice on the form fix this, and the count becomes something a partner meeting can act on.",
            "The second is ownership. In a group, profiles are often opened by whoever had time that week, under a personal email address. Move each profile under an account the practice controls, keep a second owner, and remove access when someone leaves. The third is silence after a change: a clinician moves offices or a location adds hours, and the website, the profile and the insurer directories are updated in different months or not at all.",
            <>A short change routine solves most of this. One person receives every change, updates the list first and then works through the places that show it. Our guide on <Link prefetch={false} href="/guides/what-to-update-when-a-provider-joins-or-leaves-a-medical-practice" style={a}>what to update when a provider joins or leaves</Link> gives the order.</>,
          ],
        },
        {
          heading: "What to decide as partners",
          paragraphs: [
            "Agree on which offices need more patients now, since a full office does not need the same push as a new one. Agree on who approves page text and who answers reviews for each location. Decide what one report looks like: calls and forms per office, the same way every week, so a quiet location is visible early instead of hidden inside a healthy total.",
          ],
        },
      ]}
      faqs={faqs}
      related={[
        { href: "/services/local-seo-for-medical-practices", label: "Local SEO for medical practices" },
        { href: "/services/google-business-profile", label: "Google Business Profile management" },
        { href: "/locations", label: "Locations we serve" },
        { href: "/primary-care", label: "Primary care practice marketing" },
      ]}
      serviceName="Group Practice Marketing"
      serviceDescription="Local SEO, Google Business Profile management and call tracking for multi-provider and multi-location independent practices."
    />
  );
}
