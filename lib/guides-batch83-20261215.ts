// -- Guides batch 83 - 2026-12-15 (page factory) --
// Five guides for a primary care or counseling practice owner. Sources fetched and read on 2026-12-15
// (Cornell LII): 45 CFR 92.201(a)-(h); 164.530(a), (b), (c), (j); 164.502(b); 164.514(d)(3); 164.506.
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
const CFR_502 = cfr("164.502", "Uses and disclosures of protected health information: general rules");
const CFR_514 = cfr("164.514", "Other requirements relating to uses and disclosures of protected health information");
const CFR_506 = cfr("164.506", "Uses and disclosures to carry out treatment, payment, or health care operations");
const CFR_92_201 = cfr("92.201", "Meaningful access for individuals with limited English proficiency");

const LOC = { href: "/locations/medical-seo-west-palm-beach", label: "Medical SEO In West Palm Beach", description: "How we help practices get found." };
const g = (slug: string, label: string, description: string) => ({ href: `/guides/${slug}`, label, description });

const AUTHOR = "Gio LaRoche" as const;
const PUB = "2026-12-15T16:00:00Z";
const MOD = "2026-12-15";

export const guidesPartForty46: Guide[] = [
  // ---------------------------------------------------------------- 2591 declined interpreter
  {
    slug: "recording-when-a-client-declines-the-offered-interpreter-at-a-primary-care-practice-in-one-dated-line-with-who-made-the-offer",
    keyword: "recording when a client declines the offered interpreter at a primary care practice",
    category: "How-to",
    title: "Recording A Declined Interpreter Offer In One Dated Line",
    metaTitle: "Recording A Declined Interpreter Offer",
    metaDescription:
      "How a primary care front desk records that a client declined the offered interpreter in one dated line, with who made the offer. Free guide. Call (561) 291-2681.",
    answer:
      "Under 45 CFR 92.201(h), a person with limited English proficiency is never required to accept language assistance. The practice still offers a qualified interpreter, and many offices keep one dated line saying who made the offer, the date and that the client declined. The rule does not demand that line, so it is the practice's own habit.",
    author: AUTHOR,
    publishDate: PUB,
    dateModified: MOD,
    readMinutes: 7,
    sections: [
      h2("An offer and a refusal are two different facts"),
      p(
        "Front desk teams are usually taught to offer an interpreter. They are less often taught what to do when the client says no thank you and keeps going in English. Without a note, the next person who opens the file cannot tell whether the offer was never made or was made and turned down."
      ),
      p(
        "This guide is for the owner or office manager of a primary care practice who wants a single, short habit for that moment. It is general office guidance, not legal advice, and the practice's own counsel decides how the language access rule applies to a particular office."
      ),
      h2("What the language access rule says"),
      p(
        "Section 92.201(a) says a covered entity must take reasonable steps to provide meaningful access to each individual with limited English proficiency, and paragraph (c)(1) says that when interpretation services are required, the entity must offer a qualified interpreter. Paragraph (b) adds that language assistance must be free of charge, accurate and timely, and must protect the privacy and the independent decision-making ability of the individual."
      ),
      p(
        "Paragraph (h) is the sentence this guide rests on. It says nothing in the section requires an individual with limited English proficiency to accept language assistance services. The duty sits with the practice to offer. The choice to accept sits with the client."
      ),
      h3("What the rule does not say"),
      p(
        "The text does not require the practice to write anything down when an offer is declined. A written line is a choice the practice makes so that its own team can see what happened. Say that plainly in the office procedure, so nobody believes a missing line is a violation by itself."
      ),
      h2("The one dated line"),
      p(
        "Keep the line short enough that a busy desk will actually write it. It names the date, the person who made the offer, the language assistance that was offered and the client's answer. It holds no health details and no reason, because the client does not owe one."
      ),
      table(
        ["Part of the line", "What to write"],
        ["Date", "The calendar date of the offer."],
        ["Who offered", "The staff member's initials or job title."],
        ["What was offered", "A qualified interpreter, by phone or video or in person, as the office provides."],
        ["Client's answer", "Declined. The word accepted is used instead when the client says yes."],
        ["Anyone present", "Whether a companion was in the room, with no other detail."]
      ),
      h2("Wording that keeps the choice with the client"),
      p(
        "Offer once, in plain words, and leave the door open. The interpreter stays available at any later point in the visit, and the client can change their mind without explanation."
      ),
      ul(
        "Offer the interpreter free of charge, so cost never shapes the answer.",
        "Never ask the client to bring their own interpreter, which section 92.201(e)(1) rules out.",
        "Do not suggest that the interpreter will slow the visit down.",
        "Offer again at the next visit instead of assuming the earlier answer still stands."
      ),
      h2("A companion is not the same as a declined offer"),
      p(
        "When a client declines the interpreter but a family member offers to help, the office must still work within paragraph (e)(2), which limits reliance on an adult who is not a qualified interpreter. One path in that paragraph requires that the client specifically request it, in private with a qualified interpreter present, and that the request and the companion's agreement are documented. Our guide on [when an adult companion may help interpret](/guides/when-an-adult-companion-may-help-interpret-and-the-private-question-a-front-desk-asks-first-at-a-primary-care-practice) walks through that private question."
      ),
      p(
        "A declined interpreter offer is therefore a separate line from a companion request. Keep them apart, and never turn the first into the second without the private step."
      ),
      h2("Where the line lives"),
      p(
        "Put the line wherever the front desk already writes scheduling notes, and keep it out of any clinical note. The same place should hold the later entry if the client does ask for an interpreter, so the record reads in order. For the setup side, see our guide on [a setup check for a phone interpreter line](/guides/a-setup-check-for-a-phone-interpreter-line-at-a-counseling-practice-so-audio-is-clear-and-staff-know-how-to-dial-it)."
      ),
      p(
        "Once a quarter, the office manager can read a handful of lines and ask one question: does each say who offered and when? That is the whole audit."
      ),
      h2("Teaching every desk worker the same offer"),
      p(
        "The line only works when each person makes the offer the same way. Put the wording on the front desk script, say it aloud once at the next staff meeting and let each person practice the sentence until it sounds natural. A rushed or doubtful tone can steer a client toward refusing, and that is not a free choice."
      ),
      ul(
        "Say the offer in the same words to every client who may need it.",
        "Ask in private where the layout allows, so no one answers under the eyes of the waiting room.",
        "Use the same words for a phone booking as for the counter.",
        "Hand any doubt about the client's answer to the office manager before the visit starts."
      ),
      p(
        "Staff who see this routine as respect for the client, not as paperwork, tend to keep it up. The office manager can say that directly when introducing the page."
      ),
    ],
    faqs: [
      {
        q: "Must the practice write down that a client declined?",
        a: "The language access text does not say so. Many offices keep a short dated line anyway, so staff can see the offer was made. Ask your counsel whether any other rule applies to your office.",
      },
      {
        q: "Can the front desk ask why the client declined?",
        a: "The line has no space for a reason, and the client owes none. Record the answer only.",
      },
      {
        q: "May the office offer the interpreter again later?",
        a: "Yes. Paragraph (h) says acceptance is not required, which means the client may decide differently at any point and the office keeps the offer open.",
      },
      {
        q: "Does a declined offer let a staff member interpret instead?",
        a: "No. Section 92.201(e)(4) bars relying on staff who are not qualified interpreters, translators or qualified bilingual staff.",
      },
      {
        q: "Where should the line be stored?",
        a: "Where the office keeps front desk scheduling notes, kept apart from clinical notes and free of health details.",
      },
    ],
    citations: [CFR_92_201],
    links: [
      g("never-asking-a-minor-child-to-interpret-at-a-primary-care-visit-the-front-desk-wording-and-the-log-entry", "Never Asking A Minor Child To Interpret", "Front desk wording and the log entry."),
      g("a-setup-check-before-a-video-interpreter-session-at-a-primary-care-front-desk-so-picture-sound-and-trained-staff-are-ready", "Setup Check Before A Video Interpreter Session", "Picture, sound and trained staff."),
      g("haitian-creole-contact-and-interpreter-information-page-for-a-florida-primary-care-practice", "Haitian Creole Contact And Interpreter Page", "Contact details in plain words."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2592 keys, codes, badges
  {
    slug: "a-one-page-record-of-who-holds-keys-door-codes-and-badges-at-a-counseling-practice-so-physical-safeguards-stay-current",
    keyword: "record of who holds keys door codes and badges at a counseling practice",
    category: "How-to",
    title: "A Record Of Who Holds Keys, Door Codes And Badges",
    metaTitle: "Keys, Door Codes And Badges Record",
    metaDescription:
      "A one-page record of who holds keys, door codes and badges at a counseling practice so physical safeguards stay current. Free guide. Call (561) 291-2681.",
    answer:
      "Section 164.530(c) of the federal privacy rule asks a covered practice to keep appropriate administrative, technical and physical safeguards for protected health information. A one-page record of who holds each key, door code and badge, with issue and return dates, shows the physical side is managed. The rule names no format, so the practice chooses its own.",
    author: AUTHOR,
    publishDate: PUB,
    dateModified: "2026-12-18",
    readMinutes: 7,
    sections: [
      h2("The quiet gap in a small office"),
      p(
        "A counseling practice often starts with a few keys on a ring and a door code everyone memorizes. Years later the ring has been copied, a former contractor still remembers the code and nobody can say who can open the records room. Nothing went wrong on purpose. Access simply grew and was never counted."
      ),
      p(
        "This guide gives the owner or office manager one page to count it. It is general office guidance, not legal advice, and the practice's own counsel decides how the privacy rule applies to a particular office."
      ),
      h2("What the safeguards sentence asks for"),
      p(
        "Section 164.530(c)(1) says a covered entity must have in place appropriate administrative, technical and physical safeguards to protect the privacy of protected health information. Paragraph (c)(2)(i) adds that it must reasonably safeguard that information from any intentional or unintentional use or disclosure that violates the rule, and paragraph (c)(2)(ii) says it must reasonably limit incidental uses or disclosures."
      ),
      p(
        "The text never mentions keys, codes or badges. It sets a goal, reasonable physical protection, and leaves the method to the practice. A written record of who can physically reach the files, the computers and the fax tray is one plain way to show that goal is being met."
      ),
      h2("The one-page record"),
      p(
        "Keep the page in a locked drawer or a restricted folder, since a list of every door code is itself something to protect. List roles, not private details, and keep the page separate from any client record."
      ),
      table(
        ["Column", "What to write"],
        ["Item", "Front door key, records room key, alarm code, building badge, shared drawer key."],
        ["Holder", "The person's name and job title."],
        ["Issued on", "The calendar date the item was handed over."],
        ["Returned or changed on", "The date the key came back or the code was replaced."],
        ["Reviewed on", "The date the owner last confirmed the row is right."]
      ),
      h2("Events that should change the page"),
      p(
        "The record is only useful if events move it. Decide in advance which events trigger an edit, and write them at the top of the page."
      ),
      ul(
        "A new hire receives a key, a code or a badge.",
        "A staff member leaves, changes roles or goes on extended leave.",
        "A key is lost, or someone reports a code was shared.",
        "A contractor, cleaner or building manager is given temporary access.",
        "The office moves, or the lock company rekeys a door."
      ),
      h3("Shared codes need a plan"),
      p(
        "One code used by everyone cannot say who entered. If the office uses a shared alarm code, write who knows it, and change the code whenever a person on that list leaves. Where the system allows individual codes or badges, individual ones leave a clearer trail."
      ),
      h2("Connect the page to other routines"),
      p(
        "Keys and codes are one part of the physical picture. The evening routine in our guide on [a closing-time walk-through checklist](/guides/a-closing-time-walk-through-checklist-for-a-primary-care-front-desk-so-screens-papers-and-fax-trays-are-safeguarded-each-evening) covers screens, papers and trays, and the page above covers who could have been there to leave them out."
      ),
      p(
        "Name the person who owns the page, with a backup, using the approach in our guide on [a one-page record naming the privacy official](/guides/a-one-page-record-naming-the-privacy-official-and-the-complaint-contact-person-with-dates-and-a-backup-at-a-primary-care-practice). Staff who find a door unlocked or a key missing should know whom to tell, so the same page should list that contact. The same page should show who may use those keys after an emergency, which [a note on who may enter the building and the records room to restore records](/guides/a-one-page-note-on-who-may-enter-the-building-and-the-records-room-after-an-emergency-to-restore-records-and-how-it-is-written-down-at-a-primary-care-practice) sets out."
      ),
      h2("A short review habit"),
      p(
        "On a calendar date the owner picks, read every row and ask three questions. Does this person still work here? Does this person still need this item? Was the code changed after the last departure? Write the date in the Reviewed column and move on."
      ),
      h2("Temporary access and borrowed keys"),
      p(
        "The riskiest rows are the short ones: a cleaner covering a colleague, a repair visit, a relative of the owner dropping something off. Give each temporary arrangement its own row with an end date written when the access is granted, not later. A row with no end date is the one that outlives everyone's memory. A repair visit is the clearest example, and [checking a repair person or vendor before they enter rooms with computers](/guides/a-one-page-note-on-how-the-office-checks-a-repair-person-or-vendor-before-they-enter-rooms-with-computers-at-a-primary-care-practice) names who confirms the booking and who stays with the visitor."
      ),
      ul(
        "Ask for the key back the day the work ends and write the date.",
        "Change a shared code when temporary access ends, if the same code is used elsewhere in the office.",
        "Never copy a key without writing the copy on the page.",
        "Keep a spare key in a place that is itself recorded."
      ),
      p(
        "These habits cost little, and they leave a clear answer when someone asks who could have entered a room on a given day."
      ),
    ],
    faqs: [
      {
        q: "Does the rule require a key log?",
        a: "No. Section 164.530(c) asks for appropriate physical safeguards and names no method. A key record is one way a practice can show the physical side is managed.",
      },
      {
        q: "Should the page list the actual door codes?",
        a: "Usually no. List who knows or holds each code and when it was last changed, and keep the codes themselves in a separate protected place.",
      },
      {
        q: "What about cleaners and contractors?",
        a: "Give each a row with the dates they were issued access and the date it ended. Ask your counsel whether a written agreement is needed for their work.",
      },
      {
        q: "Who should read the page?",
        a: "The owner or office manager and the named privacy lead. Staff need to know it exists and whom to tell about a lost key, not the full list.",
      },
      {
        q: "How long should old rows be kept?",
        a: "Section 164.530(j) sets documentation retention for records the rule requires. Ask your counsel whether this page falls under it, and keep old rows with an end date rather than deleting them.",
      },
    ],
    citations: [CFR_530],
    links: [
      g("a-closing-time-walk-through-checklist-for-a-primary-care-front-desk-so-screens-papers-and-fax-trays-are-safeguarded-each-evening", "A Closing-Time Walk-Through Checklist", "Evening checks for screens, papers and trays."),
      g("a-front-desk-monitor-position-and-screen-lock-routine-so-a-patient-at-the-counter-cannot-read-the-schedule-at-a-primary-care-practice", "Monitor Position And Screen Lock Routine", "Keeping the schedule off the counter view."),
      g("a-role-based-list-of-what-each-job-at-a-primary-care-front-desk-may-open-in-the-patient-record-so-access-stays-limited-to-what-the-job-needs", "A Role-Based Access List", "What each front desk job may open."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2593 privacy official job description
  {
    slug: "a-one-page-plain-words-job-description-for-the-privacy-official-at-a-primary-care-practice",
    keyword: "job description for the privacy official at a primary care practice",
    category: "How-to",
    title: "A Plain-Words Job Description For The Privacy Official",
    metaTitle: "Privacy Official Job Description Page",
    metaDescription:
      "A one-page, plain-words job description for the privacy official at a primary care practice, built from the federal rule's own wording. Call (561) 291-2681.",
    answer:
      "Section 164.530(a)(1)(i) says a covered practice must designate a privacy official responsible for developing and implementing its privacy policies and procedures. The rule gives that one sentence and no task list. A one-page job description turns it into plain duties the person can read, so the role does not live only in someone's memory.",
    author: AUTHOR,
    publishDate: PUB,
    dateModified: "2026-12-18",
    readMinutes: 7,
    sections: [
      h2("A title without a job"),
      p(
        "Many small offices name a privacy official and stop there. The person nods, carries on with a full day of other work and later cannot say what the role includes. When a question arrives, staff guess who should answer it."
      ),
      p(
        "A short job description fixes that. This guide is for a primary care practice owner who has already named someone, using a record like the one in our guide on [naming the privacy official and the complaint contact person](/guides/a-one-page-record-naming-the-privacy-official-and-the-complaint-contact-person-with-dates-and-a-backup-at-a-primary-care-practice), and now wants the duties written down. It is general office guidance, not legal advice."
      ),
      h2("What the rule actually says"),
      p(
        "Section 164.530(a)(1)(i) says a covered entity must designate a privacy official who is responsible for the development and implementation of the policies and procedures of the entity. Paragraph (a)(2) says the practice documents that designation as paragraph (j) requires."
      ),
      p(
        "That is the whole federal wording about the role. Everything below the line is the practice's own choice, written to fit an office of its size. Label the list that way on the page itself, so nobody mistakes an office habit for a legal duty."
      ),
      h2("Duties drawn from the rule's own subjects"),
      p(
        "The same section sets other jobs the practice must do, such as training, safeguards, complaints, sanctions and mitigation. Someone has to own each one. Many offices give those jobs to the privacy official, and the job description can name them in plain words."
      ),
      table(
        ["Duty", "Rule section it connects to"],
        ["Keeps the written privacy policies current and findable", "164.530(i), policies and procedures"],
        ["Makes sure new staff are trained and the training is recorded", "164.530(b), training"],
        ["Checks that physical and screen safeguards are working", "164.530(c), safeguards"],
        ["Receives complaints or hands them to the named contact", "164.530(d), complaints"],
        ["Applies the office's written consequences when policy is broken", "164.530(e), sanctions"],
        ["Leads the response when a message goes to the wrong place", "164.530(f), mitigation"],
        ["Keeps the required records in one findable place", "164.530(j), documentation"]
      ),
      h2("Writing it so a new person can use it"),
      p(
        "Keep the page to one side of paper. Start with one sentence on the purpose of the role, then list the duties as short verbs, then say who covers when the official is away."
      ),
      ul(
        "Say which duties the person does alone and which they delegate.",
        "Name the backup, using the same person recorded as backup elsewhere.",
        "State where the policy binder, the training log and the complaint log are kept.",
        "Add the date the page was last read and who approved it."
      ),
      h3("Keep the page free of client detail"),
      p(
        "A job description describes work, not cases. It never lists a client's name, a diagnosis or a complaint's content. Point to the logs by name instead."
      ),
      h2("Tie it to the logs the office already keeps"),
      p(
        "The page is easier to use when each duty points to a record. Our guides on [a one-page privacy training log](/guides/a-one-page-privacy-training-log-for-new-front-desk-staff-at-a-primary-care-practice), [a one-page sanctions note](/guides/a-one-page-sanctions-note-so-staff-know-what-follows-a-privacy-policy-lapse-at-a-primary-care-practice) and [a mitigation log for a misdirected message](/guides/a-one-page-mitigation-log-for-a-misdirected-message-or-letter-at-a-counseling-practice-with-no-health-details) each describe one of those records."
      ),
      p(
        "Read the page when the person in the role changes, and on a calendar date each year, so it stays accurate. The security pages the same person looks after also need a review schedule, which [a note on how often the written security pages are reviewed](/guides/a-one-page-note-on-how-often-the-written-security-pages-are-reviewed-and-who-updates-them-after-a-change-in-the-office-at-a-counseling-practice) lays out."
      ),
      h2("What the page should not promise"),
      p(
        "Do not write that the official guarantees the office is compliant, or that the role removes the owner's own responsibility. The practice, not one person, is the covered entity. The page describes who does the work, nothing more."
      ),
      h2("When the official is also doing another job"),
      p(
        "In a small office, the privacy official is usually also the office manager, a clinician or the owner. The job description should say so honestly and set aside protected time for the work, in the practice's own terms. A role that only exists on top of a full schedule is the one that slips."
      ),
      ul(
        "State which of the person's other duties give way when a privacy question needs attention.",
        "Name who answers staff questions when the official is in session with a client.",
        "Name who the official reports to, usually the owner.",
        "Record the date the person accepted the written description."
      ),
      p(
        "Reading the page together, once, is better than handing it over. The new official can ask what a line means and the owner can answer on the spot. When the official is also the owner, the same person should have a dated line on [the page listing what the owner and office manager are trained on](/guides/a-one-page-note-listing-what-the-owner-and-office-manager-are-trained-on-and-when-at-a-primary-care-practice), so the role is not learned only by doing."
      ),
    ],
    faqs: [
      {
        q: "Does the rule list the privacy official's duties?",
        a: "No. Section 164.530(a)(1)(i) says the official is responsible for developing and implementing the entity's policies and procedures. The duty list on your page is your own.",
      },
      {
        q: "Can the practice owner hold the role?",
        a: "The rule does not bar it. In a small office the owner often does. Write the name and a backup either way.",
      },
      {
        q: "Must the designation be in writing?",
        a: "Paragraph (a)(2) requires the practice to document it as paragraph (j) requires, so yes, keep it recorded.",
      },
      {
        q: "Is the privacy official the same person as the complaint contact?",
        a: "The rule treats them as two designations, so one person may hold both but the page should record both.",
      },
      {
        q: "How often should the page be read?",
        a: "Pick a fixed calendar date and also read it whenever the person or their duties change. The rule sets no schedule.",
      },
    ],
    citations: [CFR_530],
    links: [
      g("a-one-page-privacy-training-log-for-new-front-desk-staff-at-a-primary-care-practice", "A Privacy Training Log For New Staff", "One page, dated and signed."),
      g("a-one-line-log-for-every-privacy-complaint-a-counseling-practice-receives-with-the-date-and-how-it-was-resolved-and-no-health-details", "One-Line Complaint Log", "Date and resolution, no health details."),
      g("a-one-page-sanctions-note-so-staff-know-what-follows-a-privacy-policy-lapse-at-a-primary-care-practice", "One-Page Sanctions Note", "What follows a policy lapse."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2594 annual refresher agenda
  {
    slug: "an-annual-privacy-refresher-agenda-for-a-counseling-practice-front-desk-with-the-date-and-who-attended",
    keyword: "annual privacy refresher agenda for a counseling practice front desk",
    category: "Checklist",
    title: "An Annual Privacy Refresher Agenda For The Front Desk",
    metaTitle: "Annual Privacy Refresher Agenda",
    metaDescription:
      "An annual privacy refresher agenda for a counseling practice front desk, with the date and who attended. A free guide. Call (561) 291-2681.",
    answer:
      "Section 164.530(b)(2) requires privacy training for new staff and for staff whose functions are affected by a material policy change, and it requires the practice to document that training. It does not set an annual refresher. A yearly agenda with the date and attendee list is the practice's own choice, and this guide shows one.",
    author: AUTHOR,
    publishDate: PUB,
    dateModified: MOD,
    readMinutes: 7,
    sections: [
      h2("Training that happens once and then fades"),
      p(
        "A front desk worker learns the privacy routines in the first week, then settles into habits. Small shortcuts creep in, a sign-in sheet stays longer than intended or a schedule gets left on the counter. A yearly refresher gives the office a fixed moment to reset."
      ),
      p(
        "This guide is for the owner or office manager of a counseling practice who wants that moment on the calendar with a record behind it. It is general office guidance, not legal advice, and the practice's own counsel decides how the rule applies to a particular office."
      ),
      h2("What the rule requires and what it leaves to you"),
      p(
        "Section 164.530(b)(1) says a covered entity must train all members of its workforce on its privacy policies and procedures, as necessary and appropriate for their functions. Paragraph (b)(2)(i) lists when: to each member by the compliance date, thereafter to each new member within a reasonable period after joining, and to each member whose functions are affected by a material change in the policies, within a reasonable period after the change takes effect. Paragraph (b)(2)(ii) requires the practice to document the training."
      ),
      p(
        "A yearly refresher for everyone is not in that list. Say so on the agenda page. It tells staff why the meeting exists, which is that the office chose it, and it keeps the practice from describing its own habit as a federal requirement."
      ),
      h2("The agenda"),
      p(
        "Keep the agenda to one page so it is actually followed. Order it from the topics staff meet most often down to the rare ones, and leave room at the end for staff to raise what they have seen."
      ),
      ol(
        "Who the privacy official and complaint contact are today, and the backup for each.",
        "What the front desk may say on the phone before identity is confirmed.",
        "Where papers, screens and fax trays are checked at the close of the day.",
        "How a misdirected message or letter is reported and logged.",
        "How a request for records is received, dated and passed along.",
        "Any policy the office changed since the last session, in plain words.",
        "Questions staff raise, written down without client details."
      ),
      h2("The attendance record"),
      p(
        "Paragraph (b)(2)(ii) asks for documentation, so the record matters as much as the meeting. Keep it as simple as the agenda."
      ),
      table(
        ["Field", "What to write"],
        ["Date", "The calendar date of the session."],
        ["Led by", "The name and job title of the person who ran it."],
        ["Topics covered", "The agenda items by number, and any that were skipped."],
        ["Attended", "Each person's name, with a signature or initials."],
        ["Missed and makeup date", "Who was absent and the date they were later covered."]
      ),
      h3("Absent staff still need the content"),
      p(
        "Someone on leave on the day misses the refresher. Give them the same agenda and record a makeup date, so the log shows the whole team was reached."
      ),
      h2("Keep it separate from new-hire training"),
      p(
        "New staff follow the path in our guide on [a one-page privacy training log for new front desk staff](/guides/a-one-page-privacy-training-log-for-new-front-desk-staff-at-a-primary-care-practice), which records the first session. The yearly agenda is a second record. When a routine changes mid-year, use the approach in our guide on [a short re-training note after the office changes a privacy routine](/guides/a-short-re-training-note-after-the-office-changes-a-privacy-routine-with-the-date-and-who-was-told-at-a-primary-care-practice) instead of waiting for the next yearly date."
      ),
      p(
        "File all three where the privacy official keeps the other required records, so one folder answers the question of who was trained and when."
      ),
      h2("Making the session useful rather than dutiful"),
      p(
        "Staff stop listening to a session that repeats last year's slides. Swap one agenda item for a real situation the office has met, described with no names or details, such as a letter placed in the wrong envelope or a visitor who asked for a record at the counter. Then ask the group what the written routine says to do."
      ),
      ul(
        "Ask one front desk worker to explain a routine to the others in their own words.",
        "Walk the actual route a document takes, from the printer to the shred bin.",
        "Collect questions on cards, so a quiet person can still raise one.",
        "Update the written routine on the spot if the group finds it unclear."
      ),
      p(
        "Anything the group changes becomes a policy edit, which feeds back into the version trail the privacy official keeps."
      ),
    ],
    faqs: [
      {
        q: "Is an annual privacy refresher required?",
        a: "Not by the wording of section 164.530(b)(2), which lists new workforce members and staff affected by a material change. A yearly session is the practice's own choice.",
      },
      {
        q: "Must training be documented?",
        a: "Yes. Paragraph (b)(2)(ii) says the practice must document that the training described was provided, as paragraph (j) requires.",
      },
      {
        q: "Should the agenda include any client examples?",
        a: "No. Use office situations in general words and keep every name and detail out of the agenda and the record.",
      },
      {
        q: "Who should lead the session?",
        a: "Usually the privacy official, with a named backup. The rule does not say who leads, so write the name on the record.",
      },
      {
        q: "What if the policy changed since last year?",
        a: "Cover the change at the session, and also train affected staff within a reasonable period after the change takes effect, as paragraph (b)(2)(i)(C) describes.",
      },
    ],
    citations: [CFR_530],
    links: [
      g("a-one-page-privacy-training-log-for-new-front-desk-staff-at-a-primary-care-practice", "A Privacy Training Log For New Staff", "One page, dated and signed."),
      g("a-short-re-training-note-after-the-office-changes-a-privacy-routine-with-the-date-and-who-was-told-at-a-primary-care-practice", "A Short Re-Training Note", "After a routine changes."),
      g("verifying-who-is-calling-before-the-front-desk-shares-anything-at-a-counseling-practice", "Verifying Who Is Calling", "What the front desk checks first."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2595 standard protocol for routine disclosures
  {
    slug: "a-one-page-standard-protocol-for-routine-disclosures-to-the-same-lab-or-specialist-a-primary-care-practice-sends-the-same-items-to-each-week",
    keyword: "standard protocol for routine disclosures to the same lab or specialist at a primary care practice",
    category: "How-to",
    title: "A Standard Protocol For Routine Disclosures",
    metaTitle: "Standard Protocol For Routine Disclosures",
    metaDescription:
      "A one-page standard protocol for routine disclosures to the same lab or specialist a primary care practice sends the same items to. Call (561) 291-2681.",
    answer:
      "Section 164.514(d)(3)(i) says that for any routine and recurring disclosure, a covered practice implements policies and procedures, which may be standard protocols, limiting the information to what is reasonably necessary. A one-page protocol lists the recipient, the usual items and who checks the packet. Disclosures to a provider for treatment are carved out.",
    author: AUTHOR,
    publishDate: PUB,
    dateModified: "2026-12-18",
    readMinutes: 8,
    sections: [
      h2("The packet that goes out the same way every week"),
      p(
        "Some outgoing items repeat. The office sends the same kinds of records to the same outside office again and again, and the person assembling the packet works from habit. Habit is fast, but it also drifts, and an extra page slips in because it was in the pile last time."
      ),
      p(
        "A standard protocol replaces habit with a short written list. This guide is for the owner or office manager of a primary care practice who wants one page per recurring recipient. It is general office guidance, not legal advice, and the practice's own counsel decides how the rule applies to a particular office."
      ),
      h2("What the rule says about routine disclosures"),
      p(
        "Section 164.514(d)(3)(i) says that for any type of disclosure a covered entity makes on a routine and recurring basis, it must implement policies and procedures, which may be standard protocols, that limit the protected health information disclosed to the amount reasonably necessary to achieve the purpose of the disclosure. For all other disclosures, paragraph (d)(3)(ii) asks the practice to develop criteria and review requests on an individual basis."
      ),
      p(
        "The phrase may be standard protocols is the permission this guide uses. A written protocol is an accepted way to meet the routine-disclosure sentence, though the rule does not demand that form."
      ),
      h2("A limit the rule itself carves out"),
      p(
        "Be careful about where the minimum necessary idea applies. Section 164.502(b)(2)(i) says the minimum necessary requirement does not apply to disclosures to or requests by a health care provider for treatment. A primary care practice sending records to a specialist for a patient's care therefore sits outside that limit."
      ),
      p(
        "A protocol is still useful there, for consistency rather than for a legal limit. Recurring disclosures made for payment or for the practice's own operations are where the limit most often applies, and the same one-page layout serves both. Section 164.506 describes the treatment, payment and operations categories, and your counsel can confirm which category each recurring packet falls under."
      ),
      h2("The one-page layout"),
      table(
        ["Field", "What to write"],
        ["Recipient", "The outside office or vendor, by name, and the contact on file."],
        ["Purpose", "Why the packet goes, in a few plain words."],
        ["Category", "Treatment, payment or operations, as your counsel confirms."],
        ["Usual items", "The documents normally included, by type."],
        ["Items left out", "What is not sent unless a person approves it."],
        ["Checked by", "The job title of the person who reads the packet before it goes."],
        ["Last reviewed", "The date the owner confirmed the page is still right."]
      ),
      h2("How the protocol is used each week"),
      p(
        "The person assembling the packet works down the Usual items row and stops. Anything not on the list goes to the named checker first. That one stop is what makes the page more than paperwork."
      ),
      ul(
        "Confirm the recipient on the page matches the destination before sending.",
        "Send only the listed items, in the listed form.",
        "Route any unlisted request, even a small one, to the person named as checker.",
        "Record the send date wherever the office already tracks outgoing items."
      ),
      h3("Requests that fall outside the protocol"),
      p(
        "A one-time request from the same recipient is not routine. Treat it under the criteria and individual review that paragraph (d)(3)(ii) describes, and note that outcome in the same place. Our guide on [a checklist for confirming a signed release form](/guides/a-checklist-the-front-desk-uses-to-confirm-a-signed-release-form-has-every-required-part-before-records-go-to-another-office-at-a-counseling-practice) covers the form check that belongs before records go to another office."
      ),
      h2("Keep the page current"),
      p(
        "Review each protocol when the recipient changes its address, when the office changes how it sends items or on a calendar date the owner picks. For the matching access side, see our guide on [a role-based list of what each front desk job may open](/guides/a-role-based-list-of-what-each-job-at-a-primary-care-front-desk-may-open-in-the-patient-record-so-access-stays-limited-to-what-the-job-needs)."
      ),
      h2("Spot checks that keep the protocol honest"),
      p(
        "A protocol is only as good as its use. Once in a while, the checker can pull one sent packet, laid against the page, and ask whether anything went that was not on the list. A mismatch is not a punishment event. It tells the office whether the page is out of date or the habit has drifted."
      ),
      ul(
        "Write the result of each spot check in one line with the date.",
        "Fix the page when the list is wrong, and fix the habit when the list is right.",
        "Tell the staff member what the check found, in plain words.",
        "Keep client names out of the spot check record."
      ),
      p(
        "Because the rule leaves the form of the protocol to the practice, these small checks are what show the page is a working tool and not a file in a drawer. For electronic sends, add a line asking the receiver to confirm the same items arrived, as described in [a note on how the office knows a sent file arrived unchanged](/guides/a-one-page-note-on-how-the-office-knows-a-file-sent-to-a-lab-or-specialist-arrived-unchanged-at-a-primary-care-practice)."
      ),
    ],
    faqs: [
      {
        q: "Does a primary care practice need a protocol for every specialist?",
        a: "The rule does not set that. Section 164.514(d)(3)(i) covers routine and recurring disclosures, so a page for each recipient that gets the same items repeatedly is a sensible practice choice.",
      },
      {
        q: "Does the minimum necessary limit apply to treatment?",
        a: "Section 164.502(b)(2)(i) says it does not apply to disclosures to or requests by a health care provider for treatment. Ask your counsel how that fits each packet.",
      },
      {
        q: "Can the protocol be a checklist?",
        a: "Yes. The rule says policies and procedures may be standard protocols, and a checklist per recipient is one plain form of that.",
      },
      {
        q: "What about a one-time request?",
        a: "It is not routine. Paragraph (d)(3)(ii) asks for criteria and an individual review of such requests.",
      },
      {
        q: "Where should the pages be kept?",
        a: "With the other written privacy procedures, in one findable folder the privacy official controls. Keep client names out of the pages.",
      },
    ],
    citations: [CFR_514, CFR_502, CFR_506],
    links: [
      g("a-checklist-the-front-desk-uses-to-confirm-a-signed-release-form-has-every-required-part-before-records-go-to-another-office-at-a-counseling-practice", "A Signed Release Form Checklist", "Required parts before records go out."),
      g("a-role-based-list-of-what-each-job-at-a-primary-care-front-desk-may-open-in-the-patient-record-so-access-stays-limited-to-what-the-job-needs", "A Role-Based Access List", "What each front desk job may open."),
      g("specialist-referral-request-page-for-patients-of-a-primary-care-practice", "Specialist Referral Request Page", "A plain page for referral requests."),
      LOC,
    ],
  },
];
