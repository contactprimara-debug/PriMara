// -- Guides batch 67 - 2026-12-07 (page factory) --
// Guides from the Command Center queue (rows 2352, 2354, 2355 plus fresh rows for the Core Web Vitals report and the
// Search Console Share button), built by the page factory to ~/Primara-Clients/PAGE-STANDARD.md. Primary care and
// counseling practice owner audience only. Sources fetched and read before writing (2026-12-07): Google Search
// Central (Structured data intro; Core Web Vitals), Google Analytics Help (Create, edit and archive audiences),
// Search Console Help (Performance report overview). Plain practical guidance, no legal advice, no clinical claims,
// no outcome promises, no patient details, no prices.

import type { Guide, GuideSection } from "@/lib/guides";

const h2 = (text: string): GuideSection => ({ type: "h2", text });
const h3 = (text: string): GuideSection => ({ type: "h3", text });
const p = (text: string): GuideSection => ({ type: "p", text });
const ul = (...items: string[]): GuideSection => ({ type: "ul", items });
const ol = (...items: string[]): GuideSection => ({ type: "ol", items });
const table = (headers: [string, string], ...rows: [string, string][]): GuideSection => ({ type: "table", headers, rows });

const GSC_STRUCT = {
  publisher: "Google Search Central",
  label: "Intro to how structured data markup works",
  href: "https://developers.google.com/search/docs/appearance/structured-data",
};
const GA_AUDIENCES = {
  publisher: "Google Analytics Help",
  label: "[GA4] Create, edit, and archive audiences",
  href: "https://support.google.com/analytics/answer/9267572",
};
const GSC_PERF = {
  publisher: "Search Console Help",
  label: "Performance report (Search results)",
  href: "https://support.google.com/webmasters/answer/7576553",
};
const GSC_CWV = {
  publisher: "Google Search Central",
  label: "Understanding Core Web Vitals and Google search results",
  href: "https://developers.google.com/search/docs/appearance/core-web-vitals",
};

const LOC = { href: "/locations/medical-seo-west-palm-beach", label: "Medical SEO In West Palm Beach", description: "How we help practices get found." };

export const guidesPartForty30: Guide[] = [
  // ---------------------------------------------------------------- 2352
  {
    slug: "checking-structured-data-on-a-practice-page-with-googles-rich-results-test-before-publishing-an-edit-at-a-medical-practice",
    keyword: "checking structured data on a practice page with Google's Rich Results Test before publishing an edit at a medical practice",
    category: "Checklist",
    title: "Check Structured Data With the Rich Results Test",
    metaTitle: "Check Structured Data With Rich Results Test",
    metaDescription:
      "How a medical practice tests a page's structured data with Google's Rich Results Test and the Schema Markup Validator before an edit goes live. Call (561) 291-2681.",
    answer:
      "Google recommends starting with the Rich Results Test, which shows which rich results a page's structured data can produce. The Schema Markup Validator checks general Schema.org markup without Google-specific warnings. A medical practice can run both on a page before an edit goes live.",
    author: "Gio LaRoche",
    publishDate: "2026-12-07T15:50:00Z",
    dateModified: "2026-12-11",
    readMinutes: 6,
    sections: [
      h2("Why test before the edit goes live"),
      p(
        "Structured data is the hidden block of code that tells search engines what a page is about: the practice name, address, hours, and the questions and answers on the page. A missing comma or a deleted bracket does not change how the page looks to a patient, so nobody notices the break. The only symptom is that Google quietly stops reading the markup. A two-minute test before publishing catches that."
      ),
      h2("The two tools Google points to"),
      p(
        "Google's introduction to structured data names the Rich Results Test as the place to start. It is described as the official tool for checking which rich results your markup can produce, and it can also preview how those results may look in Search."
      ),
      p(
        "The same page names the Schema Markup Validator for general checks. It validates all Schema.org structured data and does not apply Google-specific warnings. Google adds that it removed Google-specific validation from the old Structured Data Testing Tool and moved the general checking into the Schema Markup Validator in December 2020."
      ),
      table(
        ["Tool", "Use it when"],
        ["Rich Results Test", "You want to know whether Google can use the markup for a rich result on this page"],
        ["Schema Markup Validator", "You want to check that the markup is valid Schema.org, whatever Google does with it"]
      ),
      h2("A before-publishing routine"),
      ol(
        "Open the Rich Results Test and test the live page address, or paste the new code if the edit is not published yet.",
        "Read the list of detected items and write down how many there are and what they are called.",
        "Open the Schema Markup Validator and run the same page, then compare the two lists.",
        "Fix any error the tools report, test again, and only then publish.",
        "After publishing, test the live address once more and keep the two results in your notes."
      ),
      h3("What a healthy result looks like"),
      ul(
        "The page lists the item types you expect, such as the practice, the page itself and any question and answer block.",
        "No errors appear for those items.",
        "The practice name, address and phone number in the markup match what a visitor sees on the page."
      ),
      p(
        "Matching matters because a mismatch is the quiet kind of problem. If the markup shows an old phone number, Google reads one thing and patients read another. The [guide on the wrong phone number patients find online](/guides/what-a-primary-care-office-does-when-a-patient-finds-the-wrong-phone-number-for-the-practice-online) shows the front desk side of that problem."
      ),
      h2("What the test cannot tell you"),
      p(
        "Passing the test means the markup is readable and eligible, not that Google will show anything special. Google decides on its own whether to display a rich result. Since Google has limited which pages can show question and answer results, the [FAQ schema guide](/guides/faq-schema-for-a-medical-practice-website-after-google-limited-faq-rich-results) explains why a valid block may still show nothing in results."
      ),
      p(
        "Keep the markup honest. It should describe only what is on the page, and for a healthcare practice that means no clinical claims and no invented credentials. The broader [explainer on schema markup](/guides/schema-markup-for-a-medical-practice-website-explained) covers which item types suit a practice. A WebSite block that states the practice short name is one more item worth checking, as [website structured data for a site name](/guides/website-structured-data-for-a-site-name-so-google-shows-a-counseling-practice-by-its-short-name-in-search-results) explains."
      ),
      h2("Keep a short record of each test"),
      p(
        "A one-line log is enough: the date, the page address, which tool you used, how many items it detected and whether any errors appeared. When a theme update or a vendor change touches the page, the log tells you what a healthy result looked like before, so you are comparing with a real record and not a memory."
      ),
      p(
        "Share the log with whoever edits the site. A developer who can see that the question block was detected last month will know straight away when it stops appearing, and the fix is usually a small one if it is caught the same week."
      ),
    ],
    faqs: [
      {
        q: "What is the Rich Results Test?",
        a: "Google's official tool for checking which rich results a page's structured data can produce. It can also preview how they may look in Search.",
      },
      {
        q: "What does the Schema Markup Validator do?",
        a: "It validates all Schema.org structured data and does not apply Google-specific warnings, so it suits general checks.",
      },
      {
        q: "Can I test a page before it is published?",
        a: "Yes. Paste the new code into the test instead of a live address, fix anything it reports and publish after it passes.",
      },
      {
        q: "Does passing guarantee a rich result in Google?",
        a: "No. Passing means the markup is eligible. Google decides whether to show a rich result.",
      },
      {
        q: "What happened to the old Structured Data Testing Tool?",
        a: "Google says it removed the Google-specific checks in December 2020 and moved the general checking into the Schema Markup Validator.",
      },
    ],
    citations: [GSC_STRUCT],
    links: [
      { href: "/guides/schema-markup-for-a-medical-practice-website-explained", label: "Schema Markup Explained", description: "Which types suit a practice." },
      { href: "/guides/faq-schema-for-a-medical-practice-website-after-google-limited-faq-rich-results", label: "FAQ Schema After Google's Change", description: "Why a valid block may show nothing." },
      { href: "/guides/checking-a-newly-published-page-with-the-search-console-url-inspection-tool-at-a-medical-practice", label: "Checking A New Page With URL Inspection", description: "After you publish." },
      LOC,
    ],
  },
  // ---------------------------------------------------------------- 2354
  {
    slug: "building-a-google-analytics-audience-of-visitors-who-tapped-to-call-without-names-or-health-details-for-a-counseling-practice",
    keyword: "building a Google Analytics audience of visitors who tapped to call, without names or health details, for a counseling practice",
    category: "How-to",
    title: "Build a Google Analytics Audience of Phone Tappers",
    metaTitle: "Google Analytics Audience of Phone Tappers",
    metaDescription:
      "How a counseling practice builds a reporting-only Google Analytics 4 audience of visitors who tapped to call, with no names or health details. Call (561) 291-2681.",
    answer:
      "In Google Analytics 4, an audience groups visitors who met a condition, such as firing a phone tap event. A counseling practice can build one for reporting, name it plainly and keep it away from advertising. Google says up to ten conditions are allowed and a new audience takes 24 to 48 hours to fill.",
    author: "Gio LaRoche",
    publishDate: "2026-12-07T16:00:00Z",
    dateModified: "2026-12-07",
    readMinutes: 6,
    sections: [
      h2("What an audience is, in plain words"),
      p(
        "Google's help page describes audiences as a way to segment users by dimensions, metrics and events, for reporting and for remarketing in Google Ads. For a counseling practice the reporting use is the safe one: group everyone who tapped the phone number, then ask how that group found the site and which pages they read."
      ),
      p(
        "The remarketing use is a different matter. Following people around the internet with ads after they looked at a counseling website is something most practices should think hard about before doing, and this guide does not set that up."
      ),
      h2("Before you build anything"),
      ul(
        "You need the phone tap event already firing and marked as a key event, as described in the [guide to setting up key events for calls and forms](/guides/setting-up-ga4-key-events-for-phone-calls-and-form-requests-on-a-counseling-practice-website).",
        "Google says you need the Marketer role or higher on the property to create, edit or archive an audience.",
        "Decide on a plain name such as Phone tappers, reporting only. After creation Google says only the name and description can be edited."
      ),
      h2("Setting it up"),
      ol(
        "In Admin, open Audiences under the property and choose New audience.",
        "Pick a custom audience and add one condition: the event for the phone tap.",
        "Choose how Google evaluates it. Static evaluation includes people who ever met the condition, while dynamic evaluation adds and removes people as they meet or stop meeting it.",
        "Set the membership duration, which Google caps at 540 days.",
        "Name it, describe it as reporting only and save."
      ),
      p(
        "A new audience can take 24 to 48 hours to start accumulating users, according to Google, so do not judge it the same afternoon."
      ),
      h2("What to do with the group"),
      table(
        ["Use", "How"],
        ["Compare sources", "Add the audience as a comparison in a report to see which channels bring callers"],
        ["Find helpful pages", "Look at which pages the group viewed before tapping"],
        ["Check device mix", "See whether callers use phones more than desktops"]
      ),
      p(
        "These uses stay inside Analytics and produce counts, never names. A practice that wants the same answers without building anything can start with the [traffic acquisition report guide](/guides/reading-the-google-analytics-traffic-acquisition-report-to-see-how-visitors-reach-a-counseling-practice-website)."
      ),
      h2("Keep it out of advertising"),
      p(
        "Google states that if the Analytics account is linked to Google Ads with personalized advertising enabled, audiences are shared with Google Ads for remarketing. Check that link before building. If a link exists, ask whoever manages your ads whether personalized advertising is on, and decide deliberately. A counseling practice can leave the link off and still use audiences fully for reporting."
      ),
      h3("Housekeeping"),
      ul(
        "Standard properties can hold up to 100 audiences, so archive ones you no longer use.",
        "Google says archiving permanently removes an audience and it cannot be restored.",
        "Never put names, numbers or health details in an audience name or description."
      ),
      h2("Review the audience every quarter"),
      p(
        "Once a quarter, open the audience list and ask whether each group still earns its place. If the phone tappers group has not been used in a report, archive it, remembering Google says archiving cannot be undone. If it is used, check that its name and description still say reporting only."
      ),
      p(
        "At the same time, look at whether the property has been linked to Google Ads since the last review. A link made by a vendor for another reason would change how audiences are shared, so confirm the setting and ask who made any change."
      ),
    ],
    faqs: [
      {
        q: "What is an audience in Google Analytics 4?",
        a: "A group of users who meet conditions you set on dimensions, metrics or events. It can be used for reporting and, if linked, for Google Ads.",
      },
      {
        q: "How long before the audience shows users?",
        a: "Google says a new audience can take 24 to 48 hours to start accumulating users.",
      },
      {
        q: "Can I change an audience after saving it?",
        a: "Only the name and description. To change the conditions, archive it and create a new one.",
      },
      {
        q: "Can a practice use an audience without advertising?",
        a: "Yes. Audiences work for comparisons in reports without any Google Ads link, which is the use this guide describes.",
      },
      {
        q: "What role is needed to create one?",
        a: "Google says the Marketer role or higher at the property level.",
      },
    ],
    citations: [GA_AUDIENCES],
    links: [
      { href: "/guides/setting-up-ga4-key-events-for-phone-calls-and-form-requests-on-a-counseling-practice-website", label: "Setting Up GA4 Key Events", description: "Track calls and forms." },
      { href: "/guides/reading-the-google-analytics-traffic-acquisition-report-to-see-how-visitors-reach-a-counseling-practice-website", label: "Reading Traffic Acquisition", description: "How visitors reach the site." },
      { href: "/guides/using-google-analytics-data-redaction-to-keep-email-addresses-and-names-out-of-page-addresses-on-a-counseling-practice-website", label: "Using Data Redaction", description: "Keep personal details out." },
      LOC,
    ],
  },
  // ---------------------------------------------------------------- 2355
  {
    slug: "exporting-search-console-performance-data-to-a-spreadsheet-each-month-for-a-primary-care-practice-website",
    keyword: "exporting Search Console performance data to a spreadsheet each month for a primary care practice website",
    category: "Checklist",
    title: "Export Search Console Data to a Spreadsheet Monthly",
    metaTitle: "Export Search Console Data Each Month",
    metaDescription:
      "A short monthly routine for a primary care practice to export Search Console performance data to a spreadsheet and keep a running record. Call (561) 291-2681.",
    answer:
      "Many Search Console reports have an export button that downloads both the chart and the table data. A primary care practice can export the Performance report once a month, save the file with the month in its name and keep one running spreadsheet, so trends stay visible after the screen view moves on.",
    author: "Gio LaRoche",
    publishDate: "2026-12-07T16:10:00Z",
    dateModified: "2026-12-07",
    readMinutes: 6,
    sections: [
      h2("Why keep your own copy"),
      p(
        "The Performance report opens on the past three months by default. That window slides forward every day, so a number you saw in October is no longer on screen in December unless you wrote it down. A small monthly export turns a moving window into a record you own, and a record is what lets an owner answer whether the website is doing better than it was in the spring."
      ),
      h2("What the export button gives you"),
      p(
        "Google's Performance report help says many reports have an export button that downloads both chart and table data. It also notes that values shown as a tilde or a dash in the report export as zeros. That detail matters: a zero in your spreadsheet may mean the figure was not available, not that nothing happened."
      ),
      p(
        "The same page lists the date granularity choices: daily, weekly or monthly, with hourly only in the 24-hour view. For a record kept once a month, weekly figures smooth out the day-of-week bumps and still add up to the month."
      ),
      h2("The monthly routine"),
      ol(
        "On the first working day of the month, open Performance and set the date range to the previous full calendar month.",
        "Check the filter strip so you know whether any filters are on, and keep the same filters every month.",
        "Click the export button and save the file with the month in the name, for example search-console-2026-11.",
        "Open your running spreadsheet and add one row for the month with clicks, impressions, average click-through rate and average position.",
        "Add a second tab for the top ten pages and a third for the top ten queries, copied from the exported tables."
      ),
      h3("A layout that stays readable"),
      table(
        ["Column", "Why it is there"],
        ["Month", "One row per calendar month, so a chart is easy to draw"],
        ["Clicks and impressions", "The two numbers most people ask for first"],
        ["Average position", "Read it as a rough trend, not an exact rank"],
        ["Notes", "Page edits, closed days or new guides added that month"]
      ),
      p(
        "The notes column is the part owners skip and later wish they had. A line such as new page added or title changed on the services page gives next quarter's reading something to be compared with. Pair it with the [before and after title check](/guides/comparing-search-console-performance-before-and-after-a-page-title-change-at-a-medical-practice-website) when you want to judge one edit."
      ),
      h2("Keep it safe and simple"),
      ul(
        "Store the spreadsheet in a shared folder the practice controls, not on one person's laptop.",
        "The export holds search phrases and page addresses only, but treat it as a business record and share it only with people who need it.",
        "Do not paste anything about an individual patient into the notes column."
      ),
      p(
        "Google also says the Share button creates a link to the current view only. If you simply need to show an owner the screen, a shared view link is the lighter option, and the export is the right choice when you want numbers to keep."
      ),
      h2("Read the record every quarter"),
      p(
        "Every three months, read down the clicks column and the notes column together. Mark the months where the practice edited pages, added guides or changed titles, and look at whether the line moved afterwards. Two or three clear steps are more convincing than a daily chart that wobbles."
      ),
      p(
        "Write a short paragraph for the practice owner with three sentences: what changed, what stayed the same and what the practice will do next. Keep the tone plain, and keep the spreadsheet itself as the evidence behind it."
      ),
    ],
    faqs: [
      {
        q: "Does Search Console let me export the Performance report?",
        a: "Google says many reports have an export button that downloads both the chart and the table data.",
      },
      {
        q: "Why are some exported values zero?",
        a: "Google says values shown as a tilde or a dash export as zeros, so a zero can mean the figure was unavailable.",
      },
      {
        q: "How often should a practice export?",
        a: "Once a month is enough for most practice websites. Use the same filters and the same date logic each time.",
      },
      {
        q: "Which date range should I export?",
        a: "The previous full calendar month, so each row in your spreadsheet covers the same kind of period.",
      },
      {
        q: "Is an export the same as sharing a report link?",
        a: "No. A share link points to the current view. An export is a file of numbers you keep.",
      },
    ],
    citations: [GSC_PERF],
    links: [
      { href: "/guides/how-to-read-google-search-console-for-a-medical-practice-website", label: "How To Read Google Search Console", description: "The basics, in plain words." },
      { href: "/guides/reading-search-console-insights-for-a-medical-practice-website-as-a-plain-monthly-summary", label: "Reading Search Console Insights", description: "A plain monthly summary." },
      { href: "/guides/using-the-pages-tab-of-the-search-console-performance-report-to-find-practice-pages-that-show-in-google-but-earn-few-clicks", label: "Using The Pages Tab", description: "Pages that earn few clicks." },
      LOC,
    ],
  },
  // ---------------------------------------------------------------- new: share button
  {
    slug: "sharing-a-search-console-performance-report-view-with-a-practice-owner-by-link-without-giving-account-access",
    keyword: "sharing a Search Console performance report view with a practice owner by link without giving account access",
    category: "How-to",
    title: "Share a Search Console View Without Giving Access",
    metaTitle: "Share a Search Console View by Link",
    metaDescription:
      "How a practice manager shares a Search Console Performance view with an owner by link, without adding a user or giving account access. Call (561) 291-2681.",
    answer:
      "The Search Console Share button creates a link to the current view only. Google says it does not give the recipient access to other pages or let them change the property or account. A practice manager can set the filters and dates, share the link and keep user permissions untouched.",
    author: "Gio LaRoche",
    publishDate: "2026-12-07T16:20:00Z",
    dateModified: "2026-12-07",
    readMinutes: 5,
    sections: [
      h2("The problem it solves"),
      p(
        "A practice owner wants to see how the website is doing in Google, and the office manager does not want to add one more person to the Search Console account. Adding a user is a real decision, because it grants a login to a tool that holds site settings. For a quick look at one report, there is a lighter way."
      ),
      h2("What the Share button does"),
      p(
        "Google's Performance report help describes the Share button as creating a link to the current view only. It adds that the link does not grant access to other pages and does not let the recipient change the property or the account. That is exactly the right size for a monthly check-in."
      ),
      ol(
        "Open Performance, then Search results, and set the date range and any filters you want the owner to see.",
        "Read the strip of filters above the table to confirm the view is what you intend.",
        "Click Share and copy the link.",
        "Send it by the practice's normal internal channel with one sentence on what to look at."
      ),
      h2("What to put in the message"),
      p(
        "A link on its own invites questions. Add a short plain note: the date range, the one number to watch and what changed since last time. For example, tell the owner that the link shows the last three months and that the guides folder is the part to look at. If you have made edits, mention them so the owner reads the numbers with that in mind."
      ),
      h3("What the owner will see"),
      ul(
        "The chart and table exactly as they were set when you copied the link.",
        "The clicks, impressions, click-through rate and average position for the filters you chose.",
        "Nothing outside that view, according to Google's description."
      ),
      h2("When to add a user instead"),
      table(
        ["Situation", "Better choice"],
        ["One owner wants a quick look each month", "Share the view by link"],
        ["Someone needs to submit a sitemap or fix a problem", "Add a user with the right permission level"],
        ["A vendor needs ongoing work", "Add a user and review the level, as the [vendor access guide](/guides/which-access-level-to-give-a-vendor-or-staff-member-on-google-business-profile-search-console-and-google-analytics) explains"]
      ),
      p(
        "A shared link is also the sensible habit when a staff member leaves. Because nothing was granted, there is nothing to remove, and the [guide on keeping Search Console access working when a developer or staff member leaves](/guides/which-search-console-verification-method-keeps-access-working-when-a-web-developer-or-staff-member-leaves-a-medical-practice) covers the cases where real access is needed."
      ),
      p(
        "One caution: treat the link as you would any internal document. Do not post it on a public page or in a group chat with people outside the practice. Search phrases and page addresses are not patient information, but there is no reason to share them widely."
      ),
      h2("Check the view before you send it"),
      p(
        "Before copying the link, read the filter strip and the date range once more. A view limited to a single folder, or to the last week, can mislead a reader who assumes it covers the whole site. If the view is deliberately narrow, say so in your message."
      ),
      p(
        "It also helps to open the link yourself in a private browsing window if your account setup allows it, to see what the recipient will see. If the page does not open as expected, send a screenshot of the report instead and explain the filters in a sentence."
      ),
    ],
    faqs: [
      {
        q: "What does the Search Console Share button do?",
        a: "It creates a link to the current view only. Google says it does not grant access to other pages or let the recipient change the property or account.",
      },
      {
        q: "Does the person need a Google account to be added?",
        a: "No user needs to be added for a shared view link. That is the point of using it for a simple look.",
      },
      {
        q: "Will the link update when I change filters later?",
        a: "The link points to the view as it was when you shared it. Share a new link after you change dates or filters.",
      },
      {
        q: "When should I add a real user?",
        a: "When someone must take action in Search Console, such as submitting a sitemap, rather than just read a report.",
      },
      {
        q: "Is a shared link safe to post publicly?",
        a: "Do not. It holds no patient details, but keep it inside the practice like any internal report.",
      },
    ],
    citations: [GSC_PERF],
    links: [
      { href: "/guides/which-access-level-to-give-a-vendor-or-staff-member-on-google-business-profile-search-console-and-google-analytics", label: "Which Access Level To Give", description: "Vendors and staff." },
      { href: "/guides/how-to-read-google-search-console-for-a-medical-practice-website", label: "How To Read Google Search Console", description: "The basics, in plain words." },
      { href: "/guides/search-console-email-alerts-and-who-should-receive-them-at-a-medical-practice", label: "Search Console Email Alerts", description: "Who should receive them." },
      LOC,
    ],
  },
  // ---------------------------------------------------------------- new: core web vitals report
  {
    slug: "reading-the-core-web-vitals-numbers-for-a-counseling-practice-website-what-lcp-inp-and-cls-mean-and-which-to-fix-first",
    keyword: "reading the Core Web Vitals numbers for a counseling practice website: what LCP, INP and CLS mean and which to fix first",
    category: "Checklist",
    title: "What LCP, INP and CLS Mean for a Practice Website",
    metaTitle: "LCP, INP and CLS Explained for a Practice Site",
    metaDescription:
      "What the three Core Web Vitals numbers mean in plain words for a counseling practice website, with Google's good thresholds. Call (561) 291-2681.",
    answer:
      "Core Web Vitals are three measures of real visitor experience. Largest Contentful Paint is good at 2.5 seconds or less. Interaction to Next Paint is good below 200 milliseconds. Cumulative Layout Shift is good below 0.1. A counseling practice can read each one as loading, responding and staying still.",
    author: "Gio LaRoche",
    publishDate: "2026-12-07T16:30:00Z",
    dateModified: "2026-12-07",
    readMinutes: 6,
    sections: [
      h2("Three numbers, three plain questions"),
      p(
        "Reports about website speed are full of abbreviations that make an owner's eyes glaze over. Google's page on Core Web Vitals reduces the topic to three measures of what visitors actually experience. Each one answers a question a person would ask: did the page show up quickly, did it respond when I tapped, and did it stay put while I read."
      ),
      table(
        ["Measure and plain question", "Google's good score"],
        ["Largest Contentful Paint (LCP): how fast did the main part of the page appear?", "Within 2.5 seconds of the page starting to load"],
        ["Interaction to Next Paint (INP): how quickly did the page respond to a tap?", "Less than 200 milliseconds"],
        ["Cumulative Layout Shift (CLS): did things jump around while loading?", "Below 0.1"]
      ),

      h2("What each one looks like to a patient"),
      h3("Loading"),
      p(
        "A slow largest paint is the pause where the visitor sees a blank screen or half a page. On a counseling practice site the main element is often a large photograph or a heading banner, so oversized images are the first place to look. People who arrive worried or in a hurry may not wait."
      ),
      h3("Responding"),
      p(
        "A slow response shows up when someone taps the call button or opens the menu and nothing seems to happen for a moment. They tap again, or leave. Heavy scripts, such as chat widgets and extra tracking tags, are the usual cause."
      ),
      h3("Staying still"),
      p(
        "Layout shift is the page jumping as an image or banner loads late and pushes the text down, just as someone is about to tap the phone number. The fix is usually to reserve space for images and banners so nothing moves."
      ),
      h2("What Google says about ranking"),
      p(
        "Google says it highly recommends that site owners achieve good Core Web Vitals for success with Search. It also says these measures align with what its core ranking systems seek to reward. It does not say how much weight they carry, so a practice should treat them as one part of a good visitor experience, not as a switch that moves rankings by itself."
      ),
      h2("Which to fix first"),
      ol(
        "Fix any number that is plainly outside Google's good range before touching the others.",
        "If the loading number is poor, compress and resize the largest image on the page and test again.",
        "If the response number is poor, remove one script at a time, starting with anything the practice no longer uses.",
        "If the shift number is poor, set fixed sizes on images, banners and cookie notices."
      ),
      p(
        "Change one thing at a time and write down the date, so a later reading can be matched to the edit, using the habit from the [Core Web Vitals checklist for a medical practice website](/guides/core-web-vitals-checklist-for-a-medical-practice-website). Google also points to web.dev for measuring, debugging and improving each metric."
      ),
      p(
        "Speed work should never cost the practice its phone tracking or its accessibility. After any change, confirm the call button still works and the [monthly accessibility check](/guides/monthly-lighthouse-accessibility-check-of-five-key-pages-of-a-primary-care-practice-website) still passes."
      ),
      h2("How often to check, and what to write down"),
      p(
        "Check once a month and after any theme, plugin or script change, because those are the moments speed usually slips. Write down the three numbers with the date and what changed, so a bad reading can be matched to an edit instead of becoming a mystery."
      ),
      p(
        "If a number moves the wrong way right after a change, reverse that change first and test again. Fixing one thing at a time is slower on the day and faster over the quarter, because you always know which edit helped."
      ),
    ],
    faqs: [
      {
        q: "What are the three Core Web Vitals?",
        a: "Largest Contentful Paint for loading, Interaction to Next Paint for responsiveness and Cumulative Layout Shift for visual stability.",
      },
      {
        q: "What counts as a good LCP?",
        a: "Google says a good score is the largest content appearing within 2.5 seconds of the page starting to load.",
      },
      {
        q: "What counts as a good INP and CLS?",
        a: "Google says INP below 200 milliseconds and CLS below 0.1 are good scores.",
      },
      {
        q: "Do Core Web Vitals decide my ranking?",
        a: "Google says they align with what its ranking systems reward but does not say how much they weigh. Treat them as one part of a good experience.",
      },
      {
        q: "Where can I learn to fix each metric?",
        a: "Google points to web.dev, which has guides for measuring, debugging and improving all three.",
      },
    ],
    citations: [GSC_CWV],
    links: [
      { href: "/guides/core-web-vitals-checklist-for-a-medical-practice-website", label: "Core Web Vitals Checklist", description: "A practical checklist." },
      { href: "/guides/monthly-lighthouse-accessibility-check-of-five-key-pages-of-a-primary-care-practice-website", label: "Monthly Lighthouse Check", description: "Five key pages." },
      { href: "/guides/what-to-check-in-the-first-hour-when-calls-or-traffic-drop-on-a-medical-practice-website", label: "First Hour When Calls Drop", description: "What to check." },
      LOC,
    ],
  },
];
