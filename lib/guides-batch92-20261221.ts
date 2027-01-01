// -- Guides batch 92 - 2026-12-21 (page factory) --
// Guides for a primary care or counseling practice owner. Sources fetched and read on 2026-12-21:
// Google Business Profile Help (owners and managers, local ranking, verification, guidelines, reporting),
// Google Search Central (debugging drops in Search traffic), Search Console Help (Performance report),
// Google Analytics Help (key events). Plain practical guidance, no outcome promises, no prices, no clinical claims.

import type { Guide, GuideSection } from "@/lib/guides";

const h2 = (text: string): GuideSection => ({ type: "h2", text });
const h3 = (text: string): GuideSection => ({ type: "h3", text });
const p = (text: string): GuideSection => ({ type: "p", text });
const ul = (...items: string[]): GuideSection => ({ type: "ul", items });
const ol = (...items: string[]): GuideSection => ({ type: "ol", items });
const table = (headers: [string, string], ...rows: [string, string][]): GuideSection => ({ type: "table", headers, rows });

const LOC = { href: "/locations/medical-seo-west-palm-beach", label: "Medical SEO In West Palm Beach", description: "How we help practices get found." };
const g = (slug: string, label: string, description: string) => ({ href: `/guides/${slug}`, label, description });

const AUTHOR = "Gio LaRoche" as const;
const PUB = "2026-12-21T21:00:00Z";
const MOD = "2026-12-21";

const GBP_OWNERS = {
  publisher: "Google Business Profile Help",
  label: "Manage your Business Profile owners and managers",
  href: "https://support.google.com/business/answer/3403100",
};
const GBP_RANKING = {
  publisher: "Google Business Profile Help",
  label: "Tips to improve your local ranking on Google",
  href: "https://support.google.com/business/answer/7091",
};
const GBP_VERIFY = {
  publisher: "Google Business Profile Help",
  label: "Verify your business information",
  href: "https://support.google.com/business/answer/7107242",
};
const GBP_GUIDELINES = {
  publisher: "Google Business Profile Help",
  label: "Guidelines for representing your business on Google",
  href: "https://support.google.com/business/answer/3038177",
};
const GBP_EDITS = {
  publisher: "Google Business Profile Help",
  label: "Edit or report a profile you do not manage",
  href: "https://support.google.com/business/answer/3039617",
};
const SC_DEBUG = {
  publisher: "Google Search Central",
  label: "Debugging drops in Google Search traffic",
  href: "https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops",
};
const SC_PERF = {
  publisher: "Google Search Console Help",
  label: "Performance report (Search results)",
  href: "https://support.google.com/webmasters/answer/7576553",
};
const GA_KEY = {
  publisher: "Google Analytics Help",
  label: "About key events",
  href: "https://support.google.com/analytics/answer/9267568",
};

// Existing guides these pages point to (all live and indexed on 2026-12-21).
const S_ACCESS = "which-access-level-to-give-a-vendor-or-staff-member-on-google-business-profile-search-console-and-google-analytics";
const S_HANDOVER = "handing-over-website-google-and-ads-accounts-when-a-marketing-vendor-relationship-ends";
const S_PICK_AGENCY = "how-to-pick-a-healthcare-marketing-agency";
const S_FIRST_HOUR = "what-to-check-in-the-first-hour-when-calls-or-traffic-drop-on-a-medical-practice-website";
const S_READ_GSC = "how-to-read-google-search-console-for-a-medical-practice-website";
const S_INDEXING = "page-indexing-report-in-google-search-console-explained-for-a-medical-practice-website";
const S_PLAYBOOK = "primary-care-patient-acquisition-playbook";
const S_ADS_COST = "google-ads-cost-for-a-medical-practice";
const S_BUDGET = "splitting-a-small-monthly-marketing-budget-for-a-counseling-practice";
const S_NEAR_ME = "near-me-searches-and-how-a-primary-care-practice-shows-up-for-them";
const S_COMPARE_REPORTS = "comparing-two-marketing-reports-from-different-vendors-that-count-calls-and-forms-differently-for-a-practice-owner";
const S_GA4_MONTHLY = "how-to-read-google-analytics-4-reports-each-month-for-a-medical-practice";
const S_INVOICE = "checking-a-marketing-vendors-monthly-invoice-against-the-work-actually-delivered-for-a-counseling-practice-owner";
const S_LANDING = "reading-the-google-analytics-landing-pages-report-to-see-which-pages-new-visitors-enter-on-at-a-counseling-practice";
const S_FUNNEL = "google-analytics-funnel-exploration-from-landing-page-to-form-request-for-a-primary-care-practice-website";
const S_CALLS = "tracking-phone-calls-from-a-medical-website";
const S_CLICK_CALL = "click-to-call-button-and-mobile-layout-for-a-medical-practice-website";
const S_DIRECTORY = "psychology-today-and-therapist-directory-profiles-for-a-counseling-practice";
const S_TELEHEALTH_GBP = "google-business-profile-for-a-telehealth-only-counseling-practice-without-a-storefront";
const S_HOME_GBP = "google-business-profile-for-a-therapist-who-works-from-home";
const S_OPENING = "opening-date-and-coming-soon-page-for-a-new-counseling-practice-on-google";
const S_COPYCAT = "copycat-website-or-fake-social-profile-impersonating-a-medical-practice-what-to-do";
const S_DUPES = "fix-duplicate-google-business-profile-listings";
const S_NAME_CONSISTENCY = "practice-name-abbreviations-and-legal-name-consistency-across-insurance-directories-and-google-for-a-counseling-practice";

export const guidesPartForty55: Guide[] = [
  // ---------------------------------------------------------------- 2805 who owns the profile
  {
    slug: "who-owns-the-google-business-profile-when-you-hire-an-agency",
    keyword: "who owns the google business profile when a medical practice hires an agency",
    category: "How-to",
    title: "Who Owns The Google Business Profile When A Practice Hires An Agency",
    metaTitle: "Who Owns Your Google Business Profile With An Agency?",
    metaDescription:
      "The practice should own its Google Business Profile and the agency should be a manager. How to check who owns yours and what to ask. Call (561) 291-2681.",
    answer:
      "The practice should own its Google Business Profile, with a Google account the practice controls as primary owner. An agency should be added as a manager under its own sign-in, never the other way round. Check the list of owners today, because owners can remove everyone else and managers cannot.",
    author: AUTHOR,
    publishDate: PUB,
    dateModified: "2027-01-01",
    readMinutes: 6,
    sections: [
      h2("Why the owner matters more than the manager"),
      p(
        "A Business Profile is the box that appears on Google Maps with your phone number, hours, reviews and photos. For many new patients it is the first thing they see. Whoever holds the owner role controls it. If that person is not you, the profile can be changed, or taken away from your practice, without your say."
      ),
      p(
        "Google describes two roles. In its words, an owner has full control over the profile, and a manager has nearly the same access, with the exception that a manager cannot add or remove users or remove the profile. A profile can have several owners but only one primary owner, and a primary owner cannot step down until they transfer that role to someone else."
      ),
      h3("The practical rule"),
      p(
        "That gives a practical rule. The practice, through a Google account it controls, should hold the primary owner role. The agency does its daily work, such as updating hours, adding posts and answering reviews, as a manager."
      ),
      h2("How to find out who owns yours today"),
      ol(
        "Sign in to the Google account you believe runs the profile and open the Business Profile for the practice.",
        "Open the settings and find the list of people who have access. It shows each person and whether they are an owner or a manager.",
        "Write down every name and email address, and mark which ones belong to staff, which to the agency and which nobody recognizes.",
        "Look for the primary owner. If it is an agency email, a former employee or a personal address of someone who has left, that is the thing to fix first."
      ),
      p(
        "If you cannot see the list at all, you probably are not an owner or manager. That is a finding, not a failure. It tells you the next step is to ask whoever set the profile up to add you. When nobody at the practice can add you, [request ownership of the profile](/guides/request-ownership-of-a-practice-google-business-profile) and let the current holder answer."
      ),
      h2("What to ask an agency before you sign"),
      ul(
        "Will the practice be the primary owner, and will the agency be added as a manager using its own sign-in?",
        "Who will receive the verification and notification emails for the profile?",
        "Which other accounts will the agency set up, such as Search Console and Analytics, and will the practice be an owner on each?",
        "What happens to access on the day the work ends, and who removes the agency?"
      ),
      p(
        "An agency that answers these plainly is one you can work with. One that wants to keep the profile under its own account, or shares a single login among clients, is asking you to rely on its goodwill. The guide on [how to pick a healthcare marketing agency](/guides/" + S_PICK_AGENCY + ") lists more questions worth asking before a first call."
      ),
      h2("If the agency already owns the profile"),
      p(
        "Do not delete or recreate the profile. A new one would lose the reviews and history of the old one, and could create a duplicate. Instead, ask the agency in writing to add the practice's account as an owner and then transfer the primary owner role to it."
      ),
      p(
        "Keep the request short and dated, name the profile and the Google account to be added, and ask for confirmation once it is done. Then open the profile yourself and check that your account now shows as primary owner. The guide on [handing over website, Google and ads accounts when a vendor relationship ends](/guides/" + S_HANDOVER + ") covers the other accounts that should move at the same time."
      ),
      h2("Giving the right level to everyone else"),
      p(
        "The owner role is for the practice owner or a trusted office manager. Front desk staff who only post hours or answer reviews can be managers. A rule of thumb is that nobody receives owner access because it was quicker than asking. The guide on [which access level to give a vendor or staff member](/guides/" + S_ACCESS + ") lays this out for the profile, Search Console and Analytics side by side."
      ),
    ],
    faqs: [
      {
        q: "Can an agency and the practice both be owners?",
        a: "Yes. A profile can have several owners, with one marked primary. Some practices make a second staff member an owner so the profile is never stuck behind one person's inbox. Whoever is primary owner should be an account the practice controls.",
      },
      {
        q: "What does a manager not get to do?",
        a: "Google says a manager can do almost everything an owner can, including editing information, replying to reviews and managing posts. The exceptions are adding or removing users and removing the profile itself.",
      },
      {
        q: "What if the person who created the profile has left?",
        a: "Ask another owner to add you, then have the former employee's role removed. If nobody with access can be reached, the practice would start Google's ownership request for the profile, which can take time, so begin early and keep records.",
      },
      {
        q: "Does the agency need the primary owner role to do its work?",
        a: "No. Updating information, posting and answering reviews are all manager tasks. Anything that needs an owner, such as adding people or removing the profile, should be a decision the practice makes itself.",
      },
      {
        q: "Should the profile use a shared password?",
        a: "No. Each person should sign in with their own Google account so changes can be traced to a person. Shared passwords make it impossible to remove one person without changing the login for everyone.",
      },
    ],
    citations: [GBP_OWNERS],
    links: [
      g(S_ACCESS, "Which Access Level To Give A Vendor Or Staff Member", "Profile, Search Console and Analytics roles."),
      g(S_HANDOVER, "Handing Over Accounts When A Vendor Ends", "What moves back to the practice."),
      g(S_PICK_AGENCY, "How To Pick A Healthcare Marketing Agency", "Questions to ask before you sign."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2806 search traffic dropped
  {
    slug: "google-search-traffic-dropped-what-a-practice-owner-checks",
    keyword: "google search traffic dropped on a medical practice website what the owner checks first",
    category: "How-to",
    title: "Google Search Traffic Dropped: What A Practice Owner Checks First",
    metaTitle: "Google Search Traffic Dropped? What To Check First",
    metaDescription:
      "Visits from Google fell on your practice website? A plain order of checks in Search Console, from the date range to technical issues. (561) 291-2681",
    answer:
      "Open Search Console, set the date range to sixteen months and compare the drop with the same period last year. Then see whether impressions and clicks both fell, look for technical or security problems, and check whether searches simply slowed for the season. Change nothing until you know which one it is.",
    author: AUTHOR,
    publishDate: PUB,
    dateModified: MOD,
    readMinutes: 7,
    sections: [
      h2("Start with the question Search Console can answer"),
      p(
        "A drop in visits from Google can have a dull cause and a serious one, and they look the same on a graph. The Performance report in Search Console is where Google reports how your site appeared in its results, so it is the right first stop. It shows clicks, impressions, click-through rate and average position, and it can group them by search query, page, country and device."
      ),
      p(
        "This guide is about visits from Google search. If calls or form requests dropped and you need a quick triage of the phones, the form and the profile, begin with [what to check in the first hour when calls or traffic drop](/guides/" + S_FIRST_HOUR + "), then come back here for the search side. If you have never opened the report, [how to read Google Search Console for a medical practice website](/guides/" + S_READ_GSC + ") is the place to learn it."
      ),
      h2("Step one: widen the date range"),
      p(
        "Google's own guidance for debugging a drop starts by changing the date filter to the last sixteen months. A drop that looks alarming over four weeks often turns out to be the same dip that appears every year at the same time. Then use the compare option to set the weeks that fell against the previous period and against the same weeks last year."
      ),
      h2("Step two: impressions, clicks or both"),
      p(
        "The pattern points to the cause. If both impressions and clicks fell, the site appeared less often, which suggests a technical problem, a ranking change or fewer people searching. If impressions held steady and clicks fell, the site is still being shown but fewer people choose it, which points to titles and descriptions or to a competitor's result looking more appealing."
      ),
      table(
        ["What you see", "What it usually points to"],
        ["Impressions and clicks both fell sharply, all at once", "A site-wide problem, such as the site being down or blocked"],
        ["Both fell slowly across many pages", "A change in rankings or in how many people search"],
        ["Impressions steady, clicks down", "Titles and descriptions, or a competing result"],
        ["One page or one group of pages fell", "A problem on those pages, such as a stray noindex"],
        ["The fall repeats every year at this time", "Seasonality, not a fault"]
      ),
      h2("Step three: rule out technical and security problems"),
      p(
        "Look at the page indexing report for a matching jump in errors, and read the security issues and manual actions reports for any message from Google. Google notes that technical issues can be site-wide, for example a site that was down, or limited to certain pages. A stray noindex setting on an important page tends to cause a slower slide than an outage. The guide on [the page indexing report explained](/guides/" + S_INDEXING + ") shows what each status means."
      ),
      p(
        "Also ask whether anything changed on the site in the days before the drop. A new theme, a plugin update, a moved page or an edited robots file are common triggers. Write the dates down next to the graph."
      ),
      h2("Step four: separate your site from the world"),
      p(
        "Pick the three search queries that used to bring the most visits and check them in Google Trends. If interest in those searches fell across the web, the drop belongs to the season or the topic and not to your site. If interest stayed level and only your visits fell, the cause is more likely on your side."
      ),
      h2("Step five: narrow the scope"),
      ul(
        "Sort the pages table by the change in clicks to see which pages lost the most.",
        "Filter by device to see whether phones and computers moved differently.",
        "Filter by search type so web results are not mixed with image results.",
        "Inspect one affected page with the URL inspection tool to see how Google last saw it."
      ),
      h2("What not to do"),
      p(
        "Avoid rewriting every page or changing the title on every page in a panic. Google notes that small shifts in position are normal and often need no action, and that after improving a site you should wait several weeks before reanalyzing. Make one change at a time, write down the date, and read the same report again later."
      ),
    ],
    faqs: [
      {
        q: "How big a drop is worth worrying about?",
        a: "Compare it with the same weeks last year first. A drop that matches an old pattern is probably seasonal. A sudden fall of both impressions and clicks that does not match last year deserves a closer look at the technical and security reports.",
      },
      {
        q: "Does a drop in Google traffic mean my site was penalized?",
        a: "Not usually. The manual actions report tells you if Google applied one, and it is empty on most sites. Most drops come from a technical change, a ranking shift, a seasonal pattern or competitors improving.",
      },
      {
        q: "Should I ask for the page to be reindexed straight away?",
        a: "Only after you have fixed something real. Reindexing a page that has not changed gives Google nothing new. Fix the cause first, then inspect the page and follow the steps Search Console offers.",
      },
      {
        q: "Where do calls and form requests fit in?",
        a: "Visits are only the first step. A fall in search visits matters because fewer people reach the page that has your phone number and form. Watch calls and form requests next to the visits so you know whether the practice felt the drop.",
      },
      {
        q: "How long before the numbers settle?",
        a: "Google says effects of changes can take weeks to months to show, so avoid judging a fix after a few days. Set a date a few weeks out, look at the same chart and write down what you see.",
      },
    ],
    citations: [SC_DEBUG, SC_PERF],
    links: [
      g(S_FIRST_HOUR, "What To Check In The First Hour", "Triage when calls or traffic drop."),
      g(S_READ_GSC, "How To Read Google Search Console", "The report this guide uses."),
      g(S_INDEXING, "The Page Indexing Report Explained", "What each status means."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2807 cost per new patient
  {
    slug: "cost-per-new-patient-for-a-primary-care-practice",
    keyword: "how to work out the cost per new patient from marketing for a primary care practice",
    category: "How-to",
    title: "How To Work Out The Cost Per New Patient For A Primary Care Practice",
    metaTitle: "How To Work Out Cost Per New Patient From Marketing",
    metaDescription:
      "A simple way to work out what each new patient cost your primary care practice, from spend, calls and first visits you already have. Call (561) 291-2681.",
    answer:
      "Add up what the practice spent on marketing in a month, then divide by the number of new patients who actually came in that month. Use the schedule, not the website, to count patients. Keep a second figure, the cost per call or form request, because new patients arrive weeks after they first inquire.",
    author: AUTHOR,
    publishDate: PUB,
    dateModified: MOD,
    readMinutes: 6,
    sections: [
      h2("The one-line formula"),
      p(
        "Cost per new patient is the total spent to attract patients in a period, divided by the number of new patients in that period. The sum is easy. What goes into each half is where practices go wrong, so most of this guide is about choosing what to count."
      ),
      h2("What counts as spend"),
      ul(
        "Fees paid to an agency or consultant for the period.",
        "Money paid to an ad platform, if the practice runs ads.",
        "Paid tools that exist for marketing, such as a call tracking number or a review request service.",
        "Printed or sponsored items aimed at attracting new patients."
      ),
      p(
        "Leave out the cost of seeing the patient, the front desk's normal salary and anything the practice would pay with or without marketing, such as the domain name renewal. Count the same items every month so the figure can be compared."
      ),
      h2("What counts as a new patient"),
      p(
        "A new patient is a person who had a first visit with the practice, whatever the way they found it. The best source is the practice's own schedule or records system, because that is where the first visit is written down. An analytics number cannot tell you who walked in."
      ),
      p(
        "Count only the first visit, not later visits, and count the month of the visit, not the month of the first call. Keep names and health details out of the sheet. A tally by month is enough."
      ),
      h2("Two numbers, not one"),
      p(
        "A patient who searches in the middle of the month may not be seen until the next one. So track both ends of the path. The first is cost per inquiry: spend divided by phone calls and form requests that the site and profile produced. The second is cost per new patient: spend divided by first visits. The gap between them is the share of inquiries that turned into visits, which the front desk influences as much as the marketing."
      ),
      table(
        ["Figure", "Where it comes from"],
        ["Spend for the month", "Invoices, the ad account and the card statement"],
        ["Phone calls and form requests", "Call tracking and Google Analytics key events"],
        ["Clicks and impressions from Google", "Search Console Performance report"],
        ["First visits", "The practice's own schedule, counted by month"],
        ["Where patients say they heard of you", "A question the front desk asks at booking"]
      ),
      h2("Getting calls and forms counted"),
      p(
        "Google Analytics describes a key event as an event that measures an action particularly important to the success of the business, and any event you collect can be marked as one. For a practice, the actions worth marking are a tap on the phone number and a submitted request form. The guide on [tracking phone calls from a medical website](/guides/" + S_CALLS + ") explains how to count calls without recording anything clinical."
      ),
      h2("Reading the result honestly"),
      p(
        "With a small practice, the numbers are small. Two or three new patients a month can swing the figure a great deal, so judge it over a quarter rather than one month. Referrals, repeat visits and word of mouth will also appear in your patient count, which makes the figure higher or lower than the true cost of marketing alone. Treat it as a trend line to watch, not a verdict."
      ),
      p(
        "If you are weighing ad spend, [what Google Ads costs a medical practice](/guides/" + S_ADS_COST + ") explains what drives a click price, and [the primary care patient acquisition playbook](/guides/" + S_PLAYBOOK + ") puts the channels in order. For a counseling practice with a small budget, see [splitting a small monthly marketing budget](/guides/" + S_BUDGET + ")."
      ),
    ],
    faqs: [
      {
        q: "Can I get cost per new patient from Google Analytics alone?",
        a: "No. Analytics shows visits and the actions marked as key events, such as calls and forms. Whether a caller became a patient is known only to the front desk. Pair the two sources on one sheet each month.",
      },
      {
        q: "Should referrals be included in the count of new patients?",
        a: "Count every first visit, then make a second column for patients who came from marketing. If the front desk asks how each person heard of you, you can see both the all-in figure and the marketing-only figure.",
      },
      {
        q: "What if I do not know where a patient came from?",
        a: "Leave that visit in the all-in count and label it unknown. Asking one question at booking improves the sheet quickly, and it never needs health details.",
      },
      {
        q: "Is a lower cost per patient always better?",
        a: "Not by itself. A very low figure with a full schedule is good news. A low figure that comes from cutting work that was feeding next month's calls can mislead. Read it beside the number of calls and visits.",
      },
      {
        q: "How often should I work it out?",
        a: "Every month, with a quarter-by-quarter look. A monthly row takes only a few minutes once the counts are on one sheet, and the trend becomes clear by the third row.",
      },
    ],
    citations: [GA_KEY, SC_PERF],
    links: [
      g(S_PLAYBOOK, "The Primary Care Patient Acquisition Playbook", "The channels in order."),
      g(S_ADS_COST, "What Google Ads Costs A Medical Practice", "What drives the click price."),
      g(S_BUDGET, "Splitting A Small Monthly Marketing Budget", "For a counseling practice."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2808 therapist near me
  {
    slug: "therapist-near-me-searches-and-how-a-practice-shows-up",
    keyword: "how a therapy practice shows up for therapist near me searches",
    category: "How-to",
    title: "How A Therapy Practice Shows Up For Therapist Near Me Searches",
    metaTitle: "How A Therapy Practice Shows Up For Therapist Near Me",
    metaDescription:
      "How a counseling practice appears for therapist near me searches on Google, and what to fix first on the profile and website. Call (561) 291-2681.",
    answer:
      "Google bases local results mainly on relevance, distance and prominence. A therapy practice can influence relevance and prominence by choosing accurate categories, keeping hours and details complete, and earning reviews. It cannot change distance. Start with a verified profile whose name, address and phone match the website, then build pages for each approach.",
    author: AUTHOR,
    publishDate: PUB,
    dateModified: MOD,
    readMinutes: 7,
    sections: [
      h2("What someone means by therapist near me"),
      p(
        "A person typing therapist near me is rarely browsing. They are often tired of a search that has already gone on for days, and they want a short list of names they can call or message today. Google answers with a map and a few listings, then a list of websites and directories below it."
      ),
      p(
        "This guide is about the map and the profile behind it, from the point of view of a counseling or therapy practice. A primary care office faces the same ranking factors, covered in [near me searches and how a primary care practice shows up for them](/guides/" + S_NEAR_ME + "). What differs for therapists is how clients search, where the practice sits, and how much of the work is offered by video."
      ),
      h2("The three factors Google names"),
      p(
        "Google's help page on improving local ranking says local results are mainly based on relevance, distance and prominence. Relevance is how well a profile matches what someone is searching for. Distance is how far each business is from the searcher. Prominence is how well known the business is, and more reviews and positive ratings can help. The same page says there is no way to request or pay for a better local ranking."
      ),
      table(
        ["Factor", "What a therapy practice can do"],
        ["Relevance", "Choose the categories that match how you practice and list the services in plain words"],
        ["Distance", "Nothing directly. State the real address or service area correctly and let Google measure"],
        ["Prominence", "Ask every client the same way for a review and reply to each one without health details"]
      ),
      h2("What to fix first on the profile"),
      ol(
        "Verify the profile. Google determines the verification method, and some profiles are verified instantly while a review can take up to five business days.",
        "Set the primary category to the one that best describes the practice, then add only categories that are true.",
        "Use the real business name. Google's guidelines say the name should reflect the real-world name and that extra words such as a tagline or location can lead to suspension.",
        "List every service and the age groups seen, in the words clients use, with no claims about results.",
        "Fill in the hours, the phone number and whether new clients are accepted, and keep them the same everywhere."
      ),
      p(
        "The guide on [name abbreviations and legal name consistency](/guides/" + S_NAME_CONSISTENCY + ") shows why small spelling differences between directories and the profile can cost you."
      ),
      h2("When the practice is at home or on video"),
      p(
        "Many therapists work from a home office or only by video, and they do not want a home address shown. That changes how the profile is set up, not whether it can exist. Two guides cover the cases: [a profile for a therapist who works from home](/guides/" + S_HOME_GBP + ") and [a profile for a telehealth-only practice without a storefront](/guides/" + S_TELEHEALTH_GBP + ")."
      ),
      h2("Make the website agree with the profile"),
      p(
        "A profile tells Google who you are. The website supplies the detail behind it. Give each approach and each group you see its own page, with the same phone number, a short plain description of what a first appointment involves and a clear way to ask for an appointment. Keep clinical claims out and keep client stories out."
      ),
      p(
        "Directory profiles can still send clients. [How a counseling practice treats Psychology Today and similar directory profiles](/guides/" + S_DIRECTORY + ") covers keeping them accurate without depending on them."
      ),
      h2("Measuring honestly"),
      p(
        "Check the profile's own report of calls, direction requests and website clicks each month, and read the Search Console report for the searches that bring people to the site. Do not expect to hold one position for every searcher, since results change with where the person is standing. A search from across town may show a different list than one from the next street."
      ),
    ],
    faqs: [
      {
        q: "Why does a closer practice sometimes appear above mine?",
        a: "Distance is one of the three factors Google names, and it is measured from the searcher. A practice nearer the person can appear higher even when yours has more reviews. This is not something a practice can change.",
      },
      {
        q: "Can a video-only therapist appear for near me searches?",
        a: "It depends on how the profile is set up, since Google ties local results to a location or a service area. The guide for telehealth-only practices explains the options, and the profile must follow Google's rules about real locations.",
      },
      {
        q: "Do reviews matter for a therapy practice?",
        a: "Google says more reviews and positive ratings can help local ranking. A practice should ask every client the same way, never filter who is asked, and reply without confirming that anyone was a client.",
      },
      {
        q: "Should the practice name include the city or specialty?",
        a: "No. Google's guidelines say extra information in the name is not permitted and can lead to suspension. Put the city and specialty in the categories, services and website pages instead.",
      },
      {
        q: "How quickly will a corrected profile show a change?",
        a: "There is no set time. Verification can take up to five business days, and ranking changes depend on the market and on competitors. Check the same report each month rather than each day.",
      },
    ],
    citations: [GBP_RANKING, GBP_VERIFY, GBP_GUIDELINES],
    links: [
      g(S_NEAR_ME, "Near Me Searches For A Primary Care Practice", "The same factors for primary care."),
      g(S_TELEHEALTH_GBP, "A Profile For A Telehealth-Only Practice", "When there is no storefront."),
      g(S_DIRECTORY, "Therapist Directory Profiles", "Keeping them accurate."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2809 monthly SEO report
  {
    slug: "what-a-monthly-seo-report-should-show-a-practice-owner",
    keyword: "what a monthly seo report should show a medical practice owner",
    category: "Checklist",
    title: "What A Monthly SEO Report Should Show A Practice Owner",
    metaTitle: "What A Monthly SEO Report Should Show A Practice",
    metaDescription:
      "What a good monthly SEO report shows a practice owner, what it can safely leave out, and the questions to ask when you read it. Call (561) 291-2681.",
    answer:
      "A useful monthly SEO report for a practice owner shows calls and form requests first, then Google clicks and impressions from Search Console, the searches that brought people in, what was changed this month and what happens next. If a month shows no movement, the report should say so plainly.",
    author: AUTHOR,
    publishDate: PUB,
    dateModified: MOD,
    readMinutes: 6,
    sections: [
      h2("Start with what the owner cares about"),
      p(
        "An owner wants to know whether the phone rang and whether people filled in the request form. A report that opens with a rankings chart and buries the call count has the order backwards. The first block should be the number of calls, form requests and any other patient inquiries, with last month and the same month last year beside it where that is available."
      ),
      h2("The parts of a good report"),
      table(
        ["Section", "What it should show"],
        ["Inquiries", "Calls and form requests this month, with the change from last month"],
        ["Google search", "Clicks and impressions from the Search Console Performance report"],
        ["Searches", "The searches that brought visits, and which pages they landed on"],
        ["Business Profile", "Calls, direction requests and website clicks from the profile report"],
        ["Work done", "A dated list of what changed on the site and the profile"],
        ["Next month", "What is planned, and what the practice must provide"]
      ),
      p(
        "Search Console's Performance report lists clicks, impressions, click-through rate and average position, and can group them by query, page, country and device. A good report picks the few that matter instead of pasting the whole table."
      ),
      h2("Numbers that mean little on their own"),
      ul(
        "Total visits with no split between search, direct and referral sources.",
        "Rank for the practice's own name, which almost always appears first.",
        "Impressions reported without clicks.",
        "A list of keywords with positions but no sign of which ones brought a call."
      ),
      p(
        "None of these is wrong to include. They become misleading when they stand in for calls and form requests."
      ),
      h2("Questions to ask when you read it"),
      ol(
        "Where did this month's calls come from, and how were they counted?",
        "What changed on the site or profile, and on what date?",
        "Which pages produced the form requests?",
        "If nothing moved, what is the plan and what will be checked next?",
        "Is there a number in this report that I could not check myself?"
      ),
      p(
        "That last question is the test. Every figure should trace back to a source you can open, such as the Search Console property, the analytics account or the profile dashboard. The guide on [how to read Google Analytics 4 reports each month](/guides/" + S_GA4_MONTHLY + ") helps you check the analytics side."
      ),
      h2("When two reports disagree"),
      p(
        "A vendor's call count and the practice's own count will often differ, because each counts a different thing. One counts taps on the phone number, another counts connected calls. The guide on [comparing two marketing reports that count calls and forms differently](/guides/" + S_COMPARE_REPORTS + ") shows how to line them up."
      ),
      h2("Reports and the invoice"),
      p(
        "A report should also let the owner match the work to what was paid for. [Checking a marketing vendor's monthly invoice against the work delivered](/guides/" + S_INVOICE + ") gives a short routine for doing that every month."
      ),
      h2("A sample first page"),
      p(
        "A first page that works is short. It says how many calls and form requests the practice received this month and last month, how many clicks Google sent to the site, which three searches brought the most visits, and which two changes were made. A short plain note under it names anything that went wrong, such as a page that stopped loading, and says when it was fixed."
      ),
      p(
        "Ask for the same layout every month. A report whose shape keeps changing makes it hard to see whether anything improved, and it can hide a weak month by moving the numbers around."
      ),
      h2("A report that admits a quiet month"),
      p(
        "Search results move slowly, and some months show little. A good report says so, explains what was checked and names the next step. A report that always shows progress, whatever happened, is worth questioning."
      ),
    ],
    faqs: [
      {
        q: "How long should a monthly SEO report be?",
        a: "One or two pages the owner can read in a few minutes. Detailed tables can sit in an appendix, but the first page should answer whether more people called or asked for an appointment.",
      },
      {
        q: "Should the report include rankings?",
        a: "Rankings can be useful when they cover the searches that matter for the practice, and when they are shown beside calls. On their own they say little, since results vary by where the searcher stands.",
      },
      {
        q: "Who should own the reporting accounts?",
        a: "The practice. Search Console and analytics should be set up under accounts the practice controls, with the vendor added as a user, so the history stays if the vendor changes.",
      },
      {
        q: "Does a practice need a report if the work is small?",
        a: "Yes, a short one. Even a few lines listing calls, forms, clicks and the month's changes keep everyone honest and give the owner a record to compare month to month.",
      },
      {
        q: "What if the report only shows good news?",
        a: "Ask for the raw numbers behind it. A report that never mentions a bad month, a dropped page or a missed target may be leaving things out. You are entitled to see the same data the vendor sees.",
      },
    ],
    citations: [SC_PERF, GA_KEY],
    links: [
      g(S_COMPARE_REPORTS, "Comparing Two Reports From Different Vendors", "When the counts disagree."),
      g(S_GA4_MONTHLY, "How To Read Google Analytics 4 Each Month", "The analytics side."),
      g(S_INVOICE, "Checking A Vendor Invoice Against The Work", "A monthly routine."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2812 visitors but no calls
  {
    slug: "website-visitors-but-no-calls-at-a-primary-care-practice",
    keyword: "website visitors but no calls primary care practice",
    category: "How-to",
    title: "Website Visitors But No Calls At A Primary Care Practice",
    metaTitle: "Website Visitors But No Calls? Where To Look First",
    metaDescription:
      "Visitors are coming to your primary care website but the phone is quiet. The order of checks, from tracking to the first screen. Call (561) 291-2681.",
    answer:
      "When a primary care website has visitors but few calls, check four things in order: whether calls are being counted at all, whether the visitors are the right people, whether the page they land on shows a phone number and an appointment request at once on a phone, and whether the office answers.",
    author: AUTHOR,
    publishDate: PUB,
    dateModified: MOD,
    readMinutes: 7,
    sections: [
      h2("First, are calls being counted?"),
      p(
        "A quiet phone and an uncounted phone look the same in a report. Before changing the site, confirm the number of calls the office actually received this month and compare it with what analytics shows. Google Analytics describes a key event as an event that measures an action particularly important to the business, and a tap on the phone number or a submitted form can be marked as one. If neither has been set up, the report will show visitors and nothing else."
      ),
      p(
        "The guide on [tracking phone calls from a medical website](/guides/" + S_CALLS + ") explains how to count taps without recording anything clinical. Ask the front desk to note how many new patients mention the website this week. A rough tally is enough to tell a measurement gap from a real gap."
      ),
      h2("Second, are the visitors the right people?"),
      p(
        "Ten thousand visits from people searching for a medical condition are not the same as a hundred visits from people searching for a doctor near them. Open the Search Console Performance report and look at the queries and pages. If most of the visits come to general information pages, the site is being used as a reference library, and few readers are looking for an appointment."
      ),
      p(
        "That is not a failure. It means the information pages need a clear next step for the reader who does want a visit, and the pages that serve new patients need to be easier to reach. The guide on [reading the landing pages report](/guides/" + S_LANDING + ") shows which pages new visitors enter on."
      ),
      h2("Third, what does a phone visitor see?"),
      p(
        "Open your own site on a phone, as a stranger would. Without scrolling, can you see the practice name, the city, a tap-to-call button and a way to request an appointment? Read [the click-to-call button and mobile layout guide](/guides/" + S_CLICK_CALL + ") for what should be on that first screen."
      ),
      ul(
        "The phone number should be a link that dials when tapped.",
        "The form should ask for a name, a phone number and a short reason, and nothing clinical.",
        "Hours, the address and whether new patients are accepted should be visible without a menu.",
        "The page should load without a long wait on a mobile connection."
      ),
      h2("Fourth, where do visitors drop out?"),
      p(
        "Once calls and forms are counted, a funnel in analytics shows how many people who land on a page go on to the contact page and then submit a request. [Google Analytics funnel exploration from landing page to form request](/guides/" + S_FUNNEL + ") walks through building one. The step with the largest drop is the page to fix first."
      ),
      h2("Fifth, does the office pick up?"),
      p(
        "Some practices find that the website works and the calls are lost on the other end: unanswered during lunch, sent to voicemail, or answered by a menu that is hard to follow. Ask the office for a record of missed calls from the phone provider and compare it with the hours listed on the site and the profile. A caller who gets no answer often tries the next practice."
      ),
      h2("Put it in order"),
      table(
        ["Check", "How you know"],
        ["Calls are counted", "Analytics events match the office's own tally"],
        ["Visitors are patients", "Search Console shows searches for a doctor, not only for information"],
        ["First screen works", "You can call or request an appointment without scrolling on a phone"],
        ["The path is short", "A funnel shows where most people leave"],
        ["The phone is answered", "The provider's call log shows few missed calls during listed hours"]
      ),
      p(
        "Work down the list and change one thing at a time. The [primary care patient acquisition playbook](/guides/" + S_PLAYBOOK + ") puts these checks into the wider picture of how a practice gets found."
      ),
    ],
    faqs: [
      {
        q: "How many visitors should produce one call?",
        a: "There is no standard ratio, since it depends on who is visiting and which pages they see. Compare your own months with each other instead, and watch whether changes to the first screen move the count.",
      },
      {
        q: "Could the visitors be bots?",
        a: "Some are. Analytics filters out much automated traffic, but not all of it. If visits are high and engagement is very low, compare with Search Console clicks, which count people who clicked from Google.",
      },
      {
        q: "Does adding a pop-up form help?",
        a: "Not necessarily. A pop-up can annoy a patient looking for a phone number. Make the number and the request button visible first, and test other changes one at a time.",
      },
      {
        q: "Should the practice buy ads to get more visitors?",
        a: "Not until the site converts the visitors it has. Ads send more people to the same first screen, so a weak page loses more money. Fix tracking and the first screen, then decide.",
      },
      {
        q: "How can the front desk help measure this?",
        a: "Ask every new patient how they found the practice and write the answer on a tally sheet, without health details. After a month the tally shows whether calls from the website are being missed by tracking.",
      },
    ],
    citations: [GA_KEY, SC_PERF],
    links: [
      g(S_LANDING, "Reading The Landing Pages Report", "Which pages new visitors enter on."),
      g(S_FUNNEL, "Funnel Exploration From Landing Page To Form Request", "Where visitors drop out."),
      g(S_PLAYBOOK, "The Primary Care Patient Acquisition Playbook", "The channels in order."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2811 first 90 days therapy practice
  {
    slug: "first-90-days-of-marketing-for-a-new-therapy-practice",
    keyword: "first 90 days of marketing for a new therapy practice",
    category: "Playbook",
    title: "The First 90 Days Of Marketing For A New Therapy Practice",
    metaTitle: "First 90 Days Of Marketing For A New Therapy Practice",
    metaDescription:
      "A plain plan for the first three months of marketing a new therapy practice: the profile, the website, reviews and what to measure. Call (561) 291-2681.",
    answer:
      "In the first three months, a new therapy practice should secure its name and accounts, get the Google profile verified, publish a small accurate website, set up call and form tracking, and then build one page per approach and start a steady review request. Measure calls and form requests monthly. No plan can promise results.",
    author: AUTHOR,
    publishDate: PUB,
    dateModified: MOD,
    readMinutes: 8,
    sections: [
      h2("A plan for the owner of a one- or two-clinician practice"),
      p(
        "A new therapy practice has two jobs at once: seeing clients and being found. Marketing in the first months is mostly about doing a small number of things correctly and in the right order, because a mistake in the first week, such as an inconsistent name, is slow to repair. The plan below is for a private practice and assumes one or two clinicians and a modest budget."
      ),
      p(
        "A primary care office opens differently, and its list is in the [new practice marketing checklist](/guides/" + "new-practice-marketing-checklist" + "). This one is for counseling and therapy, where clients search by approach and availability, directories play a larger part, and many clinicians offer video visits."
      ),
      h2("Days 1 to 30: names, accounts and the profile"),
      ol(
        "Settle the practice name and write it one way: spelling, punctuation and abbreviations. Use that exact form everywhere.",
        "Set up a business phone number and email that belong to the practice, not a personal cell.",
        "Claim and verify the Google Business Profile. Google decides the verification method, and a review can take up to five business days.",
        "Choose the categories that match how you practice, and write the services list in plain words with no claims about results.",
        "Publish a small website: a home page, one page per approach, an about page for each clinician, a contact page and a privacy page.",
        "Set up call and form tracking, and a Search Console property under the practice's own account."
      ),
      p(
        "If the opening date is a few weeks away, the guide on [an opening date and coming-soon page for a new counseling practice on Google](/guides/" + S_OPENING + ") explains how to show the profile before the doors open."
      ),
      h2("Days 31 to 60: pages, directories and reviews"),
      ul(
        "Add one page for each approach and each group you see, with a short description of what a first appointment involves.",
        "Create or update the profile on the directories clients use, with the same name, address and phone number as the site.",
        "Begin asking every client the same way for a review, after the working relationship is established, and never ask for details of treatment.",
        "Reply to each review without confirming that the person is a client."
      ),
      p(
        "Directory profiles can send inquiries from the first week, while a new website takes longer to appear. Keep both accurate. The article on [Psychology Today versus Google SEO for therapists](/blog/psychology-today-vs-google-seo-for-therapists) looks at how the two compare, and [Google Business Profile for mental health therapists](/blog/google-business-profile-for-mental-health-therapists) covers the profile itself."
      ),
      h2("Days 61 to 90: read the numbers and adjust"),
      p(
        "By the third month, there is something to read. Open the Search Console Performance report to see which searches brought visits, open the profile's own report for calls and direction requests, and count form requests. Write down the totals for each month in one row of a sheet."
      ),
      ul(
        "Which pages receive visits but no inquiries?",
        "Which approaches do clients ask about on the phone that have no page yet?",
        "How many inquiries became first appointments, counted from the schedule?",
        "Which review requests worked, and which were forgotten?"
      ),
      p(
        "Use the answers to decide the next quarter, not to chase a single number. Early months often show few visits, and that is normal for a new site."
      ),
      h2("What this plan does not promise"),
      p(
        "It does not promise a ranking, a number of clients or a date. Google decides how it shows a new practice, and competitors, location and the time of year all play a part. What the plan does is remove avoidable mistakes and give the practice a record to learn from."
      ),
    ],
    faqs: [
      {
        q: "Should a new practice use directories or a website first?",
        a: "Both, in the same month. A directory profile can be live in days, while a website and a Google profile take longer to build visibility. Keep the name, address and phone number identical on all of them.",
      },
      {
        q: "How much should a new therapy practice spend?",
        a: "That depends on the practice and its goals, and this guide does not set a figure. Decide the monthly amount first, then use the guide on splitting a small budget to divide it between the profile, site and directories.",
      },
      {
        q: "Do I need ads in the first three months?",
        a: "Not necessarily. Ads can add visits quickly, but they send people to a site that needs to be ready. Many new practices wait until the profile, site and tracking work, then decide with real numbers.",
      },
      {
        q: "Can I use client testimonials on the website?",
        a: "Be careful. Therapists have confidentiality duties, and the profile and directories hold reviews that clients write themselves. Keep testimonials and client stories off the site unless your licensing board and attorney confirm the wording.",
      },
      {
        q: "When should I hire help?",
        a: "When the basics are done and the practice is full enough that marketing tasks compete with seeing clients. Ask who will own each account before you sign, and keep the practice as owner of all of them.",
      },
    ],
    citations: [GBP_VERIFY, SC_PERF],
    links: [
      g("new-practice-marketing-checklist", "New Practice Marketing Checklist", "The primary care version."),
      g(S_OPENING, "Opening Date And Coming-Soon Page On Google", "For a new counseling practice."),
      g(S_BUDGET, "Splitting A Small Monthly Marketing Budget", "For a counseling practice."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2814 another business using the name
  {
    slug: "another-business-using-your-practice-name-on-google",
    keyword: "another business using your practice name on google",
    category: "How-to",
    title: "Another Business Using Your Practice Name On Google",
    metaTitle: "Another Business Using Your Practice Name On Google",
    metaDescription:
      "Another business appears on Google with your practice name. How to tell which kind it is, what to document and where to report it. Call (561) 291-2681.",
    answer:
      "First work out which of three things you are looking at: your own duplicate listing, an unrelated business that happens to share the name, or a listing that pretends to be you. Document it, then use the matching route: merge or remove the duplicate, suggest an edit or report a policy violation. Name disputes can need an attorney.",
    author: AUTHOR,
    publishDate: PUB,
    dateModified: MOD,
    readMinutes: 7,
    sections: [
      h2("Three different problems with one symptom"),
      p(
        "A patient says they found your practice on Google, but the phone number was wrong. You search your own name and a second listing appears. The cause decides the fix, and the three causes are easy to confuse."
      ),
      table(
        ["What you see", "What it usually is"],
        ["Your address and phone, a second listing", "A duplicate of your own profile"],
        ["The same name, a different address and services", "An unrelated business with a similar name"],
        ["Your name, photos or wording with a different phone number", "A listing that misrepresents you"]
      ),
      h2("Step one: document before you act"),
      ul(
        "Take screenshots of the listing, showing the name, address, phone number, category and the date.",
        "Copy the listing's web address from the browser bar.",
        "Note any reviews that appear to be about your practice but are on the other listing.",
        "Write down how a patient found it, if a patient told you."
      ),
      p(
        "Keep these in a folder and do not contact the other business yet. A calm record helps if you later need to report the listing or consult an attorney."
      ),
      h2("Step two: check whether it is your own duplicate"),
      p(
        "Most second listings turn out to be duplicates: an old address, a former provider who set up a listing, or an automatically created page. The guide on [finding and fixing duplicate Google Business Profile listings](/guides/" + S_DUPES + ") explains how to find each one and decide which is correct. If the listing is yours, the fix is in your hands."
      ),
      h2("Step three: if it belongs to someone else"),
      p(
        "Google's guidelines say a business name should reflect the real-world name used consistently on the storefront, website and stationery, and that adding unnecessary information to a name is not permitted. Two unrelated businesses can honestly share a name, and a similar name is not by itself a violation. A listing that uses your name to appear to be you is different."
      ),
      p(
        "Google's help pages say that for a profile you do not manage you can suggest an edit, which Google reviews before it changes the listing, and there is a separate form for reporting a violation of its policies. Use the suggestion route for a wrong detail and the report for misrepresentation. Neither is instant, and Google does not give a date."
      ),
      h2("When it goes beyond Google"),
      p(
        "A copied website, a social media account using your logo or a business that markets itself as yours is a wider problem. The guide on [a copycat website or fake social profile impersonating a medical practice](/guides/" + S_COPYCAT + ") covers the steps outside Google. If the problem is about the right to use a name, the practice should speak to an attorney, since this guide cannot advise on that."
      ),
      h2("Protect your own listing meanwhile"),
      ul(
        "Make sure the name on your profile is written exactly as on your website and directories.",
        "Check that your hours, address and phone number are correct, so patients who find the right listing get the right information.",
        "Reply to reviews that were written about your practice on your own listing."
      ),
      p(
        "The guide on [practice name abbreviations and legal name consistency](/guides/" + S_NAME_CONSISTENCY + ") helps keep your own name from drifting."
      ),
    ],
    faqs: [
      {
        q: "Can I make Google remove a business that shares my name?",
        a: "Not just for sharing a name. Unrelated businesses may legitimately use similar names. Google acts when a listing violates its policies, for example by misrepresenting who the business is or by adding extra content to the name.",
      },
      {
        q: "What if patients are leaving reviews on the wrong listing?",
        a: "Document them, and report the listing if it misrepresents your practice. Meanwhile make it easy for patients to find the right profile, with a link on your website and the same name everywhere.",
      },
      {
        q: "Should I contact the other business directly?",
        a: "Usually not at first. Document the listing, check whether it is a duplicate of your own, and use Google's reporting routes. If the other business is clearly innocent, a short polite note may clear it up, but your attorney can advise on that.",
      },
      {
        q: "Does a trademark help here?",
        a: "It can affect what a business may call itself, but that is a legal question outside this guide. Ask an attorney about it, and do not rely on a trademark claim to settle a Google listing.",
      },
      {
        q: "How do I stop it from happening again?",
        a: "You cannot stop another business from existing, but you can keep your listing verified, accurate and consistent, and check the search results for your name from time to time so you find a problem early.",
      },
    ],
    citations: [GBP_GUIDELINES, GBP_EDITS],
    links: [
      g(S_DUPES, "Fix Duplicate Google Business Profile Listings", "When the second listing is yours."),
      g(S_COPYCAT, "Copycat Website Or Fake Social Profile", "When it goes beyond Google."),
      g(S_NAME_CONSISTENCY, "Practice Name And Legal Name Consistency", "Keep your own name steady."),
      LOC,
    ],
  },
];
