import type { Metadata } from "next";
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

const faqs = [
  { q: "Does every location need its own Google profile?", a: "Each location with a staffed address that patients visit can have its own profile, and each needs its own page on the website with the same name, address and phone as the profile. We map which locations qualify and which providers should be listed.", link: { href: "/guides", label: "Practice owner guides" } },
  { q: "Should each provider have a profile too?", a: "It depends on the practice and on Google's rules for individual listings. We check each provider and only create a listing where it is allowed and useful, never duplicates." },
  { q: "How do you report across locations?", a: "One weekly count per location: calls, forms and profile actions, so you can see which office is getting patients and which needs work." },
  { q: "What about reviews across several offices?", a: "Each office asks its own patients for reviews, using a request that follows healthcare rules. We never screen who is asked, and we answer reviews without confirming anyone is a patient.", link: { href: "/services/online-reputation-management", label: "Reputation management" } },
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
