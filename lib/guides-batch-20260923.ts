import type { Guide } from "@/lib/guides";

// ── Batch 2026-09-23: cost/comparison guides (content rows 272, 273) ──────
// Highest commercial-intent rows from the planned queue. Not city-templated.
// Sources: Google Ads Help, Google Business Profile Help, FTC consumer
// review rule. Do not clone with a city swap.

export const guidesPartFour: Guide[] = [
  // ───────────────────────────────────────────────────────────────────────
  {
    slug: "google-ads-cost-for-a-medical-practice",
    keyword: "how much do Google Ads cost for a medical practice",
    category: "Pricing",
    title: "How Much Do Google Ads Cost for a Medical Practice?",
    metaTitle: "Google Ads Cost for a Medical Practice in Florida (2026)",
    metaDescription:
      "How to work out what Google Ads cost your medical practice: price per click, daily budget limits and cost per booked patient. (561) 291-2681.",
    answer:
      "There is no single price. Each click is set by an auction that depends on your search terms, area, competitors and ad quality, and you choose the daily budget. Find your own estimate in Keyword Planner, then judge it by cost per booked patient from your ad reports and front desk log.",
    author: "Gio LaRoche",
    publishDate: "2026-09-23T09:00:00Z",
    dateModified: "2027-01-01",
    readMinutes: 7,
    sections: [
      {
        type: "h2",
        text: "What sets the price of a click",
      },
      {
        type: "p",
        text: "Google Ads runs an auction for each search. A practice bidding on a phrase such as urgent care near me may be up against hospital systems, national brands and other local offices, and Google says the actual price of a click depends on ad quality, your bid, how competitive the auction is and the context of the search. Who competes with you, and how hard, differs by town and specialty. Google also offers campaign types that widen the auction, such as [Performance Max, which practices should read about first](/guides/google-ads-performance-max-medical-practice).",
      },
      {
        type: "h2",
        text: "How to find the cost per click in your own market",
      },
      { type: "ol", items: ["In your Google Ads account, open Keyword Planner and enter the searches a patient would use for your services.", "Set the location to the area your patients really travel from, not the whole state.", "Read the estimated cost range and monthly searches for each phrase, and treat them as estimates, not a quote.", "Once ads run, replace the estimate with the average cost per click from your own campaign report."] },
      {
        type: "p",
        text: "Estimates move with the area and the phrase, so run them separately for each office. Keyword Planner asks for a completed account setup, including billing details, before it shows these figures. Check what a search for your own practice name costs and whether anyone else is bidding on it. Before setting a budget, compare channels in [local pack vs organic results vs Google Ads for a medical practice](/guides/local-pack-vs-organic-results-vs-google-ads-for-a-medical-practice). Some practices also ask about Google's pay-per-lead [Local Services Ads](/guides/local-services-ads-for-a-medical-practice-eligibility-and-what-to-expect), which depend on whether Google offers your specialty in your area. If a single day ran higher than expected, [why Google Ads can spend more than the daily budget](/guides/google-ads-spent-more-than-your-daily-budget) explains the two limits.",
      },
      {
        type: "h2",
        text: "How to set a monthly budget",
      },
      {
        type: "ul",
        items: [
          "Pick a daily budget you can afford to spend while learning. Google says to multiply it by 30.4 to get the monthly figure.",
          "Expect uneven days: actual daily spend can be up to twice the daily budget, while the month is capped at 30.4 times it.",
          "List the other costs separately, in writing: any management fee, any landing page work and any call tracking.",
          "Set the date when you will judge the result, and what number would make you raise, hold or stop.",
        ],
      },
      {
        type: "h2",
        text: "Cost per click is the wrong number to optimize",
      },
      {
        type: "p",
        text: "A dearer click that often turns into a booked visit can cost less per patient than a cheap one that rarely does. Divide the month's ad spend and fees by the booked first visits that came from ads. The number to actually track is cost per booked appointment, and you cannot see it without tying the ad campaign to a phone call and a form fill, not just a click. This is where most in-house attempts at Google Ads for a practice quietly fail: the ad account shows clicks and impressions, nobody connects them to what happened after the phone rang. Whichever route you choose, ask to see [dated case studies](/case-studies) from practices like yours, and read the part that lists what has not worked yet. In our [Visibility Package](/packages/visibility), management is priced separately from ad spend, and you pay Google directly for the clicks. Keep the card on file current too, since [a declined Google Ads payment](/guides/google-ads-payment-declined-medical-practice) can stop the ads before you have judged them.",
      },
      {
        type: "h2",
        text: "Quality Score and why the same click can cost less for you than a competitor",
      },
      {
        type: "p",
        text: "Google grades every advertiser on expected click-through rate, ad relevance, and landing page experience, and that grade — Quality Score — is a real discount or penalty on what you pay per click. A practice with a fast, relevant, HIPAA-conscious landing page can pay meaningfully less than a competitor bidding on the same keyword with a slow generic homepage. This is the lever most agencies underuse because it is slower than just raising the bid.",
      },
      {
        type: "h2",
        text: "Healthcare-specific restrictions that change the setup",
      },
      {
        type: "p",
        text: "Google restricts or requires certification for ads related to certain healthcare content, including telehealth, prescription drugs, and some mental health services, and personalized advertising is limited on sensitive health categories. Read the healthcare policy for your service before writing ads, because an ad that breaks it can be disapproved and a certification can take time to obtain. Separately, Google may ask you to complete [advertiser verification for your practice account](/guides/google-ads-advertiser-verification-medical-practice) by a deadline.",
      },
      {
        type: "callout",
        text: "The math we hold ourselves to: if cost per booked patient is higher than the patient's first-visit value, we say so and change the plan — the campaign does not get to just keep spending.",
      },
      {
        type: "h2",
        text: "Google Ads or SEO first",
      },
      {
        type: "p",
        text: "Ads can show as soon as a campaign is approved and stop when you pause it, while unpaid search takes longer and does not charge per click. A new office often uses ads while its profile and pages are still young. For an established practice with a strong map pack presence already, Ads is usually best used narrowly — a specific new service line, or filling appointment gaps in a slow week — rather than as the primary channel. A counseling practice with a small budget should fix the free foundations first, as laid out in [splitting a small monthly marketing budget for a counseling practice](/guides/splitting-a-small-monthly-marketing-budget-for-a-counseling-practice). Before switching a campaign off, read [what happens to calls when you pause Google Ads](/guides/what-happens-to-calls-when-you-pause-google-ads) so the gap is expected. Spend also goes further when the [ad schedule follows the hours your phone is answered](/guides/google-ads-ad-schedule-for-a-medical-office) rather than running all night. Also check whether [Google is auto-applying recommendations to your campaigns](/guides/google-ads-auto-applied-recommendations-practice), since that changes what the budget buys. If you want the budget and tracking run for you, see our [patient acquisition ads service](/services/patient-acquisition-ads).",
      },
      {
        "type": "p",
        "text": "To put an ad budget next to results, divide the spend by first visits as shown in [how to work out the cost per new patient](/guides/cost-per-new-patient-for-a-primary-care-practice), and see [Google Ads for medical practices](/services/google-ads) for how we set up a primary care campaign. If clicks arrive but the phone stays quiet, work through [the checklist for ads with clicks but no calls](/guides/google-ads-clicks-but-no-calls-medical-practice) before raising the budget."
      }
    ],
    faqs: [
      { q: "How much should a medical practice budget for Google Ads per month?", a: "Choose a daily amount you can afford to spend while learning, then multiply by 30.4 for the month. Google lets you change it at any time. After several weeks, compare cost per booked first visit with what a new patient is worth to you and adjust." },
      {
        q: "Why does a click for a medical search cost what it does?",
        a: "The price comes from an auction. More or stronger competitors for the same search, a higher bid needed to clear the ranking threshold and weaker ad quality can all raise it. Compare your own search terms and locations in Keyword Planner instead of relying on an industry average.",
      },
      {
        q: "Does a higher bid guarantee a better ad position?",
        a: "No. Google's ad rank combines your bid with Quality Score — expected click-through rate, ad relevance, and landing page experience. A well-built, fast, relevant landing page can outrank a higher bidder with a weak page, and pay less per click doing it.",
      },
      { q: "Can I run Google Ads for mental health or telehealth services?", a: "Yes, but both categories carry extra restrictions and in some cases certification requirements under Google's healthcare and medicines policy. Check the policy for your exact service and location before you launch. We put this in writing before you commit to anything, so there are no surprises later." },
      {
        q: "How do I know if my Google Ads spend is actually working?",
        a: "Track cost per booked appointment, not cost per click. That requires connecting ad clicks to phone calls (via a tracked number) and form submissions (via a conversion action), then following those through to an actual booked visit — not just watching the ads dashboard in isolation.",
      },
    ],
    citations: [
      {
        publisher: "Google Ads Help",
        label: "Actual cost-per-click definition",
        href: "https://support.google.com/google-ads/answer/6297?hl=en",
      },
      { publisher: "Google Ads Help", label: "Use Keyword Planner", href: "https://support.google.com/google-ads/answer/7337243" },
      { publisher: "Google Ads Help", label: "Set an average daily budget", href: "https://support.google.com/google-ads/answer/1704424" },
      {
        publisher: "Google Ads Help",
        label: "Healthcare and medicines advertising policy",
        href: "https://support.google.com/adspolicy/answer/176031",
      },
      {
        publisher: "Google Ads Help",
        label: "About Quality Score",
        href: "https://support.google.com/google-ads/answer/6167118",
      },
    ],
    links: [
      { href: "/guides/google-ads-negative-keywords-checklist-for-a-medical-practice", label: "Google Ads Negative Keywords Checklist", description: "The cheapest lever to improve what this budget actually buys." },
      { href: "/guides/healthcare-ad-compliance-checklist", label: "Healthcare Ad Compliance Checklist", description: "The compliance requirements that apply before this ad spend goes live." },
      {
        href: "/services/local-seo-for-medical-practices",
        label: "Local SEO for Medical Practices",
        description: "What we run alongside Ads once the campaign is paying for itself.",
      },
      {
        href: "/guides/how-much-does-medical-seo-cost",
        label: "How Much Does Medical SEO Cost",
        description: "The organic-side cost comparison for the same budgeting decision.",
      },
      {
        href: "/pricing",
        label: "Primara Pricing",
        description: "How we scope and quote a combined SEO and paid media engagement.",
      },
      {
        href: "/guides/google-ads-quality-score-explained-for-a-medical-practice",
        label: "Google Ads Quality Score, Explained for a Medical Practice",
        description: "The diagnostic score that directly moves the cost figures on this page.",
      },
    ],
  },
  // ───────────────────────────────────────────────────────────────────────
];
