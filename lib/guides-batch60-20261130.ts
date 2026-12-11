// -- Guides batch 60 - 2026-11-30 (afternoon run) --
// Five guides from the Command Center queue (rows 2278, 2279, 2282, 2283, 2286), built by the page factory to
// ~/Primara-Clients/PAGE-STANDARD.md. Primary care and counseling practice owner audience only. Sources fetched and
// read before writing: Google Search Console Help (Sitemaps report; Performance report overview), Google Search
// Central (title links in Search results), Google Analytics Help (Realtime report), MedlinePlus (How to Prepare for a
// Lab Test), ADA.gov Title III primer. Plain practical guidance, no legal advice, no clinical claims, no outcome
// promises, no patient details, no prices.

import type { Guide, GuideSection } from "@/lib/guides";

const h2 = (text: string): GuideSection => ({ type: "h2", text });
const h3 = (text: string): GuideSection => ({ type: "h3", text });
const p = (text: string): GuideSection => ({ type: "p", text });
const ul = (...items: string[]): GuideSection => ({ type: "ul", items });
const table = (headers: [string, string], ...rows: [string, string][]): GuideSection => ({ type: "table", headers, rows });

const GSC_SITEMAPS = {
  publisher: "Google Search Central",
  label: "Sitemaps report - Search Console Help",
  href: "https://support.google.com/webmasters/answer/7451001",
};
const GA_REALTIME = {
  publisher: "Google Analytics Help",
  label: "Realtime report",
  href: "https://support.google.com/analytics/answer/9271392",
};
const GSC_PERFORMANCE = {
  publisher: "Google Search Central",
  label: "Performance report (Search results): Overview and basic setup - Search Console Help",
  href: "https://support.google.com/webmasters/answer/7576553",
};
const GOOGLE_TITLE_LINKS = {
  publisher: "Google Search Central",
  label: "Influence your title links in search results",
  href: "https://developers.google.com/search/docs/appearance/title-link",
};
const MEDLINE_LAB_PREP = {
  publisher: "MedlinePlus (National Library of Medicine)",
  label: "How to Prepare for a Lab Test",
  href: "https://medlineplus.gov/lab-tests/how-to-prepare-for-a-lab-test/",
};
const ADA_TITLE3 = {
  publisher: "ADA.gov (U.S. Department of Justice)",
  label: "Title III Primer: ADA Business Requirements",
  href: "https://www.ada.gov/resources/title-iii-primer/",
};

const LOC = { href: "/locations/medical-seo-west-palm-beach", label: "Medical SEO In West Palm Beach", description: "How we help practices get found." };

export const guidesPartForty23: Guide[] = [
  // ---------------------------------------------------------------- 2278
  {
    slug: "search-console-sitemaps-report-to-submit-a-sitemap-and-check-its-status-for-a-medical-practice-website",
    keyword: "using the Search Console Sitemaps report to submit a sitemap and check its status for a medical practice website",
    category: "How-to",
    title: "Submit a Sitemap and Check Its Status in Search Console",
    metaTitle: "Submit a Sitemap in Search Console, Medical Practice",
    metaDescription:
      "How a medical practice submits its sitemap in the Search Console Sitemaps report and reads the status column, in plain steps. Call (561) 291-2681.",
    answer:
      "In Search Console, open the Sitemaps report, paste the address of your sitemap file into the Add a new sitemap box and click Submit. Google fetches it right away and shows a status of Success, Couldn't fetch or Sitemap had errors. Submitting tells Google where the file is. It does not promise that every page will be crawled.",
    author: "Gio LaRoche",
    publishDate: "2026-11-30T20:00:00Z",
    dateModified: "2026-12-08",
    readMinutes: 5,
    sections: [
      h2("What the Sitemaps report does"),
      p(
        "A sitemap is a file on your website that lists the pages you want Google to know about. Google's Search Console Help describes the Sitemaps report as the place to tell Google about new sitemaps, see your submission history and see any errors Google found while reading them."
      ),
      p(
        "Google is careful about one word here. Submitting a sitemap means telling Google where the file lives. You cannot upload a sitemap to Google, and the file has to stay on your own site where Googlebot can reach it."
      ),
      h2("Do you need it at all"),
      p(
        "Google's own page says a site of about 500 pages or fewer, where every page can be reached by following links from the home page, probably does not need a sitemap or this report. It also says that if your site is built on a hosting service such as Squarespace or Wix, the host probably manages the sitemap for you."
      ),
      p(
        "Most practice websites sit in that small group. The report is still worth ten minutes because it is the quickest place to confirm that Google can read your file after a redesign, a new page batch or a change of web host. If you want the background on what belongs in the file, read our guide to [XML sitemaps and robots.txt for a medical practice website](/guides/xml-sitemaps-and-robots-txt-for-a-medical-practice-website)."
      ),
      h2("Steps to submit a sitemap"),
      p(
        "You must have owner permission on the Search Console property to submit a sitemap in the report. A person without owner permission can list the sitemap in the robots.txt file instead. If you are unsure who holds ownership, our guide on [which access level to give a vendor or staff member](/guides/which-access-level-to-give-a-vendor-or-staff-member-on-google-business-profile-search-console-and-google-analytics) explains how the levels differ."
      ),
      ul(
        "Make sure the sitemap is posted on your site in an accepted format, ideally at the root, such as your domain followed by /sitemap.xml.",
        "Open the address in a private browser window to check that it loads without a login.",
        "Run a live URL inspection on that address and confirm the page fetch says Successful.",
        "Open the Sitemaps report, paste the address into the Add a new sitemap box and click Submit.",
        "Look at the table below the box for the new row and its status."
      ),
      h3("Read the status column"),
      table(
        ["Status shown", "What it means"],
        ["Success", "Google fetched the sitemap and read it without errors."],
        ["Couldn't fetch", "Google could not retrieve the file. Check the address, the login and any blocking rule, then submit again."],
        ["Sitemap had errors", "Google read part of the file and met problems. Click the row to see the list."]
      ),
      p(
        "Click any row to open its detail page. That page shows when Google last read the file and what it found. If the page says the sitemap could not be read, the reasons are listed there, and Google's help page links to a longer explanation of each."
      ),
      h2("What happens after you submit"),
      p(
        "Google tries to crawl a sitemap as soon as you submit it. After a successful read, it keeps recrawling the file at its own pace, separate from the normal crawl of your pages. Google also says that it may not crawl every URL in the list, since that depends on the size and activity of the site."
      ),
      p(
        "That matters when you report to an owner. A Success status says the file was read. It does not say a page is indexed. For that, check the page itself with the [URL Inspection tool](/guides/checking-a-newly-published-page-with-the-search-console-url-inspection-tool-at-a-medical-practice) or read the [page indexing report](/guides/page-indexing-report-in-google-search-console-explained-for-a-medical-practice-website). If new pages still seem slow to appear even with a healthy sitemap, [the Search Console Crawl Stats report for a medical practice website](/guides/reading-the-search-console-crawl-stats-report-for-a-medical-practice-website-and-when-to-ignore-it) shows whether Google is reaching the server at all. A sitemap should list the address you want credited, since [Search Console assigns clicks to the canonical URL Google chooses](/guides/why-search-console-credits-clicks-to-one-canonical-url-when-a-counseling-practice-page-can-be-reached-at-several-addresses)."
      ),
      h2("When to resubmit and what the report leaves out"),
      p(
        "If Google has crawled your sitemap before, it will come back on its own. Google suggests resubmitting only after big changes, or when a fetch failed and you have fixed the cause. If a fetch fails repeatedly, Google retries for a few days and then stops, which is why a sitemap error left alone for a week can go unnoticed."
      ),
      p(
        "The report lists only sitemaps submitted through the report or the API. A sitemap that Google found through a robots.txt line will not appear in it. Deleting a sitemap from the report also does not make Google forget the pages in it, so use a robots.txt rule or a noindex header when a page must disappear."
      ),
      ul(
        "Put a quarterly reminder on the office calendar to open the report and read the status.",
        "Add the new status to your monthly notes next to the [top Search Console queries](/guides/how-to-read-google-search-console-for-a-medical-practice-website).",
        "Send Search Console error emails to a person who will read them."
      ),
    ],
    faqs: [
      {
        q: "Does submitting a sitemap make Google index every page?",
        a: "No. Google says it can take time to crawl the URLs in a sitemap and that not all of them may be crawled. Submitting only tells Google where the file is.",
      },
      {
        q: "Who can submit a sitemap in Search Console?",
        a: "A user with owner permission on the property. Without it, list the sitemap in the robots.txt file instead.",
      },
      {
        q: "What does Couldn't fetch mean?",
        a: "Google could not retrieve the file. Test the address in a private window, run a live URL inspection on it and submit again after the cause is fixed.",
      },
      {
        q: "Does a Success status mean my pages are in Google?",
        a: "No. It means the file was fetched and read without errors. Indexing is checked page by page with the URL Inspection tool or the page indexing report.",
      },
      {
        q: "Should I resubmit every time I add a page?",
        a: "Usually not. Google recrawls a known sitemap on its own schedule. Resubmit after big changes or after fixing a failed fetch.",
      },
    ],
    citations: [GSC_SITEMAPS],
    links: [
      { href: "/guides/xml-sitemaps-and-robots-txt-for-a-medical-practice-website", label: "XML Sitemaps And Robots.txt", description: "What belongs in the file." },
      { href: "/guides/page-indexing-report-in-google-search-console-explained-for-a-medical-practice-website", label: "Page Indexing Report", description: "Which pages Google holds." },
      { href: "/guides/how-to-read-google-search-console-for-a-medical-practice-website", label: "Reading Search Console", description: "A monthly routine." },
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2279
  {
    slug: "testing-a-new-phone-tap-or-form-event-with-the-google-analytics-realtime-report-before-relying-on-it-at-a-counseling-practice",
    keyword: "testing a new phone-tap or form event with the Google Analytics Realtime report before relying on it at a counseling practice",
    category: "How-to",
    title: "Test a New Phone or Form Event in GA4 Realtime",
    metaTitle: "Test a Phone or Form Event in GA4 Realtime, Counseling",
    metaDescription:
      "How a counseling practice proves a new phone-tap or contact form event works in the GA4 Realtime report before trusting its numbers. Call (561) 291-2681.",
    answer:
      "Open the Realtime report in Google Analytics, then tap your own phone number link and send a clearly marked test request from a second device. Within a minute or two the event name should appear in the event count card. If it does not, the event is not ready, and its numbers should not be trusted yet.",
    author: "Liam Costello",
    publishDate: "2026-11-30T20:05:00Z",
    dateModified: "2026-12-10",
    readMinutes: 5,
    sections: [
      h2("Why test before you rely on a number"),
      p(
        "A new event on a counseling website can be wrong in quiet ways. It may fire twice, fire on the wrong button or never fire at all. If nobody checks, the practice reads a monthly report that looks fine and is not. Testing a new event takes about ten minutes and the Realtime report is built for it."
      ),
      p(
        "Google Analytics Help lists this very job among the ways to use Realtime: it can verify that the measurement code is working on your site, and it shows the immediate effect of site changes on traffic. That is exactly what a phone-tap or form event needs after it is added."
      ),
      h2("What the Realtime report shows"),
      p(
        "Google describes Realtime as a way to monitor activity on your website as it happens. The report is made of cards. Two of them matter for this test, and a third helps you confirm the page."
      ),
      table(
        ["Card", "Why it helps"],
        ["Event count by event name", "Shows each event the site sent in the last 30 minutes, so you can see whether your new event appears and how many times."],
        ["Key events by event name", "Shows events already marked as key events, so you can see whether the marked event is counting."],
        ["Views by page title", "Confirms that the page you used for the test is the one Analytics saw."]
      ),
      p(
        "The report also shows active users in the last 5 and 30 minutes. If you see no data at all, Google says it is possible that no one is active on the site, which is a good reason to open the site yourself while the report is open."
      ),
      h2("A ten-minute test, step by step"),
      ul(
        "Open the Realtime report in Google Analytics on a computer, from the left menu under Reports.",
        "On a phone that is not on the office network, open your website and tap the phone number link.",
        "Back on the computer, look at the event count card and find the name of your phone-tap event.",
        "On the same phone, send the contact form with a test name your team agreed on beforehand, such as the word TEST.",
        "Check that the form event or the thank-you page view shows in the same cards."
      ),
      p(
        "Use only test words in the form. Never put a real client name, phone number or reason for visit into a test. Our guide to [HIPAA-safe tracking for a medical website](/guides/hipaa-safe-tracking-for-a-medical-website) explains what must stay out of analytics, and the same rule applies to your tests. A test of a form event should confirm that one submission produces one event, a check that [the generate_lead event guide for a counseling practice form](/guides/the-generate-lead-recommended-event-for-a-form-request-in-google-analytics-on-a-counseling-practice-website) lays out step by step."
      ),
      h3("Read what you see"),
      table(
        ["What you see", "What it likely means"],
        ["Event appears once per tap", "The event fires the way you intended."],
        ["Event appears twice for one tap", "Two tags may be sending it. Ask your web developer to remove one."],
        ["Event does not appear", "The event is not firing, or the report has not caught up. Wait a few minutes, then ask the developer to check."],
        ["Event appears on page load", "It is attached to the wrong trigger. It should fire on the tap or the thank-you page."]
      ),
      h2("Limits to remember"),
      p(
        "Google calls Realtime a best effort service. Occasional delays or disruptions in data delivery are normal, and the report has no formal service level. A missing event after one minute is therefore a reason to wait and look again, not proof of a fault."
      ),
      p(
        "Realtime also does limited attribution analysis, so Google recommends using the Acquisition reports for accurate source information. Do not use this report to judge which channel sent a caller. Use it only to ask whether the event fires."
      ),
      p(
        "Your own tests will count in the property unless you filter them out. Read our guide on [excluding staff and internal traffic from GA4](/guides/excluding-staff-and-internal-traffic-from-google-analytics-4-on-a-medical-practice-website) so test taps do not inflate next month's numbers. When the event passes, mark it as described in our [GA4 key events guide](/guides/setting-up-ga4-key-events-for-phone-calls-and-form-requests-on-a-counseling-practice-website)."
      ),
      h2("Write down the result"),
      p(
        "Keep a short note with the date, the device, what you tapped and what appeared. If the event later drops to zero, that note tells the next person what a healthy test looked like. It also gives you something to compare against the office call log described in our guide to [tracking phone calls from a medical website](/guides/tracking-phone-calls-from-a-medical-website). Once the test passes, spend ten minutes with [the Google Analytics Events report guide for a primary care practice website](/guides/reading-the-google-analytics-events-report-to-see-which-actions-visitors-take-on-a-primary-care-practice-website) a day later to confirm the new event count looks sensible beside page views."
      ),
    ],
    faqs: [
      {
        q: "How long does an event take to appear in Realtime?",
        a: "Google does not give a fixed time and calls the report a best effort service. Wait a few minutes and refresh before deciding the event is broken.",
      },
      {
        q: "Is the Realtime report the same as DebugView?",
        a: "No. Realtime shows activity from the last 30 minutes for anyone with access. DebugView is usually used by developers and can show longer periods when debug mode is on.",
      },
      {
        q: "Will my own test taps count in the monthly report?",
        a: "Yes, unless internal traffic is filtered out. Set up the exclusion first or note the test dates so you can discount them.",
      },
      {
        q: "Can I use real client messages for a form test?",
        a: "No. Use an agreed test name and clearly fake text. Delete the test message from the inbox afterward.",
      },
      {
        q: "Does a visible event prove the number is accurate?",
        a: "It proves the event can fire. Accuracy is checked later by comparing monthly counts against the office call log and the real number of form requests.",
      },
    ],
    citations: [GA_REALTIME],
    links: [
      { href: "/guides/setting-up-ga4-key-events-for-phone-calls-and-form-requests-on-a-counseling-practice-website", label: "GA4 Key Events", description: "Mark the events that matter." },
      { href: "/guides/tracking-phone-calls-from-a-medical-website", label: "Tracking Phone Calls", description: "From tel link to report." },
      { href: "/guides/excluding-staff-and-internal-traffic-from-google-analytics-4-on-a-medical-practice-website", label: "Excluding Internal Traffic", description: "Keep staff taps out." },
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2282
  {
    slug: "comparing-search-console-performance-before-and-after-a-page-title-change-at-a-medical-practice-website",
    keyword: "comparing Search Console performance before and after a page title change at a medical practice website",
    category: "How-to",
    title: "Compare Search Results Before and After a Page Title Change",
    metaTitle: "Compare Search Console Results After a Page Title Change",
    metaDescription:
      "How a medical practice compares Search Console clicks, CTR and position before and after a page title change, in plain steps. (561) 291-2681.",
    answer:
      "Write down the change date, then in the Search Console Performance report filter to that one page and compare equal date ranges before and after, using clicks, impressions, click-through rate and average position. Wait for Google to recrawl the page first. Google says that can take a few days to a few weeks.",
    author: "Gio LaRoche",
    publishDate: "2026-11-30T20:10:00Z",
    dateModified: "2026-12-11",
    readMinutes: 5,
    sections: [
      h2("The question behind the comparison"),
      p(
        "A practice owner rewrites the title of the contact page or a service page, waits a few weeks and wants to know if it helped. The honest way to answer is to read the same page in the same report over two equal periods, and to be careful about what the numbers can and cannot say."
      ),
      p(
        "This guide covers the reading, not the writing. For the writing side, see our guide to [meta descriptions that get clicks](/guides/meta-descriptions-that-get-clicks-for-a-medical-practice), which sits next to the title in the search result."
      ),
      h2("What the Performance report measures"),
      p(
        "Google's help page explains that the Performance report shows how your site performs in Google Search results. It gives four metrics, and each one answers a different question. When you copy these four metrics into a sheet for the comparison, [check which values turn into zeros in the export](/guides/why-dashes-and-tildes-in-a-search-console-report-turn-into-zeros-in-the-exported-spreadsheet-for-a-primary-care-practice) before you trust a before and after row."
      ),
      table(
        ["Metric", "What it counts"],
        ["Clicks", "How many times a person clicked your site from Google Search results."],
        ["Impressions", "How many times your site appeared in Search results."],
        ["CTR", "The click count divided by the impression count."],
        ["Average position", "The average position of the topmost result from your site for that row."]
      ),
      p(
        "A title change is aimed mostly at click-through rate, because the title is the link people read in the result. Impressions and position can move too, but they depend on many other things."
      ),
      h2("Set up a fair before-and-after view"),
      ul(
        "Record the exact date the new title went live and the old title text in a note.",
        "In the report, choose the Pages tab and filter to the single page you changed.",
        "Pick a date range after the change that is the same length as the range before it, for example four full weeks each.",
        "Turn on clicks, impressions, CTR and average position so all four show together.",
        "Export or screenshot both views and save them with the note."
      ),
      p(
        "Google's help page points to an advanced filtering and comparison feature for this job. The exact labels in the interface change over time, so follow the on-screen wording. Google also notes that the newest data can be preliminary, shown as a dotted line, so leave the last few days out of your comparison."
      ),
      h3("Wait for the recrawl"),
      p(
        "Google's guidance on title links says it has to recrawl and reprocess a page to notice updates, which may take a few days to a few weeks. A comparison started the day after the edit is mostly comparing the old title with itself. Plan to read the result about a month after the change. Switching the chart to a weekly view, as [the guide on hourly, daily, weekly and monthly views](/guides/choosing-the-hourly-daily-weekly-or-monthly-view-in-the-search-console-performance-chart-for-a-primary-care-practice-website) describes, keeps weekend dips from clouding that one-month comparison."
      ),
      h2("Know what Google may do with your title"),
      p(
        "Google says its title links are generated automatically from several sources, including the title element, the main visible title, heading elements and other prominent text. It may therefore show something different from what you wrote, especially if the title is vague, stuffed with repeated words or does not match the heading on the page. If the text under the title in results is not what you expected, [how nosnippet and data-nosnippet control what Google shows](/guides/using-data-nosnippet-or-nosnippet-so-a-practice-controls-what-google-shows-from-a-page-without-hiding-content-from-visitors) explains the page level and section level controls."
      ),
      p(
        "Search the page's address in the Performance report, then search the practice's service on Google yourself and see which title is shown. If Google has rewritten it, the comparison still tells you something, but you are comparing Google's title and not yours. Our guide to [breadcrumb trails and matching page titles](/guides/breadcrumb-trails-on-a-medical-practice-website-wording-structure-and-checking-they-match-page-titles) covers how to keep the visible title and the title element consistent."
      ),
      h2("Read the result without over-reading it"),
      ul(
        "Compare CTR first. It is the number a better title is meant to move.",
        "Treat a change in average position with caution. Google notes that results differ by time, place, device and recent history of the person searching.",
        "Do not judge from a handful of clicks. A practice page with a small number of impressions can swing wildly by chance.",
        "Check that nothing else changed on the same page in the same weeks, such as new text or a new form.",
        "Use weekly or monthly granularity to smooth out weekend and holiday dips."
      ),
      p(
        "If CTR improved and clicks rose, keep the title and note the date. If nothing moved, that is also an answer: the old title was not holding the page back. Add the finding to your monthly review from our [Search Console reading guide](/guides/reading-the-top-search-console-queries-each-month-to-find-the-questions-new-clients-ask-a-counseling-practice), and change only one title at a time so the next comparison stays clean."
      ),
    ],
    faqs: [
      {
        q: "How long should I wait before comparing?",
        a: "Google says recrawling and reprocessing a changed page may take a few days to a few weeks. Read the result about a month after the change.",
      },
      {
        q: "Which number should a title change move?",
        a: "Click-through rate is the closest match, since the title is the link people read in the result. Clicks follow when impressions stay steady.",
      },
      {
        q: "Why does Google show a different title than the one I wrote?",
        a: "Google generates title links from several sources, including the main visible title and headings. A vague or mismatched title is more likely to be replaced.",
      },
      {
        q: "Can I trust average position after one change?",
        a: "Only loosely. Google says results depend on the searcher's time, place, device and history, so position is a rough guide.",
      },
      {
        q: "Should I change several titles at once?",
        a: "It is easier to learn from one change at a time. If you edit many pages together, you cannot tell which edit moved the numbers.",
      },
    ],
    citations: [GSC_PERFORMANCE, GOOGLE_TITLE_LINKS],
    links: [
      { href: "/guides/meta-descriptions-that-get-clicks-for-a-medical-practice", label: "Meta Descriptions That Get Clicks", description: "The text beside the title." },
      { href: "/guides/how-to-read-google-search-console-for-a-medical-practice-website", label: "Reading Search Console", description: "A monthly routine." },
      { href: "/guides/breadcrumb-trails-on-a-medical-practice-website-wording-structure-and-checking-they-match-page-titles", label: "Breadcrumbs And Page Titles", description: "Keep titles consistent." },
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2283
  {
    slug: "lab-or-imaging-order-explainer-page-for-a-primary-care-practice-about-where-to-go-and-what-to-bring",
    keyword: "a lab or imaging order explainer page for a primary care practice about where to go and what to bring",
    category: "Checklist",
    title: "Lab or Imaging Order Explainer Page for a Primary Care Practice",
    metaTitle: "Lab or Imaging Order Explainer Page, Primary Care",
    metaDescription:
      "How a primary care practice can explain on its website where a patient goes after a lab or imaging order and what to bring, without advice. (561) 291-2681.",
    answer:
      "A lab or imaging order page tells a patient what happens after the clinician places an order: where the order goes, which location to visit, what to bring and whom to call with questions. It leaves test preparation to the clinician's written instructions and gives no medical advice or promises about timing.",
    author: "Liam Costello",
    publishDate: "2026-11-30T20:15:00Z",
    dateModified: "2026-11-30",
    readMinutes: 5,
    sections: [
      h2("The gap this page closes"),
      p(
        "After a visit, the clinician says a blood test or an image is needed. The patient nods, leaves and later wonders where to go. The front desk then takes calls that sound alike: which lab, do I need an appointment, did you send the order, what do I bring. A single page answers these in one place and cuts the repeat calls."
      ),
      p(
        "This page covers logistics only. It never says what a test means or whether anyone should take or skip anything. Those answers belong to the clinician."
      ),
      h2("What a public source says about preparing"),
      p(
        "MedlinePlus, from the National Library of Medicine, says that for any type of lab test a patient should follow all the instructions the provider gives, and tell the provider or lab professional if the instructions were not followed exactly. It also says to tell the provider about any medicines, vitamins or supplements being taken, and that for some tests specific preparation such as fasting is needed, with the length set by the provider."
      ),
      p(
        "Your page can point to that source and then do its own job, which is routing. It should never repeat preparation rules from memory, because they differ by test. If you want a model for that boundary, see our page on [fasting blood test appointment instructions that point to the lab's written instructions](/guides/fasting-blood-test-appointment-instructions-page-for-a-primary-care-practice-that-points-to-the-lab-written-instructions)."
      ),
      h2("Five things the page should say"),
      table(
        ["Question the patient has", "What the page should say"],
        ["Did the office send the order?", "Say whether the order goes to the lab or imaging center electronically, or whether the patient carries a paper copy. State which one is true for your office."],
        ["Where do I go?", "Name the usual location, address, phone number and hours, and link to your [pharmacy and lab partner page](/guides/pharmacy-and-lab-partner-information-page-for-a-primary-care-practice). Say plainly whether patients may choose another location."],
        ["Do I need an appointment?", "Say what you know. If the lab sets its own rules, tell the patient to call the lab."],
        ["What do I bring?", "Photo ID, the insurance card, the paper order if one was given, and the list of medicines the patient takes."],
        ["Who gets the result?", "Say how results reach the patient, by portal or phone, and which office handles questions."]
      ),
      h3("Keep coverage out of it"),
      p(
        "Do not promise that a plan will cover a test or that a location is in network. Coverage depends on the plan and the order. Send the patient to the insurance card number and to your [prior authorization and referral timelines page](/guides/prior-authorization-and-referral-timelines-explained-on-a-primary-care-practice-website) for how the office handles approvals."
      ),
      h2("What to bring, written for a worried patient"),
      p(
        "A short checklist helps more than a paragraph. Patients often feel anxious on test days and forget small items, so keep the list to a few lines and put it above the longer text."
      ),
      ul(
        "Photo ID and the current insurance card.",
        "The paper order, only if the office gave one.",
        "A list of medicines, vitamins and supplements, since MedlinePlus says to tell the provider about them.",
        "The written instructions from the clinician, on paper or in the portal.",
        "A phone with the portal sign-in, if results are delivered there."
      ),
      h2("Write the follow-up line carefully"),
      p(
        "Patients want to know when results arrive. Unless your office tracks a real average, say only that the clinician's office will contact them and how. Our guide to [after-visit summaries](/guides/after-visit-summary-explained-page-for-a-primary-care-practice-without-clinical-advice) shows how to describe next steps without clinical language, and the [patient portal expectations](/guides/portal-login-and-messaging-expectations-page-for-a-counseling-practice) wording works for results messages too."
      ),
      p(
        "Finish with the front desk phone number as a tappable link and a plain sentence telling patients to call emergency services for urgent symptoms. Put the page link in the visit summary and in the portal message sent after an order, so patients do not need to find it on their own."
      ),
    ],
    faqs: [
      {
        q: "Should the page explain how to prepare for each test?",
        a: "No. Preparation differs by test and belongs to the clinician. Link to the practice's written instructions and to a public source such as MedlinePlus.",
      },
      {
        q: "Can the page say which lab or imaging center to use?",
        a: "It can name the usual location. If patients may choose another, say so plainly and avoid ranking one over another.",
      },
      {
        q: "Do we promise that insurance will cover the test?",
        a: "No. Coverage depends on the plan and the order. Tell patients to check with their plan and the office.",
      },
      {
        q: "What should the page say about wait times for results?",
        a: "Only what the office can honestly state. If you do not track a real average, say the office will contact the patient and name the channel.",
      },
      {
        q: "Who should review the finished page?",
        a: "The clinical lead and the person at the front desk who takes order questions, so the wording matches real practice.",
      },
    ],
    citations: [MEDLINE_LAB_PREP],
    links: [
      { href: "/guides/fasting-blood-test-appointment-instructions-page-for-a-primary-care-practice-that-points-to-the-lab-written-instructions", label: "Fasting Blood Test Instructions Page", description: "Point to the lab's own instructions." },
      { href: "/guides/pharmacy-and-lab-partner-information-page-for-a-primary-care-practice", label: "Pharmacy And Lab Partners", description: "List the usual locations." },
      { href: "/guides/after-visit-summary-explained-page-for-a-primary-care-practice-without-clinical-advice", label: "After-Visit Summary Page", description: "Explain the next steps." },
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2286
  {
    slug: "curbside-or-parking-lot-check-in-by-text-or-phone-wording-page-for-a-primary-care-practice-without-health-details",
    keyword: "a curbside or parking-lot check-in by text or phone wording page for a primary care practice without health details",
    category: "Checklist",
    title: "Curbside or Parking-Lot Check-In Wording Page for Primary Care",
    metaTitle: "Curbside Check-In by Text or Phone, Primary Care Page",
    metaDescription:
      "How a primary care practice words a curbside or parking-lot check-in page so patients know who to text or call, with no health details. (561) 291-2681.",
    answer:
      "A curbside check-in page tells a patient who may wait in the car, which number to text or call on arrival, what to say and how the office will come get them. It asks for a name and appointment time only, never a reason for the visit, and it offers a normal check-in to anyone who prefers it.",
    author: "Gio LaRoche",
    publishDate: "2026-11-30T20:20:00Z",
    dateModified: "2026-12-08",
    readMinutes: 5,
    sections: [
      h2("Who this page helps"),
      p(
        "Some patients would rather wait in the car than in a full waiting room. A parent with a sleeping baby, a person who tires quickly, someone who finds crowds hard or a patient who simply arrived early may all prefer it. The office benefits too, because the waiting room stays calmer."
      ),
      p(
        "The page has one job: tell the patient exactly how it works before they pull into the lot. It does not ask why the patient wants to wait outside, and it never needs a health reason."
      ),
      h2("Offer it as a choice, not a gate"),
      p(
        "ADA.gov's primer for businesses says that businesses covered by the ADA are required to modify their policies and procedures when necessary to serve customers with disabilities, and to take steps to communicate effectively with them. Your attorney can tell you how that applies to your office. For the website, the simple lesson is to word curbside check-in as an option any patient may request, with a phone number that is answered by a person."
      ),
      p(
        "That means no proof, no form and no question about the reason. Say the option exists, say how to ask, and keep the in-person check-in available for everyone who prefers it. Our related page on [waiting room and check-in expectations](/guides/waiting-room-and-check-in-expectations-page-for-a-primary-care-practice) describes the standard route that curbside sits beside."
      ),
      h2("What the page should explain"),
      table(
        ["Topic", "What to write"],
        ["Who can use it", "Any patient with a scheduled visit. State that no reason is needed."],
        ["How to check in", "The number to text or call, and whether to use the same number every time."],
        ["What to send", "First name, last initial and appointment time only."],
        ["What happens next", "A staff member texts or calls when the room is ready, and where the patient enters."],
        ["Back-up plan", "If no reply comes within the time the office chooses, the patient may walk in or call the front desk."]
      ),
      h3("Choose one number and say so"),
      p(
        "A page that lists three phone numbers creates confusion on arrival. Pick the front desk line for calls and one texting number if your office uses text. Show both as tappable links, and state the office hours for each."
      ),
      h2("Write the message the patient sends"),
      p(
        "Give the patient a short sentence to copy. It should contain only what the staff need to find the appointment."
      ),
      ul(
        "Example text: This is Sam R., here for my 2:30 appointment, parked near the main entrance.",
        "Never include symptoms, medicines, test names or the reason for the visit.",
        "Say that the office will not answer medical questions by text, and point to the phone line instead."
      ),
      p(
        "Texting rules matter here. If your office uses text for check-in, link to your [text message opt-in wording](/guides/text-message-opt-in-wording-on-web-forms-for-a-primary-care-practice) so patients agree to receive replies before they arrive. Our guide to [text message marketing compliance](/guides/text-message-marketing-compliance-for-a-medical-practice) explains why a check-in text should stay separate from promotional messages. Patients who do come inside may use a tablet at the desk, where [a short privacy note and a few screen settings](/guides/a-privacy-note-for-the-check-in-tablet-or-kiosk-in-a-primary-care-waiting-room-that-mentions-no-health-details) keep the next person from seeing the last entry. The same care applies to paper at the desk, and [a clear-counter routine for reception](/guides/a-clear-counter-routine-so-printed-schedules-and-sign-in-notes-are-not-visible-to-people-in-a-primary-care-reception-area) shows how to keep schedules and notes out of sight."
      ),
      h2("Prepare the front desk"),
      p(
        "A page can promise only what the team can deliver. Decide who watches the texting number, how often it is checked and who goes out to greet the patient. If nobody is assigned, drop the page until someone is."
      ),
      ul(
        "Name the staff role responsible for the check-in number during open hours.",
        "Agree what staff say aloud in the lot: first name only, no appointment type.",
        "Tell patients about late arrival rules, using the language on your [late arrival and missed appointment policy page](/guides/late-arrival-and-missed-appointment-policy-page-for-a-primary-care-practice).",
        "Warn patients that the practice will never ask for payment details by text, in line with our guide on [scam texts that imitate a medical practice](/guides/scam-texts-and-emails-that-impersonate-a-medical-practice-what-to-tell-patients)."
      ),
      p(
        "Finish the page with the office address, a link to the directions and one friendly sentence thanking patients for letting the office know they have arrived."
      ),
    ],
    faqs: [
      {
        q: "Does a patient need a reason to use curbside check-in?",
        a: "No. The page should present it as an option available on request and should never ask why the patient prefers it.",
      },
      {
        q: "What information should the arrival text contain?",
        a: "A first name, last initial and appointment time. No symptoms, medicines, test names or reason for the visit.",
      },
      {
        q: "Should the page promise a time for being called in?",
        a: "Only if the office can honestly keep it. Otherwise say that a staff member will text or call when the room is ready.",
      },
      {
        q: "Can patients still check in at the desk?",
        a: "Yes. The page should say that the regular check-in stays available for anyone who prefers it.",
      },
      {
        q: "Is this page legal advice about disability rules?",
        a: "No. It cites a public ADA.gov primer for background. Ask your attorney how the rules apply to your office.",
      },
    ],
    citations: [ADA_TITLE3],
    links: [
      { href: "/guides/waiting-room-and-check-in-expectations-page-for-a-primary-care-practice", label: "Waiting Room And Check-In Page", description: "The standard route." },
      { href: "/guides/text-message-opt-in-wording-on-web-forms-for-a-primary-care-practice", label: "Text Opt-In Wording", description: "Ask before you text." },
      { href: "/guides/late-arrival-and-missed-appointment-policy-page-for-a-primary-care-practice", label: "Late Arrival Policy Page", description: "Say what happens." },
      LOC,
    ],
  },
];
