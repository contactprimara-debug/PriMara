// -- Guides batch 62 - 2026-12-01 (PM) --
// Guides from the Command Center queue (rows 2315, 2322, 2319, 2317), built by the page factory to
// ~/Primara-Clients/PAGE-STANDARD.md. Primary care and counseling practice owner audience only. Sources fetched and
// read before writing: Search Console Help (Performance report overview; Security issues report; Manual actions
// report), 45 CFR 164.522 (Cornell LII, confidential communications), CMS Medicare Beneficiary Identifiers overview,
// Society for the Advancement of Psychotherapy (termination and abandonment). Plain practical guidance, no legal
// advice, no clinical claims, no outcome promises, no patient details, no prices.

import type { Guide, GuideSection } from "@/lib/guides";

const h2 = (text: string): GuideSection => ({ type: "h2", text });
const h3 = (text: string): GuideSection => ({ type: "h3", text });
const p = (text: string): GuideSection => ({ type: "p", text });
const ul = (...items: string[]): GuideSection => ({ type: "ul", items });
const ol = (...items: string[]): GuideSection => ({ type: "ol", items });
const table = (headers: [string, string], ...rows: [string, string][]): GuideSection => ({ type: "table", headers, rows });

const GSC_PERFORMANCE = {
  publisher: "Google Search Console Help",
  label: "Performance report (Search results): Overview and basic setup",
  href: "https://support.google.com/webmasters/answer/7576553",
};
const GSC_SECURITY = {
  publisher: "Google Search Console Help",
  label: "Security issues report",
  href: "https://support.google.com/webmasters/answer/9044101",
};
const GSC_MANUAL = {
  publisher: "Google Search Console Help",
  label: "Manual actions report",
  href: "https://support.google.com/webmasters/answer/9044175",
};
const CFR_164_522 = {
  publisher: "Cornell Legal Information Institute",
  label: "45 CFR 164.522 - Rights to request privacy protection for protected health information",
  href: "https://www.law.cornell.edu/cfr/text/45/164.522",
};
const SAP_TERMINATION = {
  publisher: "Society for the Advancement of Psychotherapy",
  label: "Termination and abandonment: a proactive approach to ethical practice",
  href: "https://www.societyforpsychotherapy.org/termination-and-abandonment-a-proactive-approach-to-ethical-practice/",
};
const CMS_MBI = {
  publisher: "Centers for Medicare & Medicaid Services",
  label: "Medicare Beneficiary Identifiers (MBIs) overview",
  href: "https://www.cms.gov/medicare/new-medicare-card",
};

const LOC = { href: "/locations/medical-seo-west-palm-beach", label: "Medical SEO In West Palm Beach", description: "How we help practices get found." };

export const guidesPartForty25: Guide[] = [
  // ---------------------------------------------------------------- 2315
  {
    slug: "no-show-follow-up-message-for-a-counseling-practice-that-is-kind-and-mentions-no-health-details",
    keyword: "a no-show follow-up message for a counseling practice that is kind and mentions no health details",
    category: "Playbook",
    title: "No-Show Follow-Up Message for a Counseling Practice",
    metaTitle: "No-Show Follow-Up Message, Counseling Practice",
    metaDescription:
      "Wording for a kind follow-up after a missed counseling session: no health details, an easy way to rebook, and a private contact choice. Call (561) 291-2681.",
    answer:
      "A no-show follow-up message tells the client the session time was missed, says the office hopes they are well, and gives one easy way to rebook. It names no health reason, no diagnosis and no amount owed in the message itself, and it is sent only to the contact choice the client picked.",
    author: "Gio LaRoche",
    publishDate: "2026-12-01T20:00:00Z",
    dateModified: "2026-12-01",
    readMinutes: 6,
    sections: [
      h2("Why the first message after a missed session matters"),
      p(
        "A missed session is rarely about the practice. A client may have been stuck at work, forgotten, felt unwell or simply felt nervous about coming. What the office sends next decides whether that client books again or quietly disappears. A cold message that opens with a policy sounds like a bill. A warm message that opens with the person sounds like a practice that wants them back."
      ),
      p(
        "The message also has a privacy job. A text or email can be read by someone else in the household, so it must not say what the visit was for. Our guide to [appointment reminder wording for a counseling practice that protects client privacy](/guides/appointment-reminder-wording-for-a-counseling-practice-that-protects-client-privacy) sets the same rule for the reminder, and the follow-up should match it word for word in tone."
      ),
      h2("What the message should and should not say"),
      ul(
        "Say that the session time was missed, in one calm sentence.",
        "Say the office hopes the client is well, without asking why they were absent.",
        "Give one way to rebook: a phone number to tap, or a link to a plain scheduling page.",
        "Stay silent on fees, diagnosis, clinician notes and the reason for care.",
        "Use the practice name and the clinician's first name only if the client agreed to that in the intake paperwork."
      ),
      p(
        "The federal privacy rule on confidential communications says a covered provider must permit individuals to request, and must accommodate reasonable requests, to receive communications by alternative means or at alternative locations. In practice that means the office should send the follow-up only to the phone number or address the client chose for messages, even if another number is on file."
      ),
      h2("Three short versions to adapt"),
      h3("The same-day text"),
      p(
        "Hello, this is the front desk at the practice. We missed you at your session time today. We hope all is well. You can call us to find a new time at the number below, or reply to this message and we will call you."
      ),
      h3("The next-morning email"),
      p(
        "The subject line should be neutral, such as a note from the front desk, with no mention of counseling or the missed visit. The body can say that the office noticed a session was missed yesterday, that you are welcome back at any time, and that rebooking takes a phone call or a reply."
      ),
      h3("The phone message"),
      p(
        "Leave only the practice name, a first name for the person calling, the office phone number and the hours it answers. Do not leave the reason for the call, and do not state the clinician's name unless the client has said that is fine."
      ),
      h2("When to send it and how many times"),
      p(
        "Decide the schedule once, write it down, and apply it to every client the same way. A common plan is one message the same day and one more a few days later. After that the practice stops reaching out unless the client has agreed to a different plan in advance. Keeping the schedule fixed protects the office from sending something that feels like pressure to one client and nothing to another."
      ),
      p(
        "A psychotherapy ethics article from the Society for the Advancement of Psychotherapy says that when a client drops out of treatment, a clinician should make a reasonable good-faith effort to contact the client. The same article suggests discussing contact and interruption procedures during informed consent, which is the right moment to ask how the client wants to be reached. What counts as reasonable effort is a clinical and ethics decision for the clinician and the practice's own advisers, not for the web page."
      ),
      table(
        ["Part of the message", "What to put there"],
        ["Opening line", "The session time was missed, said without blame"],
        ["Middle line", "One kind sentence and nothing about the reason for care"],
        ["Closing line", "One way to rebook, with the office hours"],
        ["Sent to", "Only the contact choice the client picked on the intake form"],
      ),
      h2("Link the message to a page that makes rebooking easy"),
      p(
        "The best follow-up text is useless if the link opens a long page. Point it at the [returning-client scheduling page for a counseling practice](/guides/returning-client-scheduling-page-for-a-counseling-practice-that-explains-how-to-book-a-follow-up-session-without-sharing-details), which asks for a name and a preferred time and nothing more. Place the practice's late-cancellation wording on the policy page instead of in the message, as described in our guide to the [cancellation and no-show policy page for a therapy practice](/guides/cancellation-and-no-show-policy-page-for-a-therapy-practice)."
      ),
      h3("Check the message before it goes live"),
      p(
        "Ask two staff members to read the text on their own phones, with the screen locked and the preview showing. If the preview reveals the type of practice or the reason for care, shorten the first line until it does not. The office should also confirm that the number the message comes from can receive a reply, since a no-reply sender makes rebooking harder."
      ),
    ],
    faqs: [
      {
        q: "Should a follow-up message mention the late-cancellation fee?",
        a: "No. Keep the fee wording on the policy page and in the intake paperwork the client signed. A message that opens with a charge reads as a bill rather than a welcome back.",
      },
      {
        q: "Can the message name the clinician?",
        a: "Only if the client agreed to that in the intake paperwork. When in doubt, use the practice name and a first name from the front desk.",
      },
      {
        q: "Which number or address should the message go to?",
        a: "The contact choice the client picked for messages. Federal rules on confidential communications say a provider must accommodate reasonable requests for alternative means or locations.",
      },
      {
        q: "How many messages are enough?",
        a: "The practice decides once and applies it to everyone, for example one message the same day and one a few days later. Whether further outreach is needed is a decision for the clinician.",
      },
      {
        q: "What if the client replies with a reason?",
        a: "Reply with thanks and a way to rebook. Do not ask for more detail by text, and move any clinical conversation to the session or a phone call.",
      },
    ],
    citations: [CFR_164_522, SAP_TERMINATION],
    links: [
      { href: "/guides/appointment-reminder-wording-for-a-counseling-practice-that-protects-client-privacy", label: "Reminder Wording That Protects Privacy", description: "The message before the session." },
      { href: "/guides/cancellation-and-no-show-policy-page-for-a-therapy-practice", label: "Cancellation And No-Show Policy Page", description: "Where fee wording belongs." },
      { href: "/guides/text-message-opt-in-wording-on-web-forms-for-a-primary-care-practice", label: "Text Message Opt-In Wording", description: "Getting permission to text." },
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2322
  {
    slug: "insurance-card-update-request-page-for-existing-patients-of-a-primary-care-practice-without-sharing-health-details",
    keyword: "an insurance card update request page for existing patients of a primary care practice without sharing health details",
    category: "Playbook",
    title: "Insurance Card Update Page for a Primary Care Practice",
    metaTitle: "Insurance Card Update Page, Primary Care Practice",
    metaDescription:
      "How a primary care practice can ask current patients to send new insurance details safely: what to request, what to leave out, and where to send it. Call (561) 291-2681.",
    answer:
      "An insurance card update page tells an existing patient how to send new plan details before the next visit. It asks for the patient's name, birth date and a photo or typed copy of the card, uses a secure channel, and never asks about the reason for a visit or any health detail.",
    author: "Gio LaRoche",
    publishDate: "2026-12-01T20:30:00Z",
    dateModified: "2026-12-01",
    readMinutes: 6,
    sections: [
      h2("The page patients look for after a plan change"),
      p(
        "Plans change at the start of a year, after a job change and after a move. A patient who has a new card often does not know whether to call, use the portal or just show up and hand it over. A short page that answers that question saves the front desk a stack of calls and keeps a claim from going to the wrong plan."
      ),
      p(
        "Our guide to [photo ID and insurance card at the first visit](/guides/photo-id-and-insurance-card-at-the-first-visit-page-for-a-primary-care-practice-that-explains-why-they-are-asked-for) covers the new-patient version. This page is for the patient the office already knows, who needs to say only that something changed."
      ),
      h2("What the page should ask for"),
      p(
        "Ask for the least that lets the office update the record. Everything else can be confirmed at check-in or by a staff member on the phone."
      ),
      ul(
        "The patient's full name and date of birth, so the office finds the right record.",
        "The name of the new plan and the effective date, if the patient knows it.",
        "A photo of the front and back of the card, or the member number typed in, sent by the secure choice the office offers.",
        "A phone number or portal message option for questions, using the contact choice the patient prefers.",
        "A checkbox or line for plans that have ended, so the old card can be marked inactive."
      ),
      h3("What the page should never ask for"),
      p(
        "Leave out the reason for the next visit, any symptom, any medication and any health history. The form's job is administrative. If a patient types health details into a free-text box, the office has collected more than it needs, so keep the form to fixed fields and a short message line with a warning not to include health details."
      ),
      h2("Say where the card image goes"),
      p(
        "Patients will not send a photo of an insurance card by an unknown route. State plainly which channels the practice accepts: the patient portal, a secure upload on the page, or bringing the card to the front desk. A line such as please do not email a photo of your card removes doubt and tells staff what to expect."
      ),
      p(
        "A card number is personal information. CMS says a Medicare Beneficiary Identifier is confidential like a Social Security number and should be protected as personally identifiable information, which is a good reason to avoid plain email for card photos. The practice's own privacy policy and its security adviser decide the exact method."
      ),
      h3("A note on Medicare and Medicare Advantage cards"),
      p(
        "CMS explains that people who belong to a Medicare Advantage plan or a Medicare drug plan keep using those plan cards when they get care or fill a prescription. So the page can say to bring every current card, including a plan card alongside a Medicare card, and let staff sort out which one applies."
      ),
      h2("Wording to adapt"),
      table(
        ["Part of the page", "Example wording"],
        ["Heading", "Send us your new insurance card"],
        ["First line", "If your plan changed, tell us before your next visit so we can update your record."],
        ["Safety line", "Please do not include health details in this form or in a message about it."],
        ["Next step", "We will confirm by your preferred contact method, or you can call the office."],
      ),
      h2("Connect it to the pages patients already use"),
      p(
        "Link the update page from the insurance and billing pages, from the patient portal help text and from the reminder messages sent before a visit. The [accepted insurance page guide](/guides/how-to-build-an-accepted-insurance-page-for-a-medical-practice) explains how to list plans without promising coverage, and the update page can sit directly under that list so a patient with a new plan finds the next step."
      ),
      p(
        "After a year-start plan change, send one plain message to current patients that links to the page. Our guide to [open enrollment season updates for a medical practice](/guides/open-enrollment-season-update-for-a-medical-practice-insurance-pages-and-patient-messages) shows where those messages and pages belong."
      ),
      h3("Keep the confirmation short"),
      p(
        "When the office updates a record, confirm it with a single line that says the insurance on file was updated and nothing else. Do not repeat the plan name or the member number in the confirmation, since the message may sit on a shared phone."
      ),
    ],
    faqs: [
      {
        q: "Does an insurance card update page promise that a plan will cover a visit?",
        a: "No. It only collects the new card so the record is correct. Coverage questions go to the plan itself, and the page should say so.",
      },
      {
        q: "Can patients email a photo of their card?",
        a: "That is up to the practice's security adviser. Name the accepted channels on the page, such as the portal, a secure upload or the front desk, and say which ones to avoid.",
      },
      {
        q: "What if a patient has a Medicare Advantage plan?",
        a: "CMS says members of a Medicare Advantage or Part D plan keep using those plan cards for care and prescriptions, so the page can ask patients to bring every current card.",
      },
      {
        q: "Should the form ask why the patient is visiting?",
        a: "No. Keep the form administrative and ask for no symptoms, medications or health history. Add a short line telling patients not to include health details.",
      },
      {
        q: "How often should the office remind patients to update a card?",
        a: "Once after the new plan year starts and once in the reminder message before a visit are enough for most practices.",
      },
    ],
    citations: [CMS_MBI],
    links: [
      { href: "/guides/photo-id-and-insurance-card-at-the-first-visit-page-for-a-primary-care-practice-that-explains-why-they-are-asked-for", label: "Photo ID And Insurance Card At The First Visit", description: "The new-patient version." },
      { href: "/guides/how-to-build-an-accepted-insurance-page-for-a-medical-practice", label: "Accepted Insurance Page", description: "List plans without promising coverage." },
      { href: "/guides/open-enrollment-season-update-for-a-medical-practice-insurance-pages-and-patient-messages", label: "Open Enrollment Season Updates", description: "Messages after a plan year starts." },
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2319
  {
    slug: "reading-the-search-console-performance-report-by-device-to-compare-phone-and-desktop-clicks-for-a-medical-practice-website",
    keyword: "reading the Search Console Performance report by device to compare phone and desktop clicks for a medical practice website",
    category: "How-to",
    title: "Search Console Clicks by Device for a Medical Practice",
    metaTitle: "Search Console Clicks by Device, Medical Practice",
    metaDescription:
      "How to open the Performance report by device and compare phone and desktop clicks, impressions and position for a medical practice site. Call (561) 291-2681.",
    answer:
      "In the Search Console Performance report, open the Devices tab to see clicks, impressions, click-through rate and average position split by phone, desktop and tablet. Compare the same date range for each device. A gap shows where to look next, but it does not say why.",
    author: "Gio LaRoche",
    publishDate: "2026-12-01T21:00:00Z",
    dateModified: "2026-12-01",
    readMinutes: 6,
    sections: [
      h2("Why the device split is worth five minutes"),
      p(
        "Most people searching for a doctor or counselor do it on a phone, and many practice owners review their website on a desktop. That mismatch can hide a problem. A page that looks fine on the owner's large screen may be slow or awkward on a small one, and the Performance report is the quickest place to see whether phone searchers are behaving differently."
      ),
      p(
        "Google describes the Performance report as showing how your site performs in Google Search results, including how traffic changes over time and which queries are most likely to show your site. The Devices tab is one of the ways to group that data."
      ),
      h2("How to open the report by device"),
      ol(
        "Open Search Console and choose the property for the practice website.",
        "Select Performance, then Search results, from the left menu.",
        "Leave the date range on a period you can repeat, such as the last 28 days.",
        "Click the Devices tab above the table.",
        "Read the rows for Mobile, Desktop and Tablet, with clicks and impressions switched on.",
      ),
      h3("The four numbers in the table"),
      p(
        "Google defines the metrics this way: clicks are the number of times a user clicked your site from Google Search results, impressions are how many times your site appeared in results, click-through rate is clicks divided by impressions, and average position is the average position of the topmost result from your site. In the table, the position shown is the average for the row you are looking at."
      ),
      table(
        ["Metric", "What it tells a practice owner"],
        ["Clicks", "How many people chose the site from Google"],
        ["Impressions", "How many times the site was shown in results"],
        ["Click-through rate", "Clicks divided by impressions for that device"],
        ["Average position", "Where the topmost result from the site sat on average"],
      ),
      h2("What to compare"),
      p(
        "Look at one metric at a time and at the same date range for every device. Write down the numbers in a small sheet so next month's reading has something to compare to. The point is the pattern, not any single figure."
      ),
      ul(
        "If phone impressions are high but phone click-through rate is far lower than desktop, the page title or snippet may read badly on a small screen, or the phone result may sit lower.",
        "If phone and desktop click-through rates are close, the device split is probably not the first problem to chase.",
        "If tablet numbers are tiny, ignore them. Small numbers swing widely from week to week.",
        "If desktop clicks are the larger share, the practice's audience may be mostly people searching from work or home computers, and the phone page still needs checking."
      ),
      h3("What the report cannot tell you"),
      p(
        "The report shows what happened in search, not what happened on the page. It does not show whether a phone visitor tapped the call button or sent the form. For that, read the engagement and key event numbers in Google Analytics, as our guide to [reading engagement time and scrolling on a service page](/guides/reading-engagement-time-and-scrolling-on-a-service-page-in-google-analytics-to-see-whether-visitors-read-it-at-a-counseling-practice) explains."
      ),
      h2("Two cautions Google gives about this data"),
      p(
        "Google says the table aggregates data by property when grouped by Devices, but by page when grouped by Pages, so totals can differ between views. It also says the chart totals can sometimes differ from the table totals. That is normal, and it is a reason not to chase a gap of a few clicks between two views."
      ),
      p(
        "Google also notes that search results are specific to the time, place, device and recent history of the person searching. If you search for your own practice on your phone and see a different result than the report suggests, that is expected."
      ),
      h2("What to do with a real gap"),
      p(
        "Open the practice's top pages on a phone and tap through them as a new patient would. Our guide to [what a new patient sees on a phone in the first five seconds](/guides/what-a-new-patient-sees-on-a-phone-in-the-first-five-seconds-of-a-primary-care-practice-home-page) gives a quick checklist, and the [tap target size guide](/guides/tap-target-size-and-spacing-for-call-and-book-buttons-on-a-primary-care-practice-phone-page) covers the call button. Fix one thing, then recheck the device table after a full month so the change has time to show."
      ),
      h3("Write the result in one line"),
      p(
        "Record the finding in the practice's monthly notes as a single sentence, such as phone clicks were the larger share this month and the call button was checked on two phones. A dated one-line note is enough to see a trend over a quarter."
      ),
    ],
    faqs: [
      {
        q: "Where is the device report in Search Console?",
        a: "Open Performance, then Search results, and click the Devices tab above the table. It groups clicks and impressions by device.",
      },
      {
        q: "Does a lower phone click-through rate mean the mobile site is broken?",
        a: "Not by itself. It can reflect position, the title shown on a small screen or the searcher's intent. Open the page on a phone before deciding.",
      },
      {
        q: "Why do the chart total and table total not match?",
        a: "Google says the chart is aggregated by property and the table can be aggregated by page, so the two can differ.",
      },
      {
        q: "How often should the practice check the device split?",
        a: "Once a month with the same date range is enough. Short ranges swing too much to read for a small site.",
      },
      {
        q: "Does this report show calls or form requests?",
        a: "No. It shows search clicks and impressions only. Calls and form requests are counted by the practice's analytics and phone tracking.",
      },
    ],
    citations: [GSC_PERFORMANCE],
    links: [
      { href: "/guides/how-to-read-google-search-console-for-a-medical-practice-website", label: "How To Read Search Console", description: "The basics of the reports." },
      { href: "/guides/mobile-first-indexing-explained-for-a-medical-practice-website", label: "Mobile-First Indexing Explained", description: "Why the phone version counts." },
      { href: "/guides/comparing-search-console-performance-before-and-after-a-page-title-change-at-a-medical-practice-website", label: "Comparing Performance After A Title Change", description: "A fair before and after." },
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2317
  {
    slug: "reading-the-search-console-security-issues-and-manual-actions-reports-and-what-a-medical-practice-owner-does-if-one-lists-a-problem",
    keyword: "reading the Search Console Security issues and Manual actions reports and what a medical practice owner does if one lists a problem",
    category: "Checklist",
    title: "Search Console Security and Manual Actions Reports",
    metaTitle: "Search Console Security and Manual Actions Reports",
    metaDescription:
      "How a medical practice owner reads the Security issues and Manual actions reports, and the steps to take if either lists a problem. Call (561) 291-2681.",
    answer:
      "Open Security issues and Manual actions in Search Console and look for a green check mark. If either lists a problem, read the description, fix it on every affected page, test the fix, then request a review. Google says a partial fix earns no partial return to search results.",
    author: "Gio LaRoche",
    publishDate: "2026-12-01T21:30:00Z",
    dateModified: "2026-12-01",
    readMinutes: 7,
    sections: [
      h2("Two reports most owners never open"),
      p(
        "Search Console has two reports that matter far more than their quiet place in the menu suggests. One lists security problems Google has found on the site. The other lists penalties a human reviewer at Google has applied. Both can remove some or all of a site from search results, and for a practice that depends on new patients finding it, an unseen problem is a costly one."
      ),
      p(
        "Opening both takes a minute. Our guide to [Search Console email alerts and who should receive them](/guides/search-console-email-alerts-and-who-should-receive-them-at-a-medical-practice) explains how to be told when something appears, and this guide explains what the reports say once you open them."
      ),
      h2("The Security issues report"),
      p(
        "Google says that if one of its evaluations determines a site was hacked, or that it behaves in a way that could harm a visitor or their computer, the Security issues report shows the findings. Examples include phishing attacks and installing malware or unwanted software. Affected pages can appear with a warning label in search results, or with a warning page in the browser when someone tries to visit."
      ),
      h3("The three kinds of problem Google lists"),
      ul(
        "Hacked content: material placed on the site without permission because of a security weakness.",
        "Malware and unwanted software: software designed to harm a device or its users.",
        "Social engineering: content that tricks visitors into revealing confidential information or downloading software."
      ),
      p(
        "If the site is clean, the report shows a green check mark and a message to that effect. If not, it shows a count of issues at the top and, for each one, the date it was first detected and a sample of affected pages. Google warns that the sample list is not necessarily complete."
      ),
      h2("The Manual actions report"),
      p(
        "A manual action is issued when a human reviewer at Google decides that pages on the site do not comply with Google's spam policies. Google says many manual actions cause pages or whole sites to rank lower or disappear from results with no visible sign to the visitor. The report names the action, says whether it affects all pages or a pattern of pages, and links to steps for fixing that type of problem."
      ),
      p(
        "Google says it notifies you in the Manual actions report and in the Search Console message center, so the same person who watches the alerts should read the report each quarter."
      ),
      table(
        ["Report", "What it means and what it can cause"],
        ["Security issues", "Google's evaluation found a hack or harmful behavior; warning labels in results or a warning page in the browser"],
        ["Manual actions", "A human reviewer at Google found a spam-policy problem; pages or the whole site rank lower or drop out of results"],
      ),
      h2("If either report lists a problem"),
      ol(
        "Open the issue and read its description and the list of sample pages.",
        "Follow the Learn more link for that exact problem type and read the fix steps.",
        "Fix the issue on every affected page, not only the samples, because Google says partial fixes do not earn a partial return.",
        "Check that Google can reach the pages: no login, no block in robots.txt and no noindex tag.",
        "When all pages are fixed, select Request Review and describe what was wrong, what you did and the outcome.",
        "Wait for the decision, which Google says can take several days or weeks, and do not resubmit while a request is open.",
      ),
      h3("Be careful when viewing an infected page"),
      p(
        "Google advises not opening hacked pages directly in a browser, because malware can exploit browser weaknesses. Its guidance suggests using the URL Inspection tool to see the page as Google sees it, or a command-line fetch tool. Most practice owners will hand this step to the web developer. Our guide to [checking a newly published page with the URL Inspection tool](/guides/checking-a-newly-published-page-with-the-search-console-url-inspection-tool-at-a-medical-practice) shows the safe way to look."
      ),
      h2("Who should do the fix"),
      p(
        "Google itself says that fixing a malware problem takes the ability to read code and server settings, and that an owner who is not comfortable doing that should find help. For a practice, that usually means the website host and the web developer named on the practice's vendor sheet. The [vendor contact sheet guide](/guides/one-page-vendor-contact-sheet-for-a-medical-practice-website-host-domain-phone-carrier-and-google-profile) shows what to keep on that sheet."
      ),
      p(
        "Keep the review request honest and specific. Google says submitting a request when the issue has not been fixed can lengthen the turnaround for the next one. If the practice recently bought or took over a site that had issues before, the request can say so."
      ),
      h3("Add it to a calendar"),
      p(
        "Put a quarterly reminder on the owner's calendar to open both reports and note the date and result in one line. A dated note of no issues is useful proof that the site was clean on that day."
      ),
    ],
    faqs: [
      {
        q: "What does the Security issues report show?",
        a: "Google says it shows findings when a site is judged hacked or behaves in a way that could harm a visitor, such as phishing or installing malware. A clean site shows a green check mark.",
      },
      {
        q: "What is a manual action?",
        a: "Google issues one when a human reviewer decides pages on a site do not comply with its spam policies. It can lower rankings or remove pages from results.",
      },
      {
        q: "Does fixing some pages help?",
        a: "Google says fixing the issue on only some pages will not earn a partial return to search results, so fix every affected page before requesting a review.",
      },
      {
        q: "How long does a review take?",
        a: "Google says most reviews can take several days or weeks, and asks site owners not to resubmit while a request is open.",
      },
      {
        q: "Who should receive the alerts?",
        a: "The owner and one named backup, so that a missed message does not leave a problem unread for months.",
      },
    ],
    citations: [GSC_SECURITY, GSC_MANUAL],
    links: [
      { href: "/guides/search-console-email-alerts-and-who-should-receive-them-at-a-medical-practice", label: "Search Console Email Alerts", description: "Who should receive them." },
      { href: "/guides/https-ssl-certificates-and-mixed-content-warnings-on-a-medical-practice-website", label: "HTTPS And Mixed Content Warnings", description: "The browser side of site safety." },
      { href: "/guides/scam-texts-and-emails-that-impersonate-a-medical-practice-what-to-tell-patients", label: "Scam Texts That Impersonate A Practice", description: "What to tell patients." },
      LOC,
    ],
  },
];
