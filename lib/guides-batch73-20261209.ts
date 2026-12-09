// -- Guides batch 73 - 2026-12-09 (page factory) --
// Five guides for a counseling or primary care practice owner (rows 2417, 2421, 2424, 2425 and a new row for
// unwanted referrals). Sources fetched and read in full before writing (2026-12-09): Google Analytics Help
// "About Analytics sessions" (answer/9191807), Google Analytics Data API dimensions list (pagePath, pageTitle),
// Search Console Help "Performance report" (answer/7576553, sections on reading the chart and the table and
// on exporting), Google Analytics Help "Identify unwanted referrals" (answer/10327750). Plain practical
// guidance, no legal advice, no clinical claims, no outcome promises, no patient details, no prices.

import type { Guide, GuideSection } from "@/lib/guides";

const h2 = (text: string): GuideSection => ({ type: "h2", text });
const h3 = (text: string): GuideSection => ({ type: "h3", text });
const p = (text: string): GuideSection => ({ type: "p", text });
const ul = (...items: string[]): GuideSection => ({ type: "ul", items });
const ol = (...items: string[]): GuideSection => ({ type: "ol", items });
const table = (headers: [string, string], ...rows: [string, string][]): GuideSection => ({ type: "table", headers, rows });

const GA_SESSIONS = {
  publisher: "Google Analytics Help",
  label: "About Analytics sessions",
  href: "https://support.google.com/analytics/answer/9191807",
};
const GA_SCHEMA = {
  publisher: "Google for Developers",
  label: "Google Analytics Data API: API dimensions and metrics",
  href: "https://developers.google.com/analytics/devguides/reporting/data/v1/api-schema",
};
const GSC_PERF = {
  publisher: "Search Console Help",
  label: "Performance report (Search)",
  href: "https://support.google.com/webmasters/answer/7576553",
};
const GA_REFERRALS = {
  publisher: "Google Analytics Help",
  label: "Identify unwanted referrals",
  href: "https://support.google.com/analytics/answer/10327750",
};

const LOC = { href: "/locations/medical-seo-west-palm-beach", label: "Medical SEO In West Palm Beach", description: "How we help practices get found." };

export const guidesPartForty36: Guide[] = [
  // ---------------------------------------------------------------- 2417
  {
    slug: "what-counts-as-a-session-and-when-a-session-times-out-in-google-analytics-for-a-primary-care-practice-website",
    keyword: "what counts as a session and when a session times out in Google Analytics for a primary care practice website",
    category: "How-to",
    title: "What Counts as a Session in Google Analytics, and When a Session Times Out",
    metaTitle: "GA4 Sessions and the 30-Minute Timeout Explained",
    metaDescription:
      "What starts and ends a session in Google Analytics, the default 30-minute timeout, and what it means for a primary care site. Call (561) 291-2681.",
    answer:
      "A Google Analytics session starts when a person views a page and no session is active. By default it times out after 30 minutes of inactivity, with no limit on total length. Someone who leaves for an hour and returns counts as two sessions, so session totals are visits, not people.",
    author: "Gio LaRoche",
    publishDate: "2026-12-09T14:10:00Z",
    dateModified: "2026-12-09",
    readMinutes: 7,
    sections: [
      h2("The word session in plain language"),
      p(
        "A session is one visit to your website, from the first page a person opens to the point where they stop interacting. Google defines it as a period of time during which a person interacts with your site or app. That sounds simple, but the numbers in your report only make sense once you know exactly where a visit begins and where it ends."
      ),
      p(
        "A primary care practice usually sees two kinds of visits. One is quick, such as checking the office hours or tapping the phone number. The other is slower, such as reading how to prepare for a first appointment and then opening the contact page. Both are sessions, and the report counts each one the same way."
      ),
      h2("What starts a session"),
      p(
        "Google says a session begins when a person views a page or screen and no session is currently active, for example because the previous one has timed out. At that moment Google Analytics collects an event named session_start and creates a session ID and a session number. The session ID is a timestamp in seconds, and the session number counts how many sessions that browser has started so far, such as a third or fifth visit."
      ),
      p(
        "The same event also carries the information used to credit the visit to a source, including paid-click identifiers, campaign tags on the link and the referring site. That is why a link you tag correctly shows up in the right row of your acquisition table, and a link with no tag does not."
      ),
      h2("What ends a session"),
      p(
        "By default a session ends after 30 minutes of inactivity. Google adds that there is no limit to how long a session can last, so a person who keeps clicking through your pages for two hours is still in one session. The clock only matters when someone stops interacting."
      ),
      table(
        ["What the visitor does", "How it is counted"],
        ["Reads three pages in ten minutes, then closes the tab", "One session"],
        ["Opens the site, leaves the tab alone past the timeout, then clicks a link", "Two sessions, because the first one timed out"],
        ["Keeps browsing for two hours without a 30-minute gap", "One session, because there is no length limit"],
        ["Visits on a phone in the morning and again in the evening", "Two sessions"]
      ),
      h2("Why this matters for a practice site"),
      h3("Long forms and slow reading"),
      p(
        "Someone who opens a new-patient information page, steps away to find an insurance card and comes back after an hour starts a second session. Your report may show two visits where a human would say there was one. Neither number is wrong. They answer different questions."
      ),
      h3("Sessions are not people"),
      p(
        "Session totals count visits. Our guide on [total, active, new and returning users](/guides/total-users-active-users-new-users-and-returning-users-in-google-analytics-for-a-primary-care-practice-website) covers the people-based numbers, and the two should never be added together or used as if one stood in for the other."
      ),
      h3("Sessions are not calls or requests"),
      p(
        "A busy month of sessions does not tell you how many people phoned or sent a form. Those are separate events, and [setting up key events for phone calls and form requests](/guides/setting-up-ga4-key-events-for-phone-calls-and-form-requests-on-a-counseling-practice-website) is the way to count them."
      ),
      h2("How sessions are counted, and why two reports can differ a little"),
      p(
        "Google says Analytics calculates sessions by estimating the number of unique session IDs. The estimate uses a method that Google names HyperLogLog++, and Google states that you may see small differences between session counts in standard reports and the exact counts in BigQuery. In Google's own example, the reports showed 1,463 sessions where BigQuery showed 1,501, and both showed the same 25 percent rise week over week."
      ),
      p(
        "The lesson for a small practice is to compare a month with the month before rather than to treat the last digit as precise. A change that is visible in both months is real. A difference of a few visits is not worth an explanation."
      ),
      h2("Where the timeout can be changed"),
      p(
        "The default 30 minutes can be changed for web data, and the person who changes it needs the right level of access. Google lists the steps this way."
      ),
      ol(
        "In Google Analytics, open Admin and make sure the correct account is selected.",
        "In the Property column, choose Data Streams, then select the web data stream.",
        "At the bottom, choose Configure tag settings, then Show all.",
        "Choose Adjust session timeout and set the time in hours and minutes.",
        "Choose Save."
      ),
      p(
        "The same screen lets you adjust the timer for engaged sessions, the number of seconds before a visit counts as engaged. Change either setting only if you can name the reason, and write the old and new value in your notes. A change in the middle of a month makes the month before it hard to compare."
      ),
      h2("A short routine for your monthly notes"),
      ul(
        "Record sessions for the last full month and the month before it.",
        "Note whether either setting above was changed, and the date.",
        "Read sessions next to key events, such as phone taps and form requests, never alone.",
        "Write one plain sentence about what moved and what stayed the same."
      ),
    ],
    faqs: [
      {
        q: "What counts as a session in Google Analytics?",
        a: "A session starts when a person views a page or screen and no session is currently active. It covers a period of time during which that person interacts with your website or app.",
      },
      {
        q: "How long is the default session timeout?",
        a: "Thirty minutes of inactivity. After that gap the session ends, and the next page view starts a new one.",
      },
      {
        q: "Is there a maximum length for a session?",
        a: "No. Google states that there is no limit to how long a session can last, as long as the person does not go quiet for the full timeout.",
      },
      {
        q: "Does one person always equal one session?",
        a: "No. One person can start several sessions in a day, and the session number records how many a browser has started so far. Users and sessions are separate measures.",
      },
      {
        q: "Why might Google Analytics and BigQuery show slightly different session counts?",
        a: "Google Analytics reports estimate distinct session IDs, while BigQuery counts them exactly. Google says the small gap does not change the direction of a trend.",
      },
    ],
    citations: [GA_SESSIONS],
    links: [
      { href: "/guides/engagement-rate-and-bounce-rate-in-google-analytics-and-what-counts-as-an-engaged-session-on-a-counseling-practice-website", label: "Engagement Rate And Engaged Sessions", description: "The next measure after sessions." },
      { href: "/guides/how-to-read-google-analytics-4-reports-each-month-for-a-medical-practice", label: "Reading GA4 Reports Each Month", description: "The wider monthly routine." },
      { href: "/guides/reading-the-google-analytics-traffic-acquisition-report-to-see-how-visitors-reach-a-counseling-practice-website", label: "Reading The Traffic Acquisition Report", description: "Where session counts are credited to sources." },
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2421
  {
    slug: "reading-the-page-path-and-page-title-columns-in-the-google-analytics-pages-and-screens-report-when-titles-differ-from-what-visitors-see-on-a-counseling-practice-website",
    keyword: "reading the page path and page title columns in the Google Analytics Pages and screens report when titles differ from what visitors see on a counseling practice website",
    category: "How-to",
    title: "Page Path or Page Title in Google Analytics: Which Column to Trust",
    metaTitle: "GA4 Page Path vs Page Title for a Counseling Site",
    metaDescription:
      "How the page path and page title dimensions differ in Google Analytics, and why the title you see in a report may not match the page. Call (561) 291-2681.",
    answer:
      "Google Analytics can label a page two ways. Page path is the address between the domain and the question mark, such as /contact. Page title is the title text. Pages can share a title or be retitled, so the path is steadier for counting views of one page.",
    author: "Liam Costello",
    publishDate: "2026-12-09T14:40:00Z",
    dateModified: "2026-12-09",
    readMinutes: 6,
    sections: [
      h2("Two labels for the same page"),
      p(
        "Open the Pages and screens report and you will usually see one row for each page, labeled either with a title or with a path. Both come from the page itself, and they are separate dimensions in Google Analytics. Switching the label changes how rows are grouped, and that can make a total look different even though the visits are the same."
      ),
      p(
        "Google's own list of dimensions defines page path as the portion of the address between the hostname and the query string, and its example shows that the path of a contact page address is /store/contact-us. It lists page title as the web page titles used on your site. The path is part of the address, and the title is text written into the page."
      ),
      h2("When the two disagree with what visitors see"),
      p(
        "The title in the report is the title tag in the page's code, which is the text that appears on a browser tab and in a search result. It is not always the large heading a visitor reads on the page. A counseling practice site can easily have a page whose heading says Meet Our Team while the title tag says something longer with the practice name and city."
      ),
      p(
        "That is the first source of confusion. The report row is labeled with the title tag, and the person reading it expects the heading. If you cannot find the row you are looking for, check the browser tab text on the live page and look for that wording."
      ),
      h2("Three situations where titles mislead"),
      h3("Two pages share one title"),
      p(
        "If a copied page keeps the old title, both pages land in one row when you label by title, and the report shows one larger number. Labeling by path separates them. This is also worth fixing on the site itself, because a repeated title is a problem in search results as well."
      ),
      h3("A page was retitled"),
      p(
        "When a title is changed, views before and after the change are labeled with different text, so one page appears as two rows. Matching them by path keeps the history together. Write the date of the title change in your notes, as [comparing two date ranges in a report](/guides/comparing-two-date-ranges-in-a-google-analytics-report-to-check-whether-a-page-change-helped-a-counseling-practice-website) is easier when you know it."
      ),
      h3("A title includes something it should not"),
      p(
        "A title that holds a name or an appointment detail is a privacy problem in more than one place, since titles travel into reports and into search listings. Keep titles to the service and the practice."
      ),
      h2("What the path does not show"),
      p(
        "The path excludes everything after the question mark. Google lists a second dimension, page path plus query string, which keeps the part after the question mark. A visit to /contact and a visit to /contact followed by a campaign tag share one path. If you want to see tagged links separately, the query string version is the one to use, and our guide on [using page path as a secondary dimension](/guides/adding-page-path-as-a-secondary-dimension-in-the-google-analytics-traffic-acquisition-report-to-see-which-sources-lead-to-one-counseling-practice-page) shows a related way to read it."
      ),
      table(
        ["Dimension", "What it contains and what it is good for"],
        ["Page path", "The address between the domain and the question mark. Good for counting views of one page across title changes."],
        ["Page path plus query string", "The address after the domain, including the question mark and what follows. Good for seeing tagged or filtered versions of a page."],
        ["Page title", "The text of the page's title tag. Good for reading a report in words people recognize."]
      ),
      h2("A way to read the report each month"),
      ol(
        "Open Reports, then Engagement, then Pages and screens, and set the last full month.",
        "In the first column, switch the label to Page path and screen class for your count, and keep the title view for reading.",
        "For any row you do not recognize, open the page on the live site and compare the tab text with the row.",
        "Note any two rows that are really one page, with the reason, such as a retitle date.",
        "Save the list so next month's comparison starts from the same rows."
      ),
      p(
        "If you also want to see which pages visitors view most in the first place, start with [reading the Pages and screens report](/guides/reading-the-google-analytics-pages-and-screens-report-to-find-the-pages-visitors-view-most-on-a-primary-care-practice-website) and come back to this guide when a label looks wrong."
      ),
    ],
    faqs: [
      {
        q: "What is the page path in Google Analytics?",
        a: "It is the part of a page address between the domain and the query string. For example, the path of an address ending in /store/contact-us is /store/contact-us.",
      },
      {
        q: "What is the page title in Google Analytics?",
        a: "It is the web page title used on your site, the text in the page's title tag. It often differs from the large heading a visitor reads.",
      },
      {
        q: "Why does one page show up as two rows?",
        a: "Most often because its title was changed, so views before and after carry different titles. Grouping by page path keeps them together.",
      },
      {
        q: "Does the page path include the question mark and what follows?",
        a: "No. The page path stops before the query string. A separate dimension called page path plus query string keeps that part.",
      },
      {
        q: "Which one should a counseling practice use?",
        a: "Use the path to count a single page steadily, and use the title when you want to read the report in words people recognize.",
      },
    ],
    citations: [GA_SCHEMA],
    links: [
      { href: "/guides/reading-the-google-analytics-pages-and-screens-report-to-find-the-pages-visitors-view-most-on-a-primary-care-practice-website", label: "Reading The Pages And Screens Report", description: "Finding the pages visitors view most." },
      { href: "/guides/comparing-two-date-ranges-in-a-google-analytics-report-to-check-whether-a-page-change-helped-a-counseling-practice-website", label: "Comparing Two Date Ranges", description: "Checking whether a page change helped." },
      { href: "/guides/how-to-read-google-analytics-4-reports-each-month-for-a-medical-practice", label: "Reading GA4 Reports Each Month", description: "The wider monthly routine." },
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2424
  {
    slug: "why-dashes-and-tildes-in-a-search-console-report-turn-into-zeros-in-the-exported-spreadsheet-for-a-primary-care-practice",
    keyword: "why dashes and tildes in a Search Console export show up as zeros in the downloaded spreadsheet of a primary care practice",
    category: "How-to",
    title: "Why Dashes and Tildes in Search Console Become Zeros in the Export",
    metaTitle: "Search Console Export Zeros: Dashes and Tildes",
    metaDescription:
      "Values shown as a dash or a tilde in Search Console download as zeros. How a primary care practice can read the file safely. Call (561) 291-2681.",
    answer:
      "In Search Console, a value shown as a tilde or a dash means not available or not a number. Google states that these values become zeros in the downloaded data. A zero in your spreadsheet can mean no clicks or nothing to show, so check the screen first.",
    author: "Gio LaRoche",
    publishDate: "2026-12-09T15:10:00Z",
    dateModified: "2026-12-09",
    readMinutes: 6,
    sections: [
      h2("A zero that is not always a zero"),
      p(
        "Many practices download the Search Console performance data into a spreadsheet each month, so they can keep a record and sort it. Then a cell shows 0 where the screen showed something else, and the first reaction is to assume the download is broken. It is not. Google documents this behavior directly."
      ),
      p(
        "The help page for the performance report says that many reports offer an export button for the chart and the table, and that values shown as either a tilde or a dash in the report, meaning not available or not a number, will be zeros in the downloaded data. The screen and the file use different conventions, and only the screen can tell the two cases apart."
      ),
      h2("What the two symbols stand for"),
      table(
        ["On the screen", "What Google says it means, and what the file shows"],
        ["A tilde", "Not available. The downloaded file shows 0."],
        ["A dash", "Not a number. The downloaded file shows 0."],
        ["The number 0", "A real count of zero. The downloaded file shows 0."]
      ),
      p(
        "The third row is the trap. Once a file is saved, a real zero and a not-available value look identical. The spreadsheet has no way to remember which one it was."
      ),
      h2("Where this can mislead a counseling or primary care practice"),
      h3("Averages and percentages"),
      p(
        "A click-through rate or an average position needs impressions to be calculated. If a row has none, the screen may show a symbol, and the file shows 0. An average position of 0 is not a good ranking, because positions start at 1, so a position of 0 in a file almost certainly means nothing was measured."
      ),
      h3("Sorting and charts"),
      p(
        "A spreadsheet sorts a block of zeros as if they were meaningful, so a column sorted from lowest to highest puts all the not-available rows at the top. A chart built from that column pulls its low end down with them."
      ),
      h3("Averages of averages"),
      p(
        "Averaging a column that contains converted zeros understates the result. Leave an average position or click-through rate column out of any quick calculation unless you have removed the rows that had no impressions."
      ),
      h2("A careful way to use the export"),
      ol(
        "Before downloading, look at the report on screen and note any symbols in the columns you care about.",
        "After downloading, add a column that marks rows where impressions are 0, since a rate or position on those rows is not real.",
        "Hide or delete the rate and position values on those marked rows before sorting or charting.",
        "Keep the count columns, clicks and impressions, as they are, because a true zero there is information.",
        "Write the date and the filter you used at the top of the sheet so next month's file can be compared."
      ),
      p(
        "If you want a fuller routine for the monthly download, our guide on [exporting Search Console performance data to a spreadsheet](/guides/exporting-search-console-performance-data-to-a-spreadsheet-each-month-for-a-primary-care-practice-website) covers the steps, and this guide covers what to do once the file opens."
      ),
      h2("When the screen itself shows a symbol"),
      p(
        "If a symbol appears in a column where you expected numbers, check the date range and any filters first, and widen the range to see whether the symbol goes away. If it stays, treat the value as not available for that row. Do not fill it in with a guess, because a made-up number is harder to catch later than a visible dash."
      ),
      p(
        "Keep one more caution in mind. Search Console shows data for your own website's search appearances. It does not show who the searchers were, and a practice should never try to guess. Use the export for counts and trends only."
      ),
    ],
    faqs: [
      {
        q: "What does a tilde mean in a Search Console report?",
        a: "Google's help page says a value shown as a tilde or a dash means not available or not a number, depending on the symbol and the column.",
      },
      {
        q: "Why do those values turn into zeros when I download?",
        a: "Google states that values shown as either symbol in the report will be zeros in the downloaded data. The file does not keep the symbols.",
      },
      {
        q: "How can I tell a real zero from a not-available value in the file?",
        a: "You cannot tell from the file alone. Check the report on screen, or mark rows with 0 impressions, since a rate or position on those rows is not real.",
      },
      {
        q: "Is an average position of 0 a top ranking?",
        a: "No. Positions start at 1, so a 0 in that column in a downloaded file means the value was not available.",
      },
      {
        q: "Should I average a column that has these zeros?",
        a: "Not without removing the rows that had no impressions. Otherwise the average will be lower than the true figure.",
      },
    ],
    citations: [GSC_PERF],
    links: [
      { href: "/guides/exporting-search-console-performance-data-to-a-spreadsheet-each-month-for-a-primary-care-practice-website", label: "Exporting Search Console Data To A Spreadsheet", description: "The monthly download routine." },
      { href: "/guides/what-an-impression-a-click-and-an-average-position-mean-in-the-search-console-performance-report-for-a-primary-care-practice-website", label: "Impressions, Clicks And Average Position", description: "What each column counts." },
      { href: "/guides/how-to-read-google-search-console-for-a-medical-practice-website", label: "Reading Search Console", description: "A plain starting point." },
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2425
  {
    slug: "why-the-search-console-chart-totals-can-differ-from-the-table-totals-for-a-counseling-practice-website",
    keyword: "why the Search Console chart totals can differ from the table totals for a counseling practice website",
    category: "How-to",
    title: "Why Search Console Chart Totals Differ From the Table Totals",
    metaTitle: "Search Console Chart vs Table Totals Explained",
    metaDescription:
      "Why the chart and table in the Search Console performance report can show different totals, and how a counseling practice reads both. (561) 291-2681.",
    answer:
      "The Search Console chart totals clicks and impressions by property, while the table groups by the dimension you pick. Queries, countries, devices and dates aggregate by property, but pages and search appearance aggregate by page. Google says that explains most gaps.",
    author: "Liam Costello",
    publishDate: "2026-12-09T15:40:00Z",
    dateModified: "2026-12-09",
    readMinutes: 6,
    sections: [
      h2("Two totals on one screen"),
      p(
        "The performance report in Search Console has a chart at the top and a table underneath. A practice owner adds up the table, compares it with the number above the chart, and finds they do not match. It looks like a mistake, and it is not one. The two parts of the report count in different ways, and Google describes the difference on its help page."
      ),
      h2("How the chart counts"),
      p(
        "Google says the chart displays total clicks, total impressions, average click-through rate and average position for your property over the time period you selected, and that its data is aggregated by property. Its example is that if two results from the same site appear for one query, they count as a single impression in the chart total."
      ),
      p(
        "In plain terms, the chart answers the question of how many times your website as a whole appeared and was clicked. If two of your pages both showed for one search, the website appeared once."
      ),
      h2("How the table counts"),
      p(
        "The table groups the data by the dimension you choose, and the way it aggregates changes with that choice. Google lists two groups."
      ),
      table(
        ["Dimension in the table", "How the rows are aggregated"],
        ["Queries, Countries, Devices, Dates", "By property, the same way as the chart"],
        ["Pages, Search appearance", "By page"]
      ),
      p(
        "That means a table grouped by pages counts each page separately. If two of your pages showed for the same search, the table credits one impression to each page, and the sum of the rows is higher than the chart total. A table grouped by queries or dates follows the chart's method, so it should line up much more closely."
      ),
      h2("A worked example, with made-up numbers"),
      p(
        "Imagine one search in which both your services page and a guide on your site appeared in the results. Aggregated by property, that search is one impression for your site. Aggregated by page, it is one impression for the services page and one for the guide, a total of two. The chart says 1 and the pages table adds up to 2. Both statements are true for what they count."
      ),
      h2("What to do when you see a gap"),
      ol(
        "Check which dimension the table is grouped by, at the top of the first column.",
        "If it is Pages or Search appearance, expect the sum of the rows to be equal to or higher than the chart total.",
        "If it is Queries, Countries, Devices or Dates, compare it with the chart total, and look at the date range and any filters, since a filter on one side but not the other will also create a gap.",
        "Use the chart total when you report how often the website as a whole appeared or was clicked.",
        "Use the table for ranking pages or queries against each other, and not for a grand total."
      ),
      p(
        "Our guide on [what an impression, a click and an average position mean](/guides/what-an-impression-a-click-and-an-average-position-mean-in-the-search-console-performance-report-for-a-primary-care-practice-website) explains the columns, and the next one covers how to read the pages view in particular."
      ),
      h2("Newer days can still change"),
      p(
        "Google adds that the newest data can be preliminary, shown with a dotted line on the chart, and that it may change within hours. If a gap appears only on the last day or two, wait and look again before looking for another cause."
      ),
      p(
        "The same help page notes that the table can be left out when it would add nothing to the chart, as when two simple groups are compared. That is a display choice, not missing data."
      ),
      h2("A line for your monthly notes"),
      p(
        "Write down the chart total and the grouping of the table you used for any figure you quote. A note such as chart total for the month, table grouped by pages for the ranking, keeps the next reader from comparing numbers that were counted differently."
      ),
    ],
    faqs: [
      {
        q: "Why is the sum of my table rows higher than the chart total?",
        a: "If the table is grouped by pages, each page counts its own impression, while the chart counts the property once. Google gives this difference in aggregation as the usual reason.",
      },
      {
        q: "Which dimensions follow the chart's method?",
        a: "Queries, countries, devices and dates are aggregated by property, the same way as the chart. Pages and search appearance are aggregated by page.",
      },
      {
        q: "Which number should I report for the whole website?",
        a: "The chart total, since it is aggregated by property. Use the table to compare pages or queries with one another.",
      },
      {
        q: "Can the newest days change after I look?",
        a: "Yes. Google says recent data can be preliminary, shown with a dotted line on the chart, and may change over the next few hours.",
      },
      {
        q: "Does a gap mean Search Console is broken?",
        a: "Usually not. Check the table's grouping, the date range and any filters before anything else.",
      },
    ],
    citations: [GSC_PERF],
    links: [
      { href: "/guides/using-the-pages-tab-of-the-search-console-performance-report-to-find-practice-pages-that-show-in-google-but-earn-few-clicks", label: "Using The Pages Tab", description: "Reading the pages view." },
      { href: "/guides/what-an-impression-a-click-and-an-average-position-mean-in-the-search-console-performance-report-for-a-primary-care-practice-website", label: "Impressions, Clicks And Average Position", description: "What each column counts." },
      { href: "/guides/how-to-read-google-search-console-for-a-medical-practice-website", label: "Reading Search Console", description: "A plain starting point." },
      LOC,
    ],
  },

  // ---------------------------------------------------------------- NEW (unwanted referrals)
  {
    slug: "spotting-unwanted-referrals-in-google-analytics-when-a-patient-portal-or-booking-page-on-another-domain-splits-visits-at-a-counseling-practice",
    keyword: "unwanted referrals in Google Analytics when a patient portal or booking page on another domain splits visits at a counseling practice",
    category: "How-to",
    title: "Unwanted Referrals in Google Analytics: Portal and Booking Page Traffic",
    metaTitle: "GA4 Unwanted Referrals: Portal and Booking Pages",
    metaDescription:
      "Why your own booking or portal domain shows as a referral in Google Analytics, and how a counseling practice can list it. Call (561) 291-2681.",
    answer:
      "When a visitor goes from your website to a booking page or portal on another domain and returns, Google Analytics can show that domain as a referral source. Google lets you list up to 50 such domains per data stream so your own tools stay out of the source table.",
    author: "Gio LaRoche",
    publishDate: "2026-12-09T16:10:00Z",
    dateModified: "2026-12-09",
    readMinutes: 7,
    sections: [
      h2("How your own tools end up in the referral list"),
      p(
        "Most counseling and primary care websites hand visitors to another site at some point. The scheduling page may sit on the software vendor's domain, the intake paperwork on another, and the patient portal on a third. A visitor clicks across, finishes, and comes back to your site through a link or a button."
      ),
      p(
        "Google explains that referrals are traffic that arrives on your website through another source, such as a link on a third-party domain, and that Analytics automatically recognizes where the traffic came from and shows those domain names as referral sources. If a vendor you chose sends the visitor back, the vendor's name can appear in your reports as if it were a place that brought you new people."
      ),
      h2("What Google says you can do about it"),
      p(
        "Google's help page is written for site owners who want unified measurement across more than one domain and do not want that traffic categorized as referrals. You create a set of conditions that name the domains to treat as unwanted. Analytics then adds a parameter called ignore_referrer, set to true, to every event that matches, which tells it that the referrer should not be shown as a traffic source."
      ),
      p(
        "The help page gives two examples of when you would not want a domain to count as a referral. One is a third-party payment processor that users leave and return from. The other is a transaction that your site manages but that passes through other domains, such as a password recovery email that sends people back to the site. A booking or portal vendor that you chose behaves like both."
      ),
      h2("How to tell whether it is happening to you"),
      ol(
        "Open Reports, then Acquisition, then Traffic acquisition, and set the last full month.",
        "Add source and medium as a secondary dimension and look for rows whose medium is referral.",
        "Read each referral domain. Mark any that belong to your scheduling, intake, portal or telehealth tools.",
        "Compare the sessions for those rows with your own sense of how many people use those tools. A large, round number from your booking vendor is a sign.",
        "Write the list of domains, with the vendor name and the date, in your notes."
      ),
      p(
        "The domains you want to list are the ones you recognize. If you are unsure what a domain is, leave it alone and ask the vendor, because a referral from a real outside website, such as a local directory or a school counselor's page, is something you want to see."
      ),
      h2("How to list a domain"),
      p(
        "Google's steps are below. Menus move, so check the current screen names, and make the change only if your role allows it. Google says you must be an Editor or above at the property level."
      ),
      ol(
        "In Admin, under Data collection and modification, choose Data streams.",
        "Choose Web, then select the web data stream.",
        "At the bottom of the web stream details, choose Configure tag settings.",
        "In the Settings section, choose Show all, then List unwanted referrals.",
        "Under the conditions heading, choose a match type, type the domain, add another condition if needed, and choose Save."
      ),
      p(
        "Google adds that conditions are joined with OR logic, so a visit that matches any one of them is covered, and that the conditions are evaluated on every page that has the Google tag."
      ),
      h2("What the list will not undo"),
      p(
        "Google gives an example that matters here. A person arrives through a referral from a domain before you add it to the list, and that first session is credited to the domain. If the person later comes back directly, for example from a bookmark, the second session is credited to the same domain, because of the last non-direct click attribution model and the lookback window you chose."
      ),
      p(
        "So the list works going forward. Past visits keep the credit they already received, and some returning visitors will keep showing under the vendor's name for a while. Write down the date you made the change so that a later comparison of months makes sense."
      ),
      h2("Two cautions"),
      h3("Do not set the parameter by hand on every page"),
      p(
        "Google says that most site owners will not need to add ignore_referrer to individual pages or events, and warns against doing it on every page, because you may lose valuable information about your traffic sources. Use the list in the settings screen instead."
      ),
      h3("Keep personal details out of every list and link"),
      p(
        "A referral list holds domain names only. Never put a name, an email address, an appointment detail or a service a person asked about in a rule, a note or a link tag. If a vendor's link carries personal details in its address, ask the vendor to remove them. The same caution appears in our guide on [keeping names and email addresses out of page addresses](/guides/using-google-analytics-data-redaction-to-keep-email-addresses-and-names-out-of-page-addresses-on-a-counseling-practice-website)."
      ),
    ],
    faqs: [
      {
        q: "What is an unwanted referral in Google Analytics?",
        a: "It is traffic from a domain you do not want shown as a referral source, such as a payment, booking or portal service that visitors pass through and return from.",
      },
      {
        q: "How many domains can I list?",
        a: "Google says you can configure a maximum of 50 unwanted referrals per data stream.",
      },
      {
        q: "Does listing a domain fix visits already counted?",
        a: "No. Visits credited to that domain before you listed it keep the credit, and a later direct return can be credited the same way under the attribution rule.",
      },
      {
        q: "What access level do I need to change the list?",
        a: "Google says you must be an Editor or above on the Google Analytics account at the property level.",
      },
      {
        q: "Does this collect anything about patients?",
        a: "No. The list holds domain names only, and nothing about a person should ever be added to it.",
      },
    ],
    citations: [GA_REFERRALS, GA_SESSIONS],
    links: [
      { href: "/guides/reading-the-google-analytics-traffic-acquisition-report-to-see-how-visitors-reach-a-counseling-practice-website", label: "Reading The Traffic Acquisition Report", description: "Where referral rows appear." },
      { href: "/guides/excluding-staff-and-internal-traffic-from-google-analytics-4-on-a-medical-practice-website", label: "Excluding Staff Traffic", description: "Another way to keep the numbers honest." },
      { href: "/guides/utm-links-to-track-google-business-profile-and-directory-clicks-for-a-medical-practice", label: "UTM Links For Profile And Directory Clicks", description: "Tag links so the source is right." },
      LOC,
    ],
  },
];
