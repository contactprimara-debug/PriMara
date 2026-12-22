// -- Guides batch 69 - 2026-12-08 (page factory) --
// Search Console guides for a primary care or counseling practice owner (rows 2378 with 2386 merged in, 2379, 2380,
// 2388, 2389), built to ~/Primara-Clients/PAGE-STANDARD.md. Sources fetched and read before writing (2026-12-08):
// Google Search Console Help "Performance report (Search results): Overview and basic setup" (answer 7576553),
// "Performance report (Search results): Advanced filtering and comparison" (answer 17011165) and "What are
// impressions, position, and clicks?" (answer 7042828). Plain practical guidance, no clinical claims, no outcome
// promises, no patient details, no prices.

import type { Guide, GuideSection } from "@/lib/guides";

const h2 = (text: string): GuideSection => ({ type: "h2", text });
const h3 = (text: string): GuideSection => ({ type: "h3", text });
const p = (text: string): GuideSection => ({ type: "p", text });
const ul = (...items: string[]): GuideSection => ({ type: "ul", items });
const ol = (...items: string[]): GuideSection => ({ type: "ol", items });
const table = (headers: [string, string], ...rows: [string, string][]): GuideSection => ({ type: "table", headers, rows });

const GSC_PERF = {
  publisher: "Google Search Console Help",
  label: "Performance report (Search results): Overview and basic setup",
  href: "https://support.google.com/webmasters/answer/7576553",
};
const GSC_COMPARE = {
  publisher: "Google Search Console Help",
  label: "Performance report (Search results): Advanced filtering and comparison",
  href: "https://support.google.com/webmasters/answer/17011165",
};
const GSC_COUNTED = {
  publisher: "Google Search Console Help",
  label: "What are impressions, position, and clicks?",
  href: "https://support.google.com/webmasters/answer/7042828",
};

const LOC = { href: "/locations/medical-seo-west-palm-beach", label: "Medical SEO In West Palm Beach", description: "How we help practices get found." };

export const guidesPartForty32: Guide[] = [
  // ---------------------------------------------------------------- 2378 (2386 merged)
  {
    slug: "choosing-the-hourly-daily-weekly-or-monthly-view-in-the-search-console-performance-chart-for-a-primary-care-practice-website",
    keyword: "choosing the weekly or monthly view in the Search Console Performance chart to smooth day-of-week swings for a primary care practice website",
    category: "How-to",
    title: "Weekly or Monthly View in the Search Console Chart",
    metaTitle: "Weekly or Monthly View in Search Console Charts",
    metaDescription:
      "Pick the right time view in the Search Console Performance chart so weekend dips do not look like a problem. Plain steps. Call (561) 291-2681.",
    answer:
      "The Performance chart in Search Console has four time views. Daily shows spikes, weekly and monthly smooth out weekend and holiday dips, and hourly appears only inside the 24-hour range. A practice owner reading a trend should switch to weekly or monthly, and keep daily and hourly for checking one specific change.",
    author: "Gio LaRoche",
    publishDate: "2026-12-08T14:10:00Z",
    dateModified: "2026-12-08",
    readMinutes: 6,
    sections: [
      h2("Why the same chart can look worrying one day and fine the next"),
      p(
        "Open the Search Console Performance report on a Tuesday and the clicks line may look healthy. Open it after a long weekend and the same line seems to have fallen off a cliff. Nothing about the practice changed. The chart was simply drawing one point per day, and people search for a doctor or a counselor at different rates on different days."
      ),
      p(
        "Google's own help page describes the cause: daily fluctuations such as those from weekends or holidays. It also describes the fix, which is a control above the chart that changes how many days each point stands for. Learning that one control saves an office manager from raising an alarm about a dip that is only the calendar."
      ),
      h2("The four time views and what each one is for"),
      table(
        ["View", "What Google says about it"],
        ["Hourly", "Used for the most recent data, and available only in the 24-hour view"],
        ["Daily", "Used to detect issues or traffic spikes, and not available in the 24-hour view"],
        ["Weekly", "Smooths out daily fluctuations to show longer-term trends, not available in the 24-hour view"],
        ["Monthly", "Same smoothing over a longer span, not available in the 24-hour view"]
      ),
      p(
        "Notice what is missing from that list: there is no view that suits every question. Hourly and daily are for noticing, while weekly and monthly are for judging. A practice that uses only one of them will either chase noise or miss a real problem."
      ),
      h2("How to switch the view"),
      ol(
        "Open Search Console and choose Performance, then Search results.",
        "Pick a date range of three months or longer so weekly and monthly points have enough days to form a line.",
        "Find the time granularity drop-down above the chart.",
        "Choose Weekly for a three-month range, or Monthly for sixteen months.",
        "Turn on Clicks and Impressions, then read the shape of the line rather than any single point."
      ),
      p(
        "If the drop-down does not offer weekly or monthly, check the date filter first. The help page says those two views are not available in the 24-hour range, so selecting a longer range brings them back."
      ),
      h2("Which view answers which question"),
      table(
        ["Question the practice is asking", "View to use"],
        ["Is overall search traffic going up or down this quarter?", "Weekly, three-month range"],
        ["Did the year as a whole improve?", "Monthly, sixteen-month range"],
        ["Did something break on Monday?", "Daily, last seven days"],
        ["Was this morning's page edit seen yet?", "Hourly, inside the 24-hour view"]
      ),
      h2("Reading the 24-hour view without fooling yourself"),
      p(
        "In the 24-hour view each point stands for an hour. Google notes that this view includes preliminary data, which means it is still being collected and might change in the next few hours. The newest stretch is drawn as a dotted line for that reason."
      ),
      p(
        "That has a practical meaning for a practice. If you edit a service page at lunch and look at the hourly chart at two in the afternoon, a flat dotted line proves nothing. Check again the next day, and treat anything in the dotted stretch as a first look. The [URL Inspection walkthrough](/guides/checking-a-newly-published-page-with-the-search-console-url-inspection-tool-at-a-medical-practice) is the better tool for asking whether Google has fetched a new page."
      ),
      h3("Two limits to remember"),
      ul(
        "A page that Google has not yet shown to anyone has nothing to chart, however you set the view.",
        "Hourly data cannot be exported as a weekly summary, so switch views before you take a screenshot for a report."
      ),
      h2("A simple monthly habit"),
      p(
        "Once a month, set the range to three months and the view to weekly, then write down whether clicks and impressions rose, fell or stayed level. Save the note next to the [monthly spreadsheet export](/guides/exporting-search-console-performance-data-to-a-spreadsheet-each-month-for-a-primary-care-practice-website) so the numbers and the reading stay together."
      ),
      p(
        "When a number does drop, drop down to the daily view for that window before drawing a conclusion. A fall that begins on one exact day usually has an exact cause, such as a page change or a site outage, while a slow slide across weeks points elsewhere."
      ),
    ],
    faqs: [
      {
        q: "Which time view should a practice owner use most?",
        a: "Weekly. It smooths out weekend and holiday dips, which Google lists as the cause of daily swings, so the line shows real direction. Use daily only to find the exact day something changed.",
      },
      {
        q: "Why is the hourly option missing?",
        a: "Hourly appears only when the date filter is set to the 24-hour view. Google states that hourly is available only there, and that daily, weekly and monthly are not available in that view.",
      },
      {
        q: "What does the dotted line at the end of the chart mean?",
        a: "It marks preliminary data. The newest numbers are still being collected and might change in the next few hours, so do not judge an edit from them.",
      },
      {
        q: "Can I check this morning's page edit in the 24-hour view?",
        a: "You can look, but a quiet chart proves nothing yet because the data is preliminary and a page needs impressions before it shows. Check again the next day and use URL Inspection to see whether Google fetched the page.",
      },
      {
        q: "Does changing the view change the numbers?",
        a: "It changes how points are grouped, not what is measured. Clicks and impressions are the same data summed over longer spans, which is why a weekly line looks calmer than a daily one.",
      },
    ],
    citations: [GSC_PERF],
    links: [
      { href: "/guides/how-to-read-google-search-console-for-a-medical-practice-website", label: "Reading Search Console", description: "The whole report in plain words." },
      { href: "/guides/comparing-search-console-performance-before-and-after-a-page-title-change-at-a-medical-practice-website", label: "Before And After A Title Change", description: "Measure one edit." },
      { href: "/guides/reading-search-console-insights-for-a-medical-practice-website-as-a-plain-monthly-summary", label: "Search Console Insights", description: "A gentler monthly view." },
      LOC,
    ],
  },
  // ---------------------------------------------------------------- 2379
  {
    slug: "what-the-search-type-filter-in-search-console-means-and-which-type-a-counseling-practice-should-read",
    keyword: "what the Search type filter in Search Console means and which type a counseling practice should read",
    category: "How-to",
    title: "The Search Console Search Type Filter Explained",
    metaTitle: "Search Console Search Type Filter Explained",
    metaDescription:
      "Web, image, video and news: what each Search type in Search Console counts and which one a counseling practice should read. Call (561) 291-2681.",
    answer:
      "The Search type filter in the Search Console Performance report splits data into web text, web multimodal, image, video and news searches. A counseling practice almost always cares about Web: text-based, because that is where people typing a question see its pages. The other types are worth a glance only when something unusual appears.",
    author: "Gio LaRoche",
    publishDate: "2026-12-08T14:40:00Z",
    dateModified: "2026-12-08",
    readMinutes: 6,
    sections: [
      h2("A filter you cannot remove"),
      p(
        "Every Performance report in Search Console carries a Search type filter at the top, next to the date filter. Google's help page says you cannot remove either one. That means every number a practice has ever read from this report was already filtered to one search type, whether anyone noticed or not."
      ),
      p(
        "Most of the time the default is the one you want. Still, an owner who sees a sudden jump in impressions deserves to know which kind of search produced it, because a spike from image results means something very different from a spike in people typing questions."
      ),
      h2("The five search types"),
      table(
        ["Search type", "What Google says it includes"],
        ["Web: text-based", "Traffic from text queries entered into the standard Google search bar"],
        ["Web: multimodal", "Searches made with images, such as Google Lens, Circle to Search, uploaded images and Chrome image search"],
        ["Image", "Results shown in the Google Images tab"],
        ["Video", "Results shown in the Google Videos tab"],
        ["News", "Results shown in the News tab and the news search results view"]
      ),
      h2("Which one a counseling or primary care practice should read"),
      p(
        "For nearly every practice, the working answer is Web: text-based. People looking for a counselor, a family doctor or an answer to a scheduling question type it into the search bar, and the practice's service pages, guides and office pages are what answer them. If a page of yours is going to earn a call, this is where the click starts."
      ),
      ul(
        "Read Web: text-based for clicks, impressions and position on your service, office and guide pages.",
        "Glance at Image if the practice has a team photo page or office photos that could be found on their own.",
        "Glance at Video only if the practice has published a welcome video that Google shows in its own tab.",
        "Ignore News unless the practice has been written about by a news site, which is rare."
      ),
      h3("What multimodal means for a practice"),
      p(
        "Multimodal covers searches that start with a picture, such as pointing a phone camera at something. A practice rarely gains traffic this way. It is listed so you know the data exists, and so that a stray number there does not confuse you into thinking the report is wrong."
      ),
      h2("How to change the search type"),
      ol(
        "Open Performance, then Search results.",
        "Click the Search type filter at the top of the report.",
        "Choose one of the five types and apply it.",
        "Check that the filter label now shows the type you chose before you copy any number."
      ),
      p(
        "Google also lets you compare two search types side by side. The [guide on comparing two pages in the Performance report](/guides/comparing-two-pages-side-by-side-in-the-search-console-performance-report-with-compare-and-the-difference-column-at-a-primary-care-practice) shows the same Compare control used for pages, and it works the same way for web against image."
      ),
      h2("Checking a number before you report it"),
      p(
        "A common slip is pasting a number into a monthly update without noticing that someone left the filter on Image the week before. The total looks lower, the owner worries, and the cause is a dropdown. Make it a habit to read the filter row aloud, as in: web text, last three months, all countries."
      ),
      p(
        "If a vendor sends you a screenshot, the filter row is the first place to look. A screenshot that hides it cannot be compared with next month's, which defeats the purpose of keeping a record. The [guide on sharing a Performance view by link](/guides/sharing-a-search-console-performance-report-view-with-a-practice-owner-by-link-without-giving-account-access) keeps the filters attached to the view."
      ),
      h2("What not to conclude"),
      p(
        "A drop in one search type does not mean the practice lost visibility overall. Total search traffic is made up of all the types you choose to include, and a practice's web text searches usually dwarf the rest. Always compare like with like: web text this month against web text last month."
      ),
    ],
    faqs: [
      {
        q: "What is the Search type filter in Search Console?",
        a: "It limits the Performance report to one kind of Google search: web text, web multimodal, image, video or news. Google says the filter and the date filter are always present and cannot be removed.",
      },
      {
        q: "Which search type should a counseling practice read?",
        a: "Web: text-based, which covers text queries typed into the standard Google search bar. That is where people looking for a counselor see the practice's pages and where most clicks begin.",
      },
      {
        q: "What does Web: multimodal include?",
        a: "Searches that start with an image, such as Google Lens, Circle to Search on Android, uploaded images and Chrome image search. Most practices see very little there.",
      },
      {
        q: "Why did my totals fall when nothing changed?",
        a: "Check the filter row. If the Search type was switched to Image, Video or News, the report shows only that slice. Set it back to Web: text-based and compare again.",
      },
      {
        q: "Can I look at two search types at once?",
        a: "Yes. The Compare option in the filter lets you evaluate two search types side by side, and the table then shows a Difference column for each row.",
      },
    ],
    citations: [GSC_PERF, GSC_COMPARE],
    links: [
      { href: "/guides/how-to-read-google-search-console-for-a-medical-practice-website", label: "Reading Search Console", description: "The report in plain words." },
      { href: "/guides/reading-the-top-search-console-queries-each-month-to-find-the-questions-new-clients-ask-a-counseling-practice", label: "Top Search Console Queries", description: "What people typed." },
      { href: "/guides/separating-branded-from-non-branded-queries-in-the-search-console-performance-report-for-a-primary-care-practice", label: "Branded And Non-Branded Queries", description: "Another useful filter." },
      LOC,
    ],
  },
  // ---------------------------------------------------------------- 2380
  {
    slug: "comparing-two-pages-side-by-side-in-the-search-console-performance-report-with-compare-and-the-difference-column-at-a-primary-care-practice",
    keyword: "comparing two pages side by side in the Search Console Performance report with Compare and the Difference column at a primary care practice",
    category: "How-to",
    title: "Compare Two Pages in the Search Console Report",
    metaTitle: "Compare Two Pages in Search Console",
    metaDescription:
      "Use Compare and the Difference column in Search Console to see how two practice pages perform side by side. Plain steps. Call (561) 291-2681.",
    answer:
      "In Search Console, open the Performance report, add a page filter, choose Compare and enter two URLs. The table then shows a Difference column for each row. A primary care practice can use it to set a service page beside a similar one, but Google warns that comparing by page can change how CTR, impressions and clicks are calculated.",
    author: "Gio LaRoche",
    publishDate: "2026-12-08T15:10:00Z",
    dateModified: "2026-12-08",
    readMinutes: 6,
    sections: [
      h2("When two pages deserve a side-by-side look"),
      p(
        "A primary care practice often ends up with two pages that cover nearby ground, such as a page about new patient visits and another about the annual wellness visit. The owner wonders which one Google prefers and whether the weaker one is worth rewriting. Reading each page's numbers separately and comparing them by memory is slow and easy to get wrong."
      ),
      p(
        "Search Console has a built-in way to do this. The Performance report can compare two values in one grouping dimension, and pages are one of the dimensions it supports. The result is one table with the numbers for both pages and a column that subtracts one from the other."
      ),
      h2("Setting up the comparison"),
      ol(
        "Open Performance, then Search results, and set the date range you care about.",
        "Click New in the filter row, or edit an existing filter.",
        "Choose Page, then choose Compare in the filter properties box.",
        "Enter the full address of the first page and the full address of the second.",
        "Click Apply and read the table."
      ),
      p(
        "When two values are compared, Google says the results table displays a Difference column. For each row it shows how the two sides differ, so you do not have to subtract anything yourself."
      ),
      h2("What to compare, and what not to"),
      table(
        ["Worth comparing", "Not worth comparing"],
        ["Two pages that answer a similar patient question", "A home page against a single guide, which serve different jobs"],
        ["A page before and after a rewrite, using date ranges instead", "A brand-new page against a page that has existed for a year"],
        ["Two office pages with similar hours and services", "Pages whose topics have nothing in common"]
      ),
      p(
        "A fair comparison needs two pages that Google had a similar chance to show. A page published last week will always look weaker than one published last year, and that difference tells you about age, not quality."
      ),
      h2("A warning Google puts in plain sight"),
      p(
        "The help page notes that when you compare by page or by search appearance, the metric calculation for CTR, impressions and clicks might change. In other words, the numbers in a comparison may not match the numbers you see for the same page in the normal report."
      ),
      p(
        "The practical lesson is to treat a comparison as a way to see which side is stronger and by roughly how much, not as a source of exact figures for a report. If you need a figure for a monthly summary, take it from the normal single-page view, and use the comparison only to decide where to spend effort."
      ),
      h3("One comparison at a time"),
      p(
        "Keep the screen simple. Compare two pages, read the Difference column, write down what you learned, then clear the filter before starting another comparison. Stacking several comparisons makes the table hard to read and easy to misread."
      ),
      h2("What to do with the result"),
      ul(
        "If one page has more impressions but far fewer clicks, read its title and description against the other; the [pages tab guide](/guides/using-the-pages-tab-of-the-search-console-performance-report-to-find-practice-pages-that-show-in-google-but-earn-few-clicks) explains that pattern.",
        "If both pages show for the same questions, decide which one should own the topic, and link the other to it with a sentence a visitor would find useful.",
        "If one page is clearly stronger, borrow its plain structure for the weaker one, instead of copying its words."
      ),
      p(
        "Changing the weaker page counts as an experiment, so record the date and judge it later with a before-and-after view, as in the guide on [comparing performance before and after a title change](/guides/comparing-search-console-performance-before-and-after-a-page-title-change-at-a-medical-practice-website). Give it several weeks before deciding."
      ),
    ],
    faqs: [
      {
        q: "How do I compare two pages in Search Console?",
        a: "In the Performance report, add or edit a Page filter, choose Compare, enter both addresses and apply. Google says the table then shows a Difference column that compares the values in each row.",
      },
      {
        q: "What does the Difference column show?",
        a: "It shows how the two compared values differ in each row of the results table, so you can see at a glance which page has more clicks or impressions without doing the subtraction.",
      },
      {
        q: "Are the numbers in a comparison exact?",
        a: "Treat them as a guide. Google notes that when you compare by page, the metric calculation for CTR, impressions and clicks might change, so use the normal view for exact figures.",
      },
      {
        q: "Can I compare more than two pages?",
        a: "Compare is built for two values at a time. To look at several pages, filter by a folder or use the pages tab, then compare pairs one after another.",
      },
      {
        q: "Which two pages should a practice compare first?",
        a: "Two pages that answer similar patient questions and have existed for a similar length of time, such as two service pages. Avoid pairing a new page with an old one.",
      },
    ],
    citations: [GSC_COMPARE],
    links: [
      { href: "/guides/using-the-pages-tab-of-the-search-console-performance-report-to-find-practice-pages-that-show-in-google-but-earn-few-clicks", label: "The Pages Tab", description: "Pages that show but earn few clicks." },
      { href: "/guides/filtering-the-search-console-performance-report-to-one-folder-of-guides-on-a-primary-care-practice-website", label: "Filtering To One Folder", description: "Look at a group of pages." },
      { href: "/guides/using-a-custom-regex-filter-in-search-console-to-find-the-question-searches-that-lead-to-a-primary-care-practice-website", label: "Regex Filter For Questions", description: "Find question searches." },
      LOC,
    ],
  },
  // ---------------------------------------------------------------- 2388
  {
    slug: "what-an-impression-a-click-and-an-average-position-mean-in-the-search-console-performance-report-for-a-primary-care-practice-website",
    keyword: "what an impression, a click and an average position mean in the Search Console Performance report for a primary care practice website",
    category: "How-to",
    title: "Impressions, Clicks and Position in Search Console",
    metaTitle: "Impressions, Clicks and Position Explained",
    metaDescription:
      "What Search Console counts as an impression, a click and an average position, explained in plain words for a practice owner. Call (561) 291-2681.",
    answer:
      "An impression means someone saw a link to your page in Google, a click means someone left Google for it, and average position is where your link sat on the results page, with 1 at the top. Google calculates position from the topmost result and averages it, so it rarely matches one search you try yourself.",
    author: "Gio LaRoche",
    publishDate: "2026-12-08T15:40:00Z",
    dateModified: "2026-12-08",
    readMinutes: 7,
    sections: [
      h2("Three numbers that sit at the top of every report"),
      p(
        "Open the Performance report and you meet the same four figures every time: clicks, impressions, click-through rate and average position. Practice owners tend to read them as plain counts, and then wonder why the report says the page sits at position 5 when they search and find it at position 8. Google's explanation is specific, and it is worth knowing. The same report is where [medical practice SEO](/services/seo) work shows up over the months."
      ),
      h2("What counts as an impression"),
      p(
        "Google defines an impression as a user seeing, or potentially seeing, a link to your site. In general, an impression is counted whenever an item appears in the current page of results, whether or not the person scrolled far enough to see it, as long as nobody had to click for more results."
      ),
      ul(
        "Scrolling away and back during one search does not count as another impression.",
        "Inside a carousel or an expandable section such as an FAQ result, the item typically must be scrolled into view or expanded to count.",
        "If one result element holds several links, grouping by page counts one impression per page."
      ),
      p(
        "The practical meaning is that an impression is a chance, not a visit. Google itself says to aim for meaningful impressions from people who will find the page useful, instead of simply more of them."
      ),
      h2("What counts as a click"),
      p(
        "For most result types, a click is any click that sends a person to a page outside Google Search. A click on a link that keeps the person inside Google does not count. If someone clicks your result, comes back and clicks the same link again, that is still one click."
      ),
      p(
        "That is why Search Console clicks and the visits in your analytics rarely match exactly. They measure different moments, one on the results page and the other on your website, and a person who closes the page quickly may appear in only one of them."
      ),
      h2("What average position means"),
      table(
        ["Fact from Google", "What it means for a practice"],
        ["Position 1 is the topmost spot, 2 is the next, and so on", "A smaller number is better placement"],
        ["The value is the topmost position your site held for each query", "If two of your pages show for one search, the higher one is used"],
        ["It is averaged across all the queries where you appeared", "One number hides many different searches"],
        ["A link must get an impression to have a position", "A dash means nobody saw your link for that query"],
        ["Ads do not occupy a search position", "Paid listings above your page do not change the number"]
      ),
      h3("Why your own search shows a different number"),
      p(
        "Google answers this directly. The position in the report is an average over all searches, while your own search is influenced by your search history, your location and other variables. Searching for your practice from the front desk will not reproduce the number, and trying to is a poor use of an afternoon."
      ),
      h2("Reading them together"),
      p(
        "A page with many impressions, a good position and few clicks usually has a title or description that does not match what people wanted. A page with few impressions and a poor position usually needs better coverage of the topic first. Neither reading is certain, but each tells you where to look."
      ),
      p(
        "Watch the movement over weeks instead of the absolute value. Google recommends monitoring change in position over time, particularly sudden changes, because one position number can mean different things on different results pages. For the calmer views, see the [guide to choosing weekly or monthly charts](/guides/choosing-the-hourly-daily-weekly-or-monthly-view-in-the-search-console-performance-chart-for-a-primary-care-practice-website)."
      ),
      h2("A short checklist for the monthly look"),
      ol(
        "Set the search type to web text and the range to three months.",
        "Note total clicks and impressions, and write them in your own words.",
        "Open the pages tab and pick one page with many impressions and few clicks.",
        "Read its title and description as a patient would, and rewrite one of them if it is unclear."
      ),
      p(
        "Then leave it alone for a few weeks. The [guide to the pages tab](/guides/using-the-pages-tab-of-the-search-console-performance-report-to-find-practice-pages-that-show-in-google-but-earn-few-clicks) shows how to pick the page, and the [guide to before-and-after comparisons](/guides/comparing-search-console-performance-before-and-after-a-page-title-change-at-a-medical-practice-website) shows how to judge the change."
      ),
    ],
    faqs: [
      {
        q: "What is an impression in Search Console?",
        a: "It means a user saw, or potentially saw, a link to your site in Search. Google counts it when the item appears in the current page of results, whether or not it was scrolled into view, unless a click was needed to reveal it.",
      },
      {
        q: "What counts as a click?",
        a: "A click that sends the person to a page outside Google Search. Clicking the same result twice in one search counts as one click, and clicks that stay inside Google, such as query refinements, do not count.",
      },
      {
        q: "How is average position worked out?",
        a: "Google takes the topmost position your site held for each query, then averages those values across all queries. Position 1 is the top of the page, and ads do not occupy a position.",
      },
      {
        q: "Why does the report say 5 when I find my page at 8?",
        a: "The report shows an average over all searches. Your own search is shaped by your search history, location and other variables, so one search will rarely match the average.",
      },
      {
        q: "Why do my clicks differ from analytics visits?",
        a: "They count different moments. Search Console counts the click on the results page, while analytics counts activity on your website, so the two will not match exactly.",
      },
    ],
    citations: [GSC_COUNTED, GSC_PERF],
    links: [
      { href: "/guides/how-to-read-google-search-console-for-a-medical-practice-website", label: "Reading Search Console", description: "The whole report in plain words." },
      { href: "/guides/reading-the-top-search-console-queries-each-month-to-find-the-questions-new-clients-ask-a-counseling-practice", label: "Top Search Console Queries", description: "What people typed." },
      { href: "/guides/reading-the-search-console-performance-report-by-device-to-compare-phone-and-desktop-clicks-for-a-medical-practice-website", label: "Phone And Desktop Clicks", description: "Compare devices." },
      LOC,
    ],
  },
  // ---------------------------------------------------------------- 2389
  {
    slug: "how-search-console-counts-links-in-ai-overviews-and-ai-mode-as-impressions-clicks-and-position-for-a-counseling-practice-website",
    keyword: "how Search Console counts links in AI Overviews and AI Mode as impressions, clicks and position for a counseling practice website",
    category: "How-to",
    title: "How Search Console Counts AI Overview Links",
    metaTitle: "AI Overview Clicks and Position in Search Console",
    metaDescription:
      "How Search Console counts clicks, impressions and position for links in AI Overviews and AI Mode, for a counseling practice. Call (561) 291-2681.",
    answer:
      "Google says a click on an external link in an AI Overview or AI Mode counts as a normal click, standard impression rules apply, and an AI Overview takes one position shared by all its links. So a counseling practice cited there is counted inside its ordinary Search Console totals, not in a separate report.",
    author: "Gio LaRoche",
    publishDate: "2026-12-08T16:10:00Z",
    dateModified: "2026-12-11",
    readMinutes: 7,
    sections: [
      h2("The question owners now ask"),
      p(
        "A counseling practice owner hears that Google shows AI-written overviews above the usual results and wonders whether the practice appears there and whether Search Console can tell. The honest answer from Google's own documentation is narrower than the marketing around it, and it is helpful because it tells you exactly what the report can and cannot show."
      ),
      h2("What Google's help page says, one item at a time"),
      table(
        ["Result type", "How Search Console records it"],
        ["AI Overviews: click", "Clicking a link to an external page in the overview counts as a click"],
        ["AI Overviews: impression", "Standard impression rules apply"],
        ["AI Overviews: position", "The overview occupies a single position, and every link in it is assigned that same position"],
        ["AI Mode: click", "Clicking a link to an external page in AI Mode counts as a click"],
        ["AI Mode: impression", "Standard impression rules apply"],
        ["AI Mode: position", "Follows the same methodology as a Google Search results page"]
      ),
      p(
        "Two other lines in that page matter. A follow-up question in AI Mode is treated as a new query, with its own impressions, position and clicks. And Search Console does not include data from experiments in Search Labs, because those are still in development."
      ),
      h2("What this means for a practice"),
      ul(
        "There is no separate AI report. A link in an AI Overview is counted inside the same clicks and impressions you already see.",
        "If a page of yours is cited in an overview, every link in that overview shares one position, so a position number tells you where the block sat, not how prominent your link was within it.",
        "You cannot filter the report to see only AI appearances, so you cannot say how many of your clicks came from one."
      ),
      p(
        "That last point is worth saying plainly to anyone who sells AI visibility as a measurable line item. Search Console does not break it out. A practice should be cautious with any claim of a precise AI click count and should ask the vendor which tool produced the number."
      ),
      h2("What actually helps a page be cited"),
      p(
        "Google's guidance on AI features points back to ordinary search quality: a page that is indexed, readable, honest and useful. There is no special tag a counseling practice needs to add. The sensible work is the work you would do anyway, which is a clear answer in the first paragraph, accurate details such as hours and location, and a real source for any number you quote."
      ),
      h3("Check the basics instead"),
      ol(
        "Confirm the page is indexed with the [URL Inspection tool](/guides/checking-a-newly-published-page-with-the-search-console-url-inspection-tool-at-a-medical-practice).",
        "Put the direct answer to the page's question in the opening paragraph.",
        "Keep the practice name, address and phone identical everywhere they appear.",
        "Re-read the page for anything a patient could mistake for a promise of results."
      ),
      h2("How to watch for movement without overreading it"),
      p(
        "Look at the Performance report monthly and note whether impressions on your question-style pages rise. The [guide to regex filters for question searches](/guides/using-a-custom-regex-filter-in-search-console-to-find-the-question-searches-that-lead-to-a-primary-care-practice-website) shows how to isolate the searches phrased as questions, which is where answer blocks are most likely to appear."
      ),
      p(
        "Treat any rise as a reason to look closer, not as proof of a cause. Several things move impressions at once, and Google's page offers no way to separate them. If you want a second view, the [guide on the Traffic acquisition report](/guides/reading-the-google-analytics-traffic-acquisition-report-to-see-how-visitors-reach-a-counseling-practice-website) shows what happens after the click."
      ),
      h2("What to tell the practice team"),
      p(
        "Keep it short and true: Google counts AI links in the same totals as every other result, there is no AI-only number in Search Console, and the work that earns citations is the same work that earns ordinary rankings. That sentence will survive the next wave of claims better than any figure. A practice that wants to limit how much of a page is quoted can read about [max-snippet, nosnippet and data-nosnippet](/guides/using-data-nosnippet-or-nosnippet-so-a-practice-controls-what-google-shows-from-a-page-without-hiding-content-from-visitors), which Google says also apply to AI features."
      ),
    ],
    faqs: [
      {
        q: "Does a click in an AI Overview count in Search Console?",
        a: "Yes. Google states that clicking a link to an external page in an AI Overview counts as a click, and standard impression rules apply. It sits inside your ordinary clicks, not in a separate report.",
      },
      {
        q: "What position does an AI Overview link get?",
        a: "An AI Overview occupies a single position in the results, and all links in it are assigned that same position, so the number says where the block sat, not where your link sat within it.",
      },
      {
        q: "Can I filter Search Console to AI appearances only?",
        a: "Google's help page describes no such filter. AI Overview and AI Mode links are counted inside normal totals, so a practice cannot isolate them in this report.",
      },
      {
        q: "How is AI Mode different from AI Overviews?",
        a: "AI Mode is a more interactive response. Position follows the same method as a Google results page, and a follow-up question inside it is counted as a new query with its own data.",
      },
      {
        q: "Should a counseling practice add special markup for AI answers?",
        a: "Google describes no special markup for AI features. The dependable steps are an indexed page, a direct answer near the top, accurate practice details and honest, sourced claims.",
      },
    ],
    citations: [GSC_COUNTED],
    links: [
      { href: "/guides/how-to-read-google-search-console-for-a-medical-practice-website", label: "Reading Search Console", description: "The report in plain words." },
      { href: "/guides/using-a-custom-regex-filter-in-search-console-to-find-the-question-searches-that-lead-to-a-primary-care-practice-website", label: "Regex Filter For Questions", description: "Find question searches." },
      { href: "/guides/reading-search-console-insights-for-a-medical-practice-website-as-a-plain-monthly-summary", label: "Search Console Insights", description: "A gentler monthly view." },
      LOC,
    ],
  },
];
