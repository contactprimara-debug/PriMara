// -- Guides batch 78 - 2026-12-11 (page factory) --
// Five guides for a counseling or primary care practice owner, rows 2466, 2468, 2469, 2470 and 2473 (planned
// 2026-12-10). Sources fetched and read on 2026-12-11: 45 CFR 164.530(a), 164.520(b)(1)(vii) and 92.201(e)
// (Cornell LII); Google Analytics Help "Select attribution settings" (answer/10597962) and "Get started with
// attribution" (answer/10596866); Google Analytics Help "Free-form exploration" (answer/9327972); Google Search
// Central "Control your snippets in search results" and "Robots meta tag, data-nosnippet, and X-Robots-Tag
// specifications". Plain practical guidance, no legal advice, no clinical claims, no outcome promises, no patient
// details, no prices.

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
const CFR_530 = cfr("164.530", "Administrative requirements");
const CFR_520 = cfr("164.520", "Notice of privacy practices for protected health information");
const CFR_92_201 = cfr("92.201", "Meaningful access for individuals with limited English proficiency");

const GA_ATTR = {
  publisher: "Google Analytics Help",
  label: "Select attribution settings",
  href: "https://support.google.com/analytics/answer/10597962",
};
const GA_ATTR_START = {
  publisher: "Google Analytics Help",
  label: "Get started with attribution",
  href: "https://support.google.com/analytics/answer/10596866",
};
const GA_FREEFORM = {
  publisher: "Google Analytics Help",
  label: "[GA4] Free-form exploration",
  href: "https://support.google.com/analytics/answer/9327972",
};
const SC_SNIPPET = {
  publisher: "Google Search Central",
  label: "Control your snippets in search results",
  href: "https://developers.google.com/search/docs/appearance/snippet",
};
const SC_ROBOTS = {
  publisher: "Google Search Central",
  label: "Robots meta tag, data-nosnippet, and X-Robots-Tag specifications",
  href: "https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag",
};

const LOC = { href: "/locations/medical-seo-west-palm-beach", label: "Medical SEO In West Palm Beach", description: "How we help practices get found." };
const g = (slug: string, label: string, description: string) => ({ href: `/guides/${slug}`, label, description });

export const guidesPartForty41: Guide[] = [
  // ---------------------------------------------------------------- 2466 privacy contact by job title
  {
    slug: "naming-the-privacy-contact-by-job-title-and-phone-number-on-a-primary-care-practice-website-so-a-client-knows-whom-to-ask",
    keyword: "naming the privacy contact by job title and phone number on a primary care practice website so a client knows whom to ask",
    category: "How-to",
    title: "Privacy Contact by Job Title on a Practice Website",
    metaTitle: "Privacy Contact by Job Title and Phone Number",
    metaDescription:
      "How to name the privacy contact by job title and phone number on a primary care website so clients know whom to ask. Call (561) 291-2681.",
    answer:
      "Under 45 CFR 164.520(b)(1)(vii), a privacy notice must give the name or title and the telephone number of a person or office to contact for further information. A job title with a direct number keeps working when staff change, and it tells a client exactly whom to ask.",
    author: "Gio LaRoche",
    publishDate: "2026-12-11T16:00:00Z",
    dateModified: "2026-12-11",
    readMinutes: 7,
    sections: [
      h2("Why the notice asks for a contact"),
      p(
        "A client who has a question about how the practice handles their information should not have to guess where to start. The notice of privacy practices solves this with one required line. Paragraph (b)(1)(vii) of 45 CFR 164.520 says the notice must contain the name, or title, and telephone number of a person or office to contact for further information."
      ),
      p(
        "That line points back to a second rule. Section 164.530(a)(1)(ii) says a practice must designate a contact person or office who is responsible for receiving complaints and who is able to provide further information about matters covered by the notice. The website line and the internal designation should describe the same role."
      ),
      h2("Use the title, not a personal name"),
      p(
        "The rule allows a name or a title, and the title is the better choice for a small practice. A line that reads Privacy Contact, Practice Manager, followed by a phone number stays true when a person leaves, goes on leave or changes jobs. A personal name needs a website edit and a notice update every time the staffing changes."
      ),
      p(
        "A title also protects the person. A named staff member can start getting calls meant for the doctor, and a printed name is hard to take back once it has been copied into old PDFs."
      ),
      h2("What the contact block should say"),
      p(
        "Keep the block short enough to read on a phone without scrolling. The aim is a client who finds the line, understands whom it names and can call without writing anything down first."
      ),
      ul(
        "The title of the role, such as Privacy Contact or Practice Manager, in plain words.",
        "A direct phone number that the front desk answers during posted hours, written as a tap-to-call link.",
        "One sentence on what the contact can help with, such as questions about the notice or a privacy concern.",
        "A shared role mailbox for written questions, never a personal email address.",
        "The posted hours, so a caller knows when a live person is likely to answer."
      ),
      h3("Keep health details out of the block"),
      p(
        "Tell clients not to put health details in the first message. A short line such as Please do not include medical details in your first message gives the privacy contact room to call back on the number the client prefers."
      ),
      h2("Where the block belongs on the site"),
      table(
        ["Place on the website", "Why the contact appears there"],
        ["The notice of privacy practices page", "The rule puts the contact line in the notice itself, so it belongs on the page that carries the notice."],
        ["The page that explains how to make a privacy complaint", "A client with a concern needs the same title and number on the page they are already reading."],
        ["The contact page, under the office hours", "People who arrive looking for the phone number find the privacy role next to it."],
        ["The footer privacy link", "The link leads to the notice page, so the contact is one tap from every page."]
      ),
      h2("Check that the number works"),
      p(
        "A contact line is only useful if the phone is answered by someone who knows what the role is. Once a quarter, call the number from a phone that is not in the office and ask for the privacy contact by title. Note whether the call was answered, whether the person asked knew the title, and where the call was sent."
      ),
      p(
        "If the front desk does not know the title, add it to the desk script. If the call goes to a general voicemail, say so in the hours line, so the client hears the same message the website promises."
      ),
      h3("Write the designation down"),
      p(
        "Paragraph (a)(2) of 164.530 adds that the practice must document the personnel designations. Keep a short page in the compliance folder with the role title, the person who holds it today, the backup and the date the website line was last checked. That page is where the answer lives when someone asks who the contact is this month. A one-page layout for that record, with start dates and a named backup for each role, is described in [a record naming the privacy official and the complaint contact person](/guides/a-one-page-record-naming-the-privacy-official-and-the-complaint-contact-person-with-dates-and-a-backup-at-a-primary-care-practice). The security official is a separate designation from the privacy contact, and [a one-page note naming the person responsible for office security, a backup and how staff reach them](/guides/a-one-page-note-naming-the-person-responsible-for-office-security-a-backup-and-how-staff-reach-them-at-a-primary-care-practice) shows how to document it beside this one."
      ),
      h2("How this differs from the complaint page"),
      p(
        "A page that explains how to make a complaint walks a client through steps and explains what happens next. The contact block is smaller. It names a role and a number, and it can sit on several pages. A practice can reuse the same wording in all of them, which also keeps the title and phone number from drifting apart."
      ),
      h2("Wording that a client understands"),
      p(
        "Write the line the way you would say it at the desk. Privacy questions: call our Practice Manager, who acts as our privacy contact, at the number below. That sentence names the role, says what it is for and gives the next step in one breath."
      ),
      p(
        "Avoid legal phrases such as covered entity or designated official on the public line. Those belong in the internal record. A client reading on a phone wants to know whom to call, and the plain version answers that."
      ),
      h3("Keep the line in step with the notice"),
      p(
        "When the notice is revised, check the contact line in the same sitting, because a notice that names an old title or an old number is the easiest error to miss."
      ),
    ],
    faqs: [
      {
        q: "Does the notice have to name a person?",
        a: "No. Paragraph (b)(1)(vii) of 45 CFR 164.520 allows the name or the title, along with a telephone number, of a person or office to contact.",
      },
      {
        q: "Is the privacy contact the same as the privacy official?",
        a: "Not necessarily. Section 164.530(a)(1) lists a privacy official and a contact person or office as two designations, although a small practice may give both roles to one person.",
      },
      {
        q: "What should the contact be able to do?",
        a: "Per 164.530(a)(1)(ii), receive complaints and provide further information about matters covered by the notice.",
      },
      {
        q: "Should the email address be a personal one?",
        a: "No. Use a shared role mailbox that more than one trusted person can read, so messages are not stranded when someone is away.",
      },
      {
        q: "How often should the line be checked?",
        a: "Check it whenever the role changes, and test the phone number once a quarter. Write the check date in the designation record.",
      },
    ],
    citations: [CFR_520, CFR_530],
    links: [
      g("patient-rights-and-complaint-process-page-for-a-primary-care-practice", "Patient Rights And Complaint Process Page", "How clients make a complaint."),
      g("where-the-notice-of-privacy-practices-is-posted-on-a-primary-care-practice-website-so-clients-can-find-it", "Where The Notice Is Posted", "Placing the notice on the site."),
      g("a-dated-version-log-for-the-notice-of-privacy-practices-so-a-primary-care-practice-can-show-which-version-was-posted-and-when", "A Dated Notice Version Log", "Tracking each posted version."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2468 GA attribution settings
  {
    slug: "google-analytics-attribution-settings-and-the-reporting-attribution-model-explained-for-a-counseling-practice-website",
    keyword: "google analytics attribution settings and the reporting attribution model explained for a counseling practice website",
    category: "How-to",
    title: "Attribution Settings in Google Analytics for a Practice",
    metaTitle: "Google Analytics Attribution Settings Explained",
    metaDescription:
      "What the reporting attribution model, channels and lookback window do in Google Analytics, and when to leave them alone. Call (561) 291-2681.",
    answer:
      "Admin, Events, Attribution settings holds three choices in Google Analytics: the reporting attribution model, the channels that can receive credit, and the key event lookback window. A Marketer role or above can change them. Changing the model alters how past event-scoped reports look, so write down the old setting first.",
    author: "Gio LaRoche",
    publishDate: "2026-12-11T16:00:00Z",
    dateModified: "2026-12-11",
    readMinutes: 8,
    sections: [
      h2("Why one report can disagree with another"),
      p(
        "A practice owner opens two Google Analytics reports and sees two different counts of form requests for the same month. Nothing is broken. The reports assign credit for a key event to a source in different ways, and one setting page controls how the event-scoped ones do it."
      ),
      p(
        "Google Analytics Help defines attribution as the act of assigning credit for important user actions to different ads, clicks and other factors along the user's path. An attribution model is the rule, set of rules or data-driven algorithm that decides how that credit is shared."
      ),
      h2("Where the settings live"),
      p(
        "In Admin, under Data display, choose Events and then Attribution settings. You must be a Marketer or above at the property level to select them. After you review the three settings, choose Save."
      ),
      h3("The three settings on that page"),
      ul(
        "Reporting attribution model, which decides how credit is assigned in your reports.",
        "Channels that can receive credit, which can be Google paid channels or paid and organic channels.",
        "Key event lookback window, which decides how far back a touchpoint can earn credit."
      ),
      h2("The reporting attribution model"),
      p(
        "Google lists the models available in the attribution reports as data-driven attribution, paid and organic last click, and Google paid channels last click. The older first click, linear, time decay and position-based models stopped being available in November 2023."
      ),
      p(
        "Changing the reporting model applies to historical and future data, and it shows in key event reports and explorations that use event-scoped traffic dimensions, such as Source, Medium, Campaign and Default channel group. User-scoped and session-scoped dimensions, such as Session source or First user medium, are not affected."
      ),
      p(
        "That one sentence explains many mismatches. A report built on First user source will not move when the model changes, while one built on event-scoped Source will."
      ),
      h3("Decimals in the key events column"),
      p(
        "With data-driven attribution, credit for one key event can be split across several touchpoints. Google gives an example in which two keywords each show part of the credit and the parts add up to 1.0. If you switch to this model and see decimals for the first time, that is the reason."
      ),
      h2("Channels that can receive credit"),
      p(
        "Google paid channels lets you see conversions from Google Ads in your conversion reports. Paid and organic channels reports conversions from both paid and organic sources, a broader cross-channel view. Google states that the change applies going forward and to all linked Google Ads accounts."
      ),
      p(
        "A counseling practice that does not run Google Ads has little to gain from fiddling with this setting. The practice mostly needs to know which choice is on so it can explain what a report counts."
      ),
      h2("The key event lookback window"),
      p(
        "A person can look at the website one week and contact the practice later. The lookback window sets how far back a touchpoint is eligible for credit. For acquisition key events the default is 30 days, with 7 days as the other option. For all other key events the default is 90 days, and 30 or 60 days are the alternatives."
      ),
      p(
        "Google says changes to the lookback window apply going forward and show in all reports for the property."
      ),
      table(
        ["Setting", "What changing it touches"],
        ["Reporting attribution model", "Past and future data in reports that use event-scoped traffic dimensions."],
        ["Channels that can receive credit", "Going forward, plus all linked Google Ads accounts."],
        ["Key event lookback window", "Going forward, across every report in the property."]
      ),
      h2("A safe routine for a small practice"),
      ol(
        "Open the Attribution settings page and write down the three current choices and today's date.",
        "Leave the settings alone unless a specific question needs a different one.",
        "If you do change one, note which setting, the old value, the new value, who changed it and why.",
        "Add a line to the marketing change log, so a later shift in a chart can be traced to the change.",
        "Open the same report before and after, and save a screenshot of each for the file."
      ),
      p(
        "Google adds one more rule to remember. All attribution models exclude direct visits from receiving credit, unless the path to the key event consists entirely of direct visits."
      ),
      h2("When a number looks different after a change"),
      p(
        "Suppose the monthly report shows fewer form requests credited to search than last month, and nobody changed the site. Check the Attribution settings page first. A switch in the reporting model or the channels that can receive credit moves credit between sources even when visitor behavior is the same."
      ),
      p(
        "Compare the change log date with the date the chart shifted. If they line up, the cause is the setting, and the practice can explain it in one sentence instead of chasing a problem that does not exist."
      ),
      h3("Keep screenshots with the log"),
      p(
        "A dated screenshot of the settings page costs nothing and settles most later questions about what was selected."
      ),
    ],
    faqs: [
      {
        q: "Who can change attribution settings in Google Analytics?",
        a: "Google Analytics Help says you must be a Marketer or above at the property level to select them.",
      },
      {
        q: "Does changing the model rewrite old data?",
        a: "Changing the reporting attribution model applies to historical and future data in reports that use event-scoped traffic dimensions.",
      },
      {
        q: "Which dimensions do not change?",
        a: "User-scoped and session-scoped dimensions, such as First user medium or Session source, are unaffected by the reporting model.",
      },
      {
        q: "What are the default lookback windows?",
        a: "For acquisition key events the default is 30 days, with 7 as the other option. For other key events it is 90 days, and 30 or 60 days can be chosen.",
      },
      {
        q: "Does this matter if the practice runs no ads?",
        a: "It still decides how event-scoped reports credit sources, so write the current choices down. It is reporting only and makes no promise about results.",
      },
    ],
    citations: [GA_ATTR, GA_ATTR_START],
    links: [
      g("reading-the-google-analytics-traffic-acquisition-report-to-see-how-visitors-reach-a-counseling-practice-website", "Reading The Traffic Acquisition Report", "How visitors reach the site."),
      g("what-direct-organic-search-paid-social-organic-social-and-email-mean-as-default-channel-groups-in-google-analytics-for-a-counseling-practice-website", "What Default Channel Groups Mean", "Reading the channel names."),
      g("marketing-change-log-for-a-medical-practice-so-a-drop-can-be-traced-to-a-change", "A Marketing Change Log", "Tracing a drop to a change."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2469 free-form exploration
  {
    slug: "building-a-free-form-exploration-in-google-analytics-to-compare-pages-and-sources-for-a-primary-care-practice-website",
    keyword: "building a free-form exploration in google analytics to compare pages and sources for a primary care practice website",
    category: "How-to",
    title: "Free-Form Exploration in Google Analytics for a Practice",
    metaTitle: "Free-Form Exploration in Google Analytics",
    metaDescription:
      "Build a free-form exploration in Google Analytics to compare pages and sources side by side for a primary care website. Call (561) 291-2681.",
    answer:
      "In Google Analytics, open Explore, choose the Free form template, and set a table with up to five dimensions as rows, up to ten metrics as values, and up to four segments to compare. For a practice, pages as rows and sources as columns shows where key events start.",
    author: "Gio LaRoche",
    publishDate: "2026-12-11T16:00:00Z",
    dateModified: "2026-12-11",
    readMinutes: 8,
    sections: [
      h2("What a free-form exploration is for"),
      p(
        "The standard reports answer set questions, such as which sources brought visitors. A free-form exploration lets you ask your own. Google describes it as a highly customizable technique to visualize data in a table or graph, arrange rows and columns as you like and compare several metrics side by side."
      ),
      p(
        "For a primary care practice the usual question is simple. Which pages do people read, and which of those visits end in a form request or a phone tap? A free-form table can show pages against sources on one screen."
      ),
      h2("Create the exploration"),
      ol(
        "In Google Analytics, open Explore.",
        "Under Start a new exploration, choose the Free form template.",
        "Name the exploration so a colleague can find it later, for example Pages by source.",
        "Under Visualization, keep Table, which is the default, unless you prefer a chart.",
        "Choose the date range at the top, then add dimensions and metrics from the left panel."
      ),
      p(
        "Google notes that the link to Explore opens the last property you used, so check the property selector before you start. This matters when one login holds several properties."
      ),
      h2("Choose what goes in rows, columns and values"),
      p(
        "The Configure panel has a few settings that decide how the table reads. Most of the work is picking the right few and leaving the rest alone."
      ),
      table(
        ["Setting", "What Google says it does"],
        ["Rows", "Shows up to 5 dimensions as rows in the table."],
        ["Columns", "Shows up to 2 dimensions as columns, and several dimensions create column groups."],
        ["Values", "Shows up to 10 metrics in the table."],
        ["Segment comparison", "Applies up to 4 segments to the exploration."],
        ["Filters", "Restrict the data, and clauses are applied with AND logic."],
        ["Cell type", "Shows values as plain text, bar charts or heat maps."]
      ),
      h3("A starting layout for a practice site"),
      ul(
        "Rows: a page dimension, such as page path, so each row is one page.",
        "Columns: a source dimension, such as session default channel group, so the table splits by how people arrived.",
        "Values: sessions and key events, so reading the table shows both interest and action.",
        "Cell type: heat map, so the strongest pages stand out without reading every number."
      ),
      p(
        "Dimension names can differ slightly by language and by property, so pick the closest one in the list and read the short description beside it."
      ),
      h2("Compare groups with segments"),
      p(
        "A segment is a group of visitors you define, such as people on phones or people who arrived from search. Add up to four to the exploration and the table repeats for each, side by side. Google's own example compares mobile traffic with organic traffic on the same table."
      ),
      p(
        "Use segments to ask one question at a time. Phone visitors against desktop visitors answers a layout question. Search visitors against everyone else answers a content question."
      ),
      h2("Nested rows and the 10 value limit"),
      p(
        "Nested rows show a dimension inside another one, with up to 10 values per nested dimension. A page row with a source nested under it shows how each page was reached. If the table becomes crowded, remove a dimension rather than shrink the text."
      ),
      h3("Anomaly detection on a line chart"),
      p(
        "If you switch the visualization to a line chart, anomaly detection is on by default in the tab settings. It forecasts the expected value from a training period and flags points that fall outside the sensitivity setting. A flagged point is a prompt to look closer, never proof of a problem."
      ),
      h2("Keep it reporting only"),
      p(
        "An exploration is a reporting tool. Do not build one around individual visitors, and do not try to guess who a visitor was. The table should answer questions about pages, sources and devices, in totals. If a result raises a question about a particular person, the answer is outside what the website can show."
      ),
      p(
        "Save the exploration with a clear name, and review it at the same time each month. Write the date range and the three numbers you read in the marketing change log, so next month's comparison starts from a record rather than a memory."
      ),
      h2("Three questions worth asking each month"),
      ul(
        "Which five pages have the most sessions, and which of them show any key events at all?",
        "Does the contact page get most of its visits from search, from direct visits or from the practice profile?",
        "Do phone visitors reach the booking page as often as desktop visitors do?"
      ),
      p(
        "Each question maps to one table setup. Duplicate the exploration instead of rebuilding it, rename the copy, and change only the rows, columns or segments the new question needs."
      ),
      p(
        "If a table shows no key events for a page that should produce some, check that the event is firing before concluding that the page does not work."
      ),
    ],
    faqs: [
      {
        q: "Where do I find the free-form template?",
        a: "In Explore, under Start a new exploration, select the Free form template, according to Google Analytics Help.",
      },
      {
        q: "How many segments can I compare at once?",
        a: "Up to four segments can be applied to a free-form exploration.",
      },
      {
        q: "How many dimensions and metrics fit in the table?",
        a: "Up to five dimensions as rows, up to two as columns and up to ten metrics as values.",
      },
      {
        q: "Do filters combine with AND or OR?",
        a: "Google says filter clauses in a free-form exploration are applied using AND logic.",
      },
      {
        q: "Is an exploration safe for a health practice?",
        a: "As a reporting view of totals, yes. Do not use it to follow individuals, and keep any patient details out of page paths and event names.",
      },
    ],
    citations: [GA_FREEFORM],
    links: [
      g("google-analytics-funnel-exploration-from-landing-page-to-form-request-for-a-primary-care-practice-website", "A Funnel Exploration To The Form Request", "Another exploration template."),
      g("using-a-google-analytics-path-exploration-to-see-which-pages-visitors-open-after-the-contact-page-of-a-counseling-practice", "A Path Exploration After The Contact Page", "Which pages visitors open next."),
      g("how-to-read-google-analytics-4-reports-each-month-for-a-medical-practice", "Reading Google Analytics 4 Each Month", "A monthly report routine."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2470 companion interpreter private question
  {
    slug: "when-an-adult-companion-may-help-interpret-and-the-private-question-a-front-desk-asks-first-at-a-primary-care-practice",
    keyword: "when an adult companion may help interpret and the private question a front desk asks first at a primary care practice",
    category: "How-to",
    title: "The Private Question Before a Companion Interprets",
    metaTitle: "Companion Interpreting: The Private Question",
    metaDescription:
      "When an adult companion may help interpret at a primary care visit, and the private question and note the desk makes first. Call (561) 291-2681.",
    answer:
      "Under 45 CFR 92.201(e)(2)(ii), a practice may rely on an accompanying adult to interpret only when the client with limited English asks for it in private with a qualified interpreter present, the adult agrees, the request is documented, and relying on them is appropriate. The desk asks first, privately.",
    author: "Gio LaRoche",
    publishDate: "2026-12-11T16:00:00Z",
    dateModified: "2026-12-11",
    readMinutes: 7,
    sections: [
      h2("A common moment at the front desk"),
      p(
        "A client who speaks little English arrives with a relative or friend, and the relative starts answering for them. It feels helpful and it is quick. It is also the situation the federal language-access rule treats with care, because the person speaking is not a trained interpreter and may hear things the client did not mean to share."
      ),
      p(
        "This page explains the narrow exception in 45 CFR 92.201(e) in plain words and shows what the desk asks and writes down. It is not legal advice. A practice with questions about a particular case should ask its own counsel."
      ),
      h2("What the rule says in everyday words"),
      p(
        "Paragraph (e)(1) says a practice must not require a client with limited English proficiency to bring their own interpreter or pay for one. Paragraph (e)(2) says the practice must not rely on an adult who is not a qualified interpreter, with two exceptions. One is a temporary measure in an emergency with an imminent threat while a qualified interpreter is found."
      ),
      p(
        "The second exception is the one this page covers. It applies where the client specifically requests, in private with a qualified interpreter present and without the accompanying adult present, that the accompanying adult interpret or facilitate communication."
      ),
      h3("The four things that must all be true"),
      ul(
        "The client asked for it, specifically, in private, with a qualified interpreter present and the companion out of the room.",
        "The accompanying adult agrees to help.",
        "The request and the agreement are documented.",
        "Relying on that adult is appropriate under the circumstances."
      ),
      p(
        "A minor child is a different case. Paragraph (e)(3) allows relying on a child only as a temporary measure in the same kind of emergency, so a child is never the plan for an ordinary visit."
      ),
      h2("The private question"),
      p(
        "The first step is a private question, asked through a qualified interpreter, to the client alone. The desk does not ask it with the companion standing there, because the answer might change when the companion can hear it."
      ),
      table(
        ["Step", "What the desk does"],
        ["Welcome the client and companion", "Say that the practice provides a qualified interpreter at no cost to the client."],
        ["Invite the companion to wait nearby", "Say that staff will speak with the client for a moment, as at every visit."],
        ["Connect a qualified interpreter", "Use the practice's phone, video or in-person interpreter service."],
        ["Ask the client privately", "Ask whether they want to use the interpreter or ask the companion to help, and make clear either is fine."],
        ["Record the answer", "Write the request, the date and the staff member's role, without health details."]
      ),
      h2("Why the wording matters"),
      p(
        "The question should not push toward either answer. Something like You may use our interpreter at no cost, or you may ask the person with you to help. Which would you prefer? leaves the choice with the client. Any version that suggests the interpreter is a burden, a delay or an extra charge defeats the point."
      ),
      p(
        "If the client chooses the practice's interpreter, nothing more is needed beyond a short note, and the visit goes on with the interpreter. Choosing that interpreter service carefully starts with [questions to ask an interpreter service before a primary care practice signs](/guides/questions-to-ask-an-interpreter-service-before-a-primary-care-practice-signs-based-on-what-makes-an-interpreter-qualified)."
      ),
      h2("Asking the companion"),
      p(
        "If the client asks for the companion to help, the desk then asks the companion, again in private with the interpreter present, whether they agree. The rule lists the adult's agreement as its own condition, so a nod from the client alone is not enough."
      ),
      p(
        "The clinician or a lead then decides whether relying on the companion is appropriate for this visit. A visit that includes sensitive questions or complex information often needs the qualified interpreter regardless of the client's first answer."
      ),
      h3("What to write down"),
      ul(
        "The date and the language, as named by the client.",
        "That the request was made in private with a qualified interpreter present.",
        "That the companion agreed, and who the companion is in one or two words, such as sister.",
        "Who decided that relying on the companion was appropriate, by job title.",
        "Nothing about why the client is visiting."
      ),
      p(
        "File the note with the language-assistance log, and review it at the monthly privacy check. A pattern of companions interpreting is a sign the practice should make its own interpreter service easier to reach."
      ),
      h2("Training the desk with a short script"),
      p(
        "Role-play the moment once with the front desk team. One person plays the client, one the companion and one the staff member. The point is to practice the sentence that invites the companion to wait while staff speak with the client, so it sounds ordinary and kind."
      ),
      p(
        "Review the language-assistance log every month for patterns. If the same language appears often, ask whether the practice has a faster way to reach a qualified interpreter in that language. When the practice's own interpreter appears on video, a quick check of picture and sound beforehand, as in [a setup check before a video interpreter session at a primary care front desk](/guides/a-setup-check-before-a-video-interpreter-session-at-a-primary-care-front-desk-so-picture-sound-and-trained-staff-are-ready), keeps the offer real."
      ),
      h3("Say it at booking too"),
      p(
        "A line on the booking call that the practice provides interpreters at no cost makes the private question at the desk feel expected rather than surprising."
      ),
    ],
    faqs: [
      {
        q: "Can the practice ask a client to bring their own interpreter?",
        a: "No. Paragraph (e)(1) of 45 CFR 92.201 says a practice must not require a client with limited English proficiency to provide their own interpreter or to pay for one.",
      },
      {
        q: "Can a minor child interpret?",
        a: "Only as a temporary measure in an emergency with an imminent threat, while a qualified interpreter is found, under paragraph (e)(3).",
      },
      {
        q: "Who asks the private question?",
        a: "A staff member, through a qualified interpreter, with the companion out of the room. The desk asks it before the visit starts.",
      },
      {
        q: "Is the client's request enough?",
        a: "No. The accompanying adult must agree, the request and agreement must be documented, and relying on them must be appropriate.",
      },
      {
        q: "Is this legal advice?",
        a: "No. It restates a rule in plain words so a practice can write a desk script. Ask your own counsel about a specific situation.",
      },
    ],
    citations: [CFR_92_201],
    links: [
      g("asking-whether-a-companion-or-family-member-also-needs-language-help-when-booking-a-visit-at-a-primary-care-practice", "Asking If A Companion Needs Language Help", "A booking-time question."),
      g("how-to-list-languages-spoken-and-interpreter-access-on-a-medical-practice-website-and-profile", "Listing Languages And Interpreter Access", "What to publish."),
      g("where-the-notice-of-availability-of-language-assistance-services-and-auxiliary-aids-goes-on-a-primary-care-practice-website", "Where The Language Assistance Notice Goes", "Placing the notice."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2473 nosnippet / data-nosnippet
  {
    slug: "using-data-nosnippet-or-nosnippet-so-a-practice-controls-what-google-shows-from-a-page-without-hiding-content-from-visitors",
    keyword: "using data-nosnippet or nosnippet so a practice controls what google shows from a page without hiding content from visitors",
    category: "How-to",
    title: "data-nosnippet and nosnippet for a Practice Website",
    metaTitle: "data-nosnippet and nosnippet for a Practice Website",
    metaDescription:
      "How nosnippet, max-snippet and data-nosnippet control what Google shows from a practice page, while visitors still see everything. Call (561) 291-2681.",
    answer:
      "The nosnippet meta tag stops Google from showing a text snippet for a page, max-snippet limits its length, and the data-nosnippet attribute keeps one section of a page out of snippets. Visitors still see all the text. Most practice pages need none of these, so use them sparingly.",
    author: "Gio LaRoche",
    publishDate: "2026-12-11T16:00:00Z",
    dateModified: "2026-12-11",
    readMinutes: 8,
    sections: [
      h2("What a snippet is"),
      p(
        "A snippet is the short description under a page title in search results. Google Search Central says snippets are automatically created from page content and may change from one search to the next, because Google picks the part that best relates to what was searched. It sometimes uses the meta description when that describes the page better."
      ),
      p(
        "For a practice website, that means the text under a title might come from the opening paragraph, the middle of the page or a sentence you did not expect. Most of the time that is fine. When it is not, three controls exist."
      ),
      h2("The three controls"),
      table(
        ["Control", "What it does"],
        ["nosnippet meta tag", "Prevents Google from showing a text snippet for the page."],
        ["max-snippet: [number]", "Sets the largest number of characters to use as a text snippet."],
        ["data-nosnippet attribute", "Keeps one part of the page out of any snippet."]
      ),
      p(
        "All three affect only how the page is shown in search. They do not hide text from a person who opens the page."
      ),
      h3("Page-level rules"),
      p(
        "The nosnippet rule goes in a robots meta tag in the page head, as in the example Google publishes: meta name robots content nosnippet. A value of max-snippet:0 is equivalent to nosnippet, and max-snippet:-1 tells Google to choose the length it believes is most effective."
      ),
      p(
        "Google says that when rules conflict, the more restrictive rule applies, so a page with both max-snippet:50 and nosnippet follows nosnippet. It also says max-snippet applies to forms of search results such as AI Overviews and AI Mode, and limits how much of the content may be used as direct input for them."
      ),
      h2("Using data-nosnippet on one section"),
      p(
        "The attribute marks part of a page. Google documents it on span, div and section elements, and treats it as a boolean attribute, so any value written after it is ignored. A practice might wrap a repeated sentence that does not describe the page, such as a standard reminder that the site is not for emergencies, so the snippet quotes the useful text instead."
      ),
      ul(
        "Use span, div or section only, because other tags are not valid for this attribute.",
        "Close every tag properly, since an unclosed div will mark all the content after it.",
        "Do not add or remove the attribute with JavaScript on nodes that already exist, because rendering is not guaranteed.",
        "If a custom element is involved, wrap it in a div, span or section and put the attribute there."
      ),
      h2("When a practice might use it"),
      p(
        "Keep the list short. A practice might consider data-nosnippet for a standard banner that repeats on every page, a line of fine print that sits above the first real paragraph, or a block of insurance wording that reads oddly out of context."
      ),
      p(
        "Do not use it to hide anything a client needs to read. A visitor sees the full text either way, and a page that relies on a hidden sentence to say something important has a content problem, not a snippet problem."
      ),
      h3("When not to use nosnippet"),
      p(
        "A page-level nosnippet removes the text preview for every search. For a page that exists to bring in new clients, that usually lowers the reasons to click. Reserve it for a page you want found but do not want summarized, and check the page in search results a few weeks later."
      ),
      h2("What these rules cannot do"),
      p(
        "Google says the settings can be read and followed only if crawlers are allowed to access the page, so a page blocked in robots.txt cannot honor them. They also do not remove structured data. Information given through schema markup stays usable, apart from article description values, which max-snippet can limit."
      ),
      p(
        "Allow time for Google to crawl the change. A new rule is not instant, and the old snippet may remain for days or weeks."
      ),
      h2("A quick check after you add one"),
      ol(
        "View the page source and confirm the tag or attribute is exactly as intended, with the tags closed.",
        "Open the page in a browser and confirm visitors still see every sentence.",
        "Inspect the URL in Search Console to confirm Google can fetch it.",
        "Write the change in the marketing change log with the date, so a later change in click rate can be traced.",
        "Search for the page a few weeks later and compare the snippet with what you expected."
      ),
      h2("A worked example with a repeated banner"),
      p(
        "Imagine every page opens with a gray banner that says the site is not for emergencies. In search, the snippet for several pages starts with that banner and says nothing about the page. Wrapping the banner in a div with the data-nosnippet attribute leaves the text on the page for visitors while telling Google not to quote it."
      ),
      p(
        "Check one page first, wait for the next crawl, then roll the change out to the rest. Changing a shared template touches every page, so a small test first is the safer order."
      ),
      p(
        "Remember that Google decides the snippet for each search, so the new snippet may still vary from one query to another."
      ),
    ],
    faqs: [
      {
        q: "Does nosnippet hide the text from visitors?",
        a: "No. It affects only what Google shows in search results. Visitors who open the page see all of it.",
      },
      {
        q: "Which elements can carry data-nosnippet?",
        a: "Google documents span, div and section elements. The attribute is boolean, so any value is ignored.",
      },
      {
        q: "What happens when two rules conflict?",
        a: "The more restrictive rule applies. If a page has both max-snippet:50 and nosnippet, the nosnippet rule is used.",
      },
      {
        q: "Does max-snippet affect AI Overviews?",
        a: "Google says it applies to forms of search results including AI Overviews and AI Mode, and limits how much content may be used as direct input.",
      },
      {
        q: "Should most practice pages use any of these?",
        a: "No. Most pages do well with automatic snippets and a good meta description. Add a rule only for a specific problem you have seen.",
      },
    ],
    citations: [SC_SNIPPET, SC_ROBOTS],
    links: [
      g("meta-descriptions-that-get-clicks-for-a-medical-practice", "Meta Descriptions That Get Clicks", "Writing the page summary."),
      g("what-ai-overviews-mean-for-a-medical-practices-organic-traffic", "What AI Overviews Mean For Traffic", "How AI answers affect clicks."),
      g("checking-structured-data-on-a-practice-page-with-googles-rich-results-test-before-publishing-an-edit-at-a-medical-practice", "Checking Structured Data Before Publishing", "Testing markup."),
      LOC,
    ],
  },
];
