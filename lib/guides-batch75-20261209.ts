// -- Guides batch 75 - 2026-12-09 (page factory) --
// Five guides for a counseling or primary care practice owner, all new rows planned and built on 2026-12-09:
// cross-domain measurement, data thresholds, the (not set) value, enhanced measurement events, and a restriction
// request form. Sources fetched and read in full before writing (2026-12-09): Google Analytics Help "Set up
// cross-domain measurement" (answer/10071811), "About data thresholds" (answer/9383630), "What the value (not
// set) means in your reports" (answer/13504892), "Enhanced measurement events" (answer/9216061); 45 CFR 164.522(a)
// (Cornell LII). Plain practical guidance, no legal advice, no clinical claims, no outcome promises, no patient
// details, no prices.

import type { Guide, GuideSection } from "@/lib/guides";

const h2 = (text: string): GuideSection => ({ type: "h2", text });
const h3 = (text: string): GuideSection => ({ type: "h3", text });
const p = (text: string): GuideSection => ({ type: "p", text });
const ul = (...items: string[]): GuideSection => ({ type: "ul", items });
const ol = (...items: string[]): GuideSection => ({ type: "ol", items });
const table = (headers: [string, string], ...rows: [string, string][]): GuideSection => ({ type: "table", headers, rows });

const GA_CROSS = {
  publisher: "Google Analytics Help",
  label: "Set up cross-domain measurement",
  href: "https://support.google.com/analytics/answer/10071811",
};
const GA_THRESH = {
  publisher: "Google Analytics Help",
  label: "About data thresholds",
  href: "https://support.google.com/analytics/answer/9383630",
};
const GA_NOTSET = {
  publisher: "Google Analytics Help",
  label: "What the value (not set) means in your reports",
  href: "https://support.google.com/analytics/answer/13504892",
};
const GA_ENH = {
  publisher: "Google Analytics Help",
  label: "Enhanced measurement events",
  href: "https://support.google.com/analytics/answer/9216061",
};
const CFR_522 = {
  publisher: "Legal Information Institute, Cornell Law School",
  label: "45 CFR 164.522, Rights to request privacy protection for protected health information",
  href: "https://www.law.cornell.edu/cfr/text/45/164.522",
};

const LOC = { href: "/locations/medical-seo-west-palm-beach", label: "Medical SEO In West Palm Beach", description: "How we help practices get found." };

export const guidesPartForty38: Guide[] = [
  // ---------------------------------------------------------------- NEW cross-domain
  {
    slug: "setting-up-cross-domain-measurement-in-google-analytics-so-one-visit-is-not-counted-as-two-when-a-practice-sends-people-to-a-scheduling-domain",
    keyword: "setting up cross-domain measurement in Google Analytics so one visit is not counted as two when a counseling practice sends people to a scheduling domain",
    category: "How-to",
    title: "Cross-Domain Measurement in Google Analytics for a Practice and Its Scheduling Domain",
    metaTitle: "GA4 Cross-Domain Measurement for a Practice Site",
    metaDescription:
      "How cross-domain measurement keeps one visit from being counted as two when a practice links to a scheduling or portal domain. Call (561) 291-2681.",
    answer:
      "Without cross-domain measurement, Google Analytics creates new cookies for each domain a person visits, so one person moving between your site and a scheduling domain is counted as two users and two sessions. Listing both domains in the web stream settings lets the same IDs travel in a URL parameter.",
    author: "Liam Costello",
    publishDate: "2026-12-09T20:00:00Z",
    dateModified: "2026-12-09",
    readMinutes: 7,
    sections: [
      h2("One person, two websites, two visitors"),
      p(
        "A counseling or primary care practice rarely keeps everything on one domain. The marketing site is one address, the online scheduling page is another, and the patient portal may be a third. A person moves between them in a few clicks and thinks of it as one visit to one practice."
      ),
      p(
        "Google Analytics does not see it that way by default. Google explains that when there is consent, Analytics uses first-party cookies to set IDs for each unique user and each unique session, and that without cross-domain measurement new cookies with new IDs are created for each domain a person visits. A person who visits two root domains on the same device is identified separately, as two users and two sessions instead of one user and one session."
      ),
      h2("What the setting changes"),
      p(
        "With cross-domain measurement, the cookies keep the same IDs as they pass from one domain to the other through a URL parameter named _gl, which is added when the person navigates by a link or a form. Analytics then identifies one user and one session. Google adds that outbound clicks which would ordinarily trigger an event through enhanced measurement are ignored when the link leads to a domain you listed."
      ),
      table(
        ["Without the setting", "With the setting"],
        ["Two users and two sessions for one person crossing two domains.", "One user and one session, because the IDs travel in the _gl parameter."],
        ["The scheduling domain can appear as a referral in the source table.", "Domains in your list are treated as part of the same measurement."],
        ["A click to the scheduling domain can be logged as an outbound click.", "Outbound clicks to listed domains are ignored."]
      ),
      h2("Before you start"),
      ol(
        "List every domain a visitor can cross between: the main site, scheduling, intake forms and any portal.",
        "Ask each vendor whether their pages can carry your Google tag. Cross-domain measurement needs the same tag on both sides.",
        "Confirm that the tag on every page uses the same measurement ID from the same web data stream.",
        "Check who has the access to change it. Google says you must be an Editor or above on the account.",
        "Decide what you will compare afterward, such as sessions and key events for the month before and after."
      ),
      p(
        "If a vendor will not allow your tag on their pages, the setting cannot join the two halves of the visit, and the better option is the referral list in [unwanted referrals in Google Analytics](/guides/spotting-unwanted-referrals-in-google-analytics-when-a-patient-portal-or-booking-page-on-another-domain-splits-visits-at-a-counseling-practice)."
      ),
      h2("How to set it up"),
      p(
        "Google's steps, as of the day this guide was written, are these. Screens change, so read each label before you click."
      ),
      ol(
        "In Admin, under Data collection and modification, choose Data streams.",
        "Choose Web, then select the web data stream.",
        "At the bottom of the web stream details, choose Configure tag settings.",
        "In the Settings section, choose Configure your domains.",
        "If the same Google tag is used across domains, they may appear under Recommendations, and you can choose Add. To add one by hand, choose Add condition, pick a match type and enter the domain.",
        "Add each domain, remembering that conditions are evaluated with OR logic, and choose Save."
      ),
      p(
        "Google notes you can create up to 100 conditions. A practice needs a handful."
      ),
      h2("Subdomains and self-referrals"),
      p(
        "Google recommends the same setup for subdomains, because when a person moves from one subdomain to another that uses a different cookie domain, self-referrals can appear. A self-referral is traffic from your own site showing as a source, and it can mean that traffic is being credited incorrectly. Google lists four ways to prevent it."
      ),
      ul(
        "Be sure every page on the site carries the Analytics measurement code.",
        "Check that cross-domain measurement is configured correctly on all pages.",
        "Check the cookie domain settings so that all subdomains share one.",
        "Add the subdomains to the exclusion list if needed."
      ),
      h2("How to check that it worked"),
      p(
        "Open the practice site, click through to the scheduling domain from a normal link, and look at the address of the second page. You should see the _gl parameter. Then look at the next day's reports for a drop in referral rows that name your own tools. Write the date of the change in your notes so that month-to-month comparisons stay fair."
      ),
      p(
        "Never place a name, an email address or any appointment detail in a link you test with. The measurement parameter holds IDs, and nothing about a person should be added by hand."
      ),
    ],
    faqs: [
      {
        q: "What does cross-domain measurement do?",
        a: "It lets Google Analytics attribute activity to a single user as they cross domains, by passing the cookie IDs in a URL parameter called _gl.",
      },
      {
        q: "Why would one visit be counted as two?",
        a: "Without it, new cookies with new IDs are created for each domain, so a person visiting two root domains on the same device is identified as two users and two sessions.",
      },
      {
        q: "Do I need the Google tag on the other domain?",
        a: "Yes. The tag on each page must use the same measurement ID from the same web data stream, so the vendor must allow it.",
      },
      {
        q: "What access level is needed?",
        a: "Google says you must be an Editor or above on the Google Analytics account to set up cross-domain measurement.",
      },
      {
        q: "Does this put patient details in the link?",
        a: "No. The _gl parameter carries measurement IDs only. Never add names or appointment details to a link by hand.",
      },
    ],
    citations: [GA_CROSS],
    links: [
      { href: "/guides/spotting-unwanted-referrals-in-google-analytics-when-a-patient-portal-or-booking-page-on-another-domain-splits-visits-at-a-counseling-practice", label: "Unwanted Referrals In Google Analytics", description: "When your own tools show as referrals." },
      { href: "/guides/reading-the-google-analytics-traffic-acquisition-report-to-see-how-visitors-reach-a-counseling-practice-website", label: "Reading The Traffic Acquisition Report", description: "Where sources are counted." },
      { href: "/guides/how-to-set-up-google-analytics-4-for-a-medical-practice", label: "Setting Up GA4 For A Medical Practice", description: "The starting point." },
      LOC,
    ],
  },

  // ---------------------------------------------------------------- NEW data thresholds
  {
    slug: "why-google-analytics-withholds-some-rows-with-data-thresholds-on-a-small-counseling-practice-website-and-what-to-do-about-it",
    keyword: "why Google Analytics withholds some rows with data thresholds on a small counseling practice website and what to do about it",
    category: "How-to",
    title: "Why Google Analytics Withholds Some Rows on a Small Practice Website",
    metaTitle: "GA4 Data Thresholds on a Small Practice Website",
    metaDescription:
      "Why Google Analytics can hide rows when a small practice site has few visitors, what thresholding means and what to do. Call (561) 291-2681.",
    answer:
      "Google Analytics applies data thresholds to stop anyone inferring the identity or sensitive information of individual users from demographic or search query data. Thresholds are set by Google and cannot be adjusted. On a small site, widening the date range is the main way to reduce how often rows are withheld.",
    author: "Gio LaRoche",
    publishDate: "2026-12-09T20:30:00Z",
    dateModified: "2026-12-09",
    readMinutes: 6,
    sections: [
      h2("A report that is missing rows on purpose"),
      p(
        "A practice owner opens a report, sees a table that looks short, and wonders whether the tracking broke. Sometimes it did not. Google Analytics can hold back rows on purpose, and a small website, with a few hundred visitors in a month, meets this far more often than a large one."
      ),
      p(
        "Google describes data thresholds as a protection. They are applied so that nobody viewing a report can infer the identity or sensitive information of individual users from demographics, interests or other signals in the data. For a counseling or primary care practice, that purpose is one to appreciate."
      ),
      h2("What you will see"),
      p(
        "When thresholding applies, Google says the data quality indicator at the top of the report shows a message that Google Analytics has applied thresholding to one or more cards in the report and will display the data in them only when it meets the minimum aggregation thresholds. Look for that message before assuming that a number is wrong."
      ),
      h2("When thresholds are applied"),
      p(
        "Google names two situations. Both matter for small practices."
      ),
      table(
        ["Situation", "What Google says may happen"],
        ["Demographics data", "Data may be withheld in a report, an exploration or an API call that includes demographic data, or an audience defined with it."],
        ["Search query information", "A row with search query information may be withheld if there are not enough total users."]
      ),
      p(
        "Google adds that the thresholds are system defined and that you cannot adjust them. It does not publish the numbers, so a practice should not try to guess them or to work around them."
      ),
      h2("What you can do"),
      h3("Widen the date range"),
      p(
        "Google says data may be withheld when you look at a narrow date range with low user or event counts, and that expanding the range may increase the number of users who triggered an event, which can bring back rows that were thresholded. A month instead of a week is a simple first step. A quarter is often better for small sites."
      ),
      h3("Read a different report"),
      p(
        "If a demographic card is thresholded, the plain reports, such as pages, sources and key events, usually carry what the practice needs. For a practice, which pages people read and whether they phone or send a form is more useful than demographics. Our guide on [reading the Pages and screens report](/guides/reading-the-google-analytics-pages-and-screens-report-to-find-the-pages-visitors-view-most-on-a-primary-care-practice-website) is a better place to look."
      ),
      h3("Use the BigQuery option with care"),
      p(
        "Google lists exporting to BigQuery as another change that can reduce thresholds, and also notes that Analytics does not export data from Google signals to BigQuery, so event counts per user may differ between the two. For a small practice this is rarely worth the added complexity and the extra place where data is kept."
      ),
      h2("What not to do"),
      ul(
        "Do not build a custom report whose only purpose is to get around a threshold by slicing the data into tiny groups.",
        "Do not combine a narrow date range with demographic filters to find a single person's activity.",
        "Do not export and join the data with an appointment list, a mailing list or any record that names people.",
        "Do not treat a missing row as a bug until you have widened the range."
      ),
      p(
        "The point of the threshold is to keep small groups from being identifiable. A practice that works around it works against its own clients."
      ),
      h2("A routine for your monthly notes"),
      ol(
        "Open the report for the last full month, not the last week.",
        "Look at the data quality indicator at the top, and write down whether thresholding is mentioned.",
        "If it is, widen the range once and see whether the rows return.",
        "If they do not, leave them out and say so in your notes, and do not guess at what they held."
      ),
      p(
        "For the wider monthly routine, see [reading GA4 reports each month](/guides/how-to-read-google-analytics-4-reports-each-month-for-a-medical-practice). Nothing in this guide changes what the tracking collects. It only explains why the screen can show less than the data holds."
      ),
    ],
    faqs: [
      {
        q: "What is a data threshold in Google Analytics?",
        a: "It is a system-defined limit that withholds data when showing it could let someone infer the identity or sensitive information of individual users.",
      },
      {
        q: "Can I change the threshold?",
        a: "No. Google says thresholds are system defined and cannot be adjusted.",
      },
      {
        q: "When does thresholding apply?",
        a: "Google names demographic data, including audiences defined with it, and rows that include search query information when there are not enough total users.",
      },
      {
        q: "How do I make rows come back?",
        a: "Widen the date range. Google says a narrow range with low user or event counts can cause data to be withheld, and expanding the range may reveal it.",
      },
      {
        q: "Is a missing row always a tracking problem?",
        a: "No. Check the data quality indicator at the top of the report for a thresholding message before assuming anything is broken.",
      },
    ],
    citations: [GA_THRESH],
    links: [
      { href: "/guides/how-to-read-google-analytics-4-reports-each-month-for-a-medical-practice", label: "Reading GA4 Reports Each Month", description: "The wider monthly routine." },
      { href: "/guides/reading-the-google-analytics-pages-and-screens-report-to-find-the-pages-visitors-view-most-on-a-primary-care-practice-website", label: "Reading The Pages And Screens Report", description: "A report that needs no demographics." },
      { href: "/guides/comparing-two-date-ranges-in-a-google-analytics-report-to-check-whether-a-page-change-helped-a-counseling-practice-website", label: "Comparing Two Date Ranges", description: "Using a longer window fairly." },
      LOC,
    ],
  },

  // ---------------------------------------------------------------- NEW (not set)
  {
    slug: "what-the-value-not-set-means-in-google-analytics-reports-and-the-common-causes-for-a-primary-care-practice-website",
    keyword: "what the value (not set) means in Google Analytics reports and the common causes for a primary care practice website",
    category: "How-to",
    title: "What (not set) Means in Google Analytics Reports and What Usually Causes It",
    metaTitle: "GA4 (not set) Value: Meaning and Common Causes",
    metaDescription:
      "What (not set) means in Google Analytics, the common causes Google lists, and how a primary care practice website can check each one. Call (561) 291-2681.",
    answer:
      "In Google Analytics, (not set) is a placeholder used when Analytics has received no information for a dimension. Google lists common causes by dimension, such as unlinked Google Ads accounts, incomplete campaign tags, a missing session_start event, or consent mode set up incorrectly. Most can be checked in a few minutes.",
    author: "Liam Costello",
    publishDate: "2026-12-09T21:00:00Z",
    dateModified: "2026-12-09",
    readMinutes: 7,
    sections: [
      h2("A placeholder, not an error message"),
      p(
        "Sooner or later a practice owner sees a row labeled (not set) in a report and worries that something is broken. Google describes it as a placeholder name that Analytics uses when it has not received any information for a dimension. The reasons differ by dimension, so the first question is always which column the value is in."
      ),
      p(
        "Google also mentions a related value, (data not available), and says you typically cannot take action to reduce it, whereas for (not set) action is generally possible. This guide covers the second one."
      ),
      h2("The causes Google lists, by column"),
      table(
        ["Where you see it", "What Google lists as a common cause"],
        ["Google Ads columns", "The Ads account and the Analytics property are not linked, auto-tagging is off, traffic came from an unlinked Ads account, or manually tagged links have incomplete or incorrect UTM parameters."],
        ["Session source and medium", "The automatically collected session_start event is missing, which can happen if the Google tag does not use the Initialization trigger in Tag Manager."],
        ["Landing page", "A session has no page_view event."],
        ["Content group", "Content group is combined with automatic events such as session_start, or the event sends an empty content group value."],
        ["Custom parameters", "A custom parameter was registered in the last 24 hours, or its value was not on the first event of the session."],
        ["Consent mode", "Consent values were all set with the default command, or extra events with denied consent were sent after consent was granted."]
      ),
      h2("Start with the two that matter most to a practice"),
      h3("Source and medium"),
      p(
        "If the session source and medium show (not set), Google says the traffic will appear as Unassigned in the default channel group, because no channel rule matches the event data. Our guide on [default channel groups](/guides/what-direct-organic-search-paid-social-organic-social-and-email-mean-as-default-channel-groups-in-google-analytics-for-a-counseling-practice-website) shows why. The fix Google gives is to set the Google tag's trigger in Tag Manager to Initialization - All pages and remove the previous trigger."
      ),
      p(
        "Google adds a note about sessions with the srsltid parameter when the referrer is not google.com. These can show (not set), for example after someone shares a modified link, and Google says they are not classified as organic."
      ),
      h3("Campaign tags on your own links"),
      p(
        "If you tag links yourself, a missing or mistyped parameter leads to (not set). Google suggests using its URL builders to add the UTM parameters. The practice's own guide on [UTM links for profile and directory clicks](/guides/utm-links-to-track-google-business-profile-and-directory-clicks-for-a-medical-practice) covers the habit of keeping the labels plain and consistent."
      ),
      h2("A check you can do in a quarter of an hour"),
      ol(
        "Note which report and which column the (not set) value is in.",
        "Look it up in the table above and pick the matching cause.",
        "If it is a source or medium, open Tag Manager and check the trigger type on the Google tag.",
        "If it is a campaign tag, open the links you tagged and read each parameter for typos.",
        "If you registered a custom parameter lately, wait a full day before judging it.",
        "Write down what you changed and the date, then look again after new data has arrived."
      ),
      h2("When the cause is consent"),
      p(
        "Google's page names two common consent mode errors. One is using the default command to set every consent value, including those for updating consent after the visitor answers the banner, which can mean the user_engagement event is not sent and the initial session_start event is lost. The right command for the update is the update command. The other is sending extra events with denied consent after the visitor has granted it, which are treated as a separate session without a session_start event."
      ),
      p(
        "A practice that uses a cookie banner should ask whoever manages the tag to check both points. This is a technical fix, and the banner wording and the visitor's choice should never be altered to make a number look better."
      ),
      h2("What not to do"),
      ul(
        "Do not delete or hide the (not set) row. It is information about a gap.",
        "Do not add names, emails or appointment details to links to fill a campaign field.",
        "Do not change several settings at once, since you will not know which one worked."
      ),
      p(
        "A small share of (not set) in a low-traffic month is normal enough to note and move on. A large or growing share is worth the fifteen-minute check."
      ),
    ],
    faqs: [
      {
        q: "What does (not set) mean in Google Analytics?",
        a: "It is a placeholder name Analytics uses when it has not received any information for a dimension. The reason depends on which dimension it appears in.",
      },
      {
        q: "Why is my source and medium (not set)?",
        a: "Google says it happens for sessions where the session_start event is missing, which can occur when the Google tag does not use the Initialization trigger.",
      },
      {
        q: "What does Unassigned have to do with it?",
        a: "If session source and medium is (not set), the traffic shows as Unassigned in the default channel group because no channel rule matches.",
      },
      {
        q: "Can a new custom parameter show (not set)?",
        a: "Yes. Google says you may see it for the first 24 hours after you register a custom parameter, so wait a day before judging.",
      },
      {
        q: "Is (data not available) the same thing?",
        a: "No. Google calls it a related value and says you typically cannot take action to reduce it, while (not set) can generally be addressed.",
      },
    ],
    citations: [GA_NOTSET],
    links: [
      { href: "/guides/what-direct-organic-search-paid-social-organic-social-and-email-mean-as-default-channel-groups-in-google-analytics-for-a-counseling-practice-website", label: "Default Channel Groups Explained", description: "Why traffic shows as Unassigned." },
      { href: "/guides/utm-links-to-track-google-business-profile-and-directory-clicks-for-a-medical-practice", label: "UTM Links For Profile And Directory Clicks", description: "Tag links the plain way." },
      { href: "/guides/plain-checklist-for-confirming-the-google-analytics-tag-still-fires-after-a-website-theme-or-plugin-update-on-a-medical-practice-site", label: "Checking The Tag After An Update", description: "Confirm the tag still fires." },
      LOC,
    ],
  },

  // ---------------------------------------------------------------- NEW enhanced measurement
  {
    slug: "which-enhanced-measurement-events-google-analytics-collects-by-default-and-which-a-counseling-practice-website-should-review",
    keyword: "which enhanced measurement events Google Analytics collects by default and which a counseling practice website should review",
    category: "Checklist",
    title: "Enhanced Measurement Events in Google Analytics and Which a Practice Should Review",
    metaTitle: "GA4 Enhanced Measurement Events to Review",
    metaDescription:
      "The enhanced measurement events Google Analytics can collect, what each records and which a counseling practice website should review. Call (561) 291-2681.",
    answer:
      "Enhanced measurement lets Google Analytics record scrolls, outbound clicks, site search, video engagement, file downloads and form interactions without code changes, and page views are always collected. Google says you are responsible for making sure no personally identifiable information is collected, so a practice should review each option before leaving them on.",
    author: "Gio LaRoche",
    publishDate: "2026-12-09T21:30:00Z",
    dateModified: "2026-12-09",
    readMinutes: 7,
    sections: [
      h2("Events that turn on with a switch"),
      p(
        "Google calls them enhanced measurement events. They record certain interactions with your pages, with no code changes, once the options are enabled for a web data stream. Your Google Analytics tag starts sending the events right away."
      ),
      p(
        "That convenience is the reason to stop and read. Google tells site owners to understand each option and what data it will collect before turning the feature on, and states that you are required to ensure no personally identifiable information is collected. For a counseling or primary care practice, that sentence is the whole point of the review."
      ),
      h2("The options, one by one"),
      table(
        ["Event", "What Google says triggers it"],
        ["Page views (page_view)", "Each time a page loads or the browser history state changes. Collected automatically and cannot be turned off."],
        ["Scrolls (scroll)", "The first time a person reaches the bottom of a page, when 90 percent of the vertical depth becomes visible."],
        ["Outbound clicks (click)", "Each time a person clicks a link that leads away from the current domain to another site. Links to domains set up for cross-domain measurement do not trigger it."],
        ["Site search (view_search_results)", "Each time a person is shown a search results page, as shown by a query parameter such as q, s, search, query or keyword in the address."],
        ["Video engagement", "For YouTube embeds with JavaScript API support: video_start, video_progress at 10, 25, 50 and 75 percent, and video_complete."],
        ["File downloads (file_download)", "A click on a link to a file with a common extension, such as pdf, docx, xlsx, zip or mp4."],
        ["Form interactions", "form_start the first time a person interacts with a form in a session, and form_submit when the person submits it."]
      ),
      h2("What each option means for a practice"),
      h3("Scrolls and page views"),
      p(
        "These record that a page was opened and read to the bottom, and nothing about the person. They are low risk and help with questions such as whether a long guide is reached. Our guide on [engagement time and scrolling](/guides/reading-engagement-time-and-scrolling-on-a-service-page-in-google-analytics-to-see-whether-visitors-read-it-at-a-counseling-practice) shows how to read them."
      ),
      h3("Outbound clicks"),
      p(
        "A click to a scheduling or portal vendor is recorded with the link address. Check that those addresses carry no names, emails or appointment details. If they do, ask the vendor to change them, because the full link is stored in the report."
      ),
      h3("Site search"),
      p(
        "If your site has a search box, whatever people type can end up in the report as a search term. Visitors sometimes type names or health words. Consider turning the option off, or review the terms on a schedule and keep nothing that identifies anyone."
      ),
      h3("File downloads"),
      p(
        "Recording that a new-patient form was downloaded is useful. Check the file names and the link text first, since both are collected. A file named after a person or a condition should not be on the site at all."
      ),
      h3("Video engagement"),
      p(
        "This applies to YouTube embeds only. The video title and address are recorded, so give videos neutral titles."
      ),
      h3("Form interactions"),
      p(
        "form_start and form_submit show how many people began and how many finished. Google says the form parameters such as the form ID and the destination can be used in reports only if you create custom dimensions for them. A practice does not need them, and the events never record what a person typed. Even so, the counts alone can show whether a form is losing people, which our guide on [funnel exploration from landing page to form request](/guides/google-analytics-funnel-exploration-from-landing-page-to-form-request-for-a-primary-care-practice-website) uses."
      ),
      h2("A review in six steps"),
      ol(
        "Open Admin, then Data streams, and select the web stream. You need to be an Editor or above on the account.",
        "Look at the Enhanced measurement section and note which options are on.",
        "For each option, decide whether the practice would read the numbers. If not, turn it off.",
        "Check the data each option collects against the list above for anything that could name a person.",
        "If you use the Google tag, confirm each event is enabled for automatic event detection in the tag settings, which Google says is the default for all event types.",
        "Write the date and the choices in your notes."
      ),
      p(
        "The events appear in the Events report, and our guide on [reading the events report](/guides/reading-the-google-analytics-events-report-to-see-which-actions-visitors-take-on-a-primary-care-practice-website) explains how to read them. Keep the review to once or twice a year, and again whenever the site gets a new search box, a new video or a new form."
      ),
    ],
    faqs: [
      {
        q: "What is enhanced measurement in Google Analytics?",
        a: "A set of options that record interactions such as scrolls, outbound clicks, site search, video engagement, file downloads and form interactions without code changes.",
      },
      {
        q: "Can I turn off page view collection?",
        a: "No. Google says page_view is collected automatically and collection cannot be turned off.",
      },
      {
        q: "Who is responsible for personal information in these events?",
        a: "The site owner. Google states that you are required to ensure that no personally identifiable information is collected.",
      },
      {
        q: "Do form events record what a person typed?",
        a: "No. They record that a person started or submitted a form. Parameters such as the form ID appear in reports only with custom dimensions.",
      },
      {
        q: "Which option deserves the closest look?",
        a: "Site search, because the words people type can appear as search terms. Turn it off or review the terms if your site has a search box.",
      },
    ],
    citations: [GA_ENH],
    links: [
      { href: "/guides/reading-the-google-analytics-events-report-to-see-which-actions-visitors-take-on-a-primary-care-practice-website", label: "Reading The Events Report", description: "Where these events appear." },
      { href: "/guides/google-analytics-funnel-exploration-from-landing-page-to-form-request-for-a-primary-care-practice-website", label: "Funnel Exploration To A Form Request", description: "Using form events as a funnel." },
      { href: "/guides/reading-engagement-time-and-scrolling-on-a-service-page-in-google-analytics-to-see-whether-visitors-read-it-at-a-counseling-practice", label: "Engagement Time And Scrolling", description: "Reading the scroll event." },
      LOC,
    ],
  },

  // ---------------------------------------------------------------- NEW restriction request
  {
    slug: "a-written-request-form-to-restrict-disclosure-to-a-health-plan-when-a-client-pays-in-full-at-a-counseling-practice",
    keyword: "a written request form to restrict disclosure to a health plan when a client pays in full at a counseling practice",
    category: "Checklist",
    title: "A Written Request Form to Restrict Disclosure to a Health Plan",
    metaTitle: "Restriction Request Form Wording for Counseling",
    metaDescription:
      "How a counseling practice can set up a restriction request form that covers the payment-in-full rule in 45 CFR 164.522(a), in plain words. (561) 291-2681.",
    answer:
      "Under 45 CFR 164.522(a), a client can ask a practice to restrict certain uses and disclosures, and the practice is generally not required to agree. The exception is a request not to disclose to a health plan for payment or operations when the client has paid for the service in full. A form can capture that request.",
    author: "Liam Costello",
    publishDate: "2026-12-09T22:00:00Z",
    dateModified: "2026-12-11",
    readMinutes: 7,
    sections: [
      h2("A different request from a different contact method"),
      p(
        "Clients sometimes ask a counseling practice to keep a visit away from their insurer. That is not the same as asking the office to call a different number. One is a restriction on what the practice shares, and the other is a change in how the practice reaches the person. Each has its own paragraph of the same federal rule, and each deserves its own form."
      ),
      p(
        "This guide covers the first. It describes the rule text in plain words so a practice can draft a form. It is not legal advice, and a practice with a specific question should ask its own counsel. The second request is covered in [a one-page form for confidential communications](/guides/one-page-written-request-form-for-confidential-communications-at-a-counseling-practice-that-asks-for-no-reason)."
      ),
      h2("What paragraph (a) says"),
      table(
        ["Rule text, in plain words", "What it means for the form"],
        ["A covered entity must permit an individual to request a restriction on uses or disclosures of their information for treatment, payment or health care operations.", "The practice accepts the request and has a way to receive it."],
        ["Except in one case, a covered entity is not required to agree to a restriction.", "The form should not promise that every request will be granted."],
        ["If the practice agrees, it may not use or disclose the information in violation of the restriction, with an exception for emergency treatment.", "A restriction that is agreed to has to be recorded and followed."],
        ["A covered entity must agree to a request to restrict disclosure to a health plan if the disclosure is for payment or health care operations, is not otherwise required by law, and the information pertains solely to an item or service the individual, or someone else on their behalf, has paid for in full.", "This is the case the form must handle with care."],
        ["The entity must document the restriction.", "The form is kept in the record."]
      ),
      h2("What the form should ask for"),
      ol(
        "Full name and date of birth, so the right record is found.",
        "A plain statement of what is being asked, such as: please do not send information about the visit or visits listed below to my health plan.",
        "The date or dates of service covered, and nothing about what the service was.",
        "A line for how payment will be made, because the rule's required case depends on payment in full.",
        "Signature and date, and a line for the staff member who received the form.",
        "A short notice, in plain words, that the practice is generally not required to agree to a restriction, and that the payment-in-full case is handled as the rule requires."
      ),
      p(
        "Keep it to one page. A form that asks the client to explain their reasons is not needed for this request, and it adds pressure for no benefit."
      ),
      h2("What the front desk does when the form arrives"),
      h3("Check the facts, not the motive"),
      p(
        "The staff member confirms the dates and that payment will be made as stated. They do not ask why. Whether the request falls in the required case is a question for the practice's billing lead, who may ask counsel."
      ),
      h3("Flag the record"),
      p(
        "Mark the visits so that no claim, statement or report goes to the plan. The marker is the step that matters most, since a form that is filed and forgotten does nothing. A client can also change their mind about a release in writing, and [logging a client's written revocation of a signed release form](/guides/logging-a-clients-written-revocation-of-a-signed-release-form-at-a-counseling-practice) shows the desk routine for it."
      ),
      h3("Tell the person plainly what happens"),
      p(
        "Explain what was agreed and what was not, in one or two sentences. If the practice cannot agree to part of the request, say so while the person is still in the office."
      ),
      h2("Things the rule text also says"),
      ul(
        "A restriction does not stop uses or disclosures that the rule permits or requires in other sections, such as those required by law.",
        "A practice may end a restriction if the individual agrees or requests it in writing, or agrees orally and the agreement is documented, or the practice informs the person, with limits.",
        "Termination is not effective for the payment-in-full case, and applies only to information created or received after the person was told."
      ),
      p(
        "These points are for the billing lead and counsel, not for a client-facing page. The form itself stays simple, and the public website can carry a single sentence, such as: if you would like to ask us to limit what we share with your health plan, ask the front desk for a request form."
      ),
      h2("Test the process once"),
      p(
        "Fill in a dummy form with a made-up name and walk it through the office, from desk to billing to the record, and see where it would stall. Do not use a real client's name for a test. Fix the gap, and run the test again after any change in billing software. A release to another office is a separate document with its own required parts, which [a front desk checklist for a signed release form](/guides/a-checklist-the-front-desk-uses-to-confirm-a-signed-release-form-has-every-required-part-before-records-go-to-another-office-at-a-counseling-practice) lists."
      ),
    ],
    faqs: [
      {
        q: "Does a practice have to agree to every restriction request?",
        a: "No. Under 45 CFR 164.522(a), a covered entity is generally not required to agree to a restriction, with one exception stated in paragraph (a)(1)(vi).",
      },
      {
        q: "What is the exception?",
        a: "The entity must agree to a request not to disclose to a health plan for payment or health care operations when the disclosure is not required by law and the information relates solely to a service that has been paid for in full.",
      },
      {
        q: "Must a restriction be written down?",
        a: "The rule says a covered entity must document a restriction. A written form is a simple way to do that.",
      },
      {
        q: "Should the form ask why the client wants this?",
        a: "The practice does not need a reason for this form. Confirm the dates and the payment, and do not ask about motive.",
      },
      {
        q: "Is this legal advice?",
        a: "No. It describes rule text in plain words so a form can be drafted. Ask your own counsel about a particular case.",
      },
    ],
    citations: [CFR_522],
    links: [
      { href: "/guides/one-page-written-request-form-for-confidential-communications-at-a-counseling-practice-that-asks-for-no-reason", label: "A Confidential Communications Request Form", description: "The sibling request for a different contact method." },
      { href: "/guides/confidentiality-and-its-limits-page-for-a-counseling-practice-without-legal-advice", label: "Confidentiality And Its Limits Page", description: "What clients can expect about privacy." },
      { href: "/guides/balance-due-and-statement-reminder-wording-for-a-counseling-practice-without-legal-advice", label: "Balance And Statement Reminder Wording", description: "Neutral billing messages." },
      LOC,
    ],
  },
];
