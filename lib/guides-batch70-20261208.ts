// -- Guides batch 70 - 2026-12-08 (page factory) --
// Google Analytics and Search Console guides for a primary care or counseling practice owner (rows 2381, 2387, 2390,
// 2391, 2392). Sources fetched and read before writing (2026-12-08): Google Analytics Help "[GA4] Traffic acquisition
// report" (answer 12923437), "[GA4] Pages and screens report" (answer 12926732), "[GA4] Engagement rate and bounce
// rate" (answer 12195621), "[GA4] Understand user metrics" (answer 12253918), and Search Console Help "What are
// impressions, position, and clicks?" (answer 7042828). Plain practical guidance, no clinical claims, no outcome
// promises, no patient details, no prices.

import type { Guide, GuideSection } from "@/lib/guides";

const h2 = (text: string): GuideSection => ({ type: "h2", text });
const h3 = (text: string): GuideSection => ({ type: "h3", text });
const p = (text: string): GuideSection => ({ type: "p", text });
const ul = (...items: string[]): GuideSection => ({ type: "ul", items });
const ol = (...items: string[]): GuideSection => ({ type: "ol", items });
const table = (headers: [string, string], ...rows: [string, string][]): GuideSection => ({ type: "table", headers, rows });

const GA_TRAFFIC = {
  publisher: "Google Analytics Help",
  label: "[GA4] Traffic acquisition report",
  href: "https://support.google.com/analytics/answer/12923437",
};
const GA_PAGES = {
  publisher: "Google Analytics Help",
  label: "[GA4] Pages and screens report",
  href: "https://support.google.com/analytics/answer/12926732",
};
const GA_ENGAGEMENT = {
  publisher: "Google Analytics Help",
  label: "[GA4] Engagement rate and bounce rate",
  href: "https://support.google.com/analytics/answer/12195621",
};
const GA_USERS = {
  publisher: "Google Analytics Help",
  label: "[GA4] Understand user metrics",
  href: "https://support.google.com/analytics/answer/12253918",
};
const GSC_COUNTED = {
  publisher: "Google Search Console Help",
  label: "What are impressions, position, and clicks?",
  href: "https://support.google.com/webmasters/answer/7042828",
};

const LOC = { href: "/locations/medical-seo-west-palm-beach", label: "Medical SEO In West Palm Beach", description: "How we help practices get found." };

export const guidesPartForty33: Guide[] = [
  // ---------------------------------------------------------------- 2381
  {
    slug: "adding-page-path-as-a-secondary-dimension-in-the-google-analytics-traffic-acquisition-report-to-see-which-sources-lead-to-one-counseling-practice-page",
    keyword: "adding page path as a secondary dimension in the Google Analytics Traffic acquisition report to see which sources lead to one counseling practice page",
    category: "How-to",
    title: "Which Sources Lead to One Practice Page in GA4",
    metaTitle: "Sources Leading to One Page in Google Analytics",
    metaDescription:
      "Add Page path as a secondary dimension in the GA4 Traffic acquisition report to see how visitors reach one counseling page. Call (561) 291-2681.",
    answer:
      "To see which traffic sources lead to one page, open the Traffic acquisition report and either add a report filter on Page path and screen class, or add that same field as a secondary dimension and search for the page. The first option hides every other page, while the second keeps them in the table.",
    author: "Gio LaRoche",
    publishDate: "2026-12-08T16:40:00Z",
    dateModified: "2026-12-11",
    readMinutes: 6,
    sections: [
      h2("A question the default report cannot answer"),
      p(
        "The Traffic acquisition report answers a whole-website question: which channels bring visitors. A counseling practice owner usually has a narrower one. The anxiety page seems busier than before, and the owner wants to know whether people are arriving from Google search, from a directory listing or from a link in an email."
      ),
      p(
        "Google's help page for the report includes this exact scenario in its troubleshooting section, titled how to find the traffic sources for a particular page. It gives two routes, and each suits a different habit."
      ),
      h2("Route one: a report filter"),
      ol(
        "In Google Analytics, choose Reports, then Acquisition, then Traffic acquisition.",
        "Click Add filter at the top of the report.",
        "In the Build filter panel, leave Include selected.",
        "In the Dimension drop-down, choose Page path and screen class.",
        "In Dimension values, choose the page you care about, then click OK and Apply."
      ),
      p(
        "The whole report now describes only that page. Every row in the table is a channel that sent visitors to it, and the totals above the chart shrink to match. This is the cleaner choice when you want one page and nothing else."
      ),
      h2("Route two: a secondary dimension"),
      ol(
        "Open the same report.",
        "Click the small plus sign next to the dimension drop-down above the table.",
        "Select Page path and screen class.",
        "Use the search box above the dimension column to type the page's path, such as the part of the address after the domain."
      ),
      p(
        "Now each row shows a channel and a page together, and the search narrows the table to the page you typed. This route keeps the other pages available, so you can type a different path and compare without rebuilding the report."
      ),
      table(
        ["Choose the filter when", "Choose the secondary dimension when"],
        ["You want every chart and total to describe one page", "You want to hop between several pages quickly"],
        ["You are screenshotting one page for a note", "You are exploring and do not yet know which page matters"],
        ["You want the page's name in the filter bar for the record", "You only need a quick look and will not save the view"]
      ),
      h2("What the answer can tell a practice"),
      p(
        "Suppose the table for one page shows mostly Organic Search. That points to the page doing its job in Google. If it shows mostly Direct, people may be typing the address from a card or a letter, or the source was not recorded. Google notes that traffic source data comes from manual tagging or from ad platform integrations, so untagged campaign links often land in Direct."
      ),
      ul(
        "Organic Search suggests the page is found through Google results.",
        "Referral suggests another website links to it, which the [Search Console links report guide](/guides/reading-the-search-console-links-report-to-see-which-sites-link-to-a-counseling-practice) can help trace.",
        "Direct suggests untagged links, typed addresses or saved bookmarks.",
        "Email or social rows suggest your own messages are working, if you tagged them."
      ),
      h3("A caution about tiny numbers"),
      p(
        "One practice page may receive only a few visits in a month. A table with three rows of one or two visits each is a prompt for a question, not an answer. Widen the date range to three months before reading anything into the mix."
      ),
      h2("Turning it into a habit"),
      p(
        "Pick the one page that matters most for new inquiries, usually the contact page or the main service page. Once a month, open the report with that page filtered and write down the top two channels. After a few months the notes show whether a change, such as a new directory listing, shifted where visitors come from."
      ),
      p(
        "If you want to see what visitors did after arriving, pair this with the [Pages and screens report guide](/guides/reading-the-google-analytics-pages-and-screens-report-to-find-the-pages-visitors-view-most-on-a-primary-care-practice-website), which shows the most viewed pages overall. And if the numbers look off, the [tag check after a site update](/guides/plain-checklist-for-confirming-the-google-analytics-tag-still-fires-after-a-website-theme-or-plugin-update-on-a-medical-practice-site) rules out a broken tag first. When the channel table for one page looks different from last month with no change to the site, check the [attribution settings page described here](/guides/google-analytics-attribution-settings-and-the-reporting-attribution-model-explained-for-a-counseling-practice-website) before suspecting the page."
      ),
    ],
    faqs: [
      {
        q: "How do I see where one page's visitors came from in GA4?",
        a: "In the Traffic acquisition report, add a filter on Page path and screen class and choose the page, or add that field as a secondary dimension and search for the page. Both ways are listed in Google's troubleshooting section.",
      },
      {
        q: "What is the difference between the filter and the secondary dimension?",
        a: "The filter limits the whole report to the page you pick. The secondary dimension keeps all pages in the table and lets you search for one, which is quicker when you want to compare several.",
      },
      {
        q: "Why is so much of my traffic labeled Direct?",
        a: "Source data comes from manual tagging or ad platform integrations, so links without tags often have no recorded source. Typed addresses and bookmarks also count as Direct.",
      },
      {
        q: "What is Page path and screen class?",
        a: "It is the part of a web address after the domain, for a website, or the screen class, for an app. It identifies which page a row describes.",
      },
      {
        q: "Is one month of data enough?",
        a: "Often not for a single practice page. Use three months before drawing a conclusion, because a few visits can swing the percentages of each channel.",
      },
    ],
    citations: [GA_TRAFFIC],
    links: [
      { href: "/guides/reading-the-google-analytics-traffic-acquisition-report-to-see-how-visitors-reach-a-counseling-practice-website", label: "Traffic Acquisition Report", description: "How visitors reach the site." },
      { href: "/guides/reading-the-google-analytics-landing-pages-report-to-see-which-pages-new-visitors-enter-on-at-a-counseling-practice", label: "Landing Pages Report", description: "Where visitors enter." },
      { href: "/guides/how-to-read-google-analytics-4-reports-each-month-for-a-medical-practice", label: "Reading GA4 Each Month", description: "A monthly routine." },
      LOC,
    ],
  },
  // ---------------------------------------------------------------- 2387
  {
    slug: "showing-the-key-events-column-in-the-google-analytics-pages-and-screens-report-for-phone-taps-on-a-counseling-practice-website",
    keyword: "showing the Key events column in the Google Analytics Pages and screens report for phone taps on a counseling practice website",
    category: "How-to",
    title: "Key Events Column in the GA4 Pages Report",
    metaTitle: "Key Events Column in GA4 Pages and Screens",
    metaDescription:
      "Show the Key events column in the GA4 Pages and screens report to see which counseling practice pages lead to phone taps. Call (561) 291-2681.",
    answer:
      "The Pages and screens report lists a Key events metric, but it only counts events you have marked as key events. To see phone taps by page, mark the phone tap event as a key event, then customize the report if the column is hidden. Only an Editor or Administrator can change the report.",
    author: "Gio LaRoche",
    publishDate: "2026-12-08T17:10:00Z",
    dateModified: "2026-12-11",
    readMinutes: 6,
    sections: [
      h2("From most viewed to most useful"),
      p(
        "The Pages and screens report ranks a counseling practice's pages by how often they are viewed. That is interesting, but a view is not an inquiry. The question that pays the bills is which pages are followed by someone tapping the phone number or sending a request. One column in this report is designed for that."
      ),
      p(
        "Google's help page lists it among the report's metrics: Key events, the number of times users triggered a key event. The same line adds the condition that matters. You populate this metric by marking an event as a key event."
      ),
      h2("Step one: make sure the event is marked"),
      p(
        "A key event is an ordinary Google Analytics event that you have flagged as important. A phone tap on the website sends an event when someone taps the number on a phone, and that event only appears in the Key events column once it has been marked. If nobody ever marked it, the column will show zeros even when calls are coming in."
      ),
      p(
        "The [guide on setting up key events for phone calls and form requests](/guides/setting-up-ga4-key-events-for-phone-calls-and-form-requests-on-a-counseling-practice-website) walks through marking them. Do that first, then test with the [Realtime report](/guides/testing-a-new-phone-tap-or-form-event-with-the-google-analytics-realtime-report-before-relying-on-it-at-a-counseling-practice) so you know the tap is recorded."
      ),
      h2("Step two: look for the column"),
      ol(
        "Sign in to Google Analytics and choose Reports.",
        "Open Engagement, then Pages and screens.",
        "Scroll the table to the right and look for Key events next to Event count.",
        "Set the date range to at least the last month."
      ),
      h2("Step three: add the column if it is missing"),
      p(
        "Google says the report may not show every metric by default, and that you can add or remove metrics if you are an Editor or Administrator. If you see only a view-only role, ask the account owner to make the change or to give you a higher role through the [access levels guide](/guides/which-access-level-to-give-a-vendor-or-staff-member-on-google-business-profile-search-console-and-google-analytics)."
      ),
      ol(
        "Click Customize report in the upper right corner.",
        "Under Report data, choose Metrics.",
        "Click Add metric, type Key events and pick it.",
        "Click Apply, then save the changes to the current report."
      ),
      p(
        "Google adds that metrics can only be added to detail reports, not overview reports. Pages and screens is a detail report, so the option is available there."
      ),
      h2("Reading the column"),
      table(
        ["What you see", "What it may mean"],
        ["A page with many views and several key events", "Visitors on that page are taking the action you care about"],
        ["A page with many views and zero key events", "Either it is a reading page, or the action is hard to find from it"],
        ["Zero key events on every page", "The event is not marked, or the tag is not firing"]
      ),
      p(
        "The middle row is the useful one. A reading page with traffic and no taps may simply need a visible phone number or a clear next step. The [guide on keeping the phone number in the same place on every page](/guides/keeping-the-phone-number-and-contact-link-in-the-same-place-on-every-page-of-a-medical-practice-website) shows one fix."
      ),
      h3("What this column does not show"),
      ul(
        "Who tapped. Analytics records an event, not a name, and a practice should keep it that way.",
        "Whether the call connected or turned into a booking.",
        "Taps on a desktop computer, where a phone number is only text."
      ),
      h2("Keep it private by design"),
      p(
        "This column counts events by page. It does not need names, health details or message text, and none of that should be added to an event to make a report richer. If a vendor proposes sending form answers into analytics, decline and point them to the [data redaction guide](/guides/using-google-analytics-data-redaction-to-keep-email-addresses-and-names-out-of-page-addresses-on-a-counseling-practice-website). To see the same key events beside a source for each page, [build a free-form exploration to compare pages and sources](/guides/building-a-free-form-exploration-in-google-analytics-to-compare-pages-and-sources-for-a-primary-care-practice-website) with sessions and key events as values."
      ),
    ],
    faqs: [
      {
        q: "Why is my Key events column empty?",
        a: "Google says you populate the metric by marking an event as a key event. If the phone tap event was never marked, the column stays at zero even when taps are being recorded.",
      },
      {
        q: "How do I add the Key events column to Pages and screens?",
        a: "Choose Customize report, open Report data, choose Metrics, click Add metric, select Key events, then Apply and save. You must be an Editor or Administrator to do this.",
      },
      {
        q: "Why can I not find Customize report?",
        a: "The button appears only for Editors and Administrators. A role with view-only access will not see it, so ask the account owner to change the role or make the edit.",
      },
      {
        q: "Does the column show who tapped the number?",
        a: "No. It counts how many times the event happened on each page. It carries no name or health information, and a practice should not add any.",
      },
      {
        q: "Can I add metrics to any report?",
        a: "Only to detail reports. Google notes that if you see only Add Cards and no Metrics option, you are in an overview report, which cannot take new metrics.",
      },
    ],
    citations: [GA_PAGES, GA_ENGAGEMENT],
    links: [
      { href: "/guides/reading-the-google-analytics-pages-and-screens-report-to-find-the-pages-visitors-view-most-on-a-primary-care-practice-website", label: "Pages And Screens Report", description: "The most viewed pages." },
      { href: "/guides/setting-up-ga4-key-events-for-phone-calls-and-form-requests-on-a-counseling-practice-website", label: "Key Events For Calls And Forms", description: "Mark the events first." },
      { href: "/guides/reading-the-google-analytics-events-report-to-see-which-actions-visitors-take-on-a-primary-care-practice-website", label: "Events Report", description: "Every action visitors take." },
      LOC,
    ],
  },
  // ---------------------------------------------------------------- 2390
  {
    slug: "engagement-rate-and-bounce-rate-in-google-analytics-and-what-counts-as-an-engaged-session-on-a-counseling-practice-website",
    keyword: "engagement rate and bounce rate in Google Analytics and what counts as an engaged session on a counseling practice website",
    category: "How-to",
    title: "Engagement Rate and Bounce Rate in GA4 Explained",
    metaTitle: "Engagement Rate and Bounce Rate in GA4",
    metaDescription:
      "What an engaged session is in GA4, how engagement rate and bounce rate relate, and how a counseling practice should read them. Call (561) 291-2681.",
    answer:
      "In Google Analytics, an engaged session lasts longer than ten seconds, has a key event, or has two or more page views. Engagement rate is the share of sessions that were engaged, and bounce rate is simply the opposite. A counseling practice should read them per page, not as one site-wide score.",
    author: "Gio LaRoche",
    publishDate: "2026-12-08T17:40:00Z",
    dateModified: "2026-12-08",
    readMinutes: 7,
    sections: [
      h2("Two numbers people misread"),
      p(
        "A counseling practice owner glances at analytics and sees a bounce rate and wonders whether it is bad. Older versions of Google Analytics defined bounce rate differently, so advice found online often does not match what the current report shows. The definition in the current help page is short, and once you have it the numbers stop being mysterious."
      ),
      h2("What an engaged session is"),
      p(
        "A session is a period during which a person is active on your website. Google calls it an engaged session when it meets any one of three conditions:"
      ),
      ul(
        "It lasts longer than ten seconds.",
        "It includes a key event, such as a phone tap or a form request.",
        "It includes two or more page or screen views."
      ),
      p(
        "Engagement rate is the percentage of sessions that were engaged. Bounce rate is the percentage that were not, which makes it exactly the opposite. If engagement rate is 70 percent, bounce rate is 30 percent, and you never need both."
      ),
      h3("A worked example from Google's page"),
      p(
        "A person arrives, reads for less than ten seconds, triggers no event and leaves without opening another page. That session does not meet any condition, so it is not engaged. If that were the only session on the site, engagement rate would be zero percent and bounce rate one hundred percent."
      ),
      h2("What this means on a counseling practice page"),
      table(
        ["Page", "A visit that still counts as success"],
        ["Contact page", "A person finds the number, taps it and leaves; the key event makes it engaged"],
        ["Hours and location page", "A person checks the address in a few seconds and leaves; this may count as a bounce even though it helped"],
        ["Service page", "A person reads, then opens the contact page; two page views make it engaged"]
      ),
      p(
        "The second row is the trap. A short, useful visit can still be a bounce by definition. For pages meant to be a quick lookup, a high bounce rate is not a sign of failure, and the better question is whether the page made the next step easy."
      ),
      h2("How to see the two metrics"),
      p(
        "Google says most reports do not include these metrics by default. You add them by customizing a detail report, such as Pages and screens, and you need the Editor or Administrator role."
      ),
      ol(
        "Open the report, such as Pages and screens, and choose Customize report.",
        "Under Report data, choose Metrics, then Add metric.",
        "Type Engagement rate and select it, then do the same for Bounce rate.",
        "Click Apply and save the changes to the current report."
      ),
      p(
        "The two columns appear as the last two in the table, so you may need to scroll sideways to find them. The [guide on the Pages and screens report](/guides/reading-the-google-analytics-pages-and-screens-report-to-find-the-pages-visitors-view-most-on-a-primary-care-practice-website) explains the rest of that table."
      ),
      h2("Using the numbers without chasing them"),
      p(
        "Google's own advice for a low engagement rate is to dig deeper and see whether it is low everywhere or only for certain channels or pages. That is sound for a practice. If one service page stands out, check that it matches what brought people to it, and that it offers an easy next step. If every page is low, check that the tag is installed on all of them."
      ),
      ul(
        "Compare pages of the same kind, such as one service page against another.",
        "Compare channels, so a poor result from one directory listing does not hide the rest.",
        "Compare the same month across a year if you can, to avoid seasonal swings."
      ),
      p(
        "Pair this with the [engagement time and scrolling guide](/guides/reading-engagement-time-and-scrolling-on-a-service-page-in-google-analytics-to-see-whether-visitors-read-it-at-a-counseling-practice) for a view of how long people actually read. And if the numbers jump after a site update, run the [tag check](/guides/plain-checklist-for-confirming-the-google-analytics-tag-still-fires-after-a-website-theme-or-plugin-update-on-a-medical-practice-site) before assuming visitors changed."
      ),
    ],
    faqs: [
      {
        q: "What is an engaged session in Google Analytics?",
        a: "A session that lasts longer than ten seconds, has a key event, or has two or more page or screen views. A session needs to meet only one of those conditions to count.",
      },
      {
        q: "How are bounce rate and engagement rate related?",
        a: "They are opposites. Engagement rate is the percentage of sessions that were engaged, and bounce rate is the percentage that were not, so the two always add up to one hundred percent.",
      },
      {
        q: "Is a high bounce rate bad for a counseling practice?",
        a: "Not automatically. A visitor who finds the address in a few seconds and leaves counts as a bounce, even though the page did its job. Judge by page purpose.",
      },
      {
        q: "Why can I not see these metrics in my report?",
        a: "Google says most reports do not include them by default. An Editor or Administrator can add them to a detail report through Customize report, Metrics, Add metric.",
      },
      {
        q: "What should I do if engagement is low on one page?",
        a: "Check that the page matches what brought people to it and that it offers an easy next step. If every page is low, check that the tracking tag is installed everywhere.",
      },
    ],
    citations: [GA_ENGAGEMENT],
    links: [
      { href: "/guides/reading-the-google-analytics-pages-and-screens-report-to-find-the-pages-visitors-view-most-on-a-primary-care-practice-website", label: "Pages And Screens Report", description: "The most viewed pages." },
      { href: "/guides/reading-engagement-time-and-scrolling-on-a-service-page-in-google-analytics-to-see-whether-visitors-read-it-at-a-counseling-practice", label: "Engagement Time And Scrolling", description: "Do visitors read it." },
      { href: "/guides/how-to-read-google-analytics-4-reports-each-month-for-a-medical-practice", label: "Reading GA4 Each Month", description: "A monthly routine." },
      LOC,
    ],
  },
  // ---------------------------------------------------------------- 2391
  {
    slug: "total-users-active-users-new-users-and-returning-users-in-google-analytics-for-a-primary-care-practice-website",
    keyword: "total users, active users, new users and returning users in Google Analytics for a primary care practice website",
    category: "How-to",
    title: "Total, Active, New and Returning Users in GA4",
    metaTitle: "Total, Active, New and Returning Users in GA4",
    metaDescription:
      "What total, active, new and returning users mean in Google Analytics and why they do not add up, for a primary care practice. Call (561) 291-2681.",
    answer:
      "Total users is everyone who triggered any event, active users is those who engaged, new users is first-time visitors, and returning users have a previous session. They do not add up neatly: new users can exceed active users, and a short unengaged visit counts only in total users.",
    author: "Gio LaRoche",
    publishDate: "2026-12-08T18:10:00Z",
    dateModified: "2026-12-11",
    readMinutes: 7,
    sections: [
      h2("Why the visitor count has four versions"),
      p(
        "A primary care practice owner asks a simple question: how many people visited the website last month? Google Analytics answers with several numbers, and the report most people open shows the one called active users. The others exist, they are all correct, and they answer slightly different questions."
      ),
      h2("The four user metrics, as Google defines them"),
      table(
        ["Metric", "Google's meaning"],
        ["Total users", "The number of unique users who triggered any event in the date range"],
        ["Active users", "The number of unique users who engaged with the site in the date range"],
        ["New users", "The number of unique users who logged a first visit event in the date range"],
        ["Returning users", "The number of unique users who started at least one previous session"]
      ),
      p(
        "Total users is the widest net, since any event counts. Active users is narrower because it needs real engagement. New and returning users divide visitors by whether the browser has been seen before."
      ),
      h2("What makes a user active"),
      p(
        "Google says an active user is anyone who has an engaged session, or for which Analytics collects the first visit event or an engagement time value from a website. An engaged session lasts longer than ten seconds, includes a key event, or includes at least two page views. The [engagement rate guide](/guides/engagement-rate-and-bounce-rate-in-google-analytics-and-what-counts-as-an-engaged-session-on-a-counseling-practice-website) covers those rules in detail."
      ),
      h2("Why the numbers do not add up"),
      p(
        "Google states that not all new users are active, so new users may exceed active users. New and active users will not exceed total users, though factors such as thresholding may cause discrepancies. Its own note gives an example: a person who has visited before returns, stays under ten seconds and does nothing on the page. That person meets no criterion for being active, so they appear in total users and nowhere else."
      ),
      ul(
        "A person who glances at the phone number and leaves can sit only in total users.",
        "A first-time visitor who reads three pages is new and active.",
        "Someone who returns the next week and books is returning and active."
      ),
      h3("What thresholding means"),
      p(
        "Google mentions data thresholds as one reason numbers can differ. Thresholds hide small counts in some reports so that individuals cannot be identified, which is relevant to a health website. If a number looks oddly low in a report that uses extra data about visitors, thresholds are a reasonable first suspect."
      ),
      h2("Which one to quote"),
      table(
        ["Purpose", "Use"],
        ["A monthly update to the practice owner", "Active users, since that is what the standard reports show"],
        ["Judging whether new visitors are arriving", "New users, read beside the source of the traffic"],
        ["Judging whether people come back", "Returning users, read with caution for a practice that people visit rarely"],
        ["Comparing with an older report", "Whichever metric the older report used"]
      ),
      p(
        "Whichever you pick, write its name beside the number every month. A figure called visitors with no label cannot be compared with next month's, and it invites an argument about which count was meant."
      ),
      h2("A note for a practice that sees patients rarely"),
      p(
        "A family doctor's website is not visited the way a shop is. Many people come once to find a number, then not again for months. A low returning count is normal there and says little about the practice, so do not set a goal for it. For a counseling practice, a client may return to confirm a time, which the [Pages and screens report](/guides/reading-the-google-analytics-pages-and-screens-report-to-find-the-pages-visitors-view-most-on-a-primary-care-practice-website) will show as repeat page views. To see whether first-time visitors return in later weeks, [a cohort exploration](/guides/reading-a-google-analytics-cohort-exploration-to-see-whether-first-time-visitors-to-a-counseling-practice-website-come-back) groups them by first visit week and counts the ones who come back."
      ),
      p(
        "Remember that staff visits can inflate any of these figures. The [guide on excluding internal traffic](/guides/excluding-staff-and-internal-traffic-from-google-analytics-4-on-a-medical-practice-website) shows how to remove them so the counts reflect patients and not the front desk."
      ),
    ],
    faqs: [
      {
        q: "What is the difference between total users and active users?",
        a: "Total users counts everyone who triggered any event. Active users counts only those who engaged, meaning an engaged session or the first visit or engagement time signals Google lists. Active users is never larger than total users.",
      },
      {
        q: "Why can new users be higher than active users?",
        a: "Because not every new visitor engages. A person can arrive for the first time, leave within ten seconds and do nothing, so they are counted as new but not as active.",
      },
      {
        q: "What is a returning user?",
        a: "A unique user who started at least one previous session in the date range, whether or not that earlier session was an engaged session.",
      },
      {
        q: "Which user number do the standard reports show?",
        a: "Google says that in Analytics reporting you see active users. Both active and inactive users appear in exports to Google Ads.",
      },
      {
        q: "Why do my user numbers differ between two reports?",
        a: "Thresholding is one named cause, and the metric used is another. Check that both reports use the same metric and the same date range before comparing them.",
      },
    ],
    citations: [GA_USERS, GA_ENGAGEMENT],
    links: [
      { href: "/guides/how-to-read-google-analytics-4-reports-each-month-for-a-medical-practice", label: "Reading GA4 Each Month", description: "A monthly routine." },
      { href: "/guides/reading-the-google-analytics-landing-pages-report-to-see-which-pages-new-visitors-enter-on-at-a-counseling-practice", label: "Landing Pages Report", description: "Where new visitors enter." },
      { href: "/guides/how-to-set-up-google-analytics-4-for-a-medical-practice", label: "Setting Up GA4", description: "The starting point." },
      LOC,
    ],
  },
  // ---------------------------------------------------------------- 2392
  {
    slug: "why-search-console-credits-clicks-to-one-canonical-url-when-a-counseling-practice-page-can-be-reached-at-several-addresses",
    keyword: "why Search Console credits clicks to one canonical URL when a counseling practice page can be reached at several addresses",
    category: "How-to",
    title: "Why Search Console Credits One Canonical URL",
    metaTitle: "Why Search Console Credits One Canonical URL",
    metaDescription:
      "Search Console assigns clicks to the canonical URL Google picks, not every address a page can have. What that means for a practice. Call (561) 291-2681.",
    answer:
      "Search Console gives all clicks, impressions and position for a page to one canonical URL, the address Google chooses to represent every variation of it. If a counseling practice page loads at several addresses, the report still shows one row. A redirect after the click does not change which address is credited.",
    author: "Gio LaRoche",
    publishDate: "2026-12-08T18:40:00Z",
    dateModified: "2026-12-08",
    readMinutes: 6,
    sections: [
      h2("The page that seems to be in the report twice, or not at all"),
      p(
        "A counseling practice owner opens the Pages tab and cannot find the address they were expecting. Another address, almost identical, appears instead and holds all the clicks. Nothing is broken. Search Console is following a rule it applies to every site, and understanding it explains many puzzling rows."
      ),
      h2("The rule, in Google's words"),
      p(
        "Search Console simplifies analysis by choosing one canonical URL that represents all variations of a page. Those variations include differences by device, variant URLs that point to the same page, and possibly alternate language versions. Click, impression and position data for all of them are assigned to the canonical URL Google selects, although in some cases data might be assigned to the actual URL instead."
      ),
      p(
        "The help page adds a useful detail: even if a site has separate mobile and desktop addresses, all the click data lands on one URL, so you do not have to add them up yourself. You can still split by device with a filter."
      ),
      h2("Where a practice meets this"),
      table(
        ["Situation", "What the report does"],
        ["The same page opens with and without a trailing slash", "Data is gathered under the address Google considers canonical"],
        ["The page has a version with extra tracking text added to the address", "That version is treated as a variant of the main page"],
        ["An old address redirects to a new one after the visitor lands", "Google says the redirect has no effect on the URL assigned the click"],
        ["A Spanish and an English version of one page", "They may be grouped, as alternate language versions"]
      ),
      p(
        "The third row is a good reminder. If a visitor clicked an address in Google and was then redirected, the click is still credited to the address they clicked, not to where they ended up."
      ),
      h2("How to find which address Google chose"),
      ol(
        "Open the URL Inspection tool and paste the page address.",
        "Read the canonical information it reports for the page.",
        "Compare Google's choice with the address you want to be the main one.",
        "If they differ, check that your internal links and your sitemap all use the address you prefer."
      ),
      p(
        "The [URL Inspection walkthrough](/guides/checking-a-newly-published-page-with-the-search-console-url-inspection-tool-at-a-medical-practice) shows where to paste an address and what the result screen contains. Look at it whenever a page you expect is absent from a report."
      ),
      h3("What to avoid"),
      ul(
        "Do not add the clicks of two rows together without checking they are not the same page.",
        "Do not publish a second copy of a page at another address to test it; it competes with the first.",
        "Do not read a missing address as a missing page until you have checked the canonical."
      ),
      h2("Keeping the signals consistent"),
      p(
        "Google makes the choice, but you can influence it by being consistent. Link to one version of every page, list that version in your sitemap, and avoid linking to the same page under different addresses from different places. The [guide on submitting a sitemap](/guides/search-console-sitemaps-report-to-submit-a-sitemap-and-check-its-status-for-a-medical-practice-website) covers the sitemap side."
      ),
      p(
        "When you build a monthly report, take page figures from the canonical address and note it once. If a vendor sends a spreadsheet with several near-identical addresses, ask which of them is canonical before accepting any total."
      ),
      h2("A short example of a clean setup"),
      p(
        "A practice has one address for its first-visit page. Every menu link, every guide that mentions it and the sitemap use that exact address. Search Console shows one row, the clicks are easy to read, and a before-and-after comparison, as in the [guide to measuring a title change](/guides/comparing-search-console-performance-before-and-after-a-page-title-change-at-a-medical-practice-website), is trustworthy because nothing was split."
      ),
    ],
    faqs: [
      {
        q: "What is a canonical URL in Search Console?",
        a: "The address Google chooses to represent all variations of a page, such as device versions or variant addresses. Search Console assigns clicks, impressions and position data to it.",
      },
      {
        q: "Why does the report show a different address than the one I use?",
        a: "Google picks the canonical, which may differ from the address you prefer. Data for all variations is assigned to that one address, although in some cases it can be assigned to the actual URL.",
      },
      {
        q: "Does a redirect change which URL gets the click?",
        a: "No. Google says that if your site redirects a visitor after they land from Google, that has no effect on the URL assigned the impression or click.",
      },
      {
        q: "Do separate mobile and desktop addresses split my data?",
        a: "No. All click data is assigned to the same URL, and you can add a device filter in the report if you want to split it.",
      },
      {
        q: "How do I check which address Google chose?",
        a: "Use the URL Inspection tool on the page and read the canonical information in the result. Then make your links and sitemap agree with the address you want.",
      },
    ],
    citations: [GSC_COUNTED],
    links: [
      { href: "/guides/checking-a-newly-published-page-with-the-search-console-url-inspection-tool-at-a-medical-practice", label: "URL Inspection Tool", description: "Check one page." },
      { href: "/guides/xml-sitemaps-and-robots-txt-for-a-medical-practice-website", label: "Sitemaps And Robots", description: "Help Google find pages." },
      { href: "/guides/page-indexing-report-in-google-search-console-explained-for-a-medical-practice-website", label: "Page Indexing Report", description: "Why pages are not indexed." },
      LOC,
    ],
  },
];
