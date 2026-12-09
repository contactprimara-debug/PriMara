// -- Guides batch 65 - 2026-12-02 (afternoon factory run) --
// Guides from the Command Center queue (rows 2333, 2331, 2314 and fresh rows for the GA4 data redaction and Search
// Console Pages tab guides), built by the page factory to ~/Primara-Clients/PAGE-STANDARD.md. Primary care and
// counseling practice owner audience only. Sources fetched and read before writing (2026-12-02): Google Search Central
// blog (branded queries filter), Search Console Help (Performance report dimensions, Performance report overview),
// Google Analytics Help (Data redaction), 45 CFR 164.522 (Cornell LII). Plain practical guidance, no legal advice,
// no clinical claims, no outcome promises, no patient details, no prices.

import type { Guide, GuideSection } from "@/lib/guides";

const h2 = (text: string): GuideSection => ({ type: "h2", text });
const h3 = (text: string): GuideSection => ({ type: "h3", text });
const p = (text: string): GuideSection => ({ type: "p", text });
const ul = (...items: string[]): GuideSection => ({ type: "ul", items });
const ol = (...items: string[]): GuideSection => ({ type: "ol", items });
const table = (headers: [string, string], ...rows: [string, string][]): GuideSection => ({ type: "table", headers, rows });

const GSC_BRANDED_BLOG = {
  publisher: "Google Search Central Blog",
  label: "Introducing the branded queries filter in Search Console",
  href: "https://developers.google.com/search/blog/2025/11/search-console-branded-filter",
};
const GSC_DIMENSIONS = {
  publisher: "Search Console Help",
  label: "Performance report (Search results): Dimensions and data groupings",
  href: "https://support.google.com/webmasters/answer/17011259",
};
const GSC_PERF = {
  publisher: "Search Console Help",
  label: "Performance report (Search results)",
  href: "https://support.google.com/webmasters/answer/7576553",
};
const GA_REDACT = {
  publisher: "Google Analytics Help",
  label: "[GA4] Data redaction",
  href: "https://support.google.com/analytics/answer/13544947",
};
const NIST_RATE = {
  publisher: "NIST",
  label: "SP 800-63B-4 Digital Identity Guidelines: Authentication and Authenticator Management, section 3.2.2 Rate Limiting",
  href: "https://pages.nist.gov/800-63-4/sp800-63b.html",
};
const CFR_164_522 = {
  publisher: "Cornell Legal Information Institute",
  label: "45 CFR 164.522 - Rights to request privacy protection for protected health information",
  href: "https://www.law.cornell.edu/cfr/text/45/164.522",
};

const LOC = { href: "/locations/medical-seo-west-palm-beach", label: "Medical SEO In West Palm Beach", description: "How we help practices get found." };

export const guidesPartForty28: Guide[] = [
  // ---------------------------------------------------------------- 2333
  {
    slug: "separating-branded-from-non-branded-queries-in-the-search-console-performance-report-for-a-primary-care-practice",
    keyword: "separating branded from non-branded queries in the Search Console Performance report for a primary care practice",
    category: "How-to",
    title: "Branded vs Non-Branded Queries in Search Console",
    metaTitle: "Branded vs Non-Branded Search Console Queries",
    metaDescription:
      "How a primary care practice separates searches that name the practice from searches for care in the Search Console Performance report. Call (561) 291-2681.",
    answer:
      "Branded queries include the practice name or something closely tied to it. Non-branded queries are everything else, such as a service plus a city. Search Console can filter the Performance report into those two groups, so a primary care practice can see how many new people found it by searching for care and not by name.",
    author: "Gio LaRoche",
    publishDate: "2026-12-02T21:00:00Z",
    dateModified: "2026-12-09",
    readMinutes: 6,
    sections: [
      h2("Two kinds of searches, two different questions"),
      p(
        "When a primary care practice looks at its Search Console clicks, the total hides two very different groups of people. One group typed the practice name, or a provider's name, because they already know the office. The other group typed a need, such as a service and a town, and the practice happened to appear. The first group measures reputation and word of mouth. The second measures whether the website is winning new people."
      ),
      p(
        "A practice that mixes the two can feel good about a rising click total while the new-person share stays flat. Separating them takes a few clicks."
      ),
      h2("What Google says the filter does"),
      p(
        "Google added a branded queries filter to the Performance report for search results. Its announcement describes it as a way to separate queries into two groups: branded queries, which include the brand name or closely associated products, and non-branded queries, which are all the others. Once you pick one, impressions, clicks, average position and click-through rate are limited to that group."
      ),
      p(
        "The same announcement says the classification comes from an internal, AI-assisted system. It covers the brand name in other languages, typos, and queries that point at the business without naming it. Google also says some queries may occasionally be misidentified, and that the filter does not affect how the site ranks."
      ),
      h2("How to use it, step by step"),
      ol(
        "Sign in to Search Console and choose the practice website property.",
        "Open Performance, then Search results.",
        "Use the filter bar at the top of the report to add the branded queries filter and choose Non-branded.",
        "Set the date range to the last full three months and write down the clicks and impressions.",
        "Change the filter to Branded and write down the same two numbers."
      ),
      p(
        "Google's help page adds that the filter is not available for sites with a low number of impressions, and that it keeps about sixteen months of history from March 2025. The announcement also says only top-level properties qualify, so a property set up for one folder or subdomain will not show it."
      ),
      h2("Reading the two numbers"),
      table(
        ["What you see", "What it usually means for a practice"],
        ["Branded clicks high, non-branded clicks low", "People who already know the office find it easily. New people are not finding it through care searches yet."],
        ["Non-branded impressions high, clicks low", "The pages show up for care searches but the titles and descriptions are not earning the click."],
        ["Both rising together", "Awareness and discovery are growing at the same time. Keep the routine, change nothing."],
        ["Branded falls after a rename", "Patients may be searching an old name. Check the name matches everywhere it appears."],
      ),
      h3("If the filter is missing"),
      p(
        "A small practice site may not see the filter. The workaround is simple. Add a Query filter with the option for queries containing, type the practice name or its common short form, and read that as branded. Switch it to queries not containing and read the result as non-branded. Query filtering in the report is not case-sensitive, so one spelling covers capital letters."
      ),
      p(
        "That manual version will miss misspellings, so treat it as a rough split. Write down which method you used so next month's number is comparable. If the two groups do not add up to the chart total, [the guide on why chart and table totals differ](/guides/why-the-search-console-chart-totals-can-differ-from-the-table-totals-for-a-counseling-practice-website) explains what to check first."
      ),
      h2("Caveats worth remembering"),
      ul(
        "Google's help page says some queries are omitted to protect privacy, so the filtered numbers will not always add up to the unfiltered total.",
        "Only the most important rows are kept in the table, so a long tail of rare searches never appears.",
        "A change in either group can come from season, a holiday week or a news story, so read at least three months before reacting."
      ),
      h2("What to do with the split each month"),
      p(
        "Keep it to a five-minute habit. Record branded clicks and non-branded clicks in one shared sheet each month, with the date and the method. If non-branded clicks grow slowly over several months, the website is reaching new people. If they stay flat, look at the pages that already get impressions, which is a better use of an afternoon than adding new pages. Our guide to the top queries each month shows how to find those pages."
      ),
      p(
        "Never try to learn who is behind a search. Search Console reports totals and query text, not people, and a practice should keep its reading to shares and trends."
      ),
    ],
    faqs: [
      {
        q: "What counts as a branded query?",
        a: "Google says branded queries include the brand name or closely associated products. Misspellings and other languages are covered by its AI-assisted classification.",
      },
      {
        q: "Why can I not see the branded filter?",
        a: "Google says it is not available for sites with a low number of impressions, and only top-level properties qualify. Use a queries containing filter with the practice name instead.",
      },
      {
        q: "Does the filter change my ranking?",
        a: "No. Google states the classification is for reporting and does not affect ranking in Search.",
      },
      {
        q: "Are the numbers exact?",
        a: "Not quite. Google says some queries may be misidentified and some are omitted for privacy, so treat the split as a guide to proportions.",
      },
      {
        q: "How often should a practice look at it?",
        a: "Once a month is enough. Compare against the same months, not against last week.",
      },
    ],
    citations: [GSC_BRANDED_BLOG, GSC_DIMENSIONS],
    links: [
      { href: "/guides/reading-the-top-search-console-queries-each-month-to-find-the-questions-new-clients-ask-a-counseling-practice", label: "Reading The Top Search Console Queries Each Month", description: "Find the questions new clients ask." },
      { href: "/guides/how-to-read-google-search-console-for-a-medical-practice-website", label: "How To Read Google Search Console", description: "The basics, in plain words." },
      { href: "/guides/practice-name-abbreviations-and-legal-name-consistency-across-insurance-directories-and-google-for-a-counseling-practice", label: "Practice Name Consistency Across Directories", description: "Why one name matters." },
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2331
  {
    slug: "therapist-running-late-message-for-a-counseling-practice-that-mentions-no-health-details",
    keyword: "a therapist running late message for a counseling practice that mentions no health details",
    category: "How-to",
    title: "Therapist Running Late: A Message That Reveals Nothing",
    metaTitle: "Therapist Running Late Message Wording",
    metaDescription:
      "Short wording a counseling practice can send when a clinician is running late, with no health details and no guessing. Call (561) 291-2681.",
    answer:
      "A running-late message from a counseling practice states the new start time, thanks the client for waiting, and offers a phone number for anyone who cannot stay. It does not name the clinician's reason, the type of visit or any health topic, because a text can be read by anyone holding the phone.",
    author: "Gio LaRoche",
    publishDate: "2026-12-02T21:05:00Z",
    dateModified: "2026-12-02",
    readMinutes: 5,
    sections: [
      h2("The message nobody plans for"),
      p(
        "Sessions run over. A clinician is held up in the previous visit, or a call from the front desk comes in at the wrong moment. The client is already in the waiting room, in the car or logging in to a video link, and the only thing the practice can do is tell them. That message is usually written in a hurry, which is when private details slip out."
      ),
      p(
        "A short template written in advance removes the hurry. Whoever is at the front desk fills in one number and presses send."
      ),
      h2("What the message needs to say"),
      ol(
        "A greeting that uses the first name only, or no name if the practice text tool allows it.",
        "The practice name, so the client knows it is not a stranger.",
        "The new start time, written as a clock time and not as a number of minutes.",
        "One sentence of thanks.",
        "A phone number to call if the new time does not work."
      ),
      p(
        "That is all. The message should be readable in about five seconds."
      ),
      h2("Three wordings a practice can copy"),
      h3("For a client already in the building"),
      p(
        "Hello, this is the front desk at the practice. Your session will begin at the new time of 2:20 pm. Thank you for waiting. If that does not work for you, call the office and we will find another time."
      ),
      h3("For a video session"),
      p(
        "Hello, this is the practice. Your video session will start at 2:20 pm. The link you were sent will open at that time. Thank you for your patience. Call the office if you need to change the time."
      ),
      h3("For a client who has not yet left home"),
      p(
        "Hello, this is the practice. The schedule is running behind today, and your new start time is 2:20 pm. There is no need to hurry. Call the office if another time is better."
      ),
      h2("What the message must leave out"),
      ul(
        "The reason the clinician is late. Even a harmless reason invites questions and can hint at another client.",
        "The clinician's name together with a type of visit, which can reveal what kind of care the client receives.",
        "Any word about the client's reason for coming.",
        "An apology so long it becomes the main message.",
        "A request to reply with a long explanation. One-tap options work better."
      ),
      p(
        "Texts appear on lock screens and shared phones. Our guide to appointment reminder wording for a counseling practice explains why the same plain approach applies to every message the practice sends."
      ),
      h2("The privacy rule behind it"),
      p(
        "A federal rule says a covered health care provider must permit individuals to request receiving communications by alternative means or at alternative locations, and must accommodate reasonable requests. The provider may not require an explanation for the request. A client who asked for phone calls only, or for no texts, should be honored when the schedule slips. Check the client's contact preference in the record before sending, and call instead of texting when the preference says so."
      ),
      p(
        "This is a plain-language note and not legal advice. Ask your compliance contact how it applies to your practice."
      ),
      h2("A short check before the practice relies on it"),
      ul(
        "Send the template to a staff phone and read it on the lock screen.",
        "Confirm the phone number in the message reaches a person during session hours.",
        "Keep the three wordings in one shared note so any staff member can use them.",
        "Decide who sends the message when the front desk is busy, and write the name down."
      ),
      p(
        "Review the wording once a quarter. If clients start replying with questions, the template is probably too vague about the new time."
      ),
    ],
    faqs: [
      {
        q: "Should the message say why the clinician is late?",
        a: "No. A reason adds nothing the client needs and can invite questions. State the new start time and offer a phone number.",
      },
      {
        q: "Should the practice text or call?",
        a: "Follow the client's recorded contact preference. A federal rule requires reasonable accommodation of requests for alternative means of communication.",
      },
      {
        q: "Should the message give the delay in minutes?",
        a: "A clock time is clearer, because a client reading the text later still knows when to arrive.",
      },
      {
        q: "What if the client does not answer?",
        a: "Keep the session slot until the new start time, then follow the practice's normal late-arrival policy.",
      },
      {
        q: "Can a video session use the same template?",
        a: "Yes. Use the video wording and say the link will open at the new time.",
      },
    ],
    citations: [CFR_164_522],
    links: [
      { href: "/guides/appointment-reminder-wording-for-a-counseling-practice-that-protects-client-privacy", label: "Appointment Reminder Wording For A Counseling Practice", description: "Plain reminders that protect privacy." },
      { href: "/guides/missed-call-text-back-message-for-a-primary-care-practice", label: "Missed Call Text Back Message", description: "A short reply template." },
      { href: "/guides/texting-between-sessions-policy-page-for-a-counseling-practice", label: "Texting Between Sessions Policy", description: "What the practice texts about." },
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2314
  {
    slug: "contact-details-update-request-page-for-existing-patients-or-clients-who-changed-phone-address-or-name",
    keyword: "a contact-details update request page for existing patients or clients who changed phone, address or name without sharing details",
    category: "How-to",
    title: "Contact Details Update Page for Existing Patients or Clients",
    metaTitle: "Contact Details Update Page for a Practice",
    metaDescription:
      "How to build a short page where existing patients or clients update a phone, address or name without sharing health details. Call (561) 291-2681.",
    answer:
      "A contact-details update page lets an existing patient or client tell the office about a new phone number, address or name using a short form that asks only for identifying basics. It never asks about health, never shows the old details back, and sends the request to the front desk to confirm by phone.",
    author: "Gio LaRoche",
    publishDate: "2026-12-02T21:10:00Z",
    dateModified: "2026-12-02",
    readMinutes: 6,
    sections: [
      h2("Why old contact details cost a practice patients"),
      p(
        "Reminders go to a phone number that now belongs to a stranger. A statement goes to an old address. A callback reaches a voicemail box nobody checks. None of this looks like a marketing problem, yet each one ends the same way: a patient who misses a visit and may not come back."
      ),
      p(
        "A page that makes updating easy is cheap to build and keeps every reminder, portal message and callback reaching the right person."
      ),
      h2("What the form should ask"),
      ul(
        "The name the office has on file, so staff can find the record.",
        "The detail that changed: a new phone number, mailing address or preferred name.",
        "The best way to confirm, such as a time of day to call.",
        "Whether texts are acceptable at the new number."
      ),
      p(
        "Keep it to those four fields. The more a form asks, the fewer people finish it. Do not ask for a full date of birth on the form. Staff can verify identity during the confirmation call, using the office's normal process."
      ),
      h2("What the page must not do"),
      ul(
        "Show the old phone number or address back on screen. A shared computer would reveal it.",
        "Offer a free-text box that invites a visit reason or a health topic.",
        "Change the record on its own. A person at the office should always make the change.",
        "Promise that the change is done. The page should say the office will confirm."
      ),
      p(
        "Put a short line above the button telling people not to include health details. Our guide to the note under a contact form explains how to word it so it reads as help, not a warning."
      ),
      h2("The confirmation step"),
      p(
        "The safest practice is a confirmation call. Staff call the number already on file, or the new number if the old one no longer works, say that a change was requested, and ask the person to confirm it. If nobody answers, leave a voicemail with the practice name and number only. Do not leave the details of the change in the message."
      ),
      p(
        "Write the steps for staff in one short list so the process is the same every time."
      ),
      ol(
        "Open the request and find the record using the name on file.",
        "Call and confirm the change with the person.",
        "Update the record and note the date.",
        "Send a short plain text or email saying the change was made, if the person agreed to texts."
      ),
      h2("Name changes"),
      p(
        "A name change is an ordinary request. Ask how the person wishes to be addressed and do not require a reason. Update the preferred name in the scheduling and reminder tools so staff and messages use it. Insurance and legal names may need separate handling, which the billing team can explain by phone."
      ),
      h2("Where confidential contact requests fit"),
      p(
        "Some people want the office to use a different phone number or mailing address only for sensitive mail. A federal rule requires a covered health care provider to accommodate reasonable requests to receive communications by alternative means or at alternative locations. The rule allows the provider to require the request in writing and to ask for an alternative address or contact method, but it does not allow the provider to require an explanation. A short update form is one place such a request can arrive, so staff should know to treat it with care."
      ),
      p(
        "This guide is not legal advice. Confirm how the rule applies to your office with your compliance contact."
      ),
      h2("Tracking the form properly"),
      p(
        "Count each submission as a form event so the practice knows the page is used. Place a tap-to-call link beside the form for people who would rather talk. Both legs matter: if the form breaks, the call link still works."
      ),
      h3("A reminder to patients"),
      p(
        "Add the update page to the new-patient welcome message and to the footer of appointment reminders, so people have a reason to use it when something changes."
      ),
    ],
    faqs: [
      {
        q: "Can the page change records instantly?",
        a: "No. A staff member should confirm by phone and make the change, so a mistyped number does not replace a good one.",
      },
      {
        q: "Should the page ask why the address changed?",
        a: "No. The reason is not needed, and asking can feel intrusive.",
      },
      {
        q: "What if the person has no phone?",
        a: "Offer a mailing address and a time to visit the office. Paper forms should stay available.",
      },
      {
        q: "Who should read the submissions?",
        a: "Only the front desk staff who update records. Keep the request off shared inboxes.",
      },
      {
        q: "How often should patients be reminded to update details?",
        a: "Once a year is enough, in a reminder or newsletter, and again after any office move or phone change.",
      },
    ],
    citations: [CFR_164_522],
    links: [
      { href: "/guides/insurance-card-update-request-page-for-existing-patients-of-a-primary-care-practice-without-sharing-health-details", label: "Insurance Card Update Request Page", description: "A sibling form for insurance changes." },
      { href: "/guides/what-happens-after-you-submit-note-under-a-medical-practice-contact-form-when-to-expect-a-reply-and-what-not-to-include", label: "What Happens After You Submit Note", description: "Set the reply expectation." },
      { href: "/guides/phone-number-field-that-accepts-spaces-dashes-and-parentheses-as-the-patient-types-them-on-a-practice-contact-form", label: "Phone Number Field That Accepts Any Format", description: "Fewer typing errors." },
      LOC,
    ],
  },

  // ---------------------------------------------------------------- NEW A (data redaction)
  {
    slug: "using-google-analytics-data-redaction-to-keep-email-addresses-and-names-out-of-page-addresses-on-a-counseling-practice-website",
    keyword: "using Google Analytics data redaction to keep email addresses and names out of page addresses on a counseling practice website",
    category: "How-to",
    title: "GA4 Data Redaction for a Counseling Practice Site",
    metaTitle: "GA4 Data Redaction for a Counseling Practice",
    metaDescription:
      "Turn on Google Analytics data redaction to keep emails and URL parameters out of reports at a counseling practice. Call (561) 291-2681.",
    answer:
      "Data redaction in Google Analytics 4 removes likely email addresses and any URL parameters you list from events before they are collected. A counseling practice turns it on under the web data stream, lists parameter names such as email, name or phone, tests the result, and still keeps private details out of page addresses.",
    author: "Gio LaRoche",
    publishDate: "2026-12-02T21:15:00Z",
    dateModified: "2026-12-09",
    readMinutes: 6,
    sections: [
      h2("Page addresses carry more than people expect"),
      p(
        "A page address can end with extra text, such as a question mark followed by a name or an email address. Forms, email links and booking tools sometimes build addresses that way. Google Analytics records the address of each page a visitor sees, so anything in it can land in the practice reports. The path shown in a report stops before that question mark, a difference covered in [reading the page path and page title columns in the Pages and screens report](/guides/reading-the-page-path-and-page-title-columns-in-the-google-analytics-pages-and-screens-report-when-titles-differ-from-what-visitors-see-on-a-counseling-practice-website)."
      ),
      p(
        "For a counseling practice, the cleanest fix is to stop putting personal details in addresses at all. Data redaction is the second layer, for the cases that slip through."
      ),
      h2("What Google says the feature does"),
      p(
        "Google describes data redaction as client-side text redaction that helps prevent collecting personal information by accident. It uses text patterns to identify likely email addresses and removes the matching text before the event is sent. Collection then carries on as normal."
      ),
      p(
        "It also lets you list URL query parameters to redact. You enter the parameter names, for example firstname or email_address, and Google redacts those values in the page address fields and in a few related link and form fields. It applies to web data streams."
      ),
      h2("Where to find it"),
      ol(
        "Sign in to Google Analytics and open Admin.",
        "Under Data collection and modification, choose Data streams.",
        "Choose the website stream.",
        "In the Events section, choose Redact data."
      ),
      p(
        "Google says you need Editor access or higher on the property. If you only have Viewer access, ask whoever owns the account to make the change."
      ),
      h2("Setting it up in four moves"),
      ol(
        "Turn on email redaction. Google says it is on by default for new properties but must be enabled by hand on older ones.",
        "Find the parameter names your site really uses. Open a booking link, a thank-you page and an email link, and read what follows the question mark.",
        "Add each personal parameter name to the redaction list.",
        "Use the test section Google provides to preview the result before relying on it."
      ),
      table(
        ["Redacted by this feature", "Not caught by this feature"],
        ["Likely email addresses in event parameters", "Names and phone numbers typed into a normal address path"],
        ["Values of parameters you list in the URL", "Parameters you forgot to list"],
        ["Text in page address and link fields", "Request header values such as the referrer header"],
        ["Web data streams", "Data sent by other routes, such as Measurement Protocol"],
      ),
      h3("Why the list needs a human"),
      p(
        "Redaction only knows the parameter names you give it. A booking vendor can change a parameter name after a software update, so the list can go stale quietly. Put a quarterly check on the calendar."
      ),
      h2("The better fix is upstream"),
      p(
        "Redaction does not make an unsafe address safe. The practice should ask its web developer and its booking and form vendors not to place names, emails, phone numbers or visit reasons in any page address. Use a generic thank-you page address with no extras, and keep forms sending their contents in the form body and not in the link."
      ),
      p(
        "Google itself notes that the ultimate responsibility for meeting regulatory requirements stays with the entity collecting data. Treat redaction as a safety net and not a compliance promise."
      ),
      h2("How to check it worked"),
      ul(
        "Open the Realtime report or DebugView while you visit a test page with a made-up parameter in the address.",
        "Look at the page address the event reports and confirm the value is replaced.",
        "Repeat with a made-up email address in the address and confirm it is masked.",
        "Use only made-up test values, never a real client's details."
      ),
      p(
        "Our guide to testing a new event with the Realtime report shows the routine. Write the date of the check and the parameter list in a shared note so the next person can repeat it."
      ),
    ],
    faqs: [
      {
        q: "Does data redaction fix data that was already collected?",
        a: "Google describes it as working on events before collection. Its help page does not say it cleans data that was already collected, so do not assume it does.",
      },
      {
        q: "Who can change the redaction settings?",
        a: "Google says Editor access or higher on the property is needed.",
      },
      {
        q: "Does it work for app data streams?",
        a: "No. Google lists it for web data streams only.",
      },
      {
        q: "Is email redaction perfect?",
        a: "No. Google says detection is best-effort, and it may over-redact text that contains an at sign followed by a domain ending.",
      },
      {
        q: "Does turning it on make a practice compliant?",
        a: "No. Google states responsibility for meeting regulatory requirements stays with the organization collecting data.",
      },
    ],
    citations: [GA_REDACT],
    links: [
      { href: "/guides/testing-a-new-phone-tap-or-form-event-with-the-google-analytics-realtime-report-before-relying-on-it-at-a-counseling-practice", label: "Testing An Event With The Realtime Report", description: "A short test routine." },
      { href: "/guides/google-analytics-4-data-retention-setting-explained-for-a-counseling-practice-website-and-what-changes-in-reports", label: "GA4 Data Retention Setting Explained", description: "Another Admin setting." },
      { href: "/guides/how-to-set-up-google-analytics-4-for-a-medical-practice", label: "How To Set Up Google Analytics 4", description: "Start with the basics." },
      LOC,
    ],
  },

  // ---------------------------------------------------------------- NEW B (Pages tab)
  {
    slug: "using-the-pages-tab-of-the-search-console-performance-report-to-find-practice-pages-that-show-in-google-but-earn-few-clicks",
    keyword: "using the Pages tab of the Search Console Performance report to find practice pages that show in Google but earn few clicks",
    category: "How-to",
    title: "Search Console Pages Tab: Pages That Earn Few Clicks",
    metaTitle: "Search Console Pages Tab for a Practice Site",
    metaDescription:
      "How a medical practice reads the Pages tab in Search Console to find pages that appear in Google but earn few clicks. Call (561) 291-2681.",
    answer:
      "The Pages tab of the Search Console Performance report groups clicks, impressions, click-through rate and average position by page address. A practice sorts it by impressions, finds pages with many impressions and few clicks, and improves the title and opening answer of those pages first.",
    author: "Gio LaRoche",
    publishDate: "2026-12-02T21:20:00Z",
    dateModified: "2026-12-09",
    readMinutes: 6,
    sections: [
      h2("Start with the pages Google already shows"),
      p(
        "A practice does not always need new pages. Often the best return comes from the pages Google already displays that people scroll past. The Pages tab shows them in one list, with the page address in the first column and the numbers beside it."
      ),
      h2("What the tab shows"),
      p(
        "Google lists Pages as one of the dimensions of the Performance report, alongside Queries, Countries, Devices, Search appearance and Dates. Choosing the tab groups the table by page. Each row then shows clicks, impressions, click-through rate and average position for that page."
      ),
      table(
        ["Column", "Plain meaning"],
        ["Clicks", "How many times people clicked from Google results to that page."],
        ["Impressions", "How many times the page appeared in results."],
        ["CTR", "Clicks divided by impressions, as a percentage."],
        ["Position", "The average position of that page in the results."],
      ),
      p(
        "Google's help page also says the chart totals are aggregated by property while the table is aggregated by page, so the two can differ. That is normal. Compare table rows with other table rows. The reasons behind the gap, with a worked example, are in [why the Search Console chart totals can differ from the table totals](/guides/why-the-search-console-chart-totals-can-differ-from-the-table-totals-for-a-counseling-practice-website)."
      ),
      h2("A twenty-minute routine"),
      ol(
        "Open Performance, then Search results, and choose the last three months, which is the default view.",
        "Select the Pages tab above the table.",
        "Sort by impressions, highest first.",
        "Write down the top ten pages with their clicks and click-through rate.",
        "Circle any page with many impressions and a low click-through rate."
      ),
      h3("What the circled pages tell you"),
      p(
        "A page with many impressions and few clicks is being shown but not chosen. The usual causes are a title that does not match what people typed, a description that says too little, or a position low on the first page or on the second. Each has a different fix, so look at the position first."
      ),
      table(
        ["Position", "Likely next step"],
        ["Between 1 and 5", "Rewrite the title and description so the benefit is clear in plain words."],
        ["Between 6 and 20", "Strengthen the page: add a clear answer near the top and a useful question and answer."],
        ["Beyond 20", "Leave for now. Work on pages closer to the first page."],
      ),
      h2("Open the page's own queries"),
      p(
        "Click one page row, then switch to the Queries tab. Search Console now shows only the searches that led to that page. Read them like questions. If people ask something the page does not answer in its first paragraph, add the answer there, in plain words. Do not stuff the phrase into the page repeatedly."
      ),
      h2("What not to chase"),
      ul(
        "Pages with only a few impressions. The numbers are too small to learn from.",
        "A single day's movement. Look at weeks and months.",
        "Pages that are meant to be private or have a noindex tag, such as thank-you pages.",
        "The home page, unless it is the only page with impressions."
      ),
      h2("Record the change and re-check"),
      p(
        "Each time you edit a page, write the date and what changed in a shared sheet. Wait at least a month, then compare the page's click-through rate over the same number of days before and after. Our guide to comparing performance before and after a title change shows how to do this without fooling yourself."
      ),
      p(
        "Do not read anything about individual people into the data. The report shows page addresses and totals, and that is all a practice needs from it."
      ),
    ],
    faqs: [
      {
        q: "Where is the Pages tab?",
        a: "Open Performance, then Search results, and choose the Pages tab above the table. It is one of the dimensions of the report.",
      },
      {
        q: "Why do the chart total and table total differ?",
        a: "Google says the chart is aggregated by property and the table by page, so they can differ.",
      },
      {
        q: "What date range should a practice use?",
        a: "The default is the past three months, which is a sensible start. Compare like for like when checking a change.",
      },
      {
        q: "What is a good click-through rate?",
        a: "It depends on position and on the search. Compare your own pages with each other and with the same page a month earlier.",
      },
      {
        q: "Should a practice edit every page on the list?",
        a: "No. Start with the top three pages and measure before touching more.",
      },
    ],
    citations: [GSC_PERF, GSC_DIMENSIONS],
    links: [
      { href: "/guides/comparing-search-console-performance-before-and-after-a-page-title-change-at-a-medical-practice-website", label: "Comparing Performance Before And After A Title Change", description: "Check whether an edit helped." },
      { href: "/guides/reading-the-search-console-performance-report-by-device-to-compare-phone-and-desktop-clicks-for-a-medical-practice-website", label: "Reading The Performance Report By Device", description: "Phone versus desktop." },
      { href: "/guides/how-to-read-google-search-console-for-a-medical-practice-website", label: "How To Read Google Search Console", description: "The basics, in plain words." },
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2316
  {
    slug: "locked-out-patient-portal-help-page-for-a-primary-care-practice-that-asks-for-no-health-details",
    keyword: "a locked-out patient portal help page for a primary care practice that asks for no health details",
    category: "How-to",
    title: "Locked-Out Portal Help Page for a Primary Care Practice",
    metaTitle: "Locked-Out Portal Help Page, Primary Care",
    metaDescription:
      "What a portal help page for locked-out patients should say: why accounts lock, the reset steps and who to call. Call (561) 291-2681.",
    answer:
      "A locked-out portal help page tells a patient why the account locked, how to use the portal's own reset link or wait out the lock, and which office number to call if that fails. It asks for no health details, no password and no full birth date, and it never promises the office can unlock the account.",
    author: "Gio LaRoche",
    publishDate: "2026-12-02T21:25:00Z",
    dateModified: "2026-12-02",
    readMinutes: 6,
    sections: [
      h2("Why a patient gets locked out in the first place"),
      p(
        "Portal software locks an account after too many wrong passwords on purpose. Federal digital identity guidance expects the sign-in system to put controls in place against online guessing, and it sets an upper limit of 100 consecutive failed attempts on one account, which a system may set lower. Many vendors choose a much lower number, so a patient who mistypes a few times can be stopped quickly."
      ),
      p(
        "The same guidance describes optional measures a system may use, such as a wait after each failed attempt that grows as the account nears its limit. In plain words, the lock is a safety feature, and the help page should say so before it says anything else."
      ),
      h2("What the help page says, in order"),
      ol(
        "A one-line reason: the account locks after several wrong tries to protect the patient.",
        "What to try first: wait a short while if the portal shows a timer, then use the Forgot password link on the sign-in page.",
        "What the reset email is, and to check the spam folder if it does not arrive.",
        "The office phone number for anyone who cannot finish the reset, with the hours the phone is answered.",
        "A reminder that staff will never ask for a password."
      ),
      p(
        "Do not invent a lock duration. Each vendor sets its own, and some use a growing wait instead of a fixed time. Say that the portal tells the patient how long to wait, or leave the number out."
      ),
      h2("What the page must not ask for"),
      ul(
        "A password, in any form, by phone, text or the page itself.",
        "A full date of birth or a Social Security number in an open form.",
        "A reason for the visit or any health detail.",
        "A photo of an identity card sent through a plain form."
      ),
      p(
        "Identity checks happen on the phone, using the office's usual verification steps, and not on the help page."
      ),
      h2("A short front desk script"),
      p(
        "Hello, this is the practice. I understand you are locked out of the portal. I cannot see or reset your password, but I can tell you the steps. Please use the Forgot password link on the sign-in page, and check your spam folder for the email. If it still does not work, I will note your call and our portal contact will follow up."
      ),
      p(
        "Keep the script on one card by the phone so every staff member says the same thing. It must never include reading anything about the patient's care aloud."
      ),
      h3("When the reset does not work"),
      p(
        "Some resets fail because the email on the account is old. If the portal vendor allows the office to update it, staff verify identity by phone first. If the vendor does not, the practice should say so plainly and point the patient to the vendor's support link. A page that admits the limit is more useful than one that implies the front desk can fix everything."
      ),
      h2("Where the page lives"),
      ul(
        "A link beside the sign-in button on the portal page, worded as Locked out? Get help.",
        "A tap-to-call link above the first screen of the page.",
        "A link in the footer of the website for anyone who arrives from search.",
        "No redirect that sends patients to a login page they cannot use."
      ),
      h2("A monthly check"),
      p(
        "Once a month, a staff member should click the reset link from the help page on a phone, time how long the email takes with a test account, and confirm the link still works. Portal vendors update their software, and an update can quietly break a reset flow. Our guide to checking links after a portal update covers the routine."
      ),
      p(
        "Count form requests and phone taps from this page as separate events so the practice can see whether patients use it, and keep any test account details off shared screens."
      ),
    ],
    faqs: [
      {
        q: "How long does a portal lock last?",
        a: "It depends on the vendor. Some use a fixed time and others a wait that grows with each failed attempt. The page should say the portal shows the wait.",
      },
      {
        q: "Can the office reset a patient's password by phone?",
        a: "Usually the patient resets it through the portal's own link. Staff should never ask for or accept a password.",
      },
      {
        q: "Should the page ask for a birth date?",
        a: "No. Identity checks belong on the phone using the office's normal process, not on an open page.",
      },
      {
        q: "Does this apply to a counseling practice portal?",
        a: "Yes. The same plain page works, with the counseling practice phone number and hours.",
      },
      {
        q: "Who should test the page?",
        a: "One named staff member, once a month, using a test account and a phone.",
      },
    ],
    citations: [NIST_RATE],
    links: [
      { href: "/guides/patient-portal-sign-in-that-allows-a-password-manager-and-paste-on-a-medical-practice-website", label: "Portal Sign-In That Allows A Password Manager", description: "Make sign-in easier." },
      { href: "/guides/checking-that-links-to-the-patient-portal-and-online-forms-still-work-after-the-portal-vendor-updates-its-software", label: "Checking Portal Links After A Vendor Update", description: "A monthly check." },
      { href: "/guides/message-return-window-page-for-a-primary-care-practice-that-says-when-the-office-returns-calls-and-portal-messages", label: "Message Return Window Page", description: "Set reply expectations." },
      LOC,
    ],
  },
];
