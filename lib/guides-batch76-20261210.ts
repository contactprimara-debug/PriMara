// -- Guides batch 76 - 2026-12-10 (page factory) --
// Ten guides for a counseling or primary care practice owner, rows 2454-2463 (planned 2026-12-09). Sources
// fetched and read on 2026-12-10: 45 CFR 164.526, 164.528, 164.520, 164.530, 164.514, 164.524, 92.11 and 92.202
// (Cornell LII); Google Analytics Help "Recommended events" (answer/9267735) and "Cookies used by Google
// Analytics" (answer/11397207). Plain practical guidance, no legal advice, no clinical claims, no outcome
// promises, no patient details, no prices.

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
const CFR_526 = cfr("164.526", "Amendment of protected health information");
const CFR_528 = cfr("164.528", "Accounting of disclosures of protected health information");
const CFR_92_11 = cfr("92.11", "Notice of availability of language assistance services and auxiliary aids and services");
const CFR_92_202 = cfr("92.202", "Effective communication for individuals with disabilities");
const CFR_520 = cfr("164.520", "Notice of privacy practices for protected health information");
const CFR_530 = cfr("164.530", "Administrative requirements");
const CFR_514 = cfr("164.514", "Other requirements relating to uses and disclosures of protected health information");
const CFR_524 = cfr("164.524", "Access of individuals to protected health information");
const GA_REC = {
  publisher: "Google Analytics Help",
  label: "Recommended events",
  href: "https://support.google.com/analytics/answer/9267735",
};
const GA_COOKIE = {
  publisher: "Google Analytics Help",
  label: "Cookies used by Google Analytics",
  href: "https://support.google.com/analytics/answer/11397207",
};

const LOC = { href: "/locations/medical-seo-west-palm-beach", label: "Medical SEO In West Palm Beach", description: "How we help practices get found." };
const g = (slug: string, label: string, description: string) => ({ href: `/guides/${slug}`, label, description });

export const guidesPartForty39: Guide[] = [
  // ---------------------------------------------------------------- 2454 amendment request form
  {
    slug: "a-one-page-request-form-for-amending-an-entry-in-a-client-record-at-a-counseling-practice-written-in-plain-words",
    keyword: "a one-page request form for amending an entry in a client record at a counseling practice written in plain words",
    category: "How-to",
    title: "A One-Page Form for Asking to Amend a Client Record at a Counseling Practice",
    metaTitle: "Record Amendment Request Form for a Counseling Practice",
    metaDescription:
      "A plain-words one-page form a client can use to ask for a change to an entry in their record, with the response dates the rule sets. Call (561) 291-2681.",
    answer:
      "Under 45 CFR 164.526, a client can ask a practice to amend information in their designated record set, and the practice generally must act within 60 days of the request. A one-page form that names the entry, the change and the date received keeps that clock visible to the office.",
    author: "Gio LaRoche",
    publishDate: "2026-12-10T12:00:00Z",
    dateModified: "2026-12-10",
    readMinutes: 7,
    sections: [
      h2("Why a counseling practice needs this form"),
      p(
        "Sooner or later a client reads their own record and finds something that looks wrong: a misspelled name, a wrong date of birth, an address from three moves ago. Without a form, the request arrives as a hallway comment, a voicemail or a portal message, and nobody is sure who owns it."
      ),
      p(
        "The federal rule on amendments gives the individual the right to ask a covered entity to amend protected health information or a related record for as long as it stays in the designated record set. A one-page form does not change the rule. It gives the front desk a single place to write down what was asked and when."
      ),
      h2("What the rule lets a practice require"),
      p(
        "Paragraph (b)(1) says the practice may require requests in writing and may require a reason for the amendment, but only if it tells individuals about those requirements in advance. That sentence is the reason the form belongs on the website and in the intake packet, not only in a drawer."
      ),
      table(
        ["Point in the rule", "What it means for the office"],
        ["Writing and a reason may be required", "Only if clients are told beforehand, so say so on the form and the page that links to it."],
        ["Act within 60 days of receiving the request", "Write the received date on the form the day it arrives."],
        ["One extension of no more than 30 days", "Allowed only with a written statement of reasons and a completion date sent inside the first 60 days."],
        ["Titles of the people or offices that process requests", "The practice must record them, so name the role on the form, not a person."]
      ),
      h2("The fields on a one-page form"),
      p(
        "Keep the form short enough to fit on one sheet. Ask only what the office needs to find the entry and understand the change."
      ),
      ul(
        "Name of the client and the contact method for a reply.",
        "Which entry the client believes is wrong, described in their own words, for example the address or the spelling of a name.",
        "What the client would like it to say instead.",
        "The reason for the request, labeled as the practice's stated requirement, if the practice has told clients it asks for one.",
        "Date the form was received and the initials of the person who logged it.",
        "A line for the office only: accepted, denied in part or in whole, or extended."
      ),
      p(
        "Do not ask the client to write clinical details on the form. If the entry the client wants changed involves the content of a session note, say on the form that the clinician will read the request, and keep the details out of the website entirely."
      ),
      h2("When the practice accepts the change"),
      p(
        "Paragraph (c) says that, at a minimum, the practice identifies the affected records in the designated record set and appends the amendment or links to where it is. It must also tell the individual promptly that the amendment is accepted, and make reasonable efforts to notify people the individual names as having received the information, plus others the practice knows rely on it. A change that nobody asked for is a separate matter, and [a one-page note on how the office notices and fixes an entry in the record that was changed by mistake](/guides/a-one-page-note-on-how-the-office-notices-and-fixes-an-entry-in-the-record-that-was-changed-by-mistake-at-a-primary-care-practice) sets out who looks, who fixes it and what is written down."
      ),
      p(
        "Give the form a short back section titled For office use that lists those steps so none of them depends on memory."
      ),
      h2("When the practice denies it"),
      p(
        "The rule lists four grounds for denial: the practice did not create the item, it is not part of the designated record set, it would not be available for inspection, or it is accurate and complete. A denial must be in writing, in plain language and on time."
      ),
      p(
        "It must also state the basis, explain the right to file a statement of disagreement and how, say that the client may ask for the request and denial to accompany future disclosures, and explain how to complain, with the name or title and telephone number of the contact person. Keep a denial template next to the form so it is not written from scratch under pressure."
      ),
      h3("What happens to a statement of disagreement"),
      p(
        "The practice must let the client submit a written statement, and it may reasonably limit its length. It may write a rebuttal, and if it does the client gets a copy. The request, the denial, the statement and any rebuttal are then linked to the disputed entry."
      ),
      h2("Where the form lives"),
      p(
        "Put the form behind a plain link titled Ask us to correct your record, on the same page as your records request and intake information. Mention the phone number so a client who cannot print can call. The page should say who reads it by role."
      ),
      p(
        "Review the form once a year and after any change in your record software. Test the process with a dummy request, using a made-up name, from the desk to the clinician and back."
      ),
    ],
    faqs: [
      {
        q: "Can a practice insist that an amendment request be in writing?",
        a: "Yes, if clients are told about the requirement in advance. Paragraph (b)(1) of 45 CFR 164.526 allows a written request and a stated reason on that condition.",
      },
      {
        q: "How long does the office have to answer?",
        a: "Sixty days from receipt. A single extension of up to 30 more days is possible only if a written explanation and a date go out within the first 60.",
      },
      {
        q: "Does the practice have to make every change a client asks for?",
        a: "No. The rule gives four grounds for denial, including that the entry is already accurate and complete.",
      },
      {
        q: "Should the website show a client's request or the practice's answer?",
        a: "No. The public page holds the blank form and instructions only. Individual requests stay inside the office.",
      },
      {
        q: "Is this legal advice?",
        a: "No. It restates rule text in everyday words so a form can be drafted. Ask your own counsel about a specific request.",
      },
    ],
    citations: [CFR_526],
    links: [
      g("medical-records-request-page-for-a-practice-how-patients-ask-for-their-records", "A Medical Records Request Page", "How clients ask for their records."),
      g("one-page-written-request-form-for-confidential-communications-at-a-counseling-practice-that-asks-for-no-reason", "A Confidential Communications Request Form", "A sibling request form."),
      g("a-written-request-form-to-restrict-disclosure-to-a-health-plan-when-a-client-pays-in-full-at-a-counseling-practice", "A Health Plan Restriction Request Form", "Another one-page client request."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2455 accounting of disclosures
  {
    slug: "how-the-front-desk-routes-a-client-request-for-an-accounting-of-disclosures-at-a-primary-care-practice-without-health-details",
    keyword: "how the front desk routes a client request for an accounting of disclosures at a primary care practice without health details",
    category: "Checklist",
    title: "How the Front Desk Routes an Accounting of Disclosures Request",
    metaTitle: "Routing an Accounting of Disclosures Request",
    metaDescription:
      "A desk checklist for logging and routing a request for an accounting of disclosures, with the rule's dates and no health details. Call (561) 291-2681.",
    answer:
      "A request for an accounting of disclosures under 45 CFR 164.528 covers disclosures made in the six years before the request, and the practice must act within 60 days. The front desk does not compile it. The desk logs the date, confirms the contact method and passes the request to the privacy lead.",
    author: "Liam Costello",
    publishDate: "2026-12-10T12:30:00Z",
    dateModified: "2026-12-11",
    readMinutes: 7,
    sections: [
      h2("A request most front desks have never seen"),
      p(
        "Most primary care front desks handle appointments, forms and insurance cards all day, and an accounting of disclosures request is unusual enough that the first one sits on a desk while staff wonder what it is. The cost of that confusion is a missed date. Confirming who is asking works the same way for staff signing in to a system, as [a one-page note on confirming who is signing in](/guides/a-one-page-note-on-how-the-office-confirms-the-person-signing-in-to-a-shared-system-is-who-they-claim-to-be-at-a-primary-care-practice) explains."
      ),
      p(
        "The rule, 45 CFR 164.528, says an individual may receive an accounting of disclosures the practice made during the six years before the request, or a shorter period if the individual asks for one. The accounting is a list of certain disclosures, not a copy of the chart."
      ),
      h2("What the desk needs to know and what it does not"),
      p(
        "The front desk needs only three things: what the request is called, how to log it and who receives it. Which disclosures belong on the list is a decision for the privacy lead, who reads the rule."
      ),
      table(
        ["Desk task", "Why it matters"],
        ["Write the received date on the request", "The 60-day clock starts at receipt, not when the request reaches the privacy lead."],
        ["Confirm how the client wants the answer sent", "The reply goes only through the method the client chose."],
        ["Pass it to the named role the same day", "A request left in an inbox is the usual cause of a late answer."],
        ["Never describe what might be on the list", "The desk cannot know, and a guess becomes a promise."]
      ),
      h2("What the privacy lead will work from"),
      p(
        "The lead should have the rule open. Paragraph (a)(1) lists what does not have to appear, including disclosures for treatment, payment and health care operations, disclosures to the individual about their own information, incidental disclosures, and disclosures made under an authorization. Each disclosure that does appear needs a date, the recipient's name and address if known, a brief description of what was disclosed and a brief statement of purpose."
      ),
      p(
        "These entries are the practice's records, so the desk should never try to rebuild them from memory, a calendar or an old email."
      ),
      h3("What the answer must include"),
      p(
        "Paragraph (b)(2) names the elements: the date of each disclosure, the recipient, a brief description and the purpose. The lead decides what meets that description."
      ),
      h2("The timeline in plain words"),
      ol(
        "Day of receipt: log the date and pass the request to the privacy lead.",
        "Within the 60 days: the practice provides the accounting, or sends a written statement of the reasons for the delay and the date it will be provided.",
        "Only one extension of up to 30 days is allowed per request.",
        "The first accounting in any 12-month period is free. A later request in that period may carry a reasonable cost-based fee, and the client must be told in advance and allowed to withdraw or change the request."
      ),
      p(
        "Because the page for this guide carries no prices, the fee rule is stated only as the rule states it. The practice sets its own approach with counsel."
      ),
      h2("A routing note for the desk binder"),
      p(
        "Keep one page in the front desk binder with the title Accounting of disclosures request, the role of the privacy lead and the phone extension. The practice must also document the titles of the persons or offices responsible for receiving and processing these requests, so the binder page doubles as that record."
      ),
      p(
        "Add the date the page was last reviewed. Review it when a role changes hands, since the named role is the point of the page."
      ),
      h2("What stays off the website and the phone"),
      p(
        "A public page can say that clients may ask for an accounting and whom to contact. It should not describe any individual's disclosures, and staff should not read disclosure details aloud on a call. Offer to send the answer by the contact method the client chose."
      ),
      p(
        "Practice the routing once with a dummy request that uses a made-up name. Time how long each handoff takes in your own office, and fix the slowest one before a real request arrives. Staff who miss a step in the routine should already know what follows, which [a one-page sanctions note for a privacy policy lapse](/guides/a-one-page-sanctions-note-so-staff-know-what-follows-a-privacy-policy-lapse-at-a-primary-care-practice) explains in plain words."
      ),
    ],
    faqs: [
      {
        q: "What period does an accounting cover?",
        a: "The six years before the request date, or a shorter period if the individual asks for one, according to paragraphs (a)(1) and (a)(3) of 45 CFR 164.528.",
      },
      {
        q: "Does every disclosure appear on the list?",
        a: "No. Several kinds are excluded, such as those made for treatment, payment and health care operations, or under an authorization.",
      },
      {
        q: "Who at the practice answers the request?",
        a: "The privacy lead or another named role. The front desk logs the date and passes it along the same day.",
      },
      {
        q: "Can the office charge for it?",
        a: "The rule makes the first accounting in a 12-month period free and allows a reasonable cost-based fee later in that period, with advance notice to the client.",
      },
      {
        q: "Is this legal advice?",
        a: "No. It is a routing checklist built on the rule text. Your own counsel decides how it applies to your office.",
      },
    ],
    citations: [CFR_528],
    links: [
      g("medical-records-request-page-for-a-practice-how-patients-ask-for-their-records", "A Medical Records Request Page", "How clients ask for their records."),
      g("who-answers-which-call-list-for-billing-referrals-records-and-scheduling-on-the-contact-page-of-a-primary-care-practice", "Who Answers Which Call", "Routing by topic on the contact page."),
      g("a-routine-for-how-front-desk-staff-say-names-and-reasons-for-visits-aloud-in-a-primary-care-reception-area", "Saying Names Aloud At The Front Desk", "A privacy routine for reception."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2456 language assistance notice
  {
    slug: "where-the-notice-of-availability-of-language-assistance-services-and-auxiliary-aids-goes-on-a-primary-care-practice-website",
    keyword: "where the notice of availability of language assistance services and auxiliary aids goes on a primary care practice website",
    category: "Checklist",
    title: "Where the Language Assistance and Auxiliary Aids Notice Goes on a Practice Website",
    metaTitle: "Language Assistance Notice Placement on a Practice Site",
    metaDescription:
      "Where 45 CFR 92.11 says the notice of language assistance and auxiliary aids belongs: the website, the office and listed forms. Call (561) 291-2681.",
    answer:
      "Under 45 CFR 92.11(c)(3), a covered entity that has a health program website must provide its notice of availability of language assistance services and auxiliary aids at a conspicuous location on that website. The same section sets placement in the office and in a list of communications.",
    author: "Gio LaRoche",
    publishDate: "2026-12-10T13:00:00Z",
    dateModified: "2026-12-11",
    readMinutes: 7,
    sections: [
      h2("A notice that is easy to write and easy to misplace"),
      p(
        "A primary care practice that serves patients who speak other languages, or who use hearing or vision aids, may be required to tell them that help is free. Writing the sentence is the easy part. Putting it in the places the rule names, and keeping it there when the website is redesigned, is where practices slip."
      ),
      p(
        "Whether your practice is a covered entity under this part is a question for your counsel. This guide covers where the notice sits once the answer is yes."
      ),
      h2("What the notice says"),
      p(
        "Paragraph (a) of 45 CFR 92.11 says the notice must state that the entity provides language assistance services and appropriate auxiliary aids and services free of charge, when necessary for compliance. It is addressed to participants, applicants and members of the public."
      ),
      p(
        "Paragraph (b) adds that the notice must be in English and in at least the 15 languages most commonly spoken by individuals with limited English proficiency in the relevant state or states, and be available in alternate formats for people who need auxiliary aids to communicate. Have a qualified person review each translation."
      ),
      h2("Where the rule puts it"),
      table(
        ["Place", "What paragraph (c) says"],
        ["The website", "At a conspicuous location on the website of the health program or activity, if there is one."],
        ["The office", "In clear and prominent locations where people seeking service can read or hear it, in no smaller than 20-point sans serif font."],
        ["On request", "Provided when someone asks for it."],
        ["Listed communications", "Included in the documents named in paragraph (c)(5), where the entity provides them."]
      ),
      h2("Website placement that works"),
      p(
        "Conspicuous means a visitor finds it without hunting. A link in the footer that reads Language assistance and auxiliary aids, repeated on the contact page and the new patient page, is easier to defend than a single line buried at the bottom of a policy page."
      ),
      ul(
        "Footer link on every page, with plain words as the label.",
        "A short statement on the contact page, near the phone number.",
        "A link on the new patient forms page, before the first form.",
        "The notice itself on one page with a stable address, so printed material can point to it.",
        "Each translated version reachable from the English page, with the language named in that language."
      ),
      p(
        "A page whose text is only an image does not help a screen reader user, so publish the notice as real text."
      ),
      h2("The communications list in paragraph (c)(5)"),
      p(
        "Where the practice provides them, the notice also appears with the privacy notice, application and intake forms, denial or termination notices, communications about rights, eligibility or benefits that require a response, consent forms, discharge papers, billing and collections communications, complaint forms and patient handbooks. Walk through your own folder of forms and mark each one that falls on the list."
      ),
      h3("A simple audit sheet"),
      p(
        "Make a table with one row per document, a column for whether the notice appears, and a column for the date checked. A practice with 20 documents can finish this in an afternoon, and the sheet becomes the record that the check happened."
      ),
      h2("Two ways the rule lets a practice meet the duty"),
      p(
        "Paragraph (c)(1) asks for the notice on an annual basis to participants, beneficiaries, enrollees and applicants of the health program, and paragraph (c)(2) asks for it on request. For a practice that sees the same patients year after year, the annual step needs an owner and a date on the calendar."
      ),
      p(
        "Paragraph (d) then describes two options that count as compliance with respect to an individual. Under the first, the practice offers the person each year a chance to opt out of receiving the notice in their primary language and through auxiliary aids. The rule says the practice may not make any aid or benefit depend on that decision. It must tell the person they can still get the notice on request, and that opting out does not waive their right to language assistance or auxiliary aids. It must also document the opt out for that year, and it may not treat silence as an opt out. Where a client hears about those services and still says no, [one dated line recording the declined interpreter offer](/guides/recording-when-a-client-declines-the-offered-interpreter-at-a-primary-care-practice-in-one-dated-line-with-who-made-the-offer) keeps the office record clear without asking for a reason."
      ),
      p(
        "Under the second option, the practice documents the person's primary language and any appropriate auxiliary aids. It then either provides all materials and communications in that language and format, or provides the notice in that language and format in every communication on the paragraph (c)(5) list."
      ),
      h3("What the paperwork should hold"),
      p(
        "Whichever option a practice picks, the record is a dated note about how a person prefers to communicate. Keep the note to language and format only, and ask your counsel which option fits your patients."
      ),
      h2("After a website redesign"),
      p(
        "Redesigns drop footers. Add one line to your launch checklist: confirm the notice link appears on the home page, contact page and forms page, and that every translated version still loads. Do that on a phone as well as a desktop screen. The same launch checklist can include the desk script for the private question about a companion interpreting, described in [when an adult companion may help interpret](/guides/when-an-adult-companion-may-help-interpret-and-the-private-question-a-front-desk-asks-first-at-a-primary-care-practice)."
      ),
      p(
        "This guide describes placement only and is not legal advice. The wording of the notice and the list of languages come from your counsel and the rule. When the practice contracts with an outside service for those languages, [questions to ask an interpreter service before a primary care practice signs](/guides/questions-to-ask-an-interpreter-service-before-a-primary-care-practice-signs-based-on-what-makes-an-interpreter-qualified) gives a plain list based on the federal definition."
      ),
    ],
    faqs: [
      {
        q: "Where on the website must the notice appear?",
        a: "Paragraph (c)(3) of 45 CFR 92.11 calls for a conspicuous location on the website of the health program or activity, if the entity has one.",
      },
      {
        q: "How many languages does the notice need?",
        a: "English plus at least the 15 languages most commonly spoken by people with limited English proficiency in the relevant state or states.",
      },
      {
        q: "How large must the type be in the office?",
        a: "Physical notices are to be no smaller than 20-point sans serif font, in clear and prominent locations.",
      },
      {
        q: "Does the notice also go on intake forms?",
        a: "Where the practice provides them, yes. Paragraph (c)(5) lists application and intake forms among the communications.",
      },
      {
        q: "Does every practice have to post it?",
        a: "That depends on whether the practice is covered. Ask your own counsel before relying on this page.",
      },
    ],
    citations: [CFR_92_11],
    links: [
      g("how-to-list-languages-spoken-and-interpreter-access-on-a-medical-practice-website-and-profile", "Listing Languages And Interpreter Access", "Telling patients which languages you serve."),
      g("haitian-creole-contact-and-interpreter-information-page-for-a-florida-primary-care-practice", "A Haitian Creole Contact Page", "A language specific contact page."),
      g("ada-web-accessibility-for-a-medical-practice-website", "ADA Web Accessibility For A Practice", "Accessible text and structure."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2457 companion auxiliary aid
  {
    slug: "asking-whether-a-companion-needs-an-auxiliary-aid-or-sign-language-interpreter-when-booking-a-visit-at-a-primary-care-practice",
    keyword: "asking whether a companion needs an auxiliary aid or sign language interpreter when booking a visit at a primary care practice",
    category: "How-to",
    title: "Asking at Booking Whether a Companion Needs an Auxiliary Aid or Sign Language Interpreter",
    metaTitle: "Companion Auxiliary Aid Question at Booking",
    metaDescription:
      "One neutral booking question that asks whether a companion with a disability needs an auxiliary aid or sign language interpreter. Call (561) 291-2681.",
    answer:
      "45 CFR 92.202(a) extends the duty of effective communication to companions with disabilities, and paragraph (b) calls for appropriate auxiliary aids to be provided free of charge, in accessible formats and in a timely manner. A single neutral question at booking lets the office arrange it before the visit.",
    author: "Liam Costello",
    publishDate: "2026-12-10T13:30:00Z",
    dateModified: "2026-12-10",
    readMinutes: 6,
    sections: [
      h2("The person in the chair is not the only person to plan for"),
      p(
        "A patient may bring a spouse, a parent or an adult child to a visit, and that companion may be deaf, hard of hearing, blind or low vision. If the office learns this at the counter, the visit starts late or goes badly. If it learns this at booking, the office has days to arrange help."
      ),
      p(
        "This guide is about disability access. A separate guide covers asking whether a companion needs language help, because a spoken language and a disability related aid are different needs that call for different arrangements."
      ),
      h2("What the rule says"),
      p(
        "Paragraph (a) of 45 CFR 92.202 requires a covered entity to take appropriate steps so communications with individuals with disabilities are as effective as communications with others in its health programs and activities. It names companions with disabilities explicitly."
      ),
      p(
        "Paragraph (b) calls for appropriate auxiliary aids and services where necessary, and says they must be provided free of charge, in accessible formats, in a timely manner, and in a way that protects the privacy and independence of the person with the disability."
      ),
      table(
        ["Phrase in paragraph (b)", "What it asks of the office"],
        ["Free of charge", "No fee is added to the visit for the aid."],
        ["Accessible formats", "Materials in a form the person can use."],
        ["Timely manner", "Arranged for the visit, not offered after it."],
        ["Privacy and independence", "The person chooses how much to share, and is not made to rely on a relative."]
      ),
      h2("The booking question"),
      p(
        "Add one line to the booking script and the online request form, after the name and the visit type. Keep it the same for everyone so no one is singled out."
      ),
      ul(
        "Phone version: Will anyone coming with you need help communicating, such as a sign language interpreter or materials in another format?",
        "Form version: A checkbox labeled Someone coming with me may need a communication aid, with a free text box for what would help.",
        "Both versions: say that the aid is free and that the office will confirm by the contact method the caller chose."
      ),
      p(
        "Do not ask what the disability is. The office needs to know what would help, not why."
      ),
      h2("What the office does with the answer"),
      ol(
        "Write the aid requested in the scheduling note, using a few neutral words, never a diagnosis.",
        "Pass the request to the person who arranges interpreters and formats the same day.",
        "Confirm back to the caller what was arranged and the date it was confirmed.",
        "Add a reminder the day before so the arrangement is not lost between shifts.",
        "After the visit, note whether the aid worked, so the next booking is easier."
      ),
      p(
        "If the practice cannot provide an aid in time, call the patient early and offer another time. Do not suggest that the companion bring their own interpreter as the plan. If the aid is a video interpreter, the station should be tested before the visit using [a setup check before a video interpreter session](/guides/a-setup-check-before-a-video-interpreter-session-at-a-primary-care-front-desk-so-picture-sound-and-trained-staff-are-ready)."
      ),
      h2("Reading paragraph (b) as a test"),
      p(
        "Paragraph (b) gives the office a plain test for any request. An aid is appropriate where it is necessary to give the person an equal opportunity to participate in, and enjoy the benefits of, the health program or activity. For a companion, the practical question is whether they can follow the conversation the patient has invited them into."
      ),
      p(
        "Paragraph (a) adds the comparison the office measures against, which is whether communications with the person are as effective as communications with people who do not have a disability. The standards it points to are covered in the closing note of this guide."
      ),
      h3("A note the next shift can read"),
      p(
        "Write the arrangement in the scheduling note in terms of the aid, such as an interpreter for the day of the visit, and add the date it was confirmed. The rule's words on privacy and independence are a reminder to keep that note where only the people who need it will see it."
      ),
      h2("Wording for the website"),
      p(
        "A sentence on the booking page can read: if you or someone coming with you needs a sign language interpreter or materials in another format, tell us when you book and we will arrange it at no charge. Place it above the form, not below the submit button."
      ),
      p(
        "Link it to your accessibility information so a visitor can find both together. Check the sentence on a phone, because many booking requests come from a phone."
      ),
      h3("What this page does not cover"),
      p(
        "The rule incorporates standards in other regulations that this guide has not read, and it does not set a list of aids. Your counsel and your interpreter vendor decide what to offer."
      ),
    ],
    faqs: [
      {
        q: "Does the effective communication duty cover companions?",
        a: "Paragraph (a) of 45 CFR 92.202 refers expressly to companions with disabilities.",
      },
      {
        q: "Can the practice charge for an interpreter or aid?",
        a: "Paragraph (b) says appropriate auxiliary aids and services must be provided free of charge.",
      },
      {
        q: "Should the booking question ask about the disability?",
        a: "No. Ask what would help communication, and leave the reason alone.",
      },
      {
        q: "Is this the same as asking about language help?",
        a: "No. Spoken language help and disability related aids are separate needs, and the office may use different vendors for each.",
      },
      {
        q: "Is this legal advice?",
        a: "No. It is a booking routine built on two paragraphs of rule text. Ask your own counsel how the rule applies to your practice.",
      },
    ],
    citations: [CFR_92_202],
    links: [
      g("deaf-and-hard-of-hearing-patient-access-page-for-a-primary-care-practice-without-clinical-advice", "A Deaf And Hard Of Hearing Access Page", "What the practice offers."),
      g("service-animal-and-accessibility-accommodation-request-page-for-a-medical-practice", "An Accessibility Accommodation Request Page", "Asking for what helps."),
      g("large-print-and-plain-language-handout-request-page-for-a-primary-care-practice", "A Large Print Handout Request Page", "Materials in another format."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2458 generate_lead
  {
    slug: "the-generate-lead-recommended-event-for-a-form-request-in-google-analytics-on-a-counseling-practice-website",
    keyword: "the generate_lead recommended event for a form request in Google Analytics on a counseling practice website",
    category: "How-to",
    title: "The generate_lead Event in Google Analytics for a Counseling Practice Form",
    metaTitle: "generate_lead Event for a Counseling Practice Form",
    metaDescription:
      "What Google's generate_lead recommended event means for a contact form on a counseling practice site and where to send it. Call (561) 291-2681.",
    answer:
      "In Google Analytics, generate_lead is a recommended event that Google describes as logged when a user submits a form or a request for information. Recommended events are not sent automatically, so a practice must add the event to its thank-you step and then check that one submission produces one event.",
    author: "Gio LaRoche",
    publishDate: "2026-12-10T14:00:00Z",
    dateModified: "2026-12-10",
    readMinutes: 6,
    sections: [
      h2("An event with a name Google already knows"),
      p(
        "Most practice sites count form requests with an event the web developer named on the spot, like form_done or contact_sent. That works, but a name Google already recognizes saves later work. generate_lead is one of those names."
      ),
      p(
        "Google's Recommended events page lists it, and describes it as triggering when a user submits a form or a request for information. A second section describes the lead generation set for businesses whose conversions happen offline, which fits a practice where the real conversion is a first visit."
      ),
      h2("Recommended, not automatic"),
      p(
        "The same page states that recommended events are not sent automatically because they require additional context to be meaningful. Someone has to add the event to the site. Turning on enhanced measurement does not create it."
      ),
      table(
        ["Kind of event", "Who sets it up"],
        ["Automatically collected", "Google Analytics logs it once the tag is installed."],
        ["Recommended, like generate_lead", "The site owner or developer adds it, using the prescribed parameters."],
        ["Custom", "The site owner chooses the name and the parameters."]
      ),
      p(
        "The page says recommended events should be sent with their prescribed parameters and points to a separate reference for the list. Read that reference before the developer writes code, and do not add any parameter that carries a name, a message or a reason for the visit."
      ),
      h2("Where it should fire"),
      p(
        "Fire it once, at the moment the form is accepted, not when the visitor clicks the submit button. A click can fail validation and a click can be repeated. The thank-you page or the success state after a confirmed submission is the right place."
      ),
      ol(
        "Open the form and submit a test with a made-up name and no real contact details.",
        "Watch the event arrive in the real-time view, and note whether it appears once or twice.",
        "Refresh the thank-you page, and confirm the event does not fire again on reload.",
        "Submit the form with a missing required field, and confirm no event fires.",
        "Check the same steps on a phone, since most requests come from one."
      ),
      p(
        "A guide to the thank-you step is in our [thank-you page guide](/guides/thank-you-page-after-a-contact-form-on-a-medical-practice-website-what-to-say-and-how-to-track-it)."
      ),
      h2("Where the numbers show up"),
      p(
        "Google says that sending the lead generation events populates the Lead acquisition report. Allow time for data to appear, and compare the event count with the number of requests your office actually received that week. The two should be close, and the office count is the one to trust."
      ),
      h3("Keep it separate from key events"),
      p(
        "Marking an event as a key event is its own decision, covered in a separate guide. The recommended event is the label. The key event setting decides whether the event is counted as a conversion in reports."
      ),
      h2("The rest of the lead generation set"),
      p(
        "Google groups generate_lead with five sibling events in a lead generation section of the same page. They are qualify_lead, disqualify_lead, working_lead, close_convert_lead and close_unconvert_lead, and Google describes the set as a way to measure the full lead generation funnel for online and offline activity. The siblings cover a person being marked as fitting the criteria to become a qualified lead, being marked as disqualified, contacting or being contacted by a representative, becoming a converted lead, and being marked as not becoming one."
      ),
      p(
        "For a counseling practice, that later part of the funnel happens inside the office, in the scheduling system, and it involves a person who may have asked for help. Sending those steps to Analytics would tie an individual's request to a status. Most practices should stop at generate_lead and keep every later step in their own records."
      ),
      p(
        "The first event is enough to answer the question owners actually ask, which is how many requests came in from the website this week and which pages they started from."
      ),
      h3("Check it in DebugView first"),
      p(
        "Google's page tells site owners to monitor recommended events after setup using the DebugView tool, and says the Realtime report shows events arriving from real users. DebugView is the better first stop because it shows each event in order, so a double fire is easy to spot before anyone reads a report."
      ),
      h2("What stays out of the event"),
      ul(
        "No name, email address or phone number of the person.",
        "No text from the message field.",
        "No visit reason, service or condition the person selected.",
        "No account or appointment identifier."
      ),
      p(
        "A counseling practice should treat the event as a count and nothing more. If the form asks about a reason for visiting, that choice stays in the practice's own system, never in Analytics."
      ),
    ],
    faqs: [
      {
        q: "What does generate_lead record?",
        a: "Google describes it as logged when a user submits a form or a request for information, online or offline.",
      },
      {
        q: "Does Google Analytics send it by itself?",
        a: "No. Google says recommended events require additional context, so the site must send it.",
      },
      {
        q: "When should it fire on a contact form?",
        a: "Once, when the submission is accepted, usually on the thank-you step, not on the button click.",
      },
      {
        q: "Which report shows it?",
        a: "Google says sending lead generation events populates the Lead acquisition report.",
      },
      {
        q: "May the event include what the person typed?",
        a: "No. Keep names, messages and reasons for the visit out of Analytics entirely.",
      },
    ],
    citations: [GA_REC],
    links: [
      g("setting-up-ga4-key-events-for-phone-calls-and-form-requests-on-a-counseling-practice-website", "GA4 Key Events For Calls And Forms", "Marking events as conversions."),
      g("thank-you-page-after-a-contact-form-on-a-medical-practice-website-what-to-say-and-how-to-track-it", "A Thank-You Page After A Form", "What to say and how to track it."),
      g("hipaa-safe-tracking-for-a-medical-website", "HIPAA-Safe Tracking", "What to keep out of analytics."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2459 GA cookies
  {
    slug: "which-cookies-google-analytics-sets-on-a-practice-website-and-a-plain-sentence-staff-can-use-when-a-client-asks",
    keyword: "which cookies Google Analytics sets on a practice website and a plain sentence staff can use when a client asks",
    category: "How-to",
    title: "Which Cookies Google Analytics Sets and What Staff Can Say When a Client Asks",
    metaTitle: "Google Analytics Cookies: A Plain Answer for Staff",
    metaDescription:
      "The two cookies Google Analytics 4 sets, how long they last and a short, honest sentence the front desk can use when asked. Call (561) 291-2681.",
    answer:
      "Google says its GA4 tags set first-party cookies. The _ga cookie is used to distinguish users and the _ga_ cookie tied to the container ID persists session state, and each expires after two years by default. Staff can say what the cookies do without describing any individual visitor.",
    author: "Liam Costello",
    publishDate: "2026-12-10T14:30:00Z",
    dateModified: "2026-12-11",
    readMinutes: 6,
    sections: [
      h2("A question the front desk does get"),
      p(
        "A caller or a visitor writes in: does your website track me? The person answering is usually not the one who set up Analytics. Without a short, accurate answer, staff either say too much or say something that is not true."
      ),
      p(
        "This guide describes only what Google's help page says about its cookies. It does not interpret cookie law, and it does not suggest wording for a privacy policy. Those belong to your counsel."
      ),
      h2("The cookies Google lists"),
      table(
        ["Cookie", "What Google says, with default expiry"],
        ["_ga", "Used to distinguish users. Expires after 2 years."],
        ["_ga_ plus the container ID", "Used to persist session state. Expires after 2 years."]
      ),
      p(
        "Google adds that if a property is linked to a Google Ads account, the tags set additional cookies to help Google Ads measure customer interactions more reliably. Those are covered in Google's separate advertising cookie documentation, which this guide does not summarize."
      ),
      h2("First-party, and what that means"),
      p(
        "Google explains that the tags use first-party cookies to tell apart unique users, and unique sessions from a single user. It also notes that browsers limit first-party cookie lifespans when a person does not return, with a maximum of 400 days in Chrome and 7 days in Safari."
      ),
      p(
        "So the stated two years is a ceiling set by the tag. The cookie may expire sooner depending on the visitor's browser."
      ),
      h2("Who can change the lifespan"),
      p(
        "A person with Editor access or higher can override the defaults in the Admin area under Data streams and Configure tag settings, using the Override cookie settings option. The options run from expiring immediately up to 25 months. Settings applied through the global site tag or Google Tag Manager override what is set in the Analytics interface."
      ),
      ol(
        "Write down who has Editor access today.",
        "Ask whether anyone has changed the cookie settings, and whether Tag Manager sets them instead.",
        "Record the current setting and the date in the practice's tracking notes.",
        "Do not change the setting without writing the reason."
      ),
      h2("Two settings in the cookie override"),
      p(
        "Google's page lists two choices once Override default cookie settings is checked. The first is Cookie expiration, which can be set anywhere from immediately to 25 months. The second is Cookie update, which offers Set cookie expiration time relative to most recent visit or Set cookie expiration time relative to first visit."
      ),
      p(
        "The difference matters when the front desk is asked how long a cookie lasts. With the first visit option, the clock is measured from the visitor's first visit. With the most recent visit option, it is measured from the latest one. Say which setting the practice uses, and only after someone has checked it."
      ),
      h3("Cookies are not required to send data"),
      p(
        "Google also states that the GA4 libraries do not require you to set cookies to transmit data to Google Analytics. That is a statement about the tag, not a promise about any one website. A practice that wants to know what its own pages do should have the person who built the site list every cookie the pages set, including any that come from tools other than Analytics, and write the list down with the date."
      ),
      h2("A sentence staff can use"),
      p(
        "Keep the script short, true and free of promises. Here is a version for the desk to adapt."
      ),
      ul(
        "Our website uses Google Analytics, which sets two small files in your browser to count visits and tell one session from another.",
        "We use the totals to see which pages people read. We do not put names, messages or health information into it.",
        "If you would like to know more, I can send you the page on our website, or have the office manager call you."
      ),
      p(
        "Check each claim in that script against your real setup before the desk uses it. If the site also has other tools, the script must say so."
      ),
      h3("Check the claim about health information"),
      p(
        "The line about health information is only true if forms, URLs and event parameters are free of it. Review those with the person who built the site, and write down the date of the review."
      ),
      h2("When someone asks to opt out"),
      p(
        "The desk should not improvise. Pass the request to the office manager, who can point to the practice's cookie banner or browser settings if the site has them. Log the date, the request and who answered. If the question is about the Google signals setting rather than cookies, pass it on and point to [Google signals in Google Analytics](/guides/google-signals-in-google-analytics-what-the-setting-does-and-how-a-counseling-practice-decides-whether-to-turn-it-on) for what the setting does."
      ),
    ],
    faqs: [
      {
        q: "Which cookies does a GA4 tag set?",
        a: "Google lists _ga, used to distinguish users, and a _ga_ cookie tied to the container ID that persists session state.",
      },
      {
        q: "How long do they last?",
        a: "Two years by default per Google, although Chrome limits first-party cookies to 400 days and Safari to 7 days when a visitor does not return.",
      },
      {
        q: "Can the lifespan be changed?",
        a: "Yes, with Editor access or higher, from expiring immediately up to 25 months, through Configure tag settings in the data stream.",
      },
      {
        q: "Does this page give cookie law advice?",
        a: "No. It describes Google's published cookie behavior only. Consult counsel for consent and policy wording.",
      },
      {
        q: "Should staff discuss a particular visitor's data?",
        a: "No. Staff describe the tool in general terms and send anything specific to the office manager.",
      },
    ],
    citations: [GA_COOKIE],
    links: [
      g("hipaa-safe-tracking-for-a-medical-website", "HIPAA-Safe Tracking", "What to keep out of analytics."),
      g("sticky-header-or-cookie-banner-covering-the-link-a-keyboard-user-just-reached-on-a-medical-practice-website", "A Cookie Banner And Keyboard Users", "A usability check."),
      g("how-to-set-up-google-analytics-4-for-a-medical-practice", "Setting Up GA4 For A Medical Practice", "The starting point."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2460 NPP placement
  {
    slug: "where-the-notice-of-privacy-practices-is-posted-on-a-primary-care-practice-website-so-clients-can-find-it",
    keyword: "where the notice of privacy practices is posted on a primary care practice website so clients can find it",
    category: "Checklist",
    title: "Where to Post the Notice of Privacy Practices on a Primary Care Website",
    metaTitle: "Where to Post the Notice of Privacy Practices Online",
    metaDescription:
      "Where a primary care practice posts its notice of privacy practices online and in the office so patients find it, per 45 CFR 164.520. Call (561) 291-2681.",
    answer:
      "45 CFR 164.520(c)(3)(i) says a covered entity with a website about its customer services or benefits must prominently post its notice of privacy practices on that website and make it available electronically there. This guide covers placement only, not the wording of the notice.",
    author: "Gio LaRoche",
    publishDate: "2026-12-10T12:15:00Z",
    dateModified: "2026-12-11",
    readMinutes: 6,
    sections: [
      h2("Written once, then lost in the footer"),
      p(
        "Most primary care practices have a notice of privacy practices. Fewer can say where it sits on the website without opening three menus. A patient who wants to read it should be able to do that in two clicks, on a phone, without logging in."
      ),
      p(
        "This guide is about placement. The wording comes from the practice's own policies and counsel, and Primara365 does not draft it."
      ),
      h2("What the rule says about posting"),
      p(
        "Paragraph (c)(3)(i) of 45 CFR 164.520 says a covered entity that maintains a website about its customer services or benefits must prominently post its notice on the website and make it available electronically through the website. Paragraph (c)(3)(iv) keeps the individual's right to ask for a paper copy."
      ),
      table(
        ["Setting", "What the rule says"],
        ["Website", "Prominently posted and available electronically through the site."],
        ["Office", "Available at the service site to take, and posted in a clear and prominent location."],
        ["Paper request", "The individual keeps the right to ask for a paper copy."],
        ["Records", "The practice documents compliance, keeping copies of the notices it issued."]
      ),
      h2("Four places visitors look"),
      ol(
        "The footer of every page, with a link labeled Notice of Privacy Practices.",
        "The new patient page, next to the forms a patient completes before a first visit.",
        "The contact page, under the phone number, with a sentence about asking for a paper copy.",
        "The patient portal sign-in page, if the practice has one."
      ),
      p(
        "Use the label patients know. A link called Legal or Policies hides the document from a person who is looking for it."
      ),
      h2("Make the page itself usable"),
      ul(
        "Publish it as a web page, not only a PDF that a phone must download.",
        "Give it a clear heading, short sections and a date the notice took effect.",
        "Keep the address stable, so printed forms and the intake packet can point to it.",
        "Put the office phone number on the page for paper copy requests.",
        "Test it with a screen reader and at a narrow phone width."
      ),
      p(
        "If the practice also posts a notice of language assistance, link the two from the same footer area. A guide on that notice is [where the language assistance notice goes](/guides/where-the-notice-of-availability-of-language-assistance-services-and-auxiliary-aids-goes-on-a-primary-care-practice-website)."
      ),
      h2("Electronic delivery and a first visit by video"),
      p(
        "Paragraph (c)(3) also covers sending the notice electronically. Paragraph (c)(3)(ii) lets a covered entity provide the notice by email if the individual agrees to electronic notice and has not withdrawn that agreement. If the practice knows an email transmission failed, it must provide a paper copy."
      ),
      p(
        "Paragraph (c)(3)(iii) deals with a first service that is delivered electronically. In that case the provider must give electronic notice automatically and contemporaneously in response to the individual's first request for service, and the effort to obtain a written acknowledgment applies to that electronic notice too."
      ),
      p(
        "A practice that takes first visit requests online may want the link in its booking confirmation as well as the footer, so the notice reaches the person at the first request."
      ),
      p(
        "Paragraph (c)(2)(ii) asks the provider, outside an emergency, to make a good faith effort to obtain a written acknowledgment that the notice was received. If it is not obtained, the practice documents its efforts and the reason. A short field on the new patient checklist for that reason keeps the record in one place."
      ),
      h3("A line for the intake packet"),
      p(
        "Add a sentence to the packet and the booking confirmation telling the person they may ask for a paper copy at any time. It repeats the right in paragraph (c)(3)(iv) in plain words and costs nothing to add."
      ),
      h2("When the notice changes"),
      p(
        "When the notice is revised, paragraph (c)(2)(iv) says the revised version must be available on request and the posting updated. Keep the old version with its dates, since the practice must keep copies of notices it issued. When the revision comes from a change in law, [a routine for noticing a change in the privacy rules](/guides/a-routine-for-noticing-a-change-in-the-privacy-rules-and-who-updates-the-office-policy-at-a-primary-care-practice) shows who spots it and who updates the policy and the posting."
      ),
      h3("A change checklist"),
      p(
        "Update the web page first, then the printed copy at the front desk, then the intake packet. Record the date of each step in one place."
      ),
      h2("What this page does not do"),
      p(
        "Posting is one duty among several. First-visit delivery, a good faith effort to obtain a written acknowledgment and joint notices are separate paragraphs, and each has its own rules for your counsel to apply."
      ),
      p(
        "Put a recurring item on the office calendar to open the live link from a phone every quarter. A broken link on this page is easy to miss. Test the privacy contact line printed beside the notice at the same time, using the routine in [naming the privacy contact by job title and phone number](/guides/naming-the-privacy-contact-by-job-title-and-phone-number-on-a-primary-care-practice-website-so-a-client-knows-whom-to-ask). The notice itself is one of the documents that belongs on [a one-page index of office privacy policies with owners and review dates](/guides/a-one-page-index-of-office-privacy-policies-with-the-owner-and-next-review-date-at-a-primary-care-practice)."
      ),
    ],
    faqs: [
      {
        q: "Must the notice be on the website?",
        a: "Paragraph (c)(3)(i) of 45 CFR 164.520 says a covered entity with a website about its customer services or benefits must prominently post it there.",
      },
      {
        q: "Is a PDF link enough?",
        a: "The rule says to post it prominently and make it available electronically. A web page reads better on a phone, so offer the page and a download.",
      },
      {
        q: "Can a patient still ask for paper?",
        a: "Yes. Paragraph (c)(3)(iv) keeps the right to request a paper copy.",
      },
      {
        q: "What about the office?",
        a: "Copies must be available to take at the service site, and the notice must be posted in a clear and prominent location.",
      },
      {
        q: "Who writes the notice?",
        a: "The practice and its counsel. This guide covers where it goes, not what it says.",
      },
    ],
    citations: [CFR_520],
    links: [
      g("new-patient-forms-online-how-to-publish-them-without-exposing-patient-data", "New Patient Forms Online", "Publishing forms safely."),
      g("front-desk-and-care-team-page-for-a-medical-practice-who-patients-meet-first", "A Front Desk And Care Team Page", "Who patients meet first."),
      g("ada-web-accessibility-for-a-medical-practice-website", "ADA Web Accessibility For A Practice", "Accessible pages."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2461 training log
  {
    slug: "a-one-page-privacy-training-log-for-new-front-desk-staff-at-a-primary-care-practice",
    keyword: "a one-page privacy training log for new front desk staff at a primary care practice",
    category: "Checklist",
    title: "A One-Page Privacy Training Log for New Front Desk Staff",
    metaTitle: "Privacy Training Log for New Front Desk Staff",
    metaDescription:
      "A one-page log for recording privacy training of new front desk staff at a primary care practice, built on 45 CFR 164.530. Call (561) 291-2681.",
    answer:
      "45 CFR 164.530(b) requires training of workforce members on privacy policies and procedures, for new hires within a reasonable period after they join, and requires that the training be documented. Paragraph (j) sets retention at six years. A one-page log meets both with a few columns.",
    author: "Liam Costello",
    publishDate: "2026-12-10T13:15:00Z",
    dateModified: "2026-12-18",
    readMinutes: 6,
    sections: [
      h2("Training that cannot be shown did not happen"),
      p(
        "A new front desk hire spends the first week learning the schedule, the phones and the insurance cards. Privacy training often happens in the middle of that, in a hallway or over a shift, and nobody writes it down. Many offices add a yearly session for everyone as well, and [an annual privacy refresher agenda with the date and who attended](/guides/an-annual-privacy-refresher-agenda-for-a-counseling-practice-front-desk-with-the-date-and-who-attended) shows one way to run and record it. Day one should also include how passwords begin and change, as described in [a staff password note](/guides/a-one-page-note-on-how-new-staff-passwords-are-created-and-changed-and-who-may-never-be-told-them-at-a-primary-care-practice)."
      ),
      p(
        "A year later, no one can say when it happened or what it covered. The rule asks for documentation, and a one-page log is the lightest way to have it. Management is covered by the same training standard, and [a separate one-page note of what the owner and office manager are trained on and when](/guides/a-one-page-note-listing-what-the-owner-and-office-manager-are-trained-on-and-when-at-a-primary-care-practice) keeps those sessions from being forgotten."
      ),
      h2("What the rule asks for"),
      table(
        ["Paragraph", "What it says"],
        ["(b)(1)", "Train all workforce members on the practice's policies and procedures, as necessary and appropriate to carry out their functions."],
        ["(b)(2)(i)(B)", "Train each new member within a reasonable period of time after joining."],
        ["(b)(2)(i)(C)", "Train members whose functions are affected by a material change in policies, within a reasonable period after it takes effect."],
        ["(b)(2)(ii)", "Document that the training was provided."],
        ["(j)(2)", "Keep required documentation for six years from creation or last effective date, whichever is later."]
      ),
      p(
        "The rule does not define a reasonable period in days. The practice picks one, writes it in its policy and follows it."
      ),
      h2("The columns on the log"),
      ol(
        "Role and hire date. Use the job title and the start date, with the staff member's name only if your records system already holds it.",
        "Date the training was given and who gave it, by role.",
        "Topics covered, as short labels taken from the practice's own policy titles.",
        "Format: in person, written handout or recorded session, whichever the practice uses.",
        "Staff member initials confirming attendance, and the trainer initials.",
        "Date of the next review, and a column for a material change that triggers retraining."
      ),
      p(
        "Keep the log free of patient information. It records people and policies, never a case."
      ),
      h2("Training topics worth listing for a front desk"),
      p(
        "Use the headings of your own written policies, so each label on the log points to a real document. A front desk usually needs the sections that touch what it does all day. If staff take laptops or tablets out of the office, the sign-out routine in [a record of who takes a laptop or tablet out and when it comes back](/guides/a-one-page-record-of-who-takes-a-laptop-or-tablet-out-of-the-office-when-and-when-it-comes-back-at-a-counseling-practice) is another topic worth teaching in the first week."
      ),
      ul(
        "Checking in and verifying who is calling or visiting.",
        "What may be said aloud at the counter and on the phone.",
        "Where requests for records, amendments and accountings go.",
        "How to handle voicemail and messages with a patient's contact details.",
        "Where the notice of privacy practices lives, and how to offer a paper copy."
      ),
      p(
        "The practice, not this page, decides the content of each topic."
      ),
      h2("Retraining after a change"),
      p(
        "Paragraph (b)(2)(i)(C) ties retraining to a material change in the policies. When the practice changes a policy that affects the front desk, add a row to the log for each affected person, and give the date of the change in the same row. A short companion note that records the change and who was told is described in [a short re-training note after the office changes a privacy routine](/guides/a-short-re-training-note-after-the-office-changes-a-privacy-routine-with-the-date-and-who-was-told-at-a-primary-care-practice). Training is one of the jobs the privacy official owns, and [a plain-words job description for the privacy official](/guides/a-one-page-plain-words-job-description-for-the-privacy-official-at-a-primary-care-practice) shows how to write that down. A temp, student or volunteer who covers the desk needs a row in the log too, and [a one-page note on who supervises a student, temp or volunteer near client records](/guides/a-one-page-note-on-who-supervises-a-student-temp-or-volunteer-who-works-near-client-records-at-a-counseling-practice) names the person who watches over them."
      ),
      h3("Who owns the log"),
      p(
        "Name one role, usually the privacy lead or office manager. On the first of each quarter that person scans the log for hires with no training date. A blank in that column is the signal to act."
      ),
      h2("Other records that sit beside the log"),
      p(
        "Training is one of several items in 45 CFR 164.530 that the practice must document, and the same six year retention in paragraph (j)(2) applies to all of them. A privacy lead can keep them together and review them on the same quarterly date."
      ),
      ul(
        "Complaints. Paragraph (d) requires a process for individuals to make complaints about the practice's privacy policies and procedures, and paragraph (d)(2) requires the practice to document each complaint received and its disposition, if any.",
        "Sanctions. Paragraph (e) requires appropriate sanctions against workforce members who fail to comply, and requires the practice to document any that are applied.",
        "Policies. Paragraph (j)(1)(i) requires the policies and procedures themselves to be maintained in written or electronic form."
      ),
      p(
        "A new front desk hire does not need those three records in hand on the first day. They do need to know who the privacy lead is, where a complaint goes, and that the practice keeps a written record of the answer. Add that as a topic label on the training log so it is covered and dated. Before the first sign-in is turned on, [the one-page check made before a new hire is given access](/guides/a-one-page-check-made-before-a-new-hire-is-given-access-to-the-records-system-and-who-signs-it-at-a-primary-care-practice) records that the introduction was done and who signed it."
      ),
      p(
        "Paragraph (g) adds that the practice may not intimidate, threaten, coerce, discriminate against or retaliate against anyone for exercising a right or filing a complaint. Tell new staff this in the first week, since the front desk is often where a complaint is first spoken. A practice can also give staff a short note on what follows a lapse, which [a one-page sanctions note for a privacy policy lapse](/guides/a-one-page-sanctions-note-so-staff-know-what-follows-a-privacy-policy-lapse-at-a-primary-care-practice) describes."
      ),
      h2("Keep it for six years"),
      p(
        "Store the log where it will outlive a laptop, and keep the paper or digital file after a staff member leaves. The six years run from creation or from when it was last in effect, whichever is later. Store the closing-time walk-through sheets in the same folder, following [a closing-time checklist for screens, papers and fax trays](/guides/a-closing-time-walk-through-checklist-for-a-primary-care-front-desk-so-screens-papers-and-fax-trays-are-safeguarded-each-evening). When a staff member leaves, file the sheet from [a one-page checklist for the day a staff member leaves that ends access to systems, accounts and the building](/guides/a-one-page-checklist-for-the-day-a-staff-member-leaves-that-ends-their-access-to-systems-accounts-and-the-building-at-a-primary-care-practice) in the same folder."
      ),
    ],
    faqs: [
      {
        q: "When must a new hire be trained?",
        a: "Within a reasonable period of time after joining the workforce, per 45 CFR 164.530(b)(2)(i)(B). The practice sets what reasonable means in its policy.",
      },
      {
        q: "Does training have to be written down?",
        a: "Yes. Paragraph (b)(2)(ii) requires the practice to document that the training was provided.",
      },
      {
        q: "How long is the record kept?",
        a: "Six years from the date it was created or last in effect, whichever is later, under paragraph (j)(2).",
      },
      {
        q: "Does the log need patient details?",
        a: "No. It lists staff roles, dates and policy titles only.",
      },
      {
        q: "When does retraining apply?",
        a: "When a material change in policies affects a person's functions, within a reasonable period after the change takes effect.",
      },
    ],
    citations: [CFR_530],
    links: [
      g("a-routine-for-how-front-desk-staff-say-names-and-reasons-for-visits-aloud-in-a-primary-care-reception-area", "Saying Names Aloud At The Front Desk", "A privacy routine for reception."),
      g("new-patient-intake-phone-script-for-the-front-desk-of-a-primary-care-practice", "A New Patient Intake Phone Script", "Front desk calls."),
      g("a-front-desk-monitor-position-and-screen-lock-routine-so-a-patient-at-the-counter-cannot-read-the-schedule-at-a-primary-care-practice", "Monitor Position And Screen Lock", "A counter privacy routine."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2462 verifying callers
  {
    slug: "verifying-who-is-calling-before-the-front-desk-shares-anything-at-a-counseling-practice",
    keyword: "verifying who is calling before the front desk shares anything at a counseling practice",
    category: "Checklist",
    title: "Verifying Who Is Calling Before the Front Desk Shares Anything",
    metaTitle: "Verifying a Caller Before the Front Desk Shares",
    metaDescription:
      "A short front desk routine for verifying a caller before anything is shared at a counseling practice, based on 45 CFR 164.514(h). Call (561) 291-2681.",
    answer:
      "45 CFR 164.514(h)(1) requires a covered entity to verify the identity of a person requesting protected health information, and that person's authority, when the practice does not already know them. The front desk routine is to confirm first, share nothing before that, and hand anything doubtful to the privacy lead.",
    author: "Gio LaRoche",
    publishDate: "2026-12-10T13:45:00Z",
    dateModified: "2026-12-10",
    readMinutes: 6,
    sections: [
      h2("The call that sounds right"),
      p(
        "A counseling practice front desk gets calls from people who sound calm and certain: a parent, a spouse, an employer, an insurer. A confident voice is not verification. The practice needs a small routine that every staff member runs the same way. Staff keep that routine sharp when it is reviewed on a set date, as [an annual privacy refresher agenda with the date and who attended](/guides/an-annual-privacy-refresher-agenda-for-a-counseling-practice-front-desk-with-the-date-and-who-attended) lays out. The same instinct applies to staff signing in to a shared system, which [a note on how the office confirms who is signing in to a shared system](/guides/a-one-page-note-on-how-the-office-confirms-the-person-signing-in-to-a-shared-system-is-who-they-claim-to-be-at-a-primary-care-practice) covers."
      ),
      p(
        "The aim is not suspicion. It is a habit that protects a client from a stranger and protects staff from guessing."
      ),
      h2("What the rule requires"),
      p(
        "Paragraph (h)(1) of 45 CFR 164.514 says that before a permitted disclosure, a covered entity must verify the identity of a person requesting protected health information and the person's authority to have it, if the practice does not already know them. It must also obtain any documentation, statements or representations the disclosure requires as a condition."
      ),
      p(
        "The rule does not list which questions to ask. The practice chooses them and writes them in its policy."
      ),
      table(
        ["Caller", "First step at the desk"],
        ["A client the practice knows", "Confirm with the items the practice has chosen, then proceed within policy."],
        ["A family member or friend", "Share nothing. Offer to take a message and pass it to the clinician."],
        ["An insurer or other business", "Take the name, organization and callback number, and pass it to billing."],
        ["Someone claiming official authority", "Do not discuss anything. Pass it to the privacy lead."]
      ),
      h2("A routine in five steps"),
      ol(
        "Answer with the practice name and your first name only.",
        "Ask who is calling and what the call is about, in a neutral tone.",
        "Before saying whether the person is a client, run the practice's confirmation items.",
        "If the confirmation fails or the caller is not the client, take a message and say the clinician will decide how to respond.",
        "Write the date, time and outcome in the call log, without health details."
      ),
      p(
        "Never confirm that someone is a client until the caller is verified. At a counseling practice, the fact of being a client is itself private."
      ),
      h3("Choose the confirmation items once"),
      p(
        "Pick two or three items already in your system, and write them in the call procedure. Avoid items that anyone could look up, and never ask the caller to state a health detail to prove who they are."
      ),
      h2("Officials and legal papers"),
      p(
        "Paragraph (h)(2)(ii) allows reasonable reliance on an agency badge or other proof of government status for in-person requests, and on appropriate government letterhead for written ones. Paragraph (h)(2)(iii) addresses a written statement of legal authority and legal process such as a warrant or subpoena."
      ),
      p(
        "That is a lot for a desk to judge on the spot. The routine for officials is short: take a name and a number, share nothing, and pass it to the privacy lead the same day."
      ),
      h2("Professional judgment is not a desk call"),
      p(
        "Paragraph (h)(2)(iv) says verification is met when a practice relies on professional judgment under the rules on family involvement, or a good faith belief under the rule on serious threats. Those decisions belong to the clinician. A desk should never decide that a situation counts."
      ),
      h2("Why the rule says known and not known"),
      p(
        "The verification duty in paragraph (h)(1)(i) applies if the identity or authority of the person is not known to the covered entity. It also opens with an exception for disclosures under 45 CFR 164.510. That section was not read for this guide, so calls that touch it go to the clinician and not to a script at the desk."
      ),
      p(
        "Paragraph (h)(2)(i) says that when a disclosure is conditioned on particular documentation, statements or representations, the practice may rely on ones that, on their face, meet the requirements, if that reliance is reasonable under the circumstances. For a desk, that means looking for the document, checking that it is complete on its face, and passing it to the privacy lead."
      ),
      h3("A person acting for an official"),
      p(
        "Paragraph (h)(2)(ii)(C) covers a person acting on behalf of a public official. It allows reliance on a written statement on appropriate government letterhead that the person is acting under the government's authority, or on other evidence such as a contract for services, a memorandum of understanding or a purchase order. A caller who says they work for an agency but has none of these is a caller to log and pass along, not one to answer."
      ),
      h2("Train, then test"),
      p(
        "Run the routine in a short role play at each new hire's first week, and once a year after that. Use a made-up caller and a made-up name. Record the date on the training log. Billing calls from other offices fit the same role play, using the five checks in [what the billing desk checks before sharing information with another provider's office](/guides/what-the-billing-desk-checks-before-sharing-information-with-another-providers-office-for-payment-at-a-primary-care-practice)."
      ),
    ],
    faqs: [
      {
        q: "What does the rule require before sharing information?",
        a: "Verification of the identity and authority of a requester the practice does not already know, plus any documentation the disclosure requires, under 45 CFR 164.514(h)(1).",
      },
      {
        q: "Which questions must the desk ask?",
        a: "The rule does not list them. The practice chooses its own items and writes them in policy.",
      },
      {
        q: "Can staff confirm that someone is a client?",
        a: "Not before the caller is verified. For a counseling practice, being a client is private.",
      },
      {
        q: "What about a call from an official?",
        a: "The desk takes a name and number and passes it to the privacy lead. Paragraph (h)(2) lists what the practice may reasonably rely on.",
      },
      {
        q: "Is this legal advice?",
        a: "No. It is a routine built on rule text, to be adapted with your own counsel.",
      },
    ],
    citations: [CFR_514],
    links: [
      g("voicemail-greeting-script-for-a-counseling-practice-that-protects-privacy", "A Voicemail Greeting Script", "Privacy in the first words."),
      g("appointment-reminder-wording-for-a-counseling-practice-that-protects-client-privacy", "Appointment Reminder Wording", "Privacy in messages."),
      g("confidentiality-and-its-limits-page-for-a-counseling-practice-without-legal-advice", "Confidentiality And Its Limits", "What clients can expect."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2463 records log
  {
    slug: "a-simple-log-with-the-received-date-for-a-records-request-so-the-30-day-response-clock-is-visible-at-a-counseling-practice",
    keyword: "a simple log with the received date for a records request so the 30-day response clock is visible at a counseling practice",
    category: "Checklist",
    title: "A Simple Records Request Log That Keeps the 30-Day Clock Visible",
    metaTitle: "Records Request Log for a Counseling Practice",
    metaDescription:
      "A simple internal log with a received date and due date for client records requests at a counseling practice, per 45 CFR 164.524(b). Call (561) 291-2681.",
    answer:
      "Under 45 CFR 164.524(b)(2), a practice must act on a request for access to records within 30 days of receiving it, and may take one extension of no more than 30 days with a written reason and date sent inside the first 30. An internal log with a received date makes the deadline visible.",
    author: "Liam Costello",
    publishDate: "2026-12-10T14:15:00Z",
    dateModified: "2026-12-11",
    readMinutes: 6,
    sections: [
      h2("The clock starts when the request arrives"),
      p(
        "A records request can reach a counseling practice by mail, by portal message, through the front desk or on a voicemail. The 30-day response period does not start when the clinician sees it. It starts at receipt, so the office needs one place that records the day."
      ),
      p(
        "This page is about the office's internal log. The public page that tells clients how to ask is covered in a separate guide on a records request page."
      ),
      h2("What the rule says about timing"),
      table(
        ["Paragraph", "What it says"],
        ["(b)(1)", "The practice may require written requests if it informs individuals of that requirement."],
        ["(b)(2)(i)", "Act on the request no later than 30 days after receiving it."],
        ["(b)(2)(ii)", "One extension of no more than 30 days, if a written statement of reasons and the completion date go to the individual within the first 30."],
        ["(b)(2)(i)(B)", "A denial, in whole or in part, requires a written denial under paragraph (d)."]
      ),
      p(
        "Because counting days by hand leads to mistakes, the log should show the due date as a written date rather than a count."
      ),
      h2("The log columns"),
      ol(
        "Request number, assigned in order, so a request cannot be lost by name.",
        "Date received, and the way it arrived: mail, portal, desk or phone.",
        "Date due, written as a calendar date, 30 days after receipt.",
        "Role of the person assigned, and the date it was passed to them.",
        "Status: in progress, extension sent, completed or denied, with the date for each.",
        "Date the extension notice was sent, if one was needed, and the new due date."
      ),
      p(
        "Keep the log free of what the request is about. It tracks timing, not content, and a client's name can be replaced by the request number in any shared view."
      ),
      h2("A weekly look"),
      p(
        "Once a week, the privacy lead reads down the due date column. Anything due within seven days gets a note. Anything that will not be finished gets a decision on an extension before the thirtieth day, not after."
      ),
      h3("If an extension is needed"),
      p(
        "The written statement must give the reasons and the date the practice will finish, and it must go out within the original 30 days. The rule allows one extension per request, so the second date must be one the practice can keep."
      ),
      h2("What the response itself involves"),
      p(
        "The log tracks timing, but the person who picks up the request needs to know what the work looks like once the due date is set. Paragraph (c)(2) says that if the practice grants access, it provides the form and format the individual asked for when that is readily producible, and otherwise a readable hard copy or another form and format agreed with the individual. For records kept electronically, an electronic copy is provided in the electronic form and format requested if readily producible."
      ),
      p(
        "Paragraph (c)(3)(i) lets the practice discuss the scope and format of the request with the individual as necessary to provide access on time. It calls for arranging a convenient time and place to inspect or obtain a copy, or mailing the copy at the individual's request. A call to clarify is part of the process, so the log should show the date of that call."
      ),
      h3("Sending a copy to someone else"),
      p(
        "Under paragraph (c)(3)(ii), when a request directs the practice to send the copy to another person, the request must be in writing, signed by the individual, and clearly identify the person and where to send it. Add a note on the log saying whether a request names a recipient, so the office checks for the signature before anything is sent."
      ),
      h3("If the answer is no"),
      p(
        "Paragraph (d)(1) says the practice must, to the extent possible, give access to any other information requested after setting aside the part it has a ground to deny. A denial must be timely, in writing and in plain language, and must give the basis, any review rights and how to complain, with the name or title and telephone number of the contact person. Draft the denial wording once, with your counsel, before any request needs it."
      ),
      h2("Where the log lives"),
      p(
        "A shared spreadsheet with restricted access works, as does a page in the practice management system. Whatever the tool, limit who can open it, because the dates can reveal that someone asked."
      ),
      p(
        "Back it up like any other practice record, and decide how long to keep it with your counsel. The calendar in [a retention calendar for privacy documents and logs at a counseling practice](/guides/a-one-page-retention-calendar-for-privacy-documents-and-logs-at-a-counseling-practice-so-nothing-is-discarded-before-six-years) shows one way to list each log with its first discard date."
      ),
      h2("A dry run before a real request"),
      p(
        "Create a dummy entry with a made-up name and push it through every column. Check that each role knows its step and that the due date is easy to see from across a desk."
      ),
      p(
        "After any staffing change, re-run the dry run once. The log fails when the person who owned it leaves and nobody picks it up. If a due date is missed, the staff note on [what follows a privacy policy lapse](/guides/a-one-page-sanctions-note-so-staff-know-what-follows-a-privacy-policy-lapse-at-a-primary-care-practice) says who decides what happens next and what gets written down. A person who comes to the counter for the record in hand needs a different check, set out in [what the front desk checks at an in-person pickup](/guides/what-the-front-desk-checks-when-a-person-comes-in-person-to-pick-up-a-record-or-letter-at-a-counseling-practice)."
      ),
    ],
    faqs: [
      {
        q: "How long does the practice have to act on a records request?",
        a: "Within 30 days after receiving it, under paragraph (b)(2)(i) of 45 CFR 164.524.",
      },
      {
        q: "Can the deadline be extended?",
        a: "Once, by no more than 30 days, if a written reason and a completion date go to the individual within the first 30.",
      },
      {
        q: "May a practice require requests in writing?",
        a: "Yes, if it informs individuals of that requirement, per paragraph (b)(1).",
      },
      {
        q: "What should the log leave out?",
        a: "The subject of the request and any health detail. It records dates, roles and status only.",
      },
      {
        q: "Is this legal advice?",
        a: "No. It restates timing in the rule so an office can track it. Ask your counsel about particular requests.",
      },
    ],
    citations: [CFR_524],
    links: [
      g("medical-records-request-page-for-a-practice-how-patients-ask-for-their-records", "A Medical Records Request Page", "How clients ask for their records."),
      g("practice-closing-and-records-custodian-notice-for-a-counseling-practice-without-legal-advice", "A Records Custodian Notice", "Who holds the records."),
      g("who-answers-which-call-list-for-billing-referrals-records-and-scheduling-on-the-contact-page-of-a-primary-care-practice", "Who Answers Which Call", "Routing by topic."),
      LOC,
    ],
  },
];
