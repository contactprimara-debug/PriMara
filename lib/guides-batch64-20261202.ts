// -- Guides batch 64 - 2026-12-02 --
// Guides from the Command Center queue (rows 2329, 2330, 2334), built by the page factory to
// ~/Primara-Clients/PAGE-STANDARD.md. Primary care and counseling practice owner audience only. Sources fetched and
// read before writing (2026-12-02): Google Analytics Help (Tech details report; Monitor events in DebugView),
// 42 CFR 424.516 (Cornell LII, reporting requirements for enrolled providers). Plain practical guidance, no legal
// advice, no clinical claims, no outcome promises, no patient details, no prices.

import type { Guide, GuideSection } from "@/lib/guides";

const h2 = (text: string): GuideSection => ({ type: "h2", text });
const h3 = (text: string): GuideSection => ({ type: "h3", text });
const p = (text: string): GuideSection => ({ type: "p", text });
const ul = (...items: string[]): GuideSection => ({ type: "ul", items });
const ol = (...items: string[]): GuideSection => ({ type: "ol", items });
const table = (headers: [string, string], ...rows: [string, string][]): GuideSection => ({ type: "table", headers, rows });

const GA_TECH = {
  publisher: "Google Analytics Help",
  label: "Tech details report",
  href: "https://support.google.com/analytics/answer/12980150",
};
const GA_DEBUG = {
  publisher: "Google Analytics Help",
  label: "Monitor events in DebugView",
  href: "https://support.google.com/analytics/answer/7201382",
};
const CFR_424_516 = {
  publisher: "Cornell Legal Information Institute",
  label: "42 CFR 424.516 - Additional provider and supplier requirements for enrolling and maintaining active enrollment status in the Medicare program",
  href: "https://www.law.cornell.edu/cfr/text/42/424.516",
};

const LOC = { href: "/locations/medical-seo-west-palm-beach", label: "Medical SEO In West Palm Beach", description: "How we help practices get found." };

export const guidesPartForty27: Guide[] = [
  // ---------------------------------------------------------------- 2329
  {
    slug: "reading-the-google-analytics-tech-details-report-to-see-which-phones-and-browsers-visitors-use-on-a-counseling-practice-website",
    keyword: "reading the Google Analytics Tech details report to see which phones and browsers visitors use on a counseling practice website",
    category: "How-to",
    title: "Reading the Tech Details Report for a Counseling Practice Site",
    metaTitle: "GA4 Tech Details Report for a Counseling Site",
    metaDescription:
      "Open the Google Analytics Tech details report to see device category, browser and screen size for a counseling practice website. Call (561) 291-2681.",
    answer:
      "The Tech details report in Google Analytics 4 shows which device categories, browsers, operating systems and screen sizes visitors use. A counseling practice opens it under Reports, then Tech, then Tech details, and checks that the phone share is large enough to justify testing the site on phones first.",
    author: "Gio LaRoche",
    publishDate: "2026-12-02T20:00:00Z",
    dateModified: "2026-12-02",
    readMinutes: 6,
    sections: [
      h2("Find out what visitors hold in their hands"),
      p(
        "Most counseling practice owners look at the website on an office computer. Many visitors do not. People looking for support often search late in the evening, on their own phone, away from anyone else. The Tech details report in Google Analytics 4 shows what those visitors actually use, so the practice tests the right screens first."
      ),
      p(
        "Google describes it as a pre-made detail report that helps you identify the technology people use to reach the website, including browser, screen resolution, app version and operating system. For a practice website the app version row will stay empty, and the rest is useful."
      ),
      h2("How to open it"),
      ol(
        "Sign in to Google Analytics and choose the practice website property.",
        "From the left menu, select Reports.",
        "Select Tech, then Tech details.",
        "Set the date range to the last full month."
      ),
      p(
        "If the report is not in the left menu, Google says an Editor or Administrator can add it. Ask whoever manages the account instead of building it from scratch."
      ),
      h2("The rows that matter to a practice"),
      table(
        ["Dimension", "What Google says it is, and why a practice cares"],
        ["Device category", "Desktop, mobile or tablet. The first row to read, because it tells you how much of the site is seen on phones."],
        ["Browser", "The browser the visit came from, such as Chrome, Edge, Firefox or Safari. Shows which browsers need a test."],
        ["Operating system", "Examples include Android, iOS, Windows and Chrome OS. Pairs with the browser to find the common combinations."],
        ["Screen resolution", "The size of the visitor's screen window. Helps you spot a layout that breaks on a narrow phone."],
        ["Device model", "The phone or tablet model name. Useful when one specific model keeps appearing."],
      ),
      p(
        "Google adds that an Editor or Administrator can add or remove dimensions in the report, so if one of these rows is missing from the table, ask the account owner to add it."
      ),
      h2("A five-minute reading"),
      ol(
        "Read the device category rows and write down the share of mobile, desktop and tablet.",
        "Read the browser rows and note the top two.",
        "Read the operating system rows and note the top two.",
        "Compare any engagement column the report shows for mobile and desktop. A large gap suggests the phone experience is weaker."
      ),
      h3("What a gap tells you"),
      p(
        "If mobile visits are the majority but mobile engagement is far lower, test the site on an actual phone. Look at the phone number, the scheduling button and the contact form before touching anything else. Our guide to the click-to-call button and mobile layout lists what to check."
      ),
      h2("Turn the numbers into a test list"),
      p(
        "Write a short test list from the report. It should name the two top browsers, the two top operating systems and the narrowest screen size you see regularly. Before any change goes live, open the page on each one. A practice does not need a lab for this. A staff phone, a second browser and a window dragged narrow will cover most of it."
      ),
      ul(
        "Open the page in each top browser on a computer.",
        "Open it on one iPhone and one Android phone if the staff have them.",
        "Tap the phone number and confirm the dialer opens.",
        "Submit the form with test words only and confirm the thank-you page loads."
      ),
      h2("What the report cannot tell you"),
      p(
        "The report counts devices and browsers, not people, and it cannot say who a visitor is or why they came. Do not try to use it to learn anything about an individual. Keep the reading to shares and trends: how much of the audience is on phones, and which browsers deserve a test."
      ),
      p(
        "Also remember that device data comes from the analytics tag. A visitor whose browser blocks the tag does not appear, so treat the shares as a guide to proportions and not an exact head count."
      ),
      h2("When to look again"),
      p(
        "Check the report once a quarter, and again after any redesign or large change to the phone page. If the mobile share rises a few points, that is normal drift. If it jumps suddenly, ask whether a new directory listing or a text message campaign is sending phone visitors to the site."
      ),
    ],
    faqs: [
      {
        q: "Where is the Tech details report?",
        a: "Select Reports in the left menu, then Tech, then Tech details. If it is missing, an Editor or Administrator can add it.",
      },
      {
        q: "What does device category show?",
        a: "Google lists desktop, mobile and tablet as the categories. It tells you the share of visits from each type of device.",
      },
      {
        q: "Does the report show who the visitors are?",
        a: "No. It counts devices, browsers and screen sizes only, and a practice should never use analytics to identify an individual.",
      },
      {
        q: "Why is the app version row empty?",
        a: "App version applies to mobile apps. A practice website has no app, so that row stays empty.",
      },
      {
        q: "How often should the practice check it?",
        a: "About once a quarter, and again after any redesign or major change to the phone page.",
      },
    ],
    citations: [GA_TECH],
    links: [
      { href: "/guides/click-to-call-button-and-mobile-layout-for-a-medical-practice-website", label: "Click-To-Call Button And Mobile Layout", description: "What to check on a phone." },
      { href: "/guides/mobile-first-indexing-explained-for-a-medical-practice-website", label: "Mobile-First Indexing Explained", description: "Why the phone version matters." },
      { href: "/guides/checking-a-website-change-in-a-second-browser-and-on-an-older-phone-before-telling-the-team-it-is-live", label: "Checking A Change On Another Browser And Phone", description: "A short test routine." },
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2330
  {
    slug: "reporting-a-practice-location-change-to-the-medicare-contractor-within-30-days-as-a-checklist-for-a-primary-care-practice",
    keyword: "reporting a practice location change to the Medicare contractor within 30 days as a checklist for a primary care practice",
    category: "Checklist",
    title: "Reporting a Practice Location Change to Medicare: A Checklist",
    metaTitle: "Medicare Practice Location Change Checklist",
    metaDescription:
      "A plain checklist for a primary care practice that moves: the 30-day Medicare reporting rule, what else to update, and who to ask. Call (561) 291-2681.",
    answer:
      "A federal rule says physicians and other practitioners enrolled in Medicare must report a change, addition or deletion of a practice location to their Medicare contractor within 30 days. A primary care practice that moves should put that report on the move checklist, beside the website and Google profile updates.",
    author: "Gio LaRoche",
    publishDate: "2026-12-02T20:05:00Z",
    dateModified: "2026-12-02",
    readMinutes: 6,
    sections: [
      h2("The update that is not on a marketing checklist"),
      p(
        "Most office move checklists cover the website, the Google Business Profile, directory listings and the voicemail greeting. A primary care practice enrolled in Medicare has one more item that is not about marketing at all. Federal rules put a clock on telling Medicare where you now practice."
      ),
      p(
        "This guide is a plain-language checklist, not legal or billing advice. Whether it applies to your practice depends on how you are enrolled, so confirm the details with your Medicare contractor or billing specialist."
      ),
      h2("What the regulation says"),
      p(
        "The rule is 42 CFR 424.516. In paragraph (d), it covers physicians, nonphysician practitioners, and physician and nonphysician practitioner organizations. It says they must report certain events to their Medicare contractor within set timeframes. Within 30 days they must report a change of ownership, any adverse legal action, and a change, addition or deletion of a practice location. All other changes in enrollment must be reported within 90 days."
      ),
      table(
        ["Event", "Reporting window in the rule"],
        ["Change, addition or deletion of a practice location", "Within 30 days"],
        ["Change of ownership", "Within 30 days"],
        ["Adverse legal action", "Within 30 days"],
        ["All other changes in enrollment", "Within 90 days"],
      ),
      p(
        "Other provider and supplier types are covered in a separate paragraph of the same rule, with timeframes of their own. A practice that is unsure which paragraph applies should ask the contractor, not guess."
      ),
      h2("A checklist for the move"),
      ol(
        "Write down the date the new address becomes the practice location. The reporting clock is easier to track from a written date.",
        "Ask the billing specialist or enrollment contact which Medicare contractor the practice reports to, and how the change is submitted.",
        "Submit the location change within the 30 days the rule allows, and keep the confirmation.",
        "Check the practitioner's public directory entries, including the NPI Registry record, so they show the new address.",
        "Update commercial insurance directories, which are separate from Medicare and have their own forms.",
        "Update the website, Google Business Profile and phone listings on the day of the move."
      ),
      p(
        "The last two items are where most practices already have a routine. Our office move checklist walks through every listing and page, and the guide to NPI and insurance directory accuracy explains why the public records should match."
      ),
      h2("Keep the public records consistent"),
      p(
        "A patient who looks up the practice on a Medicare directory and finds one address, then sees another on the website, may go to the wrong place or decide the practice has closed. Matching records protect the patient, and they also protect the practice from missed visits in the first weeks after a move."
      ),
      h3("One owner for the whole change"),
      p(
        "Give the move to one named person, and put the Medicare report, the insurer updates and the website changes on the same sheet. Date each line when it is done. If a line stays open after thirty days, someone has to notice."
      ),
      h2("What this checklist is not"),
      p(
        "It is not a billing manual and it does not replace the contractor's own instructions. It also does not cover what to tell patients about the move, which is a separate task. For that wording, see our notice for a move within the same city, written without health details."
      ),
      p(
        "Finally, rules change. Read the current text of the regulation before relying on this guide, and treat the contractor's instructions as the final word for your enrollment."
      ),
    ],
    faqs: [
      {
        q: "How soon must a practice location change be reported to Medicare?",
        a: "Within 30 days, according to 42 CFR 424.516(d) for physicians, nonphysician practitioners and their organizations enrolled in Medicare.",
      },
      {
        q: "What about other changes in enrollment?",
        a: "The same paragraph says all other changes in enrollment must be reported within 90 days.",
      },
      {
        q: "Does this apply to every practice?",
        a: "Only to practitioners and organizations enrolled in Medicare, and other provider types have their own paragraph. Confirm with your Medicare contractor.",
      },
      {
        q: "Is this legal advice?",
        a: "No. It is a plain checklist that points to the regulation. Questions about your enrollment belong with the contractor or a billing specialist.",
      },
      {
        q: "Does it replace updating the website and Google profile?",
        a: "No. The Medicare report is one more line on the move checklist, beside the website, the profile and the directories.",
      },
    ],
    citations: [CFR_424_516],
    links: [
      { href: "/guides/office-move-checklist-for-a-medical-practice-update-every-listing-and-page", label: "Office Move Checklist", description: "Every listing and page." },
      { href: "/guides/npi-registry-and-insurance-directory-data-accuracy-for-a-medical-practice", label: "NPI And Directory Accuracy", description: "Keep public records matching." },
      { href: "/guides/office-move-within-the-same-city-notice-for-a-counseling-practice", label: "Office Move Notice", description: "What to tell patients." },
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2334
  {
    slug: "plain-checklist-for-confirming-the-google-analytics-tag-still-fires-after-a-website-theme-or-plugin-update-on-a-medical-practice-site",
    keyword: "a plain checklist for confirming the Google Analytics tag still fires after a website theme or plugin update on a medical practice site",
    category: "Checklist",
    title: "Checking the Analytics Tag After a Theme or Plugin Update",
    metaTitle: "Check the Analytics Tag After a Site Update",
    metaDescription:
      "A plain checklist to confirm Google Analytics still records events after a theme or plugin update, using DebugView on your own device. Call (561) 291-2681.",
    answer:
      "After a theme or plugin update, confirm the Google Analytics tag still fires by turning on debug mode for your own device through Tag Assistant, then opening DebugView and tapping the phone number and submitting a test form. If the events do not appear, tell the web provider the same day.",
    author: "Gio LaRoche",
    publishDate: "2026-12-02T20:10:00Z",
    dateModified: "2026-12-09",
    readMinutes: 6,
    sections: [
      h2("A silent break is the expensive kind"),
      p(
        "A theme or plugin update can remove the Google Analytics tag without any visible change. The site looks the same, the phone number still works, and the reports quietly flatten. Weeks later the owner sees a month with almost no recorded form requests and does not know whether leads dried up or the counting stopped."
      ),
      p(
        "The fix is a short check on the day of any update. It takes about ten minutes, and it uses a feature Google built for exactly this job."
      ),
      h2("What DebugView is"),
      p(
        "Google describes DebugView as a screen that displays the events and user properties Analytics collects from a user in real time, so you can troubleshoot as you install tags or step through live activity. You must enable debug mode to use it. For a practice website, the safest approach is to enable it for your own device only."
      ),
      p(
        "Google explains that you can enable debug mode for your personal device through Google Tag Assistant, at tagassistant.google.com, or through preview mode in Tag Manager. Tag Assistant adds a parameter to your website address to switch debug mode on. Enabling it for all visitors needs a change to the tag configuration, which a practice should not do for a quick check."
      ),
      h2("The checklist"),
      ol(
        "Before the update, write down the events the site should record: page views, the phone number tap and the form request.",
        "After the update, open Tag Assistant and connect it to the practice website.",
        "On the same device, open Admin in Google Analytics, then DebugView, under the data display section.",
        "Load a page and tap the phone number link. Watch the seconds stream, which lists events from the last 60 seconds.",
        "Submit the contact form using test words only, and watch for the form request event to appear.",
        "Click each event and confirm its parameters contain no names, numbers or message text."
      ),
      p(
        "If page views appear but the phone tap or the form event does not, the tag is installed and a trigger broke. If nothing appears at all, the tag itself was removed or blocked. A missing source or landing page can also show up as (not set), and [what the value (not set) means in Google Analytics](/guides/what-the-value-not-set-means-in-google-analytics-reports-and-the-common-causes-for-a-primary-care-practice-website) lists the common causes by column."
      ),
      h2("Reading the three columns"),
      table(
        ["Column", "What it shows"],
        ["Seconds stream", "Events logged in the last 60 seconds, newest at the top. Click one to see its parameters."],
        ["Minutes stream", "One circle for each of the last 30 minutes, with the number of events in each."],
        ["Top events", "The most common events over those 30 minutes, with the user properties for the selected device."],
      ),
      h2("Why the screen may stay empty"),
      p(
        "Google notes two cases where events are not visible in debug mode. One is that privacy controls were implemented on the client side. The other is that consent mode is in use and the visitor has not given consent for Analytics cookies. A practice that uses a cookie banner should accept analytics on the test device before checking."
      ),
      p(
        "Also remember that turning debug mode off means removing the parameter. Google says setting the value to false does not turn it off, so ask your web provider to remove it if anyone enabled it for all visitors."
      ),
      h3("Keep the check health-safe"),
      p(
        "Use fake names and test words only, and never type a real client's details into a form while testing. Look at the parameters of each event and confirm they carry no personal or health information."
      ),
      h2("Write the result down"),
      p(
        "Keep one line in the shared notes with the date, the update that was made, the device used and what appeared. If a problem shows up later, that note shows when counting last worked. A short note also makes it easy for a new web provider to repeat the same check."
      ),
      h2("When to run it"),
      ul(
        "After any theme or plugin update.",
        "After a redesign, a change of hosting company or a new cookie banner.",
        "After a new form or scheduling tool is added to the site.",
        "Once a quarter even if nothing changed, to catch a quiet break."
      ),
    ],
    faqs: [
      {
        q: "What is DebugView?",
        a: "A Google Analytics screen that shows the events Analytics collects from a device in real time, so you can check that a tag works.",
      },
      {
        q: "How do I turn on debug mode for only my device?",
        a: "Google says to use Google Tag Assistant or preview mode, which adds a parameter to your website address for your device.",
      },
      {
        q: "Why are no events visible?",
        a: "Google says events are not visible if privacy controls are implemented on the client side, or if consent mode is in use and the visitor has not consented to Analytics cookies.",
      },
      {
        q: "Does setting debug mode to false turn it off?",
        a: "No. Google says to exclude the parameter to disable debug mode, because setting it to false does not do that.",
      },
      {
        q: "Can I use real client details in the test form?",
        a: "No. Use made-up names and test words only, and check that event parameters carry no personal or health information.",
      },
    ],
    citations: [GA_DEBUG],
    links: [
      { href: "/guides/what-to-ask-a-web-company-before-it-adds-a-new-plugin-or-script-to-a-medical-practice-website", label: "Questions Before A New Plugin", description: "Ask before it is added." },
      { href: "/guides/five-minute-staff-huddle-after-a-website-change-so-the-front-desk-knows-what-patients-will-see", label: "Staff Huddle After A Website Change", description: "Tell the front desk." },
      { href: "/guides/website-backups-uptime-monitoring-and-maintenance-for-a-medical-practice", label: "Backups And Maintenance", description: "The routine around updates." },
      LOC,
    ],
  },
];
