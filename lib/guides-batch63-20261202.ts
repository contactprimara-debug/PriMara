// -- Guides batch 63 - 2026-12-02 --
// Guides from the Command Center queue (rows 2318, 2325, 2326, 2327, 2328, 2332), built by the page factory to
// ~/Primara-Clients/PAGE-STANDARD.md. Primary care and counseling practice owner audience only. Sources fetched and
// read before writing (2026-12-02): Google Analytics Help (Traffic acquisition report; Data retention; Events report;
// Funnel exploration), Search Console Help (Crawl Stats report; Insights report). Plain practical guidance, no legal
// advice, no clinical claims, no outcome promises, no patient details, no prices.

import type { Guide, GuideSection } from "@/lib/guides";

const h2 = (text: string): GuideSection => ({ type: "h2", text });
const h3 = (text: string): GuideSection => ({ type: "h3", text });
const p = (text: string): GuideSection => ({ type: "p", text });
const ul = (...items: string[]): GuideSection => ({ type: "ul", items });
const ol = (...items: string[]): GuideSection => ({ type: "ol", items });
const table = (headers: [string, string], ...rows: [string, string][]): GuideSection => ({ type: "table", headers, rows });

const GA_ACQ = {
  publisher: "Google Analytics Help",
  label: "Traffic acquisition report",
  href: "https://support.google.com/analytics/answer/12923437",
};
const GA_RETENTION = {
  publisher: "Google Analytics Help",
  label: "Data retention",
  href: "https://support.google.com/analytics/answer/7667196",
};
const GA_EVENTS = {
  publisher: "Google Analytics Help",
  label: "Events report",
  href: "https://support.google.com/analytics/answer/12926615",
};
const GA_FUNNEL = {
  publisher: "Google Analytics Help",
  label: "Funnel exploration",
  href: "https://support.google.com/analytics/answer/9327974",
};
const GSC_CRAWL = {
  publisher: "Google Search Console Help",
  label: "Crawl Stats report",
  href: "https://support.google.com/webmasters/answer/9679690",
};
const GSC_INSIGHTS = {
  publisher: "Google Search Console Help",
  label: "Insights report",
  href: "https://support.google.com/webmasters/answer/12945954",
};

const LOC = { href: "/locations/medical-seo-west-palm-beach", label: "Medical SEO In West Palm Beach", description: "How we help practices get found." };

export const guidesPartForty26: Guide[] = [
  // ---------------------------------------------------------------- 2318
  {
    slug: "reading-the-google-analytics-traffic-acquisition-report-to-see-how-visitors-reach-a-counseling-practice-website",
    keyword: "reading the Google Analytics traffic acquisition report to see how visitors reach a counseling practice website",
    category: "How-to",
    title: "Reading the Traffic Acquisition Report for a Counseling Site",
    metaTitle: "Traffic Acquisition Report for a Counseling Site",
    metaDescription:
      "Open the Google Analytics traffic acquisition report, read the channel table and see how visitors reach a counseling practice website. Call (561) 291-2681.",
    answer:
      "The traffic acquisition report in Google Analytics 4 shows which channels bring visitors to a counseling practice website, such as Organic Search, Direct and Referral. Open Reports, then Acquisition, then Traffic acquisition, and compare sessions and engaged sessions beside each channel once a month.",
    author: "Gio LaRoche",
    publishDate: "2026-12-02T18:00:00Z",
    dateModified: "2026-12-11",
    readMinutes: 6,
    sections: [
      h2("One report answers the question most owners ask"),
      p(
        "The question most counseling practice owners ask about the website is simple: how are people finding us? Google Analytics 4 answers it in one place. The traffic acquisition report groups every visit by the channel that sent it, so you can see whether new clients arrive from Google search, from an address someone typed, from another website or from a social profile."
      ),
      p(
        "Google describes the report as a pre-made detail report built to show where website and app visitors come from. It covers new and returning users, which is the difference from the user acquisition report, and that report looks only at where new users first came from. For a small practice the difference matters, because many returning visitors are existing clients checking hours or a portal link, not people deciding whether to book."
      ),
      h2("How to open the report"),
      ol(
        "Sign in to Google Analytics and choose the property for the practice website.",
        "In the left menu, select Reports.",
        "Select Acquisition, then Traffic acquisition.",
        "Set the date range to the last full calendar month."
      ),
      p(
        "If the report is not in the menu, Google says it may have been removed from the default view and that an Editor or higher can add it back to the left navigation. Ask whoever manages the account to restore it rather than rebuilding it from scratch."
      ),
      h2("The channels, in plain words"),
      table(
        ["Channel", "What it usually means for a counseling practice"],
        ["Organic Search", "People who found the site on a results page without clicking an ad. Usually the row that matters most."],
        ["Direct", "Visits with no recorded source: a typed address, a saved bookmark, or a link inside a message app that passes no source."],
        ["Referral", "Clicks from another website, such as a directory listing or a page written by a referring clinician."],
        ["Organic Social", "Clicks from an unpaid social profile or post."],
        ["Paid Search", "Clicks from search ads. It only appears if the practice runs ads and ad tagging is on."],
      ),
      p(
        "Google explains that source data comes either from tags you add to destination links or from an integration with an advertising platform that tags links automatically. A practice with no ads and no tagged links will see mostly Organic Search, Direct and Referral, and that is normal. If a row labeled Referral turns out to be your own booking or portal vendor, [spotting unwanted referrals](/guides/spotting-unwanted-referrals-in-google-analytics-when-a-patient-portal-or-booking-page-on-another-domain-splits-visits-at-a-counseling-practice) explains how to keep it out of the table."
      ),
      h2("Which columns to read first"),
      ul(
        "Sessions: how many visits each channel sent.",
        "Engaged sessions: visits that lasted long enough, or included a key action, to count as engaged. Many sessions with few engaged sessions means visitors left at once.",
        "Key events: the actions you chose to count, such as a form request or a tap on the phone number. This column connects a channel to a conversation with the office."
      ),
      p(
        "Do not add the channels into one number and compare it with last month. Compare each row with the same row last month, because a fall in Direct beside a rise in Organic Search tells a very different story from a flat total."
      ),
      h2("A ten-minute monthly routine"),
      ol(
        "Open the report for the last full month and write down sessions and key events for Organic Search, Direct and Referral.",
        "Compare each row with the month before.",
        "Open the landing pages report to see which pages earned the Organic Search visits.",
        "Check any Referral source you do not recognize and confirm it is a real directory or partner page.",
        "Save the numbers in a shared sheet, because the six-month trend matters more than any single month."
      ),
      h3("Two traps that distort the table"),
      p(
        "Staff visits are the first trap. If the front desk opens the site every day, those sessions land in Direct and inflate it. Links inside text messages and some email apps are the second, because they arrive with no source, so a reminder message that links to the scheduling page counts as Direct unless the link carries a tag. The [rules Google uses to sort visits into Direct, Email and the social channels](/guides/what-direct-organic-search-paid-social-organic-social-and-email-mean-as-default-channel-groups-in-google-analytics-for-a-counseling-practice-website) explain why an untagged link behaves that way."
      ),
      h2("What the report cannot tell you"),
      p(
        "The report counts visits, not people, and it should never be matched to a named client. It says nothing about why someone came or what the visit was for, and a practice should not try to find that out through analytics. Keep the reading at the level of channels and pages: where visits came from and which pages they used."
      ),
      h2("Turn what you learn into one decision"),
      p(
        "If Organic Search is the largest channel but key events are low, the problem is usually on the page, not in the ranking. The phone number may be hard to find or the request form may ask for too much. If Referral is rising from one directory, update that listing first. If Direct is flat, check that reminder and confirmation messages link to a tagged address. If the credit given to a channel changes after someone edits a setting, [attribution settings and the reporting attribution model in Google Analytics](/guides/google-analytics-attribution-settings-and-the-reporting-attribution-model-explained-for-a-counseling-practice-website) explains which switch moves it."
      ),
    ],
    faqs: [
      {
        q: "What is the difference between the traffic acquisition and user acquisition reports?",
        a: "The traffic acquisition report shows where new and returning users come from. The user acquisition report shows where new users come from.",
      },
      {
        q: "Why is most of my traffic labeled Direct?",
        a: "Direct means no source was recorded. Typed addresses, bookmarks and links inside some text and email apps all land there, and so do staff visits if they are not filtered out.",
      },
      {
        q: "The report is missing from my left menu. What now?",
        a: "Google says it may have been removed from the default view, and that Editors and above can add it back to the left navigation.",
      },
      {
        q: "Do I need paid ads for the report to be useful?",
        a: "No. Organic Search, Direct and Referral appear without ads. Ad tagging only matters if the practice runs paid campaigns.",
      },
      {
        q: "How often should the practice read it?",
        a: "Once a month, on the last full month, comparing each channel row with the month before.",
      },
    ],
    citations: [GA_ACQ],
    links: [
      { href: "/guides/how-to-read-google-analytics-4-reports-each-month-for-a-medical-practice", label: "Reading GA4 Reports Each Month", description: "The wider monthly routine." },
      { href: "/guides/excluding-staff-and-internal-traffic-from-google-analytics-4-on-a-medical-practice-website", label: "Excluding Staff Traffic", description: "Keep your own visits out of Direct." },
      { href: "/guides/utm-links-to-track-google-business-profile-and-directory-clicks-for-a-medical-practice", label: "UTM Links For Profile And Directory Clicks", description: "Tag links so the source shows." },
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2325
  {
    slug: "google-analytics-4-data-retention-setting-explained-for-a-counseling-practice-website-and-what-changes-in-reports",
    keyword: "the Google Analytics 4 data retention setting explained for a counseling practice website and what changes in reports",
    category: "Checklist",
    title: "Google Analytics 4 Data Retention Setting Explained",
    metaTitle: "GA4 Data Retention Setting for a Counseling Site",
    metaDescription:
      "What the Google Analytics 4 data retention setting does, the 2-month and 14-month choices, and which reports lose history. Call (561) 291-2681.",
    answer:
      "The data retention setting in Google Analytics 4 controls how long event-level data is kept before Google deletes it. For standard properties the choices are 2 months or 14 months. The setting limits Explorations and other detailed reports, so a counseling practice should check it once.",
    author: "Gio LaRoche",
    publishDate: "2026-12-02T18:05:00Z",
    dateModified: "2026-12-11",
    readMinutes: 6,
    sections: [
      h2("Why this one switch is worth five minutes"),
      p(
        "Most practice owners never open the data retention setting, and then wonder months later why a long comparison in Google Analytics shows nothing. The setting decides how long Google keeps the detailed, event-level data behind some reports. Once that window passes, the detail is deleted and cannot be brought back."
      ),
      p(
        "This is a measurement question, not a privacy ruling. Changing the retention period does not make tracking safe or unsafe for a healthcare website by itself, and nothing here is legal advice. For the larger question of what should be tracked at all, read our guide to HIPAA-safe tracking for a medical website."
      ),
      h2("What Google says the choices are"),
      p(
        "Google's help page lists the options for a Google Analytics property. User-level data can be kept for 2 months or 14 months, and the same period applies to key events data. For all other event data, standard properties can choose 2 months or 14 months, while longer periods of 26, 38 and 50 months are listed for paid 360 properties only."
      ),
       table(
        ["Setting", "What you keep, and what you lose"],
        ["2 months", "Detailed event data for roughly the last two months. Older Explorations, such as a funnel or path view across a quarter, come back empty."],
        ["14 months", "Detailed event data for about fourteen months. Detail older than that is deleted in a monthly process."],
      ),
      p(
        "Google also notes that a two-month retention period is always applied to age, gender and interest data, whatever you choose. A practice that does not collect those fields does not need to think about it. Small counts in those same demographic fields are also why [Google Analytics withholds some rows with data thresholds](/guides/why-google-analytics-withholds-some-rows-with-data-thresholds-on-a-small-counseling-practice-website-and-what-to-do-about-it) on a low-traffic practice site."
      ),
      h2("Which reports are affected"),
      p(
        "The setting bites on non-aggregated reports, with Explorations as Google's own example. Google gives a plain case: if retention is 14 months and you pick a date range of 14 months plus one day, the extra day of data is not available in the report. The standard pre-made reports are built on aggregated data, and the retention period is not what limits them."
      ),
      ul(
        "Explorations, such as a funnel, read event-level data and stop at the retention window.",
        "Pre-made reports such as the traffic acquisition report are not the ones this setting limits.",
        "Anything you export or screenshot for your own records is outside Google's deletion and stays yours."
      ),
      h2("How to check and change it"),
      ol(
        "Open Google Analytics and select Admin, the gear icon at the bottom left.",
        "In the property column, open Data collection and modification, then Data retention.",
        "Under event data retention, choose the period you want.",
        "Leave the reset-on-new-activity switch as your analytics owner set it unless you know why to change it, then select Save."
      ),
      p(
        "Menu labels move around from time to time, so if you cannot find the screen, search the Admin page for data retention. If the option is missing for your login, the account owner needs to make the change or grant you more access."
      ),
      h2("What happens when you change it"),
      p(
        "Google explains that if you shorten the period, data older than the new window is deleted during the next monthly process. For example, moving from 26 months to 14 months removes anything older than 14 months. If you lengthen the period, the change applies to data you have already collected that has not yet been deleted, and it does not recover data that is already gone. Cohort explorations are limited in the same way, so a practice reading [a cohort exploration of returning visitors](/guides/reading-a-google-analytics-cohort-exploration-to-see-whether-first-time-visitors-to-a-counseling-practice-website-come-back) should keep the retention period in mind."
      ),
      p(
        "Google adds that after any change Analytics waits 24 hours before applying it, and that during those 24 hours you can revert the change and your data is unaffected. Use that day. If you shortened the period by mistake, change it back before the day is over."
      ),
      h3("A simple practice policy"),
      p(
        "Write the choice in the shared notes where you keep the Analytics property ID, the Search Console owner and the tag manager login. Note the date it was set and who set it. When a new web vendor takes over, that note saves a repeat of the same question."
      ),
      h2("Two limits to remember"),
      p(
        "Google also says that when a property grows into the Large tier, event-level retention is limited to 2 months. A small counseling or primary care site is very unlikely to reach that. And retention only governs what Google keeps. It says nothing about what the website sends in the first place, so keep health details out of page addresses and form fields no matter what period is chosen. Google signals is a separate switch with its own retention rule, which [Google signals in Google Analytics](/guides/google-signals-in-google-analytics-what-the-setting-does-and-how-a-counseling-practice-decides-whether-to-turn-it-on) explains for a counseling practice."
      ),
    ],
    faqs: [
      {
        q: "Which retention period should a small practice pick?",
        a: "Fourteen months is the longer standard option and keeps over a year of detailed history for comparison. Two months keeps less. The choice is the practice's, and it does not change what the site collects.",
      },
      {
        q: "Does the setting delete my normal reports?",
        a: "Google's help page ties the limit to non-aggregated reports such as Explorations. Pre-made reports built on aggregated data are not the ones it cuts off.",
      },
      {
        q: "Can I get deleted data back by lengthening the period?",
        a: "No. Google says an increase applies to data already collected that has not been deleted. Data past the old window is already gone.",
      },
      {
        q: "Can I undo a change?",
        a: "Google says Analytics waits 24 hours before applying a change, and during that time you can revert it and your data is unaffected.",
      },
      {
        q: "Does retention make tracking compliant?",
        a: "No. It only controls how long Google keeps event-level data. What the site collects is a separate decision, and legal questions belong with counsel.",
      },
    ],
    citations: [GA_RETENTION],
    links: [
      { href: "/guides/how-to-set-up-google-analytics-4-for-a-medical-practice", label: "Setting Up Google Analytics 4", description: "Where the property comes from." },
      { href: "/guides/hipaa-safe-tracking-for-a-medical-website", label: "HIPAA-Safe Tracking", description: "What to track and what to keep out." },
      { href: "/guides/setting-up-ga4-key-events-for-phone-calls-and-form-requests-on-a-counseling-practice-website", label: "GA4 Key Events For Calls And Forms", description: "The actions worth keeping." },
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2326
  {
    slug: "reading-the-google-analytics-events-report-to-see-which-actions-visitors-take-on-a-primary-care-practice-website",
    keyword: "reading the Google Analytics Events report to see which actions visitors take on a primary care practice website",
    category: "How-to",
    title: "Reading the Google Analytics Events Report for a Primary Care Site",
    metaTitle: "Google Analytics Events Report, Primary Care Site",
    metaDescription:
      "How to open the Google Analytics Events report, read event count and users, and spot call taps and form requests on a primary care site. Call (561) 291-2681.",
    answer:
      "The Events report in Google Analytics 4 lists every event the site collects, with how many times each fired and how many users triggered it. A primary care practice opens it under Reports, then Engagement, then Events, and looks for its call tap and form request events first.",
    author: "Gio LaRoche",
    publishDate: "2026-12-02T18:10:00Z",
    dateModified: "2026-12-09",
    readMinutes: 6,
    sections: [
      h2("The report that shows what visitors actually do"),
      p(
        "Traffic reports tell a primary care practice where visitors came from. The Events report tells it what they did once they arrived. Google describes it as a pre-made detail report that shows how many times each event is triggered and how many users trigger each event on the website. For an owner, that turns a vague sense of whether the site works into a short list of counted actions."
      ),
      h2("Open it and set the date range"),
      ol(
        "Sign in to Google Analytics and choose the practice website property.",
        "Select Reports in the left menu.",
        "Select Engagement, then Events.",
        "Choose the last full month in the date range."
      ),
      p(
        "If the report is missing, Google says it may have been removed from the default view and that an Editor or above can add it back. Event data can take up to 24 hours to appear. To confirm that something was collected in the last 30 minutes, use the Event count by Event name card in the Realtime report instead of waiting."
      ),
      h2("What the table contains"),
      p(
        "The report includes events collected within the date range, and Google groups them into four types: automatically collected events, enhanced measurement events, recommended events and custom events. For a practice site that means page views and scrolls arrive on their own, while a phone tap or a form request exists only if someone set it up."
      ),
      table(
        ["Column", "How a practice reads it"],
        ["Event name", "The label of the action, such as page_view, scroll, click or a custom form event."],
        ["Event count", "How many times the action fired in total."],
        ["Total users", "How many different visitors triggered it, which is closer to the number of people."],
        ["Event count per user", "A high number can mean a repeat action, or a page that fires the event more than once."],
      ),
      p(
        "Compare event count with total users before drawing a conclusion, because one visitor tapping the phone number four times is not four callers."
      ),
      h2("The three rows a practice should find first"),
      ul(
        "The call tap event, which counts taps on the phone number link. It measures intent to call and is not the same as a connected call.",
        "The form request event, which should fire only when the thank-you page loads after a real submission.",
        "Page views, to confirm the tag is firing at all and to give the other numbers some scale."
      ),
      p(
        "If the call tap or the form event is missing from the table, that is the finding. The setup guide for calls and forms in Google Analytics walks through creating them, and the Realtime test guide shows how to prove they fire before you trust the monthly numbers. When a column in the Events report reads (not set), [the guide to what that value means](/guides/what-the-value-not-set-means-in-google-analytics-reports-and-the-common-causes-for-a-primary-care-practice-website) lists the usual causes, such as a custom parameter registered less than a day ago."
      ),
      h2("Marking an event as a key event"),
      p(
        "Google explains that a key event is an event that measures an action particularly important to the business, and that any event you collect can become one. In the table in the second half of the Events report, find the important event, click to the right of its row and select Mark as key event. After that, Analytics surfaces the event in other reports and lets you see which channels lead to it."
      ),
      p(
        "Mark very few. For a practice the usual two are the form request and the call tap. Page views, scrolls and file downloads add noise if everything is a key event."
      ),
      h3("Check before you celebrate a big number"),
      p(
        "Open the report on a day when you made a test request yourself, then look at the count. A form event that shows ten times for one test, or fires when the page first loads, is counting the wrong thing. Fix that before the number goes into a monthly note."
      ),
      h2("A short monthly reading"),
      ol(
        "Write down event count and total users for the call tap, the form request and page views.",
        "Compare each with the previous month.",
        "Look for any event name that appeared or vanished, which often means someone changed the website or the tag.",
        "Keep the note to counts. Never connect an event to a named patient or client."
      ),
      p(
        "Events are counts of site behavior. They are not records of care, and a practice should avoid sending any health detail as an event name or parameter."
      ),
    ],
    faqs: [
      {
        q: "Where is the Events report in Google Analytics 4?",
        a: "Select Reports in the left menu, then Engagement, then Events. If it is not there, an Editor or above can add it back to the navigation.",
      },
      {
        q: "How long until a new event shows up?",
        a: "Google says up to 24 hours. For a faster check, the Realtime report's Event count by Event name card confirms events from the last 30 minutes.",
      },
      {
        q: "Is a call tap event the same as a phone call?",
        a: "No. It counts a tap on the phone number link. It does not show whether the call connected or how long it lasted.",
      },
      {
        q: "Which events should be key events?",
        a: "Choose the few that measure real progress, usually the form request and the call tap, rather than every event the site collects.",
      },
      {
        q: "Can I see which patient did what?",
        a: "No, and a practice should not try to. The report counts actions and users in aggregate, and health details should never be placed in event names.",
      },
    ],
    citations: [GA_EVENTS],
    links: [
      { href: "/guides/setting-up-ga4-key-events-for-phone-calls-and-form-requests-on-a-counseling-practice-website", label: "GA4 Key Events For Calls And Forms", description: "Creating the two events that matter." },
      { href: "/guides/testing-a-new-phone-tap-or-form-event-with-the-google-analytics-realtime-report-before-relying-on-it-at-a-counseling-practice", label: "Testing An Event In Realtime", description: "Prove it fires first." },
      { href: "/guides/tracking-phone-calls-from-a-medical-website", label: "Tracking Phone Calls", description: "From a tap to a counted call." },
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2327
  {
    slug: "reading-the-search-console-crawl-stats-report-for-a-medical-practice-website-and-when-to-ignore-it",
    keyword: "reading the Search Console Crawl stats report for a medical practice website and when to ignore it",
    category: "Playbook",
    title: "Search Console Crawl Stats Report: When a Practice Can Ignore It",
    metaTitle: "Search Console Crawl Stats: When to Ignore It",
    metaDescription:
      "What the Search Console Crawl Stats report shows, why a small medical practice site can usually skip it, and the three rows worth a glance. Call (561) 291-2681.",
    answer:
      "The Crawl Stats report in Search Console shows how often Google requested pages from your site, how fast the server answered and what status codes came back. Google says sites under a thousand pages should not need it. A medical practice site can glance at it only when pages stop being found.",
    author: "Gio LaRoche",
    publishDate: "2026-12-02T18:15:00Z",
    dateModified: "2026-12-02",
    readMinutes: 6,
    sections: [
      h2("Most practice owners can skip this report, and Google agrees"),
      p(
        "Search Console has a Crawl Stats report that looks serious: charts of crawl requests, download size and response time. Many owners open it, see a graph that rises or falls, and worry. Google's own help page is blunt about who it is for. It says the report is aimed at advanced users, and that if your site has fewer than a thousand pages you should not need it or worry about this level of crawling detail."
      ),
      p(
        "A typical primary care or counseling site has far fewer pages than that. So the useful skill is not reading every chart. It is knowing the one or two moments when the report is worth opening and what to look at."
      ),
      h2("Where to find it"),
      p(
        "Google says you reach the report by choosing Settings for the property, then Crawl stats. It is available only for root-level properties, meaning a Domain property for your domain, or a URL-prefix property at the root of the site with no folder after the address. If you verified only a subfolder, the report will not appear."
      ),
      h2("What the report lists"),
      table(
        ["Section", "What it tells you"],
        ["Total crawl requests", "How many times Google asked your server for something over the period."],
        ["Total download size", "How much data Google pulled down in those requests."],
        ["Average response time", "How quickly your server answered, on average."],
        ["Host status", "Whether Google hit problems reaching the server at all."],
        ["Crawl responses", "The status codes returned, such as 200 for found, 301 for moved or 404 for missing."],
        ["File type and crawl purpose", "What kinds of files were fetched and why Google asked for them."],
      ),
      p(
        "Google lists these tables and says you can click any entry for a detailed view with example URLs. It also explains that the figures count the actual URLs requested, not canonical versions, and that each step in a redirect chain is counted as its own request. Those counts will therefore look larger than your page count, and that is expected."
      ),
      h2("The three moments it is worth opening"),
      ol(
        "A new page has been live for weeks and Search Console still says it has not been discovered. Check whether Google is reaching the site at all.",
        "Pages suddenly report server errors in the page indexing report. Look at the crawl responses table for a rise in server error codes.",
        "The site was moved to a new host or rebuilt. Compare average response time before and after."
      ),
      p(
        "Outside those cases, a wobble in total crawl requests from week to week is ordinary. Google decides how often to visit, and a quiet week does not mean a problem."
      ),
      h2("Three rows worth a glance, and what to do"),
      h3("Average response time"),
      p(
        "If the line climbs and stays high, ask the web host or maintenance provider whether the server is slow. Our guide on questions to ask about support response time covers that conversation."
      ),
      h3("Host status"),
      p(
        "A problem mark here means Google had trouble reaching the site, such as a robots file it could not fetch or a server that did not respond. Send the screenshot and the date range to the person who manages the hosting."
      ),
      h3("Crawl responses"),
      p(
        "A pile of 404 responses usually means old addresses are still linked somewhere, or a sitemap lists pages that no longer exist. Fix the source of the link rather than hiding the error."
      ),
      h2("What this report will not do"),
      p(
        "It will not make Google visit more often, and a practice should not try to chase a higher crawl number. What helps is a clean sitemap, working links, a fast server and pages worth visiting. Those are the checks in the sitemap report guide and the page indexing guide."
      ),
    ],
    faqs: [
      {
        q: "Do I need the Crawl Stats report for a small practice website?",
        a: "Google says a site with fewer than a thousand pages should not need it. Open it only when pages are not being found or after a server change.",
      },
      {
        q: "Why is the report missing from my Search Console?",
        a: "It is available only for root-level properties, either a Domain property or a URL-prefix property at the root of the site. A subfolder property does not show it.",
      },
      {
        q: "Why do crawl requests exceed my page count?",
        a: "Google counts the actual URLs requested, and each step in a redirect chain is a separate request, so totals run higher than the number of pages.",
      },
      {
        q: "Does a drop in crawl requests hurt my rankings?",
        a: "Not by itself. Google decides how often to visit. Look at errors and response time rather than the raw request count.",
      },
      {
        q: "Who should look at it?",
        a: "Whoever manages the website or hosting. The owner only needs the answer to one question: is Google able to reach the site?",
      },
    ],
    citations: [GSC_CRAWL],
    links: [
      { href: "/guides/search-console-sitemaps-report-to-submit-a-sitemap-and-check-its-status-for-a-medical-practice-website", label: "Search Console Sitemaps Report", description: "Check the list Google reads." },
      { href: "/guides/page-indexing-report-in-google-search-console-explained-for-a-medical-practice-website", label: "Page Indexing Report Explained", description: "Where discovery problems show." },
      { href: "/guides/questions-to-ask-a-web-host-or-maintenance-provider-about-support-response-time-for-a-medical-practice-website", label: "Questions For A Web Host", description: "Support response time." },
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2328
  {
    slug: "reading-search-console-insights-for-a-medical-practice-website-as-a-plain-monthly-summary",
    keyword: "reading Search Console Insights for a medical practice website as a plain monthly summary",
    category: "How-to",
    title: "Reading the Search Console Insights Report as a Monthly Summary",
    metaTitle: "Search Console Insights Report, Monthly Summary",
    metaDescription:
      "Use the Search Console Insights report as a one-screen monthly summary for a medical practice site: clicks, top pages, queries and branded traffic. Call (561) 291-2681.",
    answer:
      "The Insights report in Search Console is a one-screen summary of clicks, impressions, top pages, top queries, countries and branded versus non-branded traffic. A medical practice can read it once a month, compare it with the previous period, and note which pages are trending up or down.",
    author: "Gio LaRoche",
    publishDate: "2026-12-02T18:20:00Z",
    dateModified: "2026-12-02",
    readMinutes: 6,
    sections: [
      h2("A summary page for owners who do not live in the full report"),
      p(
        "The Performance report in Search Console is thorough and, for most owners, too much. The Insights report is the shorter version. Google describes it as a simplified overview of key metrics and traffic changes, built to help you monitor important trends. It is based on performance metrics from Google web search results and is arranged in cards, so a medical practice owner can read it in a few minutes."
      ),
      p(
        "Set the date range at the top to the last full month and compare it with the period before. Everything below is a reading of the cards Google lists."
      ),
      h2("The cards and what to take from each"),
      table(
        ["Card", "What a practice owner takes from it"],
        ["Clicks and impressions", "How often the site appeared in search and how often people clicked. Impressions show reach, clicks show visits."],
        ["Your content", "Pages grouped as top, trending up and trending down. Shows which guides and service pages carry the traffic."],
        ["Queries leading to your content", "The search phrases behind the clicks, grouped when the site has enough data."],
        ["Top countries", "Where clickers were located. A local practice expects almost all of it to be one country."],
        ["Branded and non-branded traffic", "Clicks from people who searched the practice name versus general searches."],
        ["Additional traffic sources", "Clicks from image, video, news and Discover results, outside normal web search."],
      ),
      h2("How to read trending up and trending down"),
      p(
        "Google explains that trending up means more clicks than the previous period, and trending down means fewer. The order is based on the change in the number of clicks, not the percentage. That detail protects you from a common mistake: a small page that went from two clicks to six looks dramatic as a percentage, but it ranks below a larger page that gained forty clicks."
      ),
      p(
        "Look at the top three trending-down pages first. If one is a seasonal page, that is normal. If one is a core service page, open it and check that nothing was removed or renamed."
      ),
      h2("Reading branded and non-branded traffic"),
      p(
        "This card is the quickest signal of whether new people are finding the practice. Branded clicks come from people who already know the name. Non-branded clicks come from people searching for a type of care or a question, and they are the ones who have not met the practice yet. Google adds cautions that belong in any note you write: the classification is for information only and does not affect ranking, and because it is powered by AI it may mislabel some queries. The filter is also not available for sub-properties or for properties with a low number of impressions."
      ),
      p(
        "A brand-new or very small site may not show the card at all. That is not an error. It just means there is not enough data yet."
      ),
      h2("Query groups"),
      p(
        "For sites with a lot of search data, Google groups similar queries and names each group after its best-performing query. The total clicks shown for a group combine every query in it. A practice with fewer queries will see a plain list instead. Either way, the useful question is the same. Which questions are people typing that the website answers well, and which does it answer poorly?"
      ),
      h3("What to write down each month"),
      ol(
        "Total clicks and impressions, with the change from the previous period.",
        "The top three pages and the top three trending-down pages.",
        "One query or group that surprised you.",
        "The branded share, if the card is shown."
      ),
      p(
        "Keep that note to four lines. For a longer look at a single phrase, move to the full performance view, as explained in our guide to reading the top Search Console queries each month."
      ),
      h2("What the report cannot show"),
      p(
        "Insights shows search visits, not patients. It does not tell you who clicked or why, and it does not count phone calls or form requests. Those live in Google Analytics and in the practice's own inbox. Use this summary to decide which page to improve next, and use the analytics events to see whether the improvement produced a call or a request."
      ),
    ],
    faqs: [
      {
        q: "What is the difference between Insights and the Performance report?",
        a: "Insights is a simplified overview in cards. The Performance report is the detailed view with filters for query, page, country and device.",
      },
      {
        q: "Why does it say trending up for a page with few clicks?",
        a: "Trending up means more clicks than the previous period. Items are ordered by the change in clicks rather than by percentage, so large gains rank first.",
      },
      {
        q: "Is the branded and non-branded split exact?",
        a: "No. Google says the classification is powered by AI and may mislabel queries, and it is for information only. It is also unavailable for sub-properties and for properties with low impressions.",
      },
      {
        q: "Why are my charts empty?",
        a: "A newly added property may show empty charts until Search Console has collected data.",
      },
      {
        q: "Does this report show phone calls or form requests?",
        a: "No. It shows search clicks and impressions only. Calls and form requests are counted in Google Analytics and the practice's own records.",
      },
    ],
    citations: [GSC_INSIGHTS],
    links: [
      { href: "/guides/how-to-read-google-search-console-for-a-medical-practice-website", label: "Reading Search Console", description: "The full report, step by step." },
      { href: "/guides/reading-the-top-search-console-queries-each-month-to-find-the-questions-new-clients-ask-a-counseling-practice", label: "Reading Top Queries Each Month", description: "Go deeper on a single phrase." },
      { href: "/guides/reading-the-search-console-links-report-to-see-which-sites-link-to-a-counseling-practice", label: "Reading The Links Report", description: "Who links to the practice." },
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2332
  {
    slug: "google-analytics-funnel-exploration-from-landing-page-to-form-request-for-a-primary-care-practice-website",
    keyword: "a Google Analytics funnel exploration from landing page to form request for a primary care practice website",
    category: "Playbook",
    title: "Funnel Exploration From Landing Page to Form Request",
    metaTitle: "GA4 Funnel From Landing Page to Form Request",
    metaDescription:
      "Build a three-step Google Analytics funnel from a landing page to the form request for a primary care practice site, and read where visitors drop off. Call (561) 291-2681.",
    answer:
      "A funnel exploration in Google Analytics 4 lays out the steps visitors take, such as landing page, appointment page and form request, and shows how many reach each step. A primary care practice builds one three-step funnel, reads the drop between steps, and fixes only the biggest drop.",
    author: "Gio LaRoche",
    publishDate: "2026-12-02T18:25:00Z",
    dateModified: "2026-12-11",
    readMinutes: 7,
    sections: [
      h2("Find out where visitors leave before they ask for an appointment"),
      p(
        "A practice may get a fair number of visits and still hear little from the website. The gap is usually between two steps: people reach the site but do not reach the appointment page, or they reach it and do not submit the request. A funnel exploration puts numbers on that gap. Google describes it as a way to visualize the steps users take to complete a task and to see how well they are succeeding or failing at each step."
      ),
      p(
        "This guide builds one small funnel for a primary care site. It uses page views and the form request event only. It does not need names, birth dates or any health detail, and it should never be used to follow an individual. If you plan to build that funnel from form events, [review which enhanced measurement events are switched on](/guides/which-enhanced-measurement-events-google-analytics-collects-by-default-and-which-a-counseling-practice-website-should-review) first, since several are on by default."
      ),
      h2("Pick three steps before you open the tool"),
      table(
        ["Step", "What counts, with an example for a primary care site"],
        ["1. Landing", "A visit to the page people usually enter on, such as a service page or the home page."],
        ["2. Intent", "A visit to the page that offers the next move, such as the appointment or contact page."],
        ["3. Request", "The key event for a submitted request, fired on the thank-you page."],
      ),
      p(
        "Three steps are enough. A funnel with eight steps is hard to read and tends to hide the one drop that matters. If the form request event does not exist yet, set it up first using the key events guide, because a funnel is only as honest as its last step."
      ),
      h2("Build the funnel"),
      ol(
        "In Google Analytics, select Explore, then under Start a new exploration choose the Funnel exploration template.",
        "Add step one, the landing page, using a page or page path condition.",
        "Add step two, the appointment or contact page, using the same type of condition.",
        "Add step three, the form request event.",
        "Set the date range to the last full month and choose the standard stepped visualization."
      ),
      p(
        "Until steps are added, Google shows a notice that there is no data for the combination, which is expected. Once the steps are in, each bar shows how many users completed that step in order."
      ),
      h2("Open or closed funnel"),
      p(
        "Google explains that funnels can be open or closed, and the choice changes the numbers. In a closed funnel, users must enter at the first step. In an open funnel, visitors can enter at any step. Users are counted only in steps they complete in the order you set, and if someone skips a step they fall out of the funnel and are not counted in later steps."
      ),
      ul(
        "Closed suits the question of how many people who read this service page went on to ask.",
        "Open suits the question of how many people who reached the appointment page asked, wherever they began.",
        "Google adds that each user can enter the funnel only once in the period, so a repeat visitor is counted once."
      ),
      p(
        "For a first look, use a closed funnel. It answers the owner's usual question about whether the page does its job."
      ),
      h2("Read the drops, not the totals"),
      p(
        "Write down the three counts and work out the share lost between each pair of steps. The biggest loss is the place to work. A large loss between landing and intent suggests the landing page does not make the next step obvious, so look at the phone number, the booking button and the link wording. A large loss between intent and request points at the form itself, for example too many fields or a page that does not load well on a phone."
      ),
      h3("One change at a time"),
      p(
        "Change only the page behind the biggest drop, note the date, and read the funnel again the next full month. Several changes at once make the result impossible to explain."
      ),
      h2("Limits to keep in mind"),
      p(
        "Explorations use event-level data, so they are limited by the retention window set on the property, which is why the retention setting matters here. A funnel also counts only visitors whose browsers allow the tag to run, so treat it as a guide to proportions and not as an exact head count. Check that the tag still fires after any theme or plugin change, because a silent break flattens the last bar to zero. Explorations can also withhold rows when counts are small, as [the guide to data thresholds](/guides/why-google-analytics-withholds-some-rows-with-data-thresholds-on-a-small-counseling-practice-website-and-what-to-do-about-it) describes. Cohort tables are explorations too, so [reading a cohort exploration for first-time visitors](/guides/reading-a-google-analytics-cohort-exploration-to-see-whether-first-time-visitors-to-a-counseling-practice-website-come-back) is limited by the same retention window."
      ),
      p(
        "Finally, keep the output at the level of counts. A funnel tells the office where the page loses people. It does not tell it who they were, and it should not be asked to. For a question that fixed steps cannot answer, such as which pages bring the most key events, [building a free-form exploration in Google Analytics](/guides/building-a-free-form-exploration-in-google-analytics-to-compare-pages-and-sources-for-a-primary-care-practice-website) lets you lay pages against sources in one table."
      ),
      p(
        "If the funnel shows visitors but few requests, [website visitors but no calls at a primary care practice](/guides/website-visitors-but-no-calls-at-a-primary-care-practice) walks through what to check around it."
      ),
    ],
    faqs: [
      {
        q: "How many steps should the funnel have?",
        a: "Three is enough for a practice website: the landing page, the appointment or contact page, and the form request event.",
      },
      {
        q: "Should I use an open or closed funnel?",
        a: "Start with a closed funnel, where users must enter at the first step. Use an open funnel when you want to count people who reached a later step directly.",
      },
      {
        q: "Why does the last bar show zero?",
        a: "Usually the form request event is not firing, or it was never created. Test it in the Realtime report before trusting the funnel.",
      },
      {
        q: "Can the funnel show which person dropped out?",
        a: "No. It counts users in aggregate by step. A practice should not use it to follow an individual or to learn anything about their health.",
      },
      {
        q: "Why is my date range limited?",
        a: "Explorations use event-level data, which Google deletes after the retention period set on the property, so a very long range can come back short.",
      },
    ],
    citations: [GA_FUNNEL],
    links: [
      { href: "/guides/reading-the-google-analytics-landing-pages-report-to-see-which-pages-new-visitors-enter-on-at-a-counseling-practice", label: "Reading The Landing Pages Report", description: "Pick the first step." },
      { href: "/guides/setting-up-ga4-key-events-for-phone-calls-and-form-requests-on-a-counseling-practice-website", label: "GA4 Key Events For Calls And Forms", description: "Create the last step first." },
      { href: "/guides/testing-a-new-phone-tap-or-form-event-with-the-google-analytics-realtime-report-before-relying-on-it-at-a-counseling-practice", label: "Testing An Event In Realtime", description: "Prove the event fires." },
      LOC,
    ],
  },
];
