// -- Guides batch 66 - 2026-12-07 (page factory) --
// Guides from the Command Center queue (rows 2350, 2351, 2353 plus fresh rows for the Search Console regex filter,
// Google Analytics path exploration), built by the page factory to ~/Primara-Clients/PAGE-STANDARD.md. Primary care and
// counseling practice owner audience only. Sources fetched and read before writing (2026-12-07): Google Analytics Help
// (Change and compare date ranges in reports; Pages and screens report; Path exploration), Search Console Help
// (Performance report: Advanced filtering and comparison). Plain practical guidance, no legal advice, no clinical
// claims, no outcome promises, no patient details, no prices.

import type { Guide, GuideSection } from "@/lib/guides";

const h2 = (text: string): GuideSection => ({ type: "h2", text });
const h3 = (text: string): GuideSection => ({ type: "h3", text });
const p = (text: string): GuideSection => ({ type: "p", text });
const ul = (...items: string[]): GuideSection => ({ type: "ul", items });
const ol = (...items: string[]): GuideSection => ({ type: "ol", items });
const table = (headers: [string, string], ...rows: [string, string][]): GuideSection => ({ type: "table", headers, rows });

const GA_COMPARE = {
  publisher: "Google Analytics Help",
  label: "Change and compare date ranges in reports",
  href: "https://support.google.com/analytics/answer/13412290",
};
const GA_PAGES = {
  publisher: "Google Analytics Help",
  label: "[GA4] Pages and screens report",
  href: "https://support.google.com/analytics/answer/12926732",
};
const GA_PATH = {
  publisher: "Google Analytics Help",
  label: "[GA4] Path exploration",
  href: "https://support.google.com/analytics/answer/9317498",
};
const GSC_FILTER = {
  publisher: "Search Console Help",
  label: "Performance report (Search results): Advanced filtering and comparison",
  href: "https://support.google.com/webmasters/answer/17011165",
};

const LOC = { href: "/locations/medical-seo-west-palm-beach", label: "Medical SEO In West Palm Beach", description: "How we help practices get found." };

export const guidesPartForty29: Guide[] = [
  // ---------------------------------------------------------------- 2350
  {
    slug: "comparing-two-date-ranges-in-a-google-analytics-report-to-check-whether-a-page-change-helped-a-counseling-practice-website",
    keyword: "comparing two date ranges in a Google Analytics report to check whether a page change helped a counseling practice website",
    category: "How-to",
    title: "Compare Two Date Ranges in Google Analytics",
    metaTitle: "Compare Date Ranges in Google Analytics 4",
    metaDescription:
      "How a counseling practice compares the weeks before and after a page edit using the Compare option in Google Analytics 4 reports. Call (561) 291-2681.",
    answer:
      "Open any Google Analytics 4 report, click the date picker in the top right, choose a range, switch on Compare and pick the previous period. The report then shows both periods side by side, so a counseling practice can see whether visits to an edited page moved after the change.",
    author: "Gio LaRoche",
    publishDate: "2026-12-07T15:00:00Z",
    dateModified: "2026-12-07",
    readMinutes: 6,
    sections: [
      h2("Why one number on its own tells you little"),
      p(
        "A counseling practice edits a service page on a Tuesday. A month later someone asks whether it helped. A single total for the month cannot answer that, because the question is really about two stretches of time: the weeks before the edit and the weeks after. Google Analytics 4 has a built-in way to put those two stretches next to each other, and it takes less than a minute once you know where to click."
      ),
      h2("Where the comparison lives"),
      p(
        "Google's help page for changing and comparing date ranges places the date picker in the top right of a report. Opening it lets you choose a preset such as Last 7 days or Last 12 months, or draw a custom range on the calendar to the right. You confirm with Apply. The Compare option sits at the bottom left of the same picker."
      ),
      p(
        "Switching Compare on adds a second period. Google lists three comparison choices in its example: the previous period matched by day of week, the plain previous period, and the previous year. Each one produces a second set of numbers beside the first, so every row in the report shows the current range and the comparison range."
      ),
      h2("Which comparison to pick after a page edit"),
      table(
        ["Choice", "Best used when"],
        ["Previous period (match day of week)", "You edited a page and want the closest like-for-like weeks, because Monday lines up with Monday"],
        ["Previous period", "The ranges are whole weeks anyway, or you simply want the stretch directly before"],
        ["Previous year", "You want to see whether a busy or quiet season, not your edit, explains the movement"]
      ),
      p(
        "Google's page also notes that an older option, previous year matched by day of week, has been removed. If you need last year's figures, its advice is to use the Last calendar year preset instead."
      ),
      h3("A simple way to set the two ranges"),
      ol(
        "Write down the date the page was edited, and do not touch that page again while you measure.",
        "Wait until at least four full weeks have passed since the edit.",
        "Set the date picker to the four weeks after the edit and turn Compare on with the previous period matched by day of week.",
        "Open the report that fits the page, for example the landing pages report or the pages and screens report, and look at the row for that page."
      ),
      h2("Reading the result without over-reading it"),
      p(
        "A counseling practice website may see only a few dozen visits to one page in a month. Small numbers swing for reasons that have nothing to do with your edit, such as a holiday week or a staff member sharing a link. Treat a change of a handful of visits as noise, and look for a gap that repeats across the two or three measures that matter, such as views, engaged sessions and phone taps."
      ),
      p(
        "It also helps to change one thing at a time. If a title, a first paragraph and a button were all edited the same day, the comparison cannot say which one mattered. The same logic applies to search data, and the [Search Console version of a before and after title check](/guides/comparing-search-console-performance-before-and-after-a-page-title-change-at-a-medical-practice-website) shows how to keep the test clean there."
      ),
      h2("What the picker does and does not change"),
      ul(
        "Changing the date range updates the other reports to the same range, but other people who open Analytics do not see your change.",
        "On a line chart, a drop-down in the top right switches the view between day, week and month.",
        "The Realtime report has no date picker, because it only shows what is happening now.",
        "A specific date cannot be saved into a report through report customization, so write your ranges in your notes."
      ),
      p(
        "Keep the analysis to totals and trends. Analytics should never hold names, health details or anything that identifies a person, and the comparison needs none of that to work."
      ),
    ],
    faqs: [
      {
        q: "Where is the Compare option in Google Analytics 4?",
        a: "It is at the bottom left of the date picker in the top right of a report. Choose a range, switch Compare on, pick the comparison period and click Apply.",
      },
      {
        q: "Which comparison should a practice use after editing a page?",
        a: "The previous period matched by day of week is the closest like-for-like choice. Use previous year only to check for seasonal effects.",
      },
      {
        q: "How long should a practice wait before comparing?",
        a: "At least four full weeks after the edit, so a few unusual days do not decide the answer. Longer is better for a small website.",
      },
      {
        q: "Do other staff see the date range I choose?",
        a: "No. Google says changing the date range updates your other reports, but other users do not see the change.",
      },
      {
        q: "Can the comparison prove the edit caused the change?",
        a: "No. It shows what moved, not why. Keep the test to one edit and read the result as a hint, not proof.",
      },
    ],
    citations: [GA_COMPARE],
    links: [
      { href: "/guides/reading-the-google-analytics-landing-pages-report-to-see-which-pages-new-visitors-enter-on-at-a-counseling-practice", label: "Reading The Landing Pages Report", description: "See which pages visitors enter on." },
      { href: "/guides/comparing-search-console-performance-before-and-after-a-page-title-change-at-a-medical-practice-website", label: "Before And After A Title Change", description: "The Search Console version." },
      { href: "/guides/how-to-set-up-google-analytics-4-for-a-medical-practice", label: "How To Set Up Google Analytics 4", description: "Start with the basics." },
      LOC,
    ],
  },
  // ---------------------------------------------------------------- 2351
  {
    slug: "filtering-the-search-console-performance-report-to-one-folder-of-guides-on-a-primary-care-practice-website",
    keyword: "filtering the Search Console Performance report to one folder of guides on a primary care practice website",
    category: "How-to",
    title: "Filter Search Console to One Folder of Pages",
    metaTitle: "Filter Search Console to One Folder of Pages",
    metaDescription:
      "How a primary care practice limits the Search Console Performance report to one folder of pages with the URLs containing filter. Call (561) 291-2681.",
    answer:
      "In the Search Console Performance report, click Add filter, choose Page, pick URLs containing and type the folder, such as /guides/. The clicks, impressions and positions then cover only that folder. A primary care practice can read how its guides do apart from its service pages and home page.",
    author: "Gio LaRoche",
    publishDate: "2026-12-07T15:10:00Z",
    dateModified: "2026-12-07",
    readMinutes: 6,
    sections: [
      h2("Why look at one folder at a time"),
      p(
        "A primary care website usually has several kinds of pages living under different folders: service pages, a block of guides, provider biographies, and a handful of office pages. The Performance report in Search Console adds all of them together by default. That total hides the story, because the home page may earn most of the clicks while a folder of twenty guides quietly earns impressions that have not turned into visits yet."
      ),
      p(
        "Filtering to one folder answers a narrower question: how is this group of pages doing in Google? The answer helps decide where to spend the next hour of editing."
      ),
      h2("The filter that does it"),
      p(
        "Google's help page on advanced filtering explains that you add a filter with the Add filter button, or by clicking a table row. For URLs, the options include URLs containing and URLs not containing. You type one substring, and Google says the match is not case-sensitive but is otherwise exact, spaces included."
      ),
      p(
        "Because the match is a plain substring, a folder name with slashes on both sides, such as /guides/, catches every address under that folder and avoids pages that merely contain the word guides somewhere else."
      ),
      h3("Steps"),
      ol(
        "Open Search Console, choose the practice website property and open Performance, then Search results.",
        "Click Add filter and choose Page.",
        "Pick URLs containing and type the folder, with a slash on each side.",
        "Click Apply and set the date range to the last three months so there is enough data to read.",
        "Open the Pages tab to see each address in that folder with its clicks, impressions, click-through rate and position."
      ),
      h2("Using Not containing to see everything else"),
      p(
        "The same menu offers URLs not containing. Running the report once with the folder and once with the exclusion shows the folder against the rest of the site. Write the two sets of clicks and impressions in a small note, so next month's check has something to compare against."
      ),
      h2("Reading the numbers"),
      table(
        ["What you see", "A plain reading"],
        ["Many impressions, very few clicks", "The pages show in Google but the title and description may not earn the tap"],
        ["Few impressions on pages that are weeks old", "Google may not have settled on them yet, so give them time before editing"],
        ["Average position near the top of page two", "Pages worth a stronger answer paragraph and a few more internal links"]
      ),
      p(
        "The [Pages tab guide for finding pages that show in Google but earn few clicks](/guides/using-the-pages-tab-of-the-search-console-performance-report-to-find-practice-pages-that-show-in-google-but-earn-few-clicks) goes deeper on the second column, and the folder filter simply narrows which pages that tab lists."
      ),
      h2("A caution on totals"),
      p(
        "Google warns that filtering by query or URL can change report totals, because of data truncation and omitted anonymized queries. If the numbers for the folder look slightly different from what you add up by hand, that is the reason, and it is not a sign something is broken. Compare like with like each month rather than expecting the figures to match another tool."
      ),
      p(
        "Only one set of filters stays active at a time in your view, and Google says the search type and date filters are always present and cannot be removed. Check the strip of filters above the table before you copy any number, so you know exactly what you are reading."
      ),
    ],
    faqs: [
      {
        q: "How do I filter Search Console to one folder?",
        a: "Click Add filter, choose Page, pick URLs containing and type the folder with a slash on each side, then apply it.",
      },
      {
        q: "Is the URL filter case-sensitive?",
        a: "Google says the match is not case-sensitive, but it is otherwise exact, including any spaces you type.",
      },
      {
        q: "Can I exclude a folder instead?",
        a: "Yes. The URLs not containing option hides every page whose address includes your text, so you can see the rest of the site.",
      },
      {
        q: "Why do my filtered totals not match my own addition?",
        a: "Google says filtering can change totals because of data truncation and omitted anonymized queries. Compare month to month in the same tool.",
      },
      {
        q: "How long a date range should I use?",
        a: "Three months is the default view and usually enough for a small practice website to show a pattern.",
      },
    ],
    citations: [GSC_FILTER],
    links: [
      { href: "/guides/using-the-pages-tab-of-the-search-console-performance-report-to-find-practice-pages-that-show-in-google-but-earn-few-clicks", label: "Using The Pages Tab", description: "Find pages that earn few clicks." },
      { href: "/guides/how-to-read-google-search-console-for-a-medical-practice-website", label: "How To Read Google Search Console", description: "The basics, in plain words." },
      { href: "/guides/reading-the-top-search-console-queries-each-month-to-find-the-questions-new-clients-ask-a-counseling-practice", label: "Reading Top Queries Each Month", description: "Find the questions people ask." },
      LOC,
    ],
  },
  // ---------------------------------------------------------------- 2353
  {
    slug: "reading-the-google-analytics-pages-and-screens-report-to-find-the-pages-visitors-view-most-on-a-primary-care-practice-website",
    keyword: "reading the Google Analytics Pages and screens report to find the pages visitors view most on a primary care practice website",
    category: "How-to",
    title: "Read the Google Analytics Pages and Screens Report",
    metaTitle: "Google Analytics Pages and Screens Report",
    metaDescription:
      "How a primary care practice finds its most viewed pages in the Google Analytics 4 Pages and screens report and what each column means. Call (561) 291-2681.",
    answer:
      "In Google Analytics 4, open Reports, then Engagement, then Pages and screens. The table lists every page with its views, active users and average engagement time. A primary care practice can sort by views to see which pages visitors actually read, and filter by page path to check a single page.",
    author: "Gio LaRoche",
    publishDate: "2026-12-07T15:20:00Z",
    dateModified: "2026-12-07",
    readMinutes: 6,
    sections: [
      h2("The one report that lists every page"),
      p(
        "Most practice owners know their home page gets visits. Fewer know whether the page about new-patient visits is read more than the page about insurance, or whether a provider biography draws anyone at all. Google Analytics 4 has a report built to answer that, and it needs no setup beyond the tag already on the site."
      ),
      p(
        "Google's help page places it under Reports, then Engagement, then Pages and screens. If the report is missing, the page explains that it may have been removed or hidden from the default view, and that someone with Editor access or higher can add it back to the left navigation."
      ),
      h2("What each column means"),
      table(
        ["Column", "What Google says it counts"],
        ["Views", "Every page view, including repeat views of the same page"],
        ["Active users", "Distinct people who visited the site"],
        ["Views per active user", "The average number of views for each active user"],
        ["Average engagement time", "Total engagement time divided by active users"],
        ["Event count", "How many times events fired, filled in automatically"],
        ["Key events", "Counts of the events you marked as key events"]
      ),
      p(
        "The page also warns that revenue columns only count particular purchase events, which does not apply to a practice site. Ignore that column and keep the others."
      ),
      h2("Page path or page title"),
      p(
        "The report can show the page path, which is the part of the address after the domain, or the page title taken from the title tag. Google calls the path the stable identifier and says it is better for filtering, since titles can differ between versions of a page. On a practice site where titles are carefully written and unique, either works, but the path is the safer choice when you want to match a row to a specific URL."
      ),
      h3("To check a single page"),
      ol(
        "Click Add filter at the top of the report and keep Include selected.",
        "Choose Page path and screen class as the dimension.",
        "Pick the page, click OK and then Apply.",
        "Read the views and engagement time for that one row against the date range you set."
      ),
      h2("What to do with what you find"),
      ul(
        "Pages with many views and a short engagement time may need a clearer first paragraph, or a visible phone number sooner.",
        "Pages with few views but high engagement are worth linking to from busier pages.",
        "Pages with almost no views for months may be duplicates of another page, which the [guide on two pages for the same service](/guides/two-pages-for-the-same-service-keyword-cannibalization-on-a-medical-practice-website) helps untangle."
      ),
      p(
        "This report counts all page views, not only the first page someone lands on. Google says to use the landing page report when you want the entry page, and the [landing pages report guide for a counseling practice](/guides/reading-the-google-analytics-landing-pages-report-to-see-which-pages-new-visitors-enter-on-at-a-counseling-practice) explains how that one differs."
      ),
      p(
        "Finally, the report is a picture of the website, not of any person. Keep reading it as totals and trends, and never try to work out who a visitor was."
      ),
      h2("A five-minute monthly routine"),
      p(
        "Set the date range to the previous full month, sort by views and write down the top ten pages with their views and average engagement time. Next month, do the same and note which pages moved up or down. Keep the notes in one file so the pattern builds up without effort."
      ),
      p(
        "Pick one page from the list to improve each month. A sharper first paragraph or a visible phone number is often enough. Then use the comparison habit from your date picker to check the result after four weeks."
      ),
    ],
    faqs: [
      {
        q: "Where is the Pages and screens report?",
        a: "Under Reports, then Engagement, then Pages and screens. If it is missing, an Editor or higher can add it back to the left navigation.",
      },
      {
        q: "What is the difference between views and active users?",
        a: "Views count every page view, including repeats. Active users count distinct people, so one visitor reading three times adds three views and one user.",
      },
      {
        q: "Should I filter by page path or page title?",
        a: "Page path. Google describes it as the stable identifier, while titles can differ between versions of a page.",
      },
      {
        q: "Does this report show where visitors first landed?",
        a: "No. It counts all page views. Use the landing page report for the first page of a visit.",
      },
      {
        q: "What is a path exploration used for here?",
        a: "Google suggests it to see which pages visitors viewed just before or just after a chosen page.",
      },
    ],
    citations: [GA_PAGES],
    links: [
      { href: "/guides/reading-the-google-analytics-landing-pages-report-to-see-which-pages-new-visitors-enter-on-at-a-counseling-practice", label: "Reading The Landing Pages Report", description: "Where visits begin." },
      { href: "/guides/reading-engagement-time-and-scrolling-on-a-service-page-in-google-analytics-to-see-whether-visitors-read-it-at-a-counseling-practice", label: "Reading Engagement Time And Scrolling", description: "Do visitors read the page?" },
      { href: "/guides/how-to-set-up-google-analytics-4-for-a-medical-practice", label: "How To Set Up Google Analytics 4", description: "Start with the basics." },
      LOC,
    ],
  },
  // ---------------------------------------------------------------- new: regex
  {
    slug: "using-a-custom-regex-filter-in-search-console-to-find-the-question-searches-that-lead-to-a-primary-care-practice-website",
    keyword: "using a custom regex filter in Search Console to find the question searches that lead to a primary care practice website",
    category: "How-to",
    title: "Find Question Searches With a Search Console Regex Filter",
    metaTitle: "Search Console Regex Filter for Question Searches",
    metaDescription:
      "How a primary care practice uses a custom regex filter in Search Console to list the question-style searches that reach its site. Call (561) 291-2681.",
    answer:
      "In the Search Console Performance report, add a Query filter, choose Custom (regex) and enter a pattern such as (how|what|when|can|does). Google reads it as RE2, ignores case by default and shows only queries that match, so a primary care practice sees the questions people type before booking.",
    author: "Gio LaRoche",
    publishDate: "2026-12-07T15:30:00Z",
    dateModified: "2026-12-07",
    readMinutes: 6,
    sections: [
      h2("Why the questions are worth a separate look"),
      p(
        "People who type a full question, such as how long a first visit takes or what to bring, are often close to choosing a practice. The Performance report in Search Console lists thousands of short phrases, and the questions get buried among them. A custom filter can pull just those out in one pass, which gives a front desk team a ready list of what to answer on the website."
      ),
      h2("What a regex filter is"),
      p(
        "Regex is short for regular expression, a compact way of writing a pattern. Google's advanced filtering page lists Custom (regex) beside the simpler containing and not containing options. It matches or excludes several patterns at once, which the plain substring filter cannot do."
      ),
      p(
        "The page gives these rules for the pattern. Separate several values with a vertical bar and wrap the whole expression in parentheses, for example (value1|value2|value3). The syntax is RE2. Matching is partial by default, so a caret marks the start of the text and a dollar sign marks the end. Case is ignored unless you begin with (?-i)."
      ),
      h2("Patterns a practice can try"),
      table(
        ["Pattern", "What it finds"],
        ["^(how|what|when|where|why|can|does|do|is|are)", "Searches that begin with a question word"],
        ["(near me|nearby)", "Searches asking for something close by"],
        ["(accept|take|in network)", "Searches about whether insurance is taken"],
        ["(new patient|first visit|first appointment)", "Searches from people about to book"]
      ),
      p(
        "These are starting points, not promises of what you will find. Run each one, look at the list that comes back and adjust the words to the services your practice actually offers."
      ),
      h3("Steps"),
      ol(
        "Open Performance, then Search results, and click Add filter.",
        "Choose Query, then Custom (regex).",
        "Leave Matches regex selected, paste the pattern and click Apply.",
        "Set the date range to the last three months and sort the table by impressions."
      ),
      h2("Turning the list into pages"),
      p(
        "A question with many impressions and few clicks is a candidate for a short, direct answer near the top of a page. A question that no page answers at all is a candidate for a new guide. Group similar wording together so one page covers a family of questions rather than five thin pages, a point the [guide on two pages for the same service](/guides/two-pages-for-the-same-service-keyword-cannibalization-on-a-medical-practice-website) makes clearly."
      ),
      p(
        "The monthly habit described in [reading the top Search Console queries each month](/guides/reading-the-top-search-console-queries-each-month-to-find-the-questions-new-clients-ask-a-counseling-practice) pairs well with this filter, because the regex narrows the same list to the question wording."
      ),
      h2("If it does not work"),
      ul(
        "An error usually means a missing parenthesis or a stray character, so retype the pattern slowly.",
        "Choose Doesn't match regex to exclude a pattern, for example to hide your own practice name.",
        "Remember that Google omits some anonymized queries, so a short list is normal for a small site."
      ),
      h2("Keep your own list of patterns"),
      p(
        "Google's page does not describe saving a filter for later, so keep your own note of each pattern you use, what it finds and the date you last ran it. A short text file works well, and anyone covering for you can paste the patterns back in a minute."
      ),
      p(
        "Review the patterns each quarter. Add words your own patients use, remove patterns that return nothing useful and retire ones tied to a service the practice no longer offers."
      ),
    ],
    faqs: [
      {
        q: "What does Custom (regex) mean in Search Console?",
        a: "It is a filter that matches or excludes several text patterns at once, using RE2 syntax, instead of one plain substring.",
      },
      {
        q: "Is the regex filter case-sensitive?",
        a: "No, not by default. Google says to begin the pattern with (?-i) if you want case-sensitive matching.",
      },
      {
        q: "How do I list several words in one pattern?",
        a: "Separate them with a vertical bar and wrap the whole expression in parentheses, such as (how|what|when).",
      },
      {
        q: "How do I hide queries that match a pattern?",
        a: "Choose Doesn't match regex instead of the default Matches regex, then apply the filter.",
      },
      {
        q: "Will the filter show every question searcher?",
        a: "No. Google omits some anonymized queries, so the list is a sample of what people typed, not a full count.",
      },
    ],
    citations: [GSC_FILTER],
    links: [
      { href: "/guides/reading-the-top-search-console-queries-each-month-to-find-the-questions-new-clients-ask-a-counseling-practice", label: "Reading Top Queries Each Month", description: "Find the questions people ask." },
      { href: "/guides/how-to-read-google-search-console-for-a-medical-practice-website", label: "How To Read Google Search Console", description: "The basics, in plain words." },
      { href: "/guides/separating-branded-from-non-branded-queries-in-the-search-console-performance-report-for-a-primary-care-practice", label: "Branded Versus Non-Branded Queries", description: "Name searches and care searches." },
      LOC,
    ],
  },
  // ---------------------------------------------------------------- new: path exploration
  {
    slug: "using-a-google-analytics-path-exploration-to-see-which-pages-visitors-open-after-the-contact-page-of-a-counseling-practice",
    keyword: "using a Google Analytics path exploration to see which pages visitors open after the contact page of a counseling practice",
    category: "How-to",
    title: "Google Analytics Path Exploration for a Practice Website",
    metaTitle: "Google Analytics Path Exploration for Practices",
    metaDescription:
      "How a counseling practice builds a Google Analytics 4 path exploration to see which pages visitors open before and after the contact page. Call (561) 291-2681.",
    answer:
      "In Google Analytics 4, open Explore, choose the Path exploration template and set a starting point such as the contact page. The tree that appears lists the pages visitors opened next, so a counseling practice can see where people go after the contact page and where the trail ends.",
    author: "Gio LaRoche",
    publishDate: "2026-12-07T15:40:00Z",
    dateModified: "2026-12-11",
    readMinutes: 6,
    sections: [
      h2("Beyond page totals"),
      p(
        "A page report says how many people viewed the contact page. It does not say what they did before or after. A path exploration fills that gap by drawing the route visitors took as a tree, one column per step. For a counseling practice, the useful question is simple: after a visitor opens the contact page, where do they go, and where do they stop?"
      ),
      h2("Starting the exploration"),
      p(
        "Google's help article says you create a path exploration from the Explore section by choosing the Path exploration template, which opens with a sample you can adjust. A path exploration has either a starting point or an ending point, never both. A starting point reads forward from a page or event, and an ending point reads backward, which shows the routes that led to it."
      ),
      ol(
        "Open Explore from the left navigation and pick the Path exploration template.",
        "Use Start over to choose a new starting point, then change the node type to page path.",
        "Select the contact page as the starting point.",
        "Read the first column of steps, then click a node to open the next step."
      ),
      h2("How to read the tree"),
      table(
        ["Part of the tree", "What Google says"],
        ["Starting point", "The leftmost column, or the rightmost when you set an ending point"],
        ["Step", "Each column after the start, such as step plus one"],
        ["Node", "A data point in a step, with a count of users or events"],
        ["Gray node", "The end of a path, which cannot be expanded"]
      ),
      p(
        "By default the first step shows the top five next pages or events. A More option raises that to as many as twenty nodes in a step, and everything beyond that is grouped into an Others node. The default metric is event count, and you can switch to total users when you want unique people."
      ),
      h3("Two cautions from the help page"),
      ul(
        "A shared node can show fewer users than the branches feeding it add up to, because each person is counted once there.",
        "Paths use the first instance of the chosen value and can run across more than one session."
      ),
      h2("Questions a practice can answer"),
      p(
        "Set the page path as the node type and try an ending point on the page that confirms a form request. The tree then shows which pages people visited just before they asked for an appointment. If the biography page and the first-visit page keep appearing, those are the pages to keep sharp. The [funnel exploration for a primary care site](/guides/google-analytics-funnel-exploration-from-landing-page-to-form-request-for-a-primary-care-practice-website) measures completion between steps you choose, which a path exploration does not do."
      ),
      p(
        "Then flip it and start at the contact page. A trail that ends right there is expected for people who called or sent the form. A trail that goes back to the home page or to the insurance page may mean the contact page left a question unanswered, and a line about insurance or hours could help."
      ),
      h2("Keep it private"),
      p(
        "The exploration works on page paths and counts. It should never need names, birth dates or health details, and none should appear in page addresses. If you find any, the [data redaction guide](/guides/using-google-analytics-data-redaction-to-keep-email-addresses-and-names-out-of-page-addresses-on-a-counseling-practice-website) explains how to keep them out. When you want a table of pages by source rather than a tree of routes, [a free-form exploration of pages and sources](/guides/building-a-free-form-exploration-in-google-analytics-to-compare-pages-and-sources-for-a-primary-care-practice-website) is the next exploration to try."
      ),
    ],
    faqs: [
      {
        q: "What is a path exploration in Google Analytics 4?",
        a: "A tree that shows the sequence of pages or events visitors went through, starting from or ending at a point you choose.",
      },
      {
        q: "Can I set a starting and an ending point together?",
        a: "No. Google says a path exploration has one or the other, not both.",
      },
      {
        q: "How many next steps does it show?",
        a: "The first step shows the top five by default. The More option raises it to up to twenty nodes, with the rest grouped as Others.",
      },
      {
        q: "How is it different from a funnel exploration?",
        a: "A path shows the routes people took. A funnel measures how many complete the steps you define in order.",
      },
      {
        q: "Does it work on a very small website?",
        a: "It runs, but few visits give thin trees. Use a longer date range and read the shape of the paths, not exact counts.",
      },
    ],
    citations: [GA_PATH],
    links: [
      { href: "/guides/google-analytics-funnel-exploration-from-landing-page-to-form-request-for-a-primary-care-practice-website", label: "Funnel Exploration From Landing Page To Form", description: "Measure steps in order." },
      { href: "/guides/reading-the-google-analytics-events-report-to-see-which-actions-visitors-take-on-a-primary-care-practice-website", label: "Reading The Events Report", description: "Which actions visitors take." },
      { href: "/guides/setting-up-ga4-key-events-for-phone-calls-and-form-requests-on-a-counseling-practice-website", label: "Setting Up GA4 Key Events", description: "Track calls and forms." },
      LOC,
    ],
  },
];
