import type { Metadata } from "next";
import MoneyPage from "@/components/MoneyPage";

const T = "Marketing a New Medical Practice: Get Your First Patients | Primara";
const D = "Opening a primary care or mental health practice? We set up your Google Business Profile, website and call tracking so new patients can find you from week one. Free strategy call.";
export const metadata: Metadata = {
  title: T,
  description: D,
  alternates: { canonical: "https://primara365.com/new-medical-practice-marketing" },
  robots: { index: true, follow: true },
  openGraph: { title: T, description: D, type: "website", url: "https://primara365.com/new-medical-practice-marketing", images: [{ url: "/opengraph-image", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", images: ["/opengraph-image"] },
};

const faqs = [
  { q: "When should marketing start for a practice that has not opened yet?", a: "Before the doors open. The Google Business Profile needs time to be verified, and the website and call tracking should be live before the first patient calls. Starting two to three months ahead is a good target.", link: { href: "/guides/new-practice-marketing-checklist", label: "Read the new practice marketing checklist" } },
  { q: "What if I have no reviews and no website yet?", a: "That is the normal starting point. We build the site and profile first, then set up a simple, rule-following way to ask real patients for reviews once you are seeing them." },
  { q: "Will a new practice rank on Google Maps?", a: "Not instantly, and we do not promise a position. A complete, verified profile with the right categories and services gives you the best start, and we report the real movement each month." },
  { q: "Do I need paid ads at launch?", a: "Sometimes, for a short stretch while the profile builds trust. We tell you honestly whether ads make sense for your market on the free call.", link: { href: "/services/google-ads", label: "Google Ads for medical practices" } },
  { q: "Can you work with me if I am a solo physician?", a: "Yes. Most of our clients are independent. You work with the founders directly, not an account manager." },
];

export default function Page() {
  return (
    <MoneyPage
      path="/new-medical-practice-marketing"
      breadcrumb="New Practice Marketing"
      eyebrow="Opening a practice"
      h1="Get your first patients when you open a new practice."
      lead="A verified Google profile, a fast website and call tracking, ready before opening day. For new independent primary care and mental health practices."
      searches={[
        { heading: "Finding a new doctor", terms: ["family doctor accepting new patients [city]", "primary care near me", "new primary care practice [city]", "direct primary care [city]"] },
        { heading: "Finding a new clinician", terms: ["therapist accepting new clients [city]", "psychiatrist accepting new patients [city]", "counselor near me"] },
        { heading: "Checking you out", terms: ["[practice name] reviews", "[doctor name] [city]", "[practice name] phone number"] },
      ]}
      problems={[
        { heading: "The profile is not verified in time.", body: "Verification can take days or weeks. A practice that waits until opening day starts with no listing while patients are searching." },
        { heading: "The site looks fine but does not get found.", body: "A new site needs a page for each service and clear name, address and phone details that match the profile exactly." },
        { heading: "No way to tell what is working.", body: "Without call and form tracking from the first day, early patient calls cannot be tied to a source, and the early weeks are the ones you learn the most from." },
        { heading: "No review habit.", body: "Reviews decide who gets the call. A simple, compliant request routine started in the first month builds the count that new practices lack." },
      ]}
      steps={[
        { heading: "Claim and verify your profile", body: "Business name, categories, services, hours and address set up correctly and submitted for verification early." },
        { heading: "Launch a site that gets found", body: "Fast pages for each service you offer, with one clear way to call or book on every page." },
        { heading: "Track from day one", body: "Phone and form tracking live before launch, so every new-patient call has a source." },
        { heading: "Build the reputation", body: "A review request routine and weekly profile posts, started in the first month." },
      ]}
      faqs={faqs}
      related={[
        { href: "/guides/new-practice-marketing-checklist", label: "New practice marketing checklist" },
        { href: "/services/medical-practice-website-design", label: "Medical practice website design" },
        { href: "/services/google-business-profile", label: "Google Business Profile management" },
        { href: "/primary-care", label: "Primary care practice marketing" },
      ]}
      serviceName="New Medical Practice Marketing"
      serviceDescription="Google Business Profile setup, website and call tracking for new independent primary care and mental health practices."
    />
  );
}
