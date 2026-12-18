// -- Guides batch 81 - 2026-12-14 (page factory) --
// Five guides for a counseling or primary care practice owner. Sources fetched and read on 2026-12-14
// (Cornell LII): 45 CFR 164.530(f) and (j), 164.506(c), 164.504(e)(1)-(2), 92.201(e), 92.4 definitions.
// Plain practical guidance, no legal advice, no clinical claims, no outcome promises, no patient details, no prices.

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
const CFR_506 = cfr("164.506", "Uses and disclosures to carry out treatment, payment, or health care operations");
const CFR_504 = cfr("164.504", "Uses and disclosures: Organizational requirements");
const CFR_92_201 = cfr("92.201", "Meaningful access for individuals with limited English proficiency");
const CFR_92_4 = cfr("92.4", "Definitions");

const LOC = { href: "/locations/medical-seo-west-palm-beach", label: "Medical SEO In West Palm Beach", description: "How we help practices get found." };
const g = (slug: string, label: string, description: string) => ({ href: `/guides/${slug}`, label, description });

export const guidesPartForty44: Guide[] = [
  // ---------------------------------------------------------------- 2509 mitigation log
  {
    slug: "a-one-page-mitigation-log-for-a-misdirected-message-or-letter-at-a-counseling-practice-with-no-health-details",
    keyword: "mitigation log for a misdirected message or letter at a counseling practice",
    category: "How-to",
    title: "Mitigation Log For A Misdirected Message Or Letter",
    metaTitle: "Mitigation Log For A Misdirected Letter",
    metaDescription:
      "A one-page log a counseling practice keeps when a message or letter reaches the wrong person, with no health details. Call (561) 291-2681.",
    answer:
      "When a message or letter goes to the wrong person, 45 CFR 164.530(f) asks a practice to mitigate any known harmful effect to the extent practicable. A one-page log records what went out, the steps taken to limit it, who did them and when, using a reference number and no health details.",
    author: "Gio LaRoche",
    publishDate: "2026-12-14T15:00:00Z",
    dateModified: "2026-12-18",
    readMinutes: 7,
    sections: [
      h2("The wrong envelope, the wrong email address"),
      p(
        "It happens in every office. A reminder text goes to the number of a former client. A letter is sealed in the wrong envelope. An email autofills the wrong address. Nobody meant it, and the first hour after someone notices is when a practice either has a calm routine or does not."
      ),
      p(
        "This page gives a counseling or primary care practice owner a one-page log for that hour. It covers what to write down, what to try to undo and who owns each step. It is general office guidance, not legal advice, and it does not decide whether a particular event must be reported outside the practice. That question belongs to the practice's privacy lead or its own counsel."
      ),
      h2("What the rule asks in plain words"),
      p(
        "The federal privacy rule at 45 CFR 164.530(f) says a covered practice must mitigate, to the extent practicable, any harmful effect that is known to it of a use or disclosure made against its own policies or the rule. The word practicable matters. It asks for sensible effort, not a perfect result."
      ),
      p(
        "Paragraph (j) of the same section adds that when the rule requires an action to be documented, the practice keeps a written or electronic record, and keeps it for six years from the date it was created or last in effect, whichever is later. A log is the simplest way to meet both ideas in one place."
      ),
      h2("The one-page log"),
      p(
        "Keep the log in a shared folder with limited access. Each event gets a reference number, never a client name, diagnosis or the content of the message."
      ),
      table(
        ["Field", "What to write"],
        ["Reference number", "The next number in the log, such as MD-2026-004."],
        ["Date and time noticed", "When someone first saw the mistake, and who noticed."],
        ["How it went out", "Text, email, fax, mail or voicemail, and the staff role that sent it."],
        ["Who received it", "The kind of recipient, such as a former client or a stranger, with no names."],
        ["Steps to limit the effect", "Each step, the date, the staff role and the result."],
        ["Likely cause", "Autofill, a typed number, a mail merge, a shared printer tray or similar."],
        ["Fix to the cause", "The change made so it is less likely to repeat, and its date."],
        ["Sent to privacy lead", "The date the lead received this page."]
      ),
      h2("Steps a practice usually tries"),
      ol(
        "Stop any further sending. Pull the batch, pause the automated text or recall the email if the system allows it.",
        "Ask the recipient, politely and in writing, to delete the message or return the letter, and to confirm they did.",
        "Ask the mail carrier or the fax number's owner for return of anything that has not been opened, where that is possible.",
        "Check whether the same error reached anyone else, such as the rest of a mailing list.",
        "Hand the page to the privacy lead the same day."
      ),
      h3("Write the result, not a guess"),
      p(
        "If the recipient replied that the message was deleted, write that. If nobody answered after two tries, write that too, with the dates. A log that says no reply after two attempts is more useful than one that says resolved."
      ),
      h2("Finding the cause is part of mitigation"),
      p(
        "A misdirected message is usually a small process flaw rather than a person's failing. Look at where the wrong detail came from. An email program that suggests addresses, a phone list with two similar entries and a printer shared with another office each leave a trail."
      ),
      ul(
        "Turn off address autofill in the email program used for client messages.",
        "Read a number or address back before sending anything to a new contact.",
        "Print letters one client at a time or check the envelope window against the page.",
        "Clear shared printer and fax trays at set times each day."
      ),
      p(
        "The closing routine in our guide on [a closing-time walk-through checklist for a primary care front desk](/guides/a-closing-time-walk-through-checklist-for-a-primary-care-front-desk-so-screens-papers-and-fax-trays-are-safeguarded-each-evening) already covers the tray check. The log tells the practice which of those habits actually failed. The reverse problem, a file that never reaches the right office complete, is handled with [a note on how the office knows a file sent to a lab or specialist arrived unchanged](/guides/a-one-page-note-on-how-the-office-knows-a-file-sent-to-a-lab-or-specialist-arrived-unchanged-at-a-primary-care-practice)."
      ),
      h2("Keep it free of health details"),
      p(
        "The log is an office record about a process. It should never repeat what the message said, why the client attends or any clinical wording. If someone needs to know which client was involved, the privacy lead can match the reference number to the record in the protected system."
      ),
      p(
        "Staff should also be told they will not be blamed for reporting a mistake promptly, which is the point of the sanctions note described in our guide on [what follows a privacy policy lapse](/guides/a-one-page-sanctions-note-so-staff-know-what-follows-a-privacy-policy-lapse-at-a-primary-care-practice)."
      ),
    ],
    faqs: [
      {
        q: "Does the log decide whether the event must be reported?",
        a: "No. The log records what happened and what was done. Whether an event is reportable is a separate question for the privacy lead or the practice's counsel.",
      },
      {
        q: "Should the log name the client who was affected?",
        a: "No. Use a reference number. The privacy lead can match it to the record inside the protected system.",
      },
      {
        q: "How long should the log be kept?",
        a: "The rule in 45 CFR 164.530(j) says required documentation is kept for six years from the date it was created or last in effect, whichever is later.",
      },
      {
        q: "What if the recipient never answers?",
        a: "Write down each attempt with its date and method, and give the page to the privacy lead. Mitigation is judged by what is practicable.",
      },
      {
        q: "Who should own the log?",
        a: "One named person, usually the privacy lead, with a backup. Staff who find a mistake send the first note the same day.",
      },
    ],
    citations: [CFR_530],
    links: [
      g("a-one-line-log-for-every-privacy-complaint-a-counseling-practice-receives-with-the-date-and-how-it-was-resolved-and-no-health-details", "A One-Line Privacy Complaint Log", "Recording each complaint and its result."),
      g("a-one-page-privacy-training-log-for-new-front-desk-staff-at-a-primary-care-practice", "A Privacy Training Log", "Recording who was trained and when."),
      g("verifying-who-is-calling-before-the-front-desk-shares-anything-at-a-counseling-practice", "Verifying Who Is Calling", "Checks before sharing anything by phone."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2513 share for treatment
  {
    slug: "when-a-primary-care-practice-may-share-records-with-another-provider-for-treatment-and-what-the-front-desk-still-checks",
    keyword: "when a primary care practice may share records with another provider for treatment",
    category: "How-to",
    title: "Sharing Records With Another Provider: The Front Desk Checks",
    metaTitle: "Sharing Records With Another Provider: Checks",
    metaDescription:
      "What 45 CFR 164.506(c) lets a primary care practice share with another provider for treatment, and the checks the front desk still makes. Call (561) 291-2681.",
    answer:
      "Under 45 CFR 164.506(c)(2), a covered practice may disclose protected health information for the treatment activities of a health care provider. The front desk still confirms who is asking, sends by a secure route, keeps a short note, and passes any request that is not for treatment to the privacy lead.",
    author: "Gio LaRoche",
    publishDate: "2026-12-14T15:30:00Z",
    dateModified: "2026-12-14",
    readMinutes: 7,
    sections: [
      h2("A call from another office"),
      p(
        "A specialist's office phones to ask for last year's visit notes before a referral appointment. The desk has a signed release form for some requests and not for others, and staff sometimes freeze, unsure whether this one needs paperwork at all."
      ),
      p(
        "This guide explains in plain words what the federal privacy rule says about treatment, then lists the checks a front desk still makes. It is general guidance, not legal advice. Anything unclear goes to the practice's privacy lead, and the practice can ask its own counsel."
      ),
      h2("What 164.506(c) says"),
      p(
        "Section 164.506(c) of the federal privacy rule sets out when a covered practice may use or disclose protected health information for treatment, payment or health care operations. Paragraph (c)(1) lets a practice do so for its own treatment, payment or operations."
      ),
      p(
        "Paragraph (c)(2) is the one this page is about. It says a covered practice may disclose protected health information for the treatment activities of a health care provider. The provider receiving the information does not have to be part of the same practice."
      ),
      table(
        ["Paragraph", "In everyday words"],
        ["(c)(1)", "The practice may use or share information for its own treatment, payment and operations."],
        ["(c)(2)", "The practice may share information for the treatment activities of a health care provider."],
        ["(c)(3)", "The practice may share information with another covered entity or provider for that other entity's payment activities."],
        ["(c)(4)", "Narrower rules apply to another entity's operations, and both must have or have had a relationship with the client."],
        ["(c)(5)", "Participants in an organized health care arrangement may share for that arrangement's operations."]
      ),
      p(
        "Treatment is not the same as every request that arrives on a medical letterhead. A lawyer, an employer, an insurer asking about something other than payment and a relative are different questions, and the desk should not treat them as treatment."
      ),
      h2("What the front desk still checks"),
      h3("Who is really asking"),
      p(
        "A permitted disclosure still goes to the right place. Do not rely on a number or fax that the caller reads out. Look up the other office in the practice's own referral list or a trusted directory, call back on that number and confirm the name of the provider and the client's referral."
      ),
      h3("What exactly is being asked for"),
      ul(
        "Is the request tied to a visit, a referral or a consult for the same client?",
        "Does the request name a specific item, such as a visit note or a lab result, rather than the whole chart?",
        "Is any part of the record one the practice's own policy treats as restricted, so the privacy lead should decide first?",
        "Is the request actually for payment or operations, which sit in different paragraphs?"
      ),
      h3("How it travels"),
      p(
        "Send by the practice's secure portal, secure message or confirmed fax, never by ordinary email or a text. Check the destination twice before pressing send. Our guide on [verifying who is calling](/guides/verifying-who-is-calling-before-the-front-desk-shares-anything-at-a-counseling-practice) shows the call-back habit in detail."
      ),
      h2("The short note"),
      p(
        "After sending, the desk writes one line in the office log. Record the date, the staff role, the receiving office by name, the item type and the word treatment. Do not copy any clinical content into the log."
      ),
      p(
        "The same line is what the privacy lead needs if a client later asks for an accounting of disclosures, a request our guide on [routing an accounting of disclosures request](/guides/how-the-front-desk-routes-a-client-request-for-an-accounting-of-disclosures-at-a-primary-care-practice-without-health-details) walks through."
      ),
      h2("Two quick examples"),
      ul(
        "A specialist's office asks for a recent visit note for a referred client. The desk calls back on the referral list number, confirms the referral, sends by the secure route and writes one line.",
        "A client's employer asks for a copy of a visit note. That is not a treatment request, so the desk takes the name, says the practice will call back and passes it to the privacy lead without sending anything."
      ),
      h2("When the answer is no, or not yet"),
      p(
        "If the request is not for treatment, the next question is whether a signed release exists and whether it covers what is being asked. The desk uses the steps in [a checklist for confirming a signed release form has every required part](/guides/a-checklist-the-front-desk-uses-to-confirm-a-signed-release-form-has-every-required-part-before-records-go-to-another-office-at-a-counseling-practice) before anything goes out."
      ),
      p(
        "If staff are unsure which kind of request they have, the right answer is to take the caller's name and office, say the practice will call back and pass the question to the privacy lead. A slower correct answer beats a fast wrong one."
      ),
    ],
    faqs: [
      {
        q: "Does a practice need a signed release to share with another provider for treatment?",
        a: "Paragraph (c)(2) of 45 CFR 164.506 lets a covered practice disclose for the treatment activities of a health care provider. A practice's own policy or other rules may still apply, so doubts go to the privacy lead.",
      },
      {
        q: "Is a request from a lawyer or employer a treatment request?",
        a: "No. Those are different questions. The desk passes them to the privacy lead and does not send records.",
      },
      {
        q: "Why call back instead of using the number given?",
        a: "A call to a number from the practice's own referral list confirms the request is from the office it claims to be.",
      },
      {
        q: "What goes in the office log?",
        a: "Date, staff role, receiving office, item type and the word treatment. No clinical content and no client details beyond the record number.",
      },
      {
        q: "Who decides in doubtful cases?",
        a: "The practice's privacy lead, or its counsel, not the person at the desk on the day.",
      },
    ],
    citations: [CFR_506],
    links: [
      g("a-role-based-list-of-what-each-job-at-a-primary-care-front-desk-may-open-in-the-patient-record-so-access-stays-limited-to-what-the-job-needs", "A Role-Based Access List", "What each front desk job may open."),
      g("a-one-page-privacy-training-log-for-new-front-desk-staff-at-a-primary-care-practice", "A Privacy Training Log", "Recording who was trained and when."),
      g("fax-number-on-a-medical-practice-website-and-google-profile-whether-to-publish-it-and-what-to-tell-patients", "Fax Number On A Practice Website", "Whether to publish it."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2514 vendor BAA list
  {
    slug: "a-one-page-list-of-website-and-software-vendors-a-primary-care-practice-reviews-for-a-business-associate-agreement",
    keyword: "list of website and software vendors a primary care practice reviews for a business associate agreement",
    category: "How-to",
    title: "Vendor Review List For Business Associate Agreements",
    metaTitle: "Vendor List For Business Associate Review",
    metaDescription:
      "A one-page vendor list a primary care practice uses to review which website and software vendors need a business associate agreement. Call (561) 291-2681.",
    answer:
      "A practice keeps one page listing every website and software vendor, what each one does, whether it could touch client information, and where its signed agreement is filed. The list does not decide who is a business associate. The privacy lead or counsel decides, using the contract terms in 45 CFR 164.504(e).",
    author: "Gio LaRoche",
    publishDate: "2026-12-14T16:00:00Z",
    dateModified: "2026-12-18",
    readMinutes: 7,
    sections: [
      h2("More vendors than anyone remembers"),
      p(
        "Ask a practice owner how many companies touch the website and office software and the first answer is usually three. The real count is often twelve. A form builder, a texting tool, a call recording add-on, a review request service and an old chat widget quietly pile up over the years."
      ),
      p(
        "This guide gives a practice a one-page list to review each of them. It is a worksheet for the practice's privacy lead, not legal advice. It never decides on its own whether a vendor counts as a business associate. That judgment belongs to the privacy lead or counsel."
      ),
      h2("What the contract has to say"),
      p(
        "Section 164.504(e) of the federal privacy rule describes the contract a covered practice needs with a business associate. Paragraph (e)(2) lists what that contract must contain. Knowing the list helps a practice read a vendor's paper without a lawyer in the room, even if a lawyer still decides."
      ),
      table(
        ["The contract must", "In everyday words"],
        ["Set permitted uses", "Say what the vendor may do with client information, and nothing the practice itself could not do."],
        ["Require safeguards", "The vendor uses appropriate safeguards to prevent other uses or disclosures."],
        ["Require reporting", "The vendor tells the practice about any use or disclosure the contract does not allow."],
        ["Cover subcontractors", "Anyone the vendor hires who handles the information agrees to the same limits."],
        ["Support client rights", "The vendor helps with access, amendment and accounting of disclosures requests."],
        ["Allow inspection", "The vendor's relevant records are available to the federal Secretary."],
        ["End cleanly", "At the end, the vendor returns or destroys the information if feasible."],
        ["Allow termination", "The practice may end the contract if the vendor breaks a material term."]
      ),
      h2("The one-page list"),
      p(
        "Use one row per vendor. Keep the page in the practice's shared policy folder and review it twice a year and whenever a new tool is added. A vendor who visits the office to work on equipment should be checked at the door as well, which [a one-page note on checking a repair person before they enter a computer room](/guides/a-one-page-note-on-how-the-office-checks-a-repair-person-or-vendor-before-they-enter-rooms-with-computers-at-a-primary-care-practice) explains."
      ),
      ul(
        "Vendor name and the product the practice uses.",
        "What it does for the practice, in one line.",
        "Whether it could receive or store client information: yes, no or unsure.",
        "Who decided, and the date of the decision.",
        "Where the signed agreement is filed, and its date.",
        "The next review date."
      ),
      h3("Write unsure when you are unsure"),
      p(
        "A row marked unsure is a task, not a failure. It tells the privacy lead which vendors to question first."
      ),
      h2("Where vendors hide on a practice website"),
      ul(
        "The form builder behind the contact or new patient form.",
        "The scheduling tool and its reminder texts.",
        "The phone system, especially call recording and voicemail transcription.",
        "The live chat widget on the site.",
        "The email program used for client messages.",
        "The review request service.",
        "The web host and any backup service that stores form entries.",
        "Analytics and ad tools, which should receive no client information at all."
      ),
      p(
        "That last row deserves care. A website tool that measures visits should be set up so it never receives names, reasons for visits or form contents. Our guide on [handing over website, Google and ads accounts when a vendor relationship ends](/guides/handing-over-website-google-and-ads-accounts-when-a-marketing-vendor-relationship-ends) covers the exit side of the same list."
      ),
      h2("Reading one row in practice"),
      p(
        "Take the form builder behind the new client request form as an example. The row names the product, says it collects whatever a visitor types, and marks client information as yes, because a visitor could type a reason for contacting the office. That single yes is enough to send the row to the privacy lead for a decision."
      ),
      p(
        "Now take the analytics tool. The row names the product, says it counts visits, and marks client information as no, with a note that it is set up so form entries, names and reasons for visits never reach it. The note matters as much as the no, because settings drift when a web editor adds a new form."
      ),
      p(
        "After each decision, the privacy lead writes a date and initials in the row. If the answer was yes, the next line is the filing location of the signed agreement. If the answer was unsure, the next line is the name of whoever will ask the vendor and the date they promised to do it."
      ),
      h2("Questions to ask a vendor"),
      ol(
        "Will any client information pass through or be stored by your product?",
        "Do you sign a business associate agreement, and can we see it before we start?",
        "Which subcontractors would handle that information?",
        "What happens to stored information when we leave?"
      ),
      p(
        "Write the answers in the row. A vendor that will not answer is itself a useful finding for the privacy lead. A vendor's software also changes on office computers over time, and [a note on who may install or change software](/guides/a-one-page-note-on-who-may-install-or-change-software-on-the-office-computers-and-how-a-change-is-written-down-at-a-counseling-practice) records each addition so the vendor list and the computers match."
      ),
      h2("Keep it free of health details"),
      p(
        "The vendor list names companies and products. It never contains client names or visit reasons. Pair it with the contact sheet in our guide on [a one-page vendor contact sheet for the website host, domain, phone carrier and Google profile](/guides/one-page-vendor-contact-sheet-for-a-medical-practice-website-host-domain-phone-carrier-and-google-profile), which holds the logins and phone numbers this page leaves out."
      ),
    ],
    faqs: [
      {
        q: "Does this list say which vendors are business associates?",
        a: "No. It collects the facts so the privacy lead or counsel can decide.",
      },
      {
        q: "What does 45 CFR 164.504(e)(2) require in the contract?",
        a: "It lists permitted uses, safeguards, reporting, subcontractor limits, help with client rights, record availability, return or destruction at the end and a right to terminate for a material breach.",
      },
      {
        q: "How often should the list be reviewed?",
        a: "Twice a year is a sensible rhythm, and again whenever the practice adds or drops a tool.",
      },
      {
        q: "Should analytics tools be on the list?",
        a: "Yes, with a note that they are set up to receive no client information.",
      },
      {
        q: "Where should the signed agreements be filed?",
        a: "In one shared policy folder with limited access, with the location written in each row.",
      },
    ],
    citations: [CFR_504],
    links: [
      g("which-access-level-to-give-a-vendor-or-staff-member-on-google-business-profile-search-console-and-google-analytics", "Access Levels For Vendors", "Who gets which Google permission."),
      g("written-sign-off-before-a-marketing-vendor-changes-a-medical-practice-phone-number-hours-or-provider-list", "Written Sign-Off Before Changes", "Approval before listing details change."),
      g("checking-a-marketing-vendors-monthly-invoice-against-the-work-actually-delivered-for-a-counseling-practice-owner", "Checking A Vendor Invoice", "Matching bills to delivered work."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2516 minor child interpreter
  {
    slug: "never-asking-a-minor-child-to-interpret-at-a-primary-care-visit-the-front-desk-wording-and-the-log-entry",
    keyword: "never asking a minor child to interpret at a primary care visit",
    category: "How-to",
    title: "Never Asking A Child To Interpret: Desk Wording And Log",
    metaTitle: "Never Asking A Child To Interpret At A Visit",
    metaDescription:
      "Why a primary care practice does not rely on a minor child to interpret, the front desk wording that avoids it and the log entry. Call (561) 291-2681.",
    answer:
      "Under 45 CFR 92.201(e)(3), a practice must not rely on a minor child to interpret, except briefly in an emergency involving an imminent threat to safety while a qualified interpreter is found. Everyday visits use a qualified interpreter at no cost, and the desk writes a short log entry.",
    author: "Gio LaRoche",
    publishDate: "2026-12-14T16:30:00Z",
    dateModified: "2026-12-14",
    readMinutes: 6,
    sections: [
      h2("The child who already speaks for the family"),
      p(
        "In many families the child learns English first and ends up explaining forms, bills and appointments to the adults. At the front desk it feels natural to let that child help. The federal language-access rule asks practices not to build that habit into a visit."
      ),
      p(
        "This guide gives a primary care practice the plain rule, the words the desk can use and the one-line log entry. It is general office guidance, not legal advice. Questions about a particular case go to the practice's compliance lead or counsel."
      ),
      h2("What the rule says"),
      p(
        "Section 92.201(e) lists restrictions on using certain people to interpret. Paragraph (e)(1) says a practice must not require a person with limited English proficiency to bring their own interpreter or to pay for one."
      ),
      p(
        "Paragraph (e)(3) says a practice must not rely on a minor child to interpret or facilitate communication. The only exception is a temporary measure, while a qualified interpreter is found, in an emergency involving an imminent threat to the safety or welfare of an individual or the public, where no qualified interpreter is immediately available. When the qualified interpreter arrives, that interpreter confirms or supplements what the child communicated."
      ),
      table(
        ["Situation", "What the desk does"],
        ["Ordinary booking or check-in", "Offer a qualified interpreter at no cost. Do not ask the child to translate."],
        ["Child starts translating anyway", "Thank the child, then turn to the adult and offer the interpreter."],
        ["Adult says the child can manage", "Explain that the practice provides an interpreter free, and connect one."],
        ["Real emergency, no interpreter yet", "Pass to clinical staff at once. Any child help is brief, and an interpreter confirms it."]
      ),
      h2("Wording the desk can use"),
      p(
        "The aim is to relieve the child without embarrassing the family. Short, warm sentences work best, and they should be written down so every shift says the same thing."
      ),
      ul(
        "We have an interpreter for you at no cost. Which language do you speak?",
        "Thank you for helping. Our interpreter will take it from here, so you can just be with your family.",
        "Children do not need to interpret at our office. We will connect an interpreter now."
      ),
      h3("What not to say"),
      p(
        "Do not ask the family to bring an adult relative instead. Paragraph (e)(1) says a person must not be required to supply their own interpreter, and adult friends or relatives have their own narrow rule, covered in our guide on [when an adult companion may help interpret](/guides/when-an-adult-companion-may-help-interpret-and-the-private-question-a-front-desk-asks-first-at-a-primary-care-practice)."
      ),
      h2("The log entry"),
      p(
        "A one-line entry in the office log shows the practice offered the right help. It records the process only. It does not record what was said at the visit."
      ),
      table(
        ["Field", "What to write"],
        ["Date", "The date of the visit."],
        ["Language", "The language needed, if known."],
        ["Help offered", "Phone, video or in-person qualified interpreter."],
        ["Child involved", "Yes or no. If yes, what the desk did next."],
        ["Staff role", "Front desk, nurse or other role, not a name."]
      ),
      h2("Objections the desk hears"),
      p(
        "Staff mean well, and families often push back politely. Short, kind answers keep the visit moving and keep the practice on the right side of the rule."
      ),
      ul(
        "We always use our daughter. Thank you for telling us. Our interpreter is free and ready, and your daughter can simply be with you.",
        "It is faster this way. The interpreter can join in a minute, and the visit will go more smoothly for everyone.",
        "She does not mind. We appreciate that. We still provide an interpreter at no cost so she does not have to carry this.",
        "Our interpreter is not here today. We connect by phone or video, and we will do that now."
      ),
      p(
        "The same short answers belong on the card at the desk. Everyone on every shift then says the same thing, and families hear one consistent message."
      ),
      h2("Training the team"),
      p(
        "Put the three sentences above on a card at the desk and read them aloud at the next staff meeting. Add the date to the practice's training record, using the format in our guide on [a one-page privacy training log for new front desk staff](/guides/a-one-page-privacy-training-log-for-new-front-desk-staff-at-a-primary-care-practice)."
      ),
      p(
        "Tell the website editor too. The page that explains language help should say interpreters are free and available on request, as in our guide on [where the notice of availability of language assistance services goes](/guides/where-the-notice-of-availability-of-language-assistance-services-and-auxiliary-aids-goes-on-a-primary-care-practice-website)."
      ),
    ],
    faqs: [
      {
        q: "Can a child ever interpret at a primary care visit?",
        a: "Only as a temporary measure in an emergency involving an imminent threat to safety, while a qualified interpreter is found, and the interpreter then confirms or supplements what was communicated.",
      },
      {
        q: "Can a practice ask a family to bring their own interpreter?",
        a: "No. 45 CFR 92.201(e)(1) says a practice must not require a person with limited English proficiency to provide their own interpreter or pay for one.",
      },
      {
        q: "What if the child offers to help?",
        a: "Thank the child kindly and offer the family a qualified interpreter at no cost.",
      },
      {
        q: "What goes in the log?",
        a: "Date, language, the help offered, whether a child was involved and the staff role. Nothing about what was said.",
      },
      {
        q: "Who should be told about this routine?",
        a: "Everyone at the front desk and the website editor, so the public page matches what the desk does.",
      },
    ],
    citations: [CFR_92_201],
    links: [
      g("asking-whether-a-companion-or-family-member-also-needs-language-help-when-booking-a-visit-at-a-primary-care-practice", "Asking About Companion Language Help", "A booking question for companions."),
      g("haitian-creole-contact-and-interpreter-information-page-for-a-florida-primary-care-practice", "Haitian Creole Interpreter Page", "Contact and interpreter information."),
      g("a-language-preference-question-on-a-new-patient-form-that-asks-only-which-language-the-patient-prefers-for-visits-and-papers", "A Language Preference Question", "One question on the new patient form."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2517 qualified bilingual staff record
  {
    slug: "a-one-page-record-of-which-staff-members-are-qualified-bilingual-staff-for-client-communication-at-a-primary-care-practice",
    keyword: "record of qualified bilingual staff for client communication at a primary care practice",
    category: "How-to",
    title: "A Record Of Qualified Bilingual Staff",
    metaTitle: "Record Of Qualified Bilingual Staff At A Practice",
    metaDescription:
      "A one-page record of which staff members are qualified bilingual staff for client communication at a primary care practice. Call (561) 291-2681.",
    answer:
      "Under 45 CFR 92.201(e)(4), a practice relies only on qualified interpreters, translators or qualified bilingual staff to communicate with people with limited English. A one-page record names who is designated, which language, how they showed proficiency and when that was last reviewed.",
    author: "Gio LaRoche",
    publishDate: "2026-12-14T17:00:00Z",
    dateModified: "2026-12-14",
    readMinutes: 7,
    sections: [
      h2("Speaking a language is not the same as being designated"),
      p(
        "Most offices have someone who speaks Spanish or Haitian Creole at home and is happy to help. The warm intention is good. The federal language-access rule still asks the practice to treat helping a client in another language as a defined job, not a favor between coworkers."
      ),
      p(
        "This guide gives a primary care practice a one-page record that shows who is designated, for which language and on what basis. It is general office guidance, not legal advice. Whether a particular person meets the definition is a decision for the practice's compliance lead, and counsel if there is doubt."
      ),
      h2("What the rule and the definition say"),
      p(
        "Paragraph (e)(4) of section 92.201 says a practice must not rely on staff other than qualified interpreters, qualified translators or qualified bilingual or multilingual staff to communicate with individuals with limited English proficiency. That sentence is the reason the record exists."
      ),
      p(
        "Section 92.4 defines qualified bilingual or multilingual staff as a member of the workforce who is designated by the practice to provide in-language oral language assistance as part of their current, assigned job responsibilities, and who has demonstrated to the practice that they meet two tests."
      ),
      table(
        ["The definition has", "In everyday words"],
        ["Designated", "The practice has named the person for this task, and it is part of their current job."],
        ["Proficient", "They speak and understand both English and the other language, including needed specialized vocabulary."],
        ["Effective", "They can communicate directly with the client accurately and impartially in the client's primary language."],
        ["Demonstrated", "The person has shown this to the practice, so there is something to point to."]
      ),
      h2("The one-page record"),
      p(
        "Keep it in the same folder as the practice's language access plan, with the privacy lead and office manager as the only editors."
      ),
      ul(
        "Staff role (a name is optional on a shared copy).",
        "Language or languages designated.",
        "Date the practice designated them, and by whom.",
        "How the person demonstrated proficiency, such as an assessment the practice chose, with its date.",
        "Which tasks are covered, such as spoken help at the desk or by phone.",
        "Next review date."
      ),
      h3("Spoken help only, unless the record says more"),
      p(
        "The definition covers in-language oral assistance. Translating a written form or a letter is a different skill, and the rule names qualified translators separately. Do not stretch a bilingual receptionist's designation to cover documents unless the practice has assessed that too."
      ),
      h2("Who stays off the record"),
      ul(
        "A person who speaks the language but has not demonstrated proficiency to the practice.",
        "A volunteer or student who is not part of the workforce.",
        "A family member or friend who arrived with a client.",
        "A minor child of any client."
      ),
      p(
        "The last two groups have their own rules, covered in our guides on [when an adult companion may help interpret](/guides/when-an-adult-companion-may-help-interpret-and-the-private-question-a-front-desk-asks-first-at-a-primary-care-practice) and on [never asking a child to interpret](/guides/never-asking-a-minor-child-to-interpret-at-a-primary-care-visit-the-front-desk-wording-and-the-log-entry)."
      ),
      h2("What proof can look like"),
      p(
        "The definition says the person has demonstrated proficiency to the practice. It does not hand the practice a single required test, so the practice decides what it will accept and writes that choice at the top of the record. Some practices use an assessment from an outside language service. Others use a structured conversation with a qualified interpreter who rates the person."
      ),
      p(
        "Whatever the method, write down who assessed, on what date and for which language. A record that says Spanish, assessed by the office manager on a date, with no method, is thinner than one that names the method. If a staff member's skill changes, update the row on the day the practice learns of it."
      ),
      h2("Using the record day to day"),
      ol(
        "At the start of each shift, the desk lead checks who on the record is working.",
        "When a client needs a language, the desk first offers a designated staff member for the covered task.",
        "If nobody on the record is in, the desk connects a phone or video interpreter.",
        "The desk notes the help offered in the office log, with no health details."
      ),
      p(
        "Review the page every six months and whenever someone joins, leaves or changes jobs. A designation that nobody reviews slowly stops being true."
      ),
      h2("Keep the website honest"),
      p(
        "The practice's public language page should say what the practice really offers. Do not promise a language on the website that the record does not support on most days, and keep it in step with the notice described in our guide on [where the notice of availability of language assistance services goes](/guides/where-the-notice-of-availability-of-language-assistance-services-and-auxiliary-aids-goes-on-a-primary-care-practice-website)."
      ),
    ],
    faqs: [
      {
        q: "Who counts as qualified bilingual staff?",
        a: "Under 45 CFR 92.4, a workforce member the practice designates for in-language oral assistance as part of their assigned job, who has demonstrated proficiency in both languages and the ability to communicate accurately and impartially.",
      },
      {
        q: "Can a practice just ask whoever speaks the language?",
        a: "Paragraph 92.201(e)(4) says a practice must not rely on staff other than qualified interpreters, translators or qualified bilingual staff.",
      },
      {
        q: "Does the record cover translating written documents?",
        a: "Only if the practice has assessed and recorded that skill. The definition is about spoken help.",
      },
      {
        q: "How should proficiency be shown?",
        a: "The definition says the person demonstrates it to the practice. The practice chooses and records its own method and date.",
      },
      {
        q: "How often should the record be reviewed?",
        a: "Every six months is a sensible rhythm, and again whenever staff change.",
      },
    ],
    citations: [CFR_92_201, CFR_92_4],
    links: [
      g("asking-whether-a-companion-needs-an-auxiliary-aid-or-sign-language-interpreter-when-booking-a-visit-at-a-primary-care-practice", "Asking About Auxiliary Aids", "A booking question for companions."),
      g("a-bilingual-voicemail-greeting-wording-page-for-a-primary-care-practice-without-clinical-claims", "A Bilingual Voicemail Greeting", "Wording for a bilingual greeting."),
      g("bilingual-spanish-english-counseling-page-for-a-counseling-practice-without-clinical-claims", "A Bilingual Counseling Page", "Spanish and English page wording."),
      LOC,
    ],
  },
];
