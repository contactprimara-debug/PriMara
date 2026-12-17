// -- Guides batch 79 - 2026-12-11 (page factory) --
// Five guides planned and built 2026-12-11 for a counseling or primary care practice owner. Sources fetched and
// read on 2026-12-11: Google Analytics Help "Activate Google signals" (answer/9445345) and "Cohort exploration"
// (answer/9670133); Google Search Central "Provide a site name to Google Search"; 45 CFR 164.508 (authorizations)
// and 164.530(c) (safeguards), Cornell LII. Plain practical guidance, no legal advice, no clinical claims, no
// outcome promises, no patient details, no prices.

import type { Guide, GuideSection } from "@/lib/guides";

const h2 = (text: string): GuideSection => ({ type: "h2", text });
const h3 = (text: string): GuideSection => ({ type: "h3", text });
const p = (text: string): GuideSection => ({ type: "p", text });
const ul = (...items: string[]): GuideSection => ({ type: "ul", items });
const ol = (...items: string[]): GuideSection => ({ type: "ol", items });
const table = (headers: [string, string], ...rows: [string, string][]): GuideSection => ({ type: "table", headers, rows });

const cfr = (n: string, title: string) => ({
  publisher: "Legal Information Institute, Cornell Law School",
  label: `45 CFR ${n}, ${title}`,
  href: `https://www.law.cornell.edu/cfr/text/45/${n}`,
});
const CFR_508 = cfr("164.508", "Uses and disclosures for which an authorization is required");
const CFR_530 = cfr("164.530", "Administrative requirements");

const GA_SIGNALS = {
  publisher: "Google Analytics Help",
  label: "Activate Google signals for Google Analytics properties",
  href: "https://support.google.com/analytics/answer/9445345",
};
const GA_COHORT = {
  publisher: "Google Analytics Help",
  label: "[GA4] Cohort exploration",
  href: "https://support.google.com/analytics/answer/9670133",
};
const SC_SITENAME = {
  publisher: "Google Search Central",
  label: "Provide a site name to Google Search",
  href: "https://developers.google.com/search/docs/appearance/site-names",
};

const LOC = { href: "/locations/medical-seo-west-palm-beach", label: "Medical SEO In West Palm Beach", description: "How we help practices get found." };
const g = (slug: string, label: string, description: string) => ({ href: `/guides/${slug}`, label, description });

export const guidesPartForty42: Guide[] = [
  // ---------------------------------------------------------------- Google signals
  {
    slug: "google-signals-in-google-analytics-what-the-setting-does-and-how-a-counseling-practice-decides-whether-to-turn-it-on",
    keyword: "google signals in google analytics what the setting does and how a counseling practice decides whether to turn it on",
    category: "How-to",
    title: "Google Signals in Google Analytics for a Counseling Practice",
    metaTitle: "Google Signals in Google Analytics: Turn It On?",
    metaDescription:
      "What the Google signals setting does in Google Analytics and how a counseling practice decides whether to turn it on. Call (561) 291-2681.",
    answer:
      "Google signals adds data from signed-in Google users who have turned on Ads Personalization, which can enrich reports with demographics and interests. An Editor can switch it on under Admin, Data collection. A practice should decide deliberately, write the choice down, and ask its privacy lead first.",
    author: "Gio LaRoche",
    publishDate: "2026-12-11T16:00:00Z",
    dateModified: "2026-12-11",
    readMinutes: 7,
    sections: [
      h2("A switch most practices never decided on"),
      p(
        "Google Analytics has a setting called Google signals. Someone sets it up once, usually the person who built the site, and it stays that way for years. Nobody at the practice can say whether it is on or why. For a counseling or primary care practice, that is a choice worth making on purpose."
      ),
      p(
        "This page describes what Google says the setting does. It is not legal advice and it does not tell a practice what to choose. The decision belongs to the practice owner and the person who handles privacy."
      ),
      h2("What Google says it does"),
      p(
        "Google Analytics Help says Google signals govern the handling of data that Google may have collected about Google users, and that opting in may enhance demographics and interests reporting. The enrichment applies to people who have turned on Ads Personalization and are signed into their Google accounts."
      ),
      p(
        "With the setting on, Google can build a fuller view of how those users move across browsers and devices. Google's example is someone who browses on a phone and returns on a laptop. The cross-platform reports include only aggregated data, and Google states that no data for individual users is exposed."
      ),
      h3("How long the data lasts"),
      p(
        "By default, Google signed-in data expires after 26 months. If the Analytics data retention setting is shorter, the signed-in data follows the shorter period. That ties this setting to the retention choice the practice already made."
      ),
      h2("Where the switch is"),
      ol(
        "Sign in to Google Analytics and open Admin.",
        "Under Data collection and modification, choose Data collection.",
        "Find Enable Google signals data collection and read the text beside it.",
        "Note whether the switch is on or off, and write it down with the date."
      ),
      p(
        "You must be an Editor or above on the account at the property level to activate it. If you turn it on, data is collected in all regions unless you choose regions one by one, and turning a region off stops new collection while keeping the history under your retention settings."
      ),
      h2("Two settings that are easy to mix up"),
      table(
        ["Setting", "What it controls"],
        ["Google signals data collection", "Whether data from signed-in users with Ads Personalization is added to reports."],
        ["Property-level ads personalization", "Whether Analytics data may be used for ads personalization, by country or region, whether or not signals are on."]
      ),
      p(
        "Google says the ads personalization setting applies regardless of whether Google signals is enabled. A practice that turns signals off has not necessarily changed the other setting, so check both."
      ),
      h2("How a practice can decide"),
      p(
        "A small counseling practice with no ads gains little from demographic and interest reports. A practice that cares most about showing a quiet, private website to visitors may prefer fewer data features. A practice that runs ads and wants those reports has a reason to look closer."
      ),
      ul(
        "Ask what question the extra reports would answer, and whether a simpler report already answers it.",
        "Ask the privacy lead or counsel whether the practice's privacy notice and website wording match the choice.",
        "Note that demographic reports can be hidden when a group is too small to protect anonymity.",
        "Decide who may change the switch, and name that role in the analytics access list."
      ),
      h3("Keep health details out of analytics either way"),
      p(
        "Turning signals off does not make it safe to send health details to analytics. Page paths, event names and form fields should never carry a condition, a service or a client name. The practice can read totals without any of it."
      ),
      h2("Write the decision down"),
      p(
        "Record the state of the switch, the date, who decided and the reason in one or two lines in the marketing change log. If the practice changes the setting later, add a second line, so a change in a report can be traced to the change."
      ),
      p(
        "Review the entry once a year with the retention setting and the access list. These three settings together describe what the practice's analytics can and cannot see."
      ),
      h2("A short note for staff"),
      p(
        "Staff who answer questions about the website should be able to say, in one sentence, what the practice decided. For example, the practice has chosen not to use the extra demographic reports and keeps this setting off. Put that sentence in the staff guide next to the sentence about cookies."
      ),
      p(
        "If a vendor or agency offers to switch the setting for you, ask them to write down the date, the reason and the person who approved it before they change anything."
      ),
    ],
    faqs: [
      {
        q: "Who can turn Google signals on?",
        a: "Google Analytics Help says you must be an Editor or above on the account at the property level.",
      },
      {
        q: "Does it expose individual visitors in reports?",
        a: "Google states that the cross-platform reports include only aggregated data and that no data for individual users is ever exposed.",
      },
      {
        q: "How long is signed-in data kept?",
        a: "By default 26 months, or the shorter period if the data retention setting is shorter.",
      },
      {
        q: "Is ads personalization the same setting?",
        a: "No. Google says the property-level ads personalization setting applies regardless of whether Google signals is enabled.",
      },
      {
        q: "Should a practice leave it on or off?",
        a: "That is the practice's decision, made with its privacy lead. This page explains the setting and does not recommend one answer.",
      },
    ],
    citations: [GA_SIGNALS],
    links: [
      g("google-analytics-4-data-retention-setting-explained-for-a-counseling-practice-website-and-what-changes-in-reports", "The Data Retention Setting Explained", "How long reports keep data."),
      g("which-cookies-google-analytics-sets-on-a-practice-website-and-a-plain-sentence-staff-can-use-when-a-client-asks", "Which Cookies Google Analytics Sets", "A plain sentence for staff."),
      g("hipaa-safe-tracking-for-a-medical-website", "HIPAA-Safe Tracking For A Medical Website", "Keeping tracking free of health details."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- cohort exploration
  {
    slug: "reading-a-google-analytics-cohort-exploration-to-see-whether-first-time-visitors-to-a-counseling-practice-website-come-back",
    keyword: "reading a google analytics cohort exploration to see whether first-time visitors to a counseling practice website come back",
    category: "How-to",
    title: "Cohort Exploration in Google Analytics for a Practice Site",
    metaTitle: "Cohort Exploration in Google Analytics",
    metaDescription:
      "How to read a Google Analytics cohort exploration to see whether first-time visitors to a counseling practice site come back. Call (561) 291-2681.",
    answer:
      "A cohort exploration groups visitors by a shared starting point, such as the week of their first visit, then shows how many return in later weeks. Set the inclusion criterion, the return criterion and the granularity, then read each row as one group. It reports counts, never individuals.",
    author: "Gio LaRoche",
    publishDate: "2026-12-11T16:00:00Z",
    dateModified: "2026-12-11",
    readMinutes: 8,
    sections: [
      h2("The question a cohort answers"),
      p(
        "Someone reads about a practice one week, thinks it over and returns two weeks later to send a form request. The standard reports count visits, so that single person shows up as two separate sessions. A cohort exploration answers a different question: of the people who first arrived in a given week, how many came back afterward?"
      ),
      p(
        "Google Analytics Help defines a cohort as a group of users who share a common characteristic identified by a dimension, such as everyone with the same acquisition date. The exploration then follows the group over time."
      ),
      h2("Set it up"),
      ol(
        "In Explore, on the right of Start a new exploration, open Template Gallery.",
        "Choose the Cohort exploration template.",
        "Pick the inclusion criterion, which is the condition that puts a user into a cohort.",
        "Pick the return criterion, which is the later condition that keeps them counted.",
        "Choose a granularity of daily, weekly or monthly, then a calculation type and a metric."
      ),
      p(
        "Check the property selector first, because the link opens whichever property you last used."
      ),
      h2("Inclusion and return criteria"),
      table(
        ["Choice", "What Google describes"],
        ["First touch (acquisition date)", "The first time the user visited, as measured by this property."],
        ["Any event", "The first event for the user within the date range."],
        ["Any conversion", "The first conversion event within the date range."],
        ["Others", "A specific event the user triggered."]
      ),
      p(
        "For a counseling practice, a simple setup is first touch as the inclusion criterion and any event as the return criterion. That reads as of everyone who first visited in a week, how many came back later."
      ),
      h3("A second setup for form requests"),
      p(
        "To see how long a request takes after a first visit, use first touch for inclusion and your form-request event as the return criterion. The table then shows how many people from each starting week sent a request in that week and in later weeks."
      ),
      h2("Granularity and the three calculation types"),
      p(
        "Weekly granularity runs Sunday to Saturday, not a rolling seven days. Daily runs midnight to midnight in the property time zone, and monthly runs from the start to the end of the month. The return granularity matches the cohort granularity."
      ),
      ul(
        "Standard counts users who met the return criterion in that single period, whatever they did in the others.",
        "Rolling counts users who met it in that period and every earlier one.",
        "Cumulative counts users who met it in any period up to that one."
      ),
      p(
        "Standard is the easiest to read first. Move to cumulative when you want to see how the share of returners builds over several weeks."
      ),
      h2("Reading one row"),
      p(
        "Each row is one cohort, and each column is a later period. If the first-week cohort has a number in the second column, that many of the same people met the return criterion in the following week. Compare rows from different starting weeks to see whether anything changed after an edit to the site."
      ),
      p(
        "Google adds that users are assigned to every cohort for which they meet the inclusion criterion, so with some inclusion choices one person appears in several rows."
      ),
      h3("What the numbers rest on"),
      p(
        "Cohorts are based on device data only. User-ID is not considered, so a person who visits from a phone and a laptop may count as two. Treat the table as a pattern across groups, not a count of real people."
      ),
      h2("Limits to remember"),
      p(
        "Google lists limits that matter for a small site. The exploration shows a maximum of 60 cohorts, and with a breakdown it shows the top 15 values of that dimension. Demographic dimensions are subject to thresholding when a group is too small to protect anonymity."
      ),
      p(
        "A practice with modest traffic will see small numbers, and small numbers jump around. Read the pattern over several weeks, not one cell, and do not draw a conclusion from a single row."
      ),
      h2("Keep it to totals"),
      p(
        "A cohort table is a reporting view. Do not use it to try to identify a visitor, and keep health details out of event names and page paths. Save a note of the setup in the marketing change log, so next month's reading uses the same settings."
      ),
      h2("A simple monthly habit"),
      p(
        "Open the saved cohort exploration on the first week of each month and note two numbers: the size of the newest full cohort and the share that returned in the following week. Write both in the marketing change log."
      ),
      p(
        "After a site edit, such as a clearer contact page, compare cohorts from before and after. A change that holds over several weeks is worth more attention than one that appears once."
      ),
      p(
        "If the table is empty, check the date range and that the property has data for the weeks chosen."
      ),
    ],
    faqs: [
      {
        q: "What is a cohort in Google Analytics?",
        a: "A group of users who share a common characteristic identified by a dimension, such as the same acquisition date.",
      },
      {
        q: "Where is the cohort template?",
        a: "In Explore, open Template Gallery beside Start a new exploration and select Cohort exploration.",
      },
      {
        q: "What does weekly granularity mean?",
        a: "Weeks run from Sunday to Saturday inclusive, not as a rolling seven days.",
      },
      {
        q: "Does a cohort use User-ID?",
        a: "No. Google says cohorts are based on the user's device data only, so User-ID is not considered.",
      },
      {
        q: "How many cohorts can it show?",
        a: "A maximum of 60, and with a breakdown the top 15 values of the chosen dimension.",
      },
    ],
    citations: [GA_COHORT],
    links: [
      g("total-users-active-users-new-users-and-returning-users-in-google-analytics-for-a-primary-care-practice-website", "Total, Active, New And Returning Users", "What each user count means."),
      g("google-analytics-funnel-exploration-from-landing-page-to-form-request-for-a-primary-care-practice-website", "A Funnel Exploration To The Form Request", "Another exploration template."),
      g("setting-up-ga4-key-events-for-phone-calls-and-form-requests-on-a-counseling-practice-website", "Setting Up Key Events For Calls And Forms", "Counting requests."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- site names
  {
    slug: "website-structured-data-for-a-site-name-so-google-shows-a-counseling-practice-by-its-short-name-in-search-results",
    keyword: "website structured data for a site name so google shows a counseling practice by its short name in search results",
    category: "How-to",
    title: "Site Name Markup So Google Shows Your Practice Name",
    metaTitle: "Site Name Markup for a Practice Website",
    metaDescription:
      "Add WebSite structured data so Google can show a practice by its short name in search results. Rules, steps and checks. Call (561) 291-2681.",
    answer:
      "Google builds the site name shown above a result from your home page and references to it on the web. To state a preference, add WebSite structured data to the home page with a name, the home page URL and optionally an alternateName. Google may still choose another name, so keep every mention consistent.",
    author: "Gio LaRoche",
    publishDate: "2026-12-11T16:00:00Z",
    dateModified: "2026-12-11",
    readMinutes: 7,
    sections: [
      h2("What the site name is"),
      p(
        "Above the blue title of a Google result there is a small line with the name of the website. Google Search Central calls it the site name and says it is different from the per-page title link: title links belong to each page, while the site name belongs to the whole site."
      ),
      p(
        "For a practice, the aim is that people searching for a provider see a short, recognizable name rather than a long legal name or a bare domain."
      ),
      h2("How Google chooses it"),
      p(
        "Google says its site name system is completely automated. It uses content from the home page and references to the site elsewhere on the web. You can state a preference by adding WebSite structured data to the home page. The system also looks at og:site_name, the title element, headings and other text on the home page."
      ),
      p(
        "Google adds that WebSite structured data is the most important signal if you want to state a preference, but it cannot manually change a name that was selected automatically."
      ),
      h2("Choose a name that works"),
      ul(
        "Pick a concise, commonly recognized name, such as the name patients already use for you.",
        "Avoid a generic name that describes a service rather than a brand, because Google says it is unlikely to be chosen.",
        "Use the same name consistently across the home page, the title and the headings.",
        "Add an alternate name for an acronym or a shorter form that people also use."
      ),
      p(
        "A legal entity name such as a practice followed by a company suffix is rarely what clients say aloud. If clients say the short name, the short name is the one to use."
      ),
      h3("Use the same name in markup and on the page"),
      p(
        "Google says the name in structured data should match how you refer to the site in the other places it considers on the home page. If the markup says one thing and the title says another, the system has to guess."
      ),
      h2("The markup itself"),
      p(
        "Add a WebSite object to the home page in JSON-LD, RDFa or microdata. The required properties are name, which is the site name, and url, which is the canonical home page. alternateName is recommended where a short form exists, and you can list more than one, most preferred first."
      ),
      table(
        ["Property", "What goes in it"],
        ["name", "The site name, written the way clients say it."],
        ["url", "The canonical home page of the domain, including the trailing slash."],
        ["alternateName", "An acronym or shorter name, optional, listed in order of preference."]
      ),
      p(
        "If the home page already has WebSite markup, put the site name properties in that same node instead of adding a second block."
      ),
      h2("Technical rules that trip people up"),
      ul(
        "Google supports one name per site, by domain or subdomain, and not at the subdirectory level.",
        "The markup must be on the home page, meaning the root of the domain.",
        "The home page must be crawlable, so do not block it in robots.txt.",
        "If the http and https versions, or the www and non-www versions, both serve the home page, use the same markup on every copy."
      ),
      h2("Test it and wait"),
      p(
        "Validate the markup with a schema testing tool such as the Schema Markup Validator. Google says site names are not supported in the Rich Results Test, so a pass there does not apply. Use the URL Inspection tool in Search Console to see how Google reads the home page, and request a recrawl after a change."
      ),
      p(
        "Allow time. Google says crawling and processing can take anywhere from a few days to a few weeks, and internal pages can lag behind the home page."
      ),
      h3("If your preferred name does not show"),
      ol(
        "Confirm the name in the markup is the one you prefer and that the markup has no errors.",
        "Confirm the title and headings on the home page use the same name.",
        "Confirm redirects work and Googlebot can reach the final page.",
        "Add an alternateName, which Google says its system strongly considers when it is less sure of the first choice.",
        "Provide the domain name as a backup option in the alternate names."
      ),
      p(
        "Write the date of the change and the final name in the marketing change log, then search for the practice by name a few weeks later and note what appears."
      ),
      h2("A plain way to choose between two names"),
      p(
        "Ask three people who know the practice what they call it when they tell a friend. If two of the three use the same short name, that is the name for the markup. The longer legal or formal name can go in the alternate names or stay in the footer."
      ),
      p(
        "Check the name against the Google Business Profile and the insurance directories. A different spelling in each place is one of the reasons an automated system hesitates, so make them match before you blame the markup."
      ),
    ],
    faqs: [
      {
        q: "Is the site name the same as the page title?",
        a: "No. Google says title links are specific to each page, while the site name is for the entire site.",
      },
      {
        q: "Where does the markup go?",
        a: "On the home page of the domain or subdomain. It does not need to be on every page.",
      },
      {
        q: "Can I set a site name for a subfolder?",
        a: "No. Google does not support site names at the subdirectory level.",
      },
      {
        q: "Will Google always use my name?",
        a: "No. Google tries to use the preferred name but may pick another or show the domain. An alternateName gives it options.",
      },
      {
        q: "Can the Rich Results Test check it?",
        a: "No. Google says site names are not supported there. Use a schema validator and the URL Inspection tool.",
      },
    ],
    citations: [SC_SITENAME],
    links: [
      g("what-patients-see-when-they-search-your-practice-name-a-brand-search-audit", "A Brand Search Audit", "What clients see for your name."),
      g("practice-name-abbreviations-and-legal-name-consistency-across-insurance-directories-and-google-for-a-counseling-practice", "Practice Name Abbreviations And Consistency", "Keeping one name everywhere."),
      g("how-to-test-and-validate-structured-data-on-a-medical-practice-website", "Testing And Validating Structured Data", "Checking markup."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- authorization checklist
  {
    slug: "a-checklist-the-front-desk-uses-to-confirm-a-signed-release-form-has-every-required-part-before-records-go-to-another-office-at-a-counseling-practice",
    keyword: "a checklist the front desk uses to confirm a signed release form has every required part before records go to another office at a counseling practice",
    category: "Checklist",
    title: "Checklist for a Signed Release Form at a Counseling Practice",
    metaTitle: "Release Form Checklist for the Front Desk",
    metaDescription:
      "A front desk checklist to confirm a signed release form has every required part before records go to another office. Call (561) 291-2681.",
    answer:
      "Under 45 CFR 164.508, a valid authorization needs six core elements and three required statements, and it is not valid if it is incomplete, expired, revoked or known to be false. A one-page checklist lets the desk check each part before records leave the office.",
    author: "Gio LaRoche",
    publishDate: "2026-12-11T16:00:00Z",
    dateModified: "2026-12-11",
    readMinutes: 8,
    sections: [
      h2("Why check before sending"),
      p(
        "A client signs a release so records can go to another office, such as a new doctor or a school. The form then lands on the front desk. Sending records on a form that is missing a part is the kind of mistake that is hard to undo, so a short checklist at the point of release is worth the minute it takes. For packets that go to the same office every week, [a one-page standard protocol for routine disclosures](/guides/a-one-page-standard-protocol-for-routine-disclosures-to-the-same-lab-or-specialist-a-primary-care-practice-sends-the-same-items-to-each-week) lists what is normally sent and who checks it. Before anything is shared, the office also confirms who is signing in to its own systems, as [a one-page note on how the office confirms who is signing in](/guides/a-one-page-note-on-how-the-office-confirms-the-person-signing-in-to-a-shared-system-is-who-they-claim-to-be-at-a-primary-care-practice) describes."
      ),
      p(
        "This page restates the checklist idea from 45 CFR 164.508 in plain words. It is not legal advice. Staff who are unsure whether a form is valid should hand it to the privacy lead before anything is sent."
      ),
      h2("The six core elements"),
      p(
        "Paragraph (c)(1) says a valid authorization must contain at least the following. The desk can tick each one."
      ),
      ol(
        "A description of the information to be used or disclosed, specific and meaningful.",
        "The name or other identification of the person or class of persons authorized to make the disclosure.",
        "The name or other identification of the person or class of persons to whom the practice may make it.",
        "A description of each purpose, where the words at the request of the individual are enough when the client starts the request.",
        "An expiration date or an expiration event related to the client or the purpose.",
        "The client's signature and date, with a description of authority if a personal representative signed."
      ),
      h2("The required statements"),
      p(
        "Paragraph (c)(2) adds statements that must put the client on notice. The checklist should confirm that the form carries each of them in some wording."
      ),
      ul(
        "The right to revoke the authorization in writing, and how, or a reference to the practice's notice where that is explained.",
        "Whether treatment, payment or eligibility may be conditioned on signing, or what happens if the client refuses to sign.",
        "That information disclosed under the authorization may be redisclosed by the recipient and may no longer be protected."
      ),
      p(
        "The form must also be written in plain language, and the practice must give the client a copy of the signed authorization when the practice is the one seeking it."
      ),
      h2("Defects that make a form invalid"),
      p(
        "Paragraph (b)(2) lists defects. A form is not valid if any of these is true, and the desk should stop and ask the privacy lead."
      ),
      table(
        ["Defect", "What the desk looks for"],
        ["Expiration passed", "The date has gone by, or the expiration event is known to have happened."],
        ["Not filled out completely", "A required element is blank."],
        ["Known to be revoked", "A written revocation is on file."],
        ["Combined improperly", "The authorization has been combined with another document in a way the rule does not allow."],
        ["Known to be false", "The practice knows that material information in it is untrue."]
      ),
      h3("A note on mental health records"),
      p(
        "The same section treats psychotherapy notes separately and limits how a release for them may be combined with other forms. A counseling practice should send any request that mentions those notes straight to the privacy lead instead of handling it at the desk."
      ),
      h2("Build the checklist form"),
      p(
        "Make the checklist one page with a row for each item above and a box to tick. Add a header with the date, the client's initials only, the office the records are going to and the desk member's role. Nothing on it needs a diagnosis or a reason for care."
      ),
      p(
        "Put a final line at the bottom that reads Reviewed by, with the title of the reviewer and the date. A form with an unticked box goes to that reviewer, not back to the client with a vague message."
      ),
      h2("What the desk says to the client"),
      p(
        "If a part is missing, call the client and say what is needed in plain words. For example, the form does not yet say where to send the records, so could you add the office name? Avoid reading out details of the record on the phone."
      ),
      p(
        "Revocation works the same way. The rule says a client may revoke in writing at any time, except to the extent the practice has already acted on the form, so route any revocation to the reviewer the same day it arrives."
      ),
      h3("Keep the signed copy"),
      p(
        "The practice must document and retain a signed authorization. File the checklist with the form, and review three of them each quarter to see which part is missed most often."
      ),
      h2("When the form comes from the other office"),
      p(
        "Often the other office sends its own form. The checklist works the same way. Tick the same boxes, and if the form is missing the expiration or the statement about revoking, ask the sending office to fix it rather than adding the words yourself."
      ),
      p(
        "Never fill in a blank on a client's behalf. A missing element goes back to the client or the sending office to complete and sign again, with the date."
      ),
    ],
    faqs: [
      {
        q: "How many core elements does a valid authorization need?",
        a: "Paragraph (c)(1) of 45 CFR 164.508 lists six: the information, who may disclose, who may receive, the purpose, an expiration and a signature with date.",
      },
      {
        q: "Does the client get a copy?",
        a: "Yes, if the practice seeks the authorization, it must give the client a copy of the signed form.",
      },
      {
        q: "Can a client cancel the release?",
        a: "Yes, in writing at any time, except to the extent the practice has already acted on it.",
      },
      {
        q: "Can the front desk decide a doubtful form is fine?",
        a: "No. Doubtful forms go to the privacy lead, who may involve the practice's attorney.",
      },
      {
        q: "Is this legal advice?",
        a: "No. It is a plain summary of the rule to help build a desk checklist. Ask your own counsel about a specific form.",
      },
    ],
    citations: [CFR_508],
    links: [
      g("asking-on-a-records-request-form-for-an-electronic-copy-and-for-a-copy-to-be-sent-to-a-person-the-client-names-at-a-counseling-practice", "Records Request Form With A Named Recipient", "Sending a copy to a named person."),
      g("medical-records-request-page-for-a-practice-how-patients-ask-for-their-records", "A Medical Records Request Page", "How clients ask for records."),
      g("a-one-page-form-for-naming-a-personal-representative-who-may-act-for-an-adult-client-at-a-counseling-practice-without-legal-advice", "Naming A Personal Representative", "Who may act for an adult client."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- closing-time safeguards walk-through
  {
    slug: "a-closing-time-walk-through-checklist-for-a-primary-care-front-desk-so-screens-papers-and-fax-trays-are-safeguarded-each-evening",
    keyword: "a closing-time walk-through checklist for a primary care front desk so screens, papers and fax trays are safeguarded each evening",
    category: "Checklist",
    title: "Closing-Time Walk-Through Checklist for a Front Desk",
    metaTitle: "Closing-Time Privacy Walk-Through Checklist",
    metaDescription:
      "A closing-time checklist for a primary care front desk covering screens, papers, printers and fax trays each evening. Call (561) 291-2681.",
    answer:
      "Under 45 CFR 164.530(c), a practice needs administrative, technical and physical safeguards and must reasonably limit incidental disclosures. A closing-time walk-through turns that into a short evening routine: screens locked, papers put away, trays emptied, and a sign-off with the date.",
    author: "Gio LaRoche",
    publishDate: "2026-12-11T16:00:00Z",
    dateModified: "2026-12-11",
    readMinutes: 7,
    sections: [
      h2("What the rule asks for"),
      p(
        "Section 164.530(c) of the privacy rule says a covered practice must have in place appropriate administrative, technical and physical safeguards to protect the privacy of protected health information. It must reasonably safeguard that information from intentional or unintentional uses or disclosures that break the rule. The same safeguard thinking covers what the counter computer is used for during the day, which [a one-page note naming what each front desk computer may be used for](/guides/a-one-page-note-naming-what-each-front-desk-computer-may-be-used-for-and-what-it-may-not-at-a-primary-care-practice) spells out in two short lists."
      ),
      p(
        "Paragraph (c)(2)(ii) goes further. It says the practice must reasonably safeguard the information to limit incidental uses or disclosures that happen alongside an otherwise permitted one. In an office, that last sentence is mostly about what can be seen or overheard at the desk. The same safeguard thinking applies to doors, and [a one-page record of who holds keys, door codes and badges](/guides/a-one-page-record-of-who-holds-keys-door-codes-and-badges-at-a-counseling-practice-so-physical-safeguards-stay-current) shows who could have been in the office when the walk-through finds something out. A visitor sheet left on the counter belongs in the locked drawer too, and [a visitor sign-in sheet record](/guides/a-one-page-record-of-when-the-visitor-sign-in-sheet-was-replaced-and-where-old-sheets-are-kept-at-a-primary-care-practice) shows how to log where each old sheet went. The evening walk-through also confirms that each computer is where the office says it is, which [a one-page record of where each office computer sits, who may use it and what keeps others away](/guides/a-one-page-record-of-where-each-office-computer-sits-who-may-use-it-and-what-keeps-others-away-at-a-counseling-practice) lets the person closing check against a list."
      ),
      h2("Why the end of the day"),
      p(
        "Mornings are busy and middays are interrupted. The end of the day is the one moment when a person can slow down and look at the desk as a stranger would. A cleaner, a delivery driver or a late visitor can see what the staff stopped noticing."
      ),
      p(
        "A written walk-through also helps new staff. It answers what to do when the last client leaves without making someone guess."
      ),
      h2("The walk-through list"),
      p(
        "Keep the list to one page and one pass around the front area. The aim is a routine that takes a short time and gets done every day."
      ),
      h3("Screens and computers"),
      ul(
        "Lock or sign out of every workstation, including the one at the check-in desk.",
        "Close the schedule so no names show on an idle monitor.",
        "Turn any monitor that faces the waiting room away, or confirm a privacy filter is in place."
      ),
      h3("Paper and trays"),
      ul(
        "Clear the printer and fax trays, and file or shred what is left in them.",
        "Return charts, forms and sticky notes to a locked cabinet or drawer.",
        "Empty the sign-in area of anything with names and set out the next day's clean copy."
      ),
      h3("Rooms and doors"),
      ul(
        "Check that records rooms and cabinets are locked.",
        "Check the shred bin is closed and locked.",
        "Check whiteboards and wall calendars show no names or reasons for visits."
      ),
      h2("A table the desk can follow"),
      table(
        ["Area", "What the closing person confirms"],
        ["Check-in desk", "Screen locked, nothing on the counter, clipboard cleared."],
        ["Printer and fax", "Trays empty, nothing left face up."],
        ["Records storage", "Cabinets locked, key returned to its place."],
        ["Shred bin", "Closed and locked, not overflowing."],
        ["Voicemail", "Greeting plays and no message is playing aloud."]
      ),
      h2("Sign it off"),
      p(
        "At the bottom of the sheet, the person who walked it writes their initials, the date and the word Done. If something was out of place, write one line saying what and where, never who it belonged to or what it contained. A longer log of printed schedules and loose paper, showing who held each sheet and how it ended, is described in [a paper disposal and printed schedule log](/guides/a-one-page-paper-disposal-and-printed-schedule-log-so-a-counseling-practice-limits-incidental-disclosures)."
      ),
      p(
        "A weekly look by the privacy lead keeps the habit alive. Two or three items that keep recurring tell you where the process needs a better tool, such as a locking bin closer to the printer."
      ),
      h2("What the sheet leaves out"),
      p(
        "The checklist should not list clients, conditions or visit reasons. Anyone who finds the sheet should learn nothing about a client. It records the office, not the people."
      ),
      p(
        "Store the signed sheets with the privacy training log, since both show what the practice does day to day. If a question ever comes up, a month of sheets shows a routine that was followed."
      ),
      h3("Review it with the team"),
      p(
        "Once a quarter, walk the list with the whole front desk and ask what is missing. The best additions come from the people who close the office, such as a spot where papers pile up or a door that does not latch. If the walk finds a lock or door that is failing, [a one-page record of lock, door and wall repairs](/guides/a-one-page-record-of-repairs-to-locks-doors-and-walls-that-protect-client-records-at-a-counseling-practice-with-the-date-and-who-approved) keeps the date of the repair and who approved it. If a temp or volunteer helps close the office, the walk-through should also say who supervises them that evening, as [a one-page note on who supervises a student, temp or volunteer near client records](/guides/a-one-page-note-on-who-supervises-a-student-temp-or-volunteer-who-works-near-client-records-at-a-counseling-practice) sets out."
      ),
      h2("Handling a found problem"),
      p(
        "If the closing person finds something wrong, such as a chart left on the counter, they fix it, write one line on the sheet and tell the privacy lead the next morning. The aim is to correct the thing and learn from the pattern, not to blame the person who left it."
      ),
      p(
        "If a problem might have exposed information to a visitor, tell the privacy lead the same evening so they can decide what to do next."
      ),
      h3("Cover the shared spaces"),
      p(
        "Include the back hallway and the staff room in the walk. A schedule printout is as easy to leave behind there as at the front desk. The rooms that hold computers and records deserve the same look, and [a note on protecting the equipment and records rooms when no one is there](/guides/a-one-page-note-on-how-the-office-protects-the-equipment-and-records-rooms-when-no-one-is-there-at-a-counseling-practice) lists what guards each one overnight."
      ),
      p(
        "Add the walk-through to the closing list the office already uses, so it is one routine rather than two."
      ),
    ],
    faqs: [
      {
        q: "Does the privacy rule require a closing checklist?",
        a: "No. Section 164.530(c) requires appropriate safeguards and reasonable limits on incidental disclosures. A checklist is one practical way to meet that.",
      },
      {
        q: "What counts as an incidental disclosure?",
        a: "A disclosure that happens alongside an otherwise permitted one, such as a name overheard or a screen glimpsed at the desk.",
      },
      {
        q: "Who should walk the list?",
        a: "Whoever closes the office, with the privacy lead reviewing the sheets each week.",
      },
      {
        q: "Should the sheet name clients?",
        a: "No. Record the area and the issue, never a client name or a reason for a visit.",
      },
      {
        q: "How long should the sheets be kept?",
        a: "Keep them with the privacy training records, and follow the practice's own retention policy.",
      },
    ],
    citations: [CFR_530],
    links: [
      g("a-one-page-privacy-training-log-for-new-front-desk-staff-at-a-primary-care-practice", "A Privacy Training Log", "A sibling internal log."),
      g("a-privacy-note-for-the-check-in-tablet-or-kiosk-in-a-primary-care-waiting-room-that-mentions-no-health-details", "A Privacy Note For The Check-In Kiosk", "A waiting room note."),
      g("verifying-who-is-calling-before-the-front-desk-shares-anything-at-a-counseling-practice", "Verifying Who Is Calling", "A desk routine for callers."),
      LOC,
    ],
  },
];
