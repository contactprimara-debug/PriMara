// -- Guides batch 72 - 2026-12-08 PM (page factory) --
// One guide for a counseling or primary care practice owner (row 2416). Source fetched and read in full before
// writing (2026-12-08): Google Analytics Help, "Default channel group" (answer/9756891), including the channel
// descriptions table and the "Channels for manual traffic" rule table. Plain practical guidance, no legal advice,
// no clinical claims, no outcome promises, no patient details, no prices.

import type { Guide, GuideSection } from "@/lib/guides";

const h2 = (text: string): GuideSection => ({ type: "h2", text });
const h3 = (text: string): GuideSection => ({ type: "h3", text });
const p = (text: string): GuideSection => ({ type: "p", text });
const ul = (...items: string[]): GuideSection => ({ type: "ul", items });
const ol = (...items: string[]): GuideSection => ({ type: "ol", items });
const table = (headers: [string, string], ...rows: [string, string][]): GuideSection => ({ type: "table", headers, rows });

const GA_DCG = {
  publisher: "Google Analytics Help",
  label: "Default channel group",
  href: "https://support.google.com/analytics/answer/9756891",
};
const GA_ACQ = {
  publisher: "Google Analytics Help",
  label: "Traffic acquisition report",
  href: "https://support.google.com/analytics/answer/12923437",
};

const LOC = { href: "/locations/medical-seo-west-palm-beach", label: "Medical SEO In West Palm Beach", description: "How we help practices get found." };

export const guidesPartForty35: Guide[] = [
  // ---------------------------------------------------------------- 2416
  {
    slug: "what-direct-organic-search-paid-social-organic-social-and-email-mean-as-default-channel-groups-in-google-analytics-for-a-counseling-practice-website",
    keyword: "what Direct, Organic Search, Paid Social, Organic Social and Email mean as default channel groups in Google Analytics for a counseling practice website",
    category: "How-to",
    title: "What Direct, Organic Search, Paid Social, Organic Social and Email Mean in Google Analytics",
    metaTitle: "GA4 Default Channel Groups for a Counseling Site",
    metaDescription:
      "The rules Google Analytics uses to sort visits into Direct, Organic Search, Paid Social, Organic Social and Email, for a counseling practice site. Call (561) 291-2681.",
    answer:
      "Google Analytics sorts every visit into a default channel group using fixed rules about its source and medium. Direct means the source is (direct) with no medium. Organic Search means a search site with no ad, Organic Social a social site with no ad, Paid Social a social site with a paid medium, and Email a source or medium of email. Counseling practices can read them by checking the tags on their own links.",
    author: "Gio LaRoche",
    publishDate: "2026-12-08T21:10:00Z",
    dateModified: "2026-12-08",
    readMinutes: 7,
    sections: [
      h2("Why the channel names are not guesses"),
      p(
        "The channel names in a Google Analytics report can look like opinions, as if the tool had decided where a visit felt like it came from. They are not. Google describes channels as rule-based definitions of your website's traffic sources, and each visit is placed by checking two labels that arrive with it: the source and the medium. If the labels match a rule, the visit gets that channel. If the labels match nothing, it is grouped as Unassigned."
      ),
      p(
        "Knowing the rules turns a confusing table into a checklist. When a counseling practice sees a number it does not expect, it can ask which label the visit carried and whether the practice itself controls that label."
      ),
      h2("Where you will see the channel names"),
      p(
        "Google lists three dimensions that use the same default channel rules. Each answers a slightly different question, so check which one a report is using before comparing two numbers."
      ),
      table(
        ["Dimension", "What it shows"],
        ["Session default channel group", "The channel of the visit when a new session started"],
        ["First user default channel group", "The channel through which a person first arrived at the site"],
        ["Default channel group", "The channel behind a key event, such as a form request, using the property's attribution setting"]
      ),
      p(
        "Google also states that the default grouping cannot be edited, because it is kept as one universal reference for every property. A practice that wants its own categories can build a custom channel group, but the default one stays as it is."
      ),
      h2("The five channels, one rule at a time"),
      table(
        ["Channel", "The rule Google lists, in plain words"],
        ["Direct", "The source is exactly (direct) and the medium is (not set) or (none). Google describes it as arriving by a saved link or by entering the address."],
        ["Organic Search", "The source is on Google's list of search sites, or the medium is exactly organic. Google says it includes non-ad links in AI Overviews and AI Mode."],
        ["Organic Social", "The source is on Google's list of social sites, or the medium is one of social, social-network, social-media, sm, social network or social media."],
        ["Paid Social", "The source is on Google's list of social sites and the medium looks paid, meaning it matches a pattern such as cpc, ppc, retargeting or a word starting with paid."],
        ["Email", "The source or the medium is email, e-mail, e_mail or e mail."]
      ),
      p(
        "Google adds that channel definitions are not case sensitive. So a medium typed as Email behaves the same as one typed as email."
      ),
      h2("What each one usually means for a counseling practice"),
      h3("Direct"),
      p(
        "Direct is the leftover bucket for visits that arrive with no recorded source. A typed address and a saved bookmark belong here, and so does a visit from the front desk's own computer. It is not a sign of loyal clients by itself, and it is not a sign of broken tracking either. Treat it as the group that tells you the least about how someone found you."
      ),
      h3("Organic Search"),
      p(
        "This is the channel local search work is meant to grow. It counts visits from search results that were not ads. A practice that has no ads running should expect it to be the largest or second largest row, and the useful question each month is whether it rose or fell against the month before."
      ),
      h3("Organic Social and Paid Social"),
      p(
        "These two share the same list of social sites. The difference is the medium. A click from a social site with no paid medium falls in Organic Social, and a click from a social site tagged with a paid medium falls in Paid Social. A counseling practice with no social ads should see Paid Social empty. If it is not empty, someone tagged a link as paid, and the next section shows how to find it."
      ),
      h3("Email"),
      p(
        "Email only appears when the link carries an email label. A link in a message with no label arrives without a recorded source, and depending on the email program it may show as Direct or as a visit from another site. If you want to know whether a newsletter or a reminder message brings people back to the website, tag the link in it."
      ),
      h2("How the practice controls the label"),
      p(
        "The easiest way to make a channel behave is to set the labels on links the practice shares. The three labels that matter here are utm_source, utm_medium and utm_campaign, and our guide on [UTM links for Google Business Profile and directory clicks](/guides/utm-links-to-track-google-business-profile-and-directory-clicks-for-a-medical-practice) shows how to build one without putting anything personal in it."
      ),
      table(
        ["Link the practice shares", "Labels that match the intended channel"],
        ["A newsletter link", "utm_medium=email, so it counts as Email"],
        ["A post on the practice's own social page", "utm_medium=social, so it counts as Organic Social"],
        ["A paid post the practice chose to run", "utm_medium=paid-social, so it counts as Paid Social"],
        ["A link on the Google profile", "utm_medium=organic, which Google lists as an Organic Search medium"]
      ),
      p(
        "Keep the labels plain and the same every time. Spelling a medium two different ways splits one channel into two rows, and a label that matches no rule leaves the visit in Unassigned."
      ),
      h2("Never put anything personal in a label"),
      p(
        "Labels are stored in the report and can show up in the address. They should name a place, such as newsletter or profile, and never a person, a condition, a service a person asked about or an appointment. The same caution applies to any link that goes into an email to a named recipient. If a practice cannot tag a link without adding something personal, it should leave the link untagged."
      ),
      h2("A five-minute check on your own report"),
      ol(
        "Open Reports, then Acquisition, then Traffic acquisition, and set the last full month.",
        "Look at the channel column and write down each channel that has sessions.",
        "For any channel you did not expect, add the source and medium as a secondary dimension and read the two labels.",
        "Ask who made that link. If it was the practice or a vendor, correct the tag. If it was a stranger, leave it alone.",
        "Save the list with the date, so next month's comparison starts from the same rows."
      ),
      p(
        "For the wider monthly routine around this table, see [the traffic acquisition report for a counseling website](/guides/reading-the-google-analytics-traffic-acquisition-report-to-see-how-visitors-reach-a-counseling-practice-website), and keep your own visits out of Direct with [the staff traffic filter guide](/guides/excluding-staff-and-internal-traffic-from-google-analytics-4-on-a-medical-practice-website)."
      ),
      h2("What the channel groups cannot tell you"),
      p(
        "A channel says how a visit arrived. It does not say who the person was, why they came or what they needed, and a practice should not try to find out through analytics. Read the table as a list of doors into the website and decide which door deserves more attention, such as a better Google profile link or a clearer page for people who arrive from search."
      ),
    ],
    faqs: [
      {
        q: "What is a default channel group in Google Analytics?",
        a: "It is Google's fixed set of rules that sorts each visit into a channel, such as Direct or Organic Search, by checking the source and medium. Google says the default grouping cannot be edited.",
      },
      {
        q: "What counts as Direct traffic?",
        a: "A visit whose source is exactly (direct) and whose medium is (not set) or (none). In practice that means a typed address, a saved link, or a visit with no recorded source.",
      },
      {
        q: "What is the difference between Organic Social and Paid Social?",
        a: "Both come from social sites on Google's list. Paid Social also needs a paid medium, such as cpc, ppc, retargeting or a word starting with paid. Without it, the visit is Organic Social.",
      },
      {
        q: "Why does my email link not show as Email?",
        a: "Email needs a source or medium of email. A link with no tag carries no such label, so the visit may appear under Direct or another source until the link is tagged.",
      },
      {
        q: "What does Unassigned mean?",
        a: "It is the value Google uses when none of the channel rules match the visit's data. A mistyped or unusual medium on a tagged link is a common cause.",
      },
    ],
    citations: [GA_DCG, GA_ACQ],
    links: [
      { href: "/guides/reading-the-google-analytics-traffic-acquisition-report-to-see-how-visitors-reach-a-counseling-practice-website", label: "Reading The Traffic Acquisition Report", description: "The report these channels appear in." },
      { href: "/guides/utm-links-to-track-google-business-profile-and-directory-clicks-for-a-medical-practice", label: "UTM Links For Profile And Directory Clicks", description: "Tag links so the channel is right." },
      { href: "/guides/how-to-read-google-analytics-4-reports-each-month-for-a-medical-practice", label: "Reading GA4 Reports Each Month", description: "The wider monthly routine." },
      LOC,
    ],
  },
];
