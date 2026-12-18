// -- Guides batch 82 - 2026-12-14 PM (page factory) --
// Ten guides for a counseling or primary care practice owner. Sources fetched and read on 2026-12-14
// (Cornell LII): 45 CFR 164.530 (a)(1), (b)(2), (c), (d), (g), (i), (j); 164.506(c)(3); 164.514(d), (h);
// 92.201(c), (e), (f), (g); 92.4 definitions.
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
const CFR_514 = cfr("164.514", "Other requirements relating to uses and disclosures of protected health information");
const CFR_92_201 = cfr("92.201", "Meaningful access for individuals with limited English proficiency");
const CFR_92_4 = cfr("92.4", "Definitions");

const LOC = { href: "/locations/medical-seo-west-palm-beach", label: "Medical SEO In West Palm Beach", description: "How we help practices get found." };
const g = (slug: string, label: string, description: string) => ({ href: `/guides/${slug}`, label, description });

const AUTHOR = "Gio LaRoche" as const;
const PUB = "2026-12-14T16:00:00Z";
const MOD = "2026-12-14";

export const guidesPartForty45: Guide[] = [
  // ---------------------------------------------------------------- 2559 privacy official record
  {
    slug: "a-one-page-record-naming-the-privacy-official-and-the-complaint-contact-person-with-dates-and-a-backup-at-a-primary-care-practice",
    keyword: "record naming the privacy official and the complaint contact person at a primary care practice",
    category: "How-to",
    title: "A Record Of The Privacy Official And Complaint Contact",
    metaTitle: "Privacy Official And Complaint Contact Record",
    metaDescription:
      "A one-page record naming a primary care practice's privacy official and complaint contact, with dates and a backup. Free guide. Call (561) 291-2681.",
    answer:
      "Under 45 CFR 164.530(a), a covered practice designates a privacy official and a contact person for complaints, and records those designations in writing. A one-page record lists each role, the person's job title, the start date, a named backup and the date someone last confirmed it is still right.",
    author: AUTHOR,
    publishDate: PUB,
    dateModified: MOD,
    readMinutes: 7,
    sections: [
      h2("Two jobs that quietly go empty"),
      p(
        "Small offices often name a privacy official once, at a staff meeting, and never write it down again. Then the person moves to another role, a new front desk hire asks who handles a complaint, and the answer is a shrug. The names were never lost on purpose. They were just never kept anywhere a new person could find them."
      ),
      p(
        "This guide gives a primary care practice owner or office manager a single page to keep those two assignments current. It is general office guidance, not legal advice, and the practice's own counsel decides how the rule applies to a particular office."
      ),
      h2("What the rule asks for"),
      p(
        "Section 164.530(a)(1) of the federal privacy rule says a covered practice must designate a privacy official who is responsible for developing and carrying out its privacy policies and procedures. It must also designate a contact person or office that receives complaints and can give further information about the notice of privacy practices."
      ),
      p(
        "Paragraph (a)(2) adds that the practice documents those designations as paragraph (j) requires. That means the assignment itself is a record, kept in writing or electronically, and not only a habit people remember."
      ),
      h2("The one-page record"),
      p(
        "Keep the page in a shared folder where the whole team can read it and only the owner or manager can change it. It needs no client names or health details, because it describes jobs rather than cases."
      ),
      table(
        ["Field", "What to write"],
        ["Role", "Privacy official, or complaint contact person. One row for each."],
        ["Person and job title", "The name and the title the person holds in the office."],
        ["Start date", "The day the person took on the role, in writing."],
        ["Named backup", "The person who covers during leave, with the same details."],
        ["How staff reach them", "Extension, office phone and a shared mailbox that is not personal."],
        ["Last confirmed", "The date the owner last read the row and agreed it is still right."],
        ["Where the public sees it", "The notice of privacy practices and the website page that names the contact by job title."]
      ),
      h2("A backup is not optional in a small office"),
      p(
        "A practice with six employees cannot assume the privacy official is always in the building. Illness, vacation and a resignation all leave the complaint line unanswered unless a second person has been named, told and shown where the records are kept."
      ),
      h3("Tell the backup in writing"),
      p(
        "A backup who learns of the role only when a complaint arrives is no backup. Give the person the page, walk through the complaint log once, and have them initial the row so the record shows they know."
      ),
      h2("Keeping the page current"),
      ul(
        "Review the page when anyone listed changes jobs, takes leave or gives notice.",
        "Review it on a fixed calendar date as well, so a quiet year still gets a look.",
        "Update the public contact wording the same day the row changes.",
        "Keep the old row, with an end date, instead of overwriting it."
      ),
      p(
        "That last habit matters. The rule's documentation paragraph, 164.530(j), asks the practice to keep required records for six years from the date created or last in effect, whichever is later. A row that shows who held the role last spring is part of that history. The calendar for keeping such records is set out in our guide on [a retention calendar for privacy documents and logs](/guides/a-one-page-retention-calendar-for-privacy-documents-and-logs-at-a-counseling-practice-so-nothing-is-discarded-before-six-years)."
      ),
      h2("What the public page should say"),
      p(
        "Clients should be able to find whom to ask without a phone tree. Our guide on [naming the privacy contact by job title and phone number on the practice website](/guides/naming-the-privacy-contact-by-job-title-and-phone-number-on-a-primary-care-practice-website-so-a-client-knows-whom-to-ask) covers the public wording. The internal page described here is the record behind it."
      ),
      h2("Common slips with this record"),
      ul(
        "The person named left the office a year ago and the row still shows them.",
        "The backup has never seen the complaint log and does not know where it is kept.",
        "The public page names one person while the internal page names another.",
        "The page lives only on one manager's laptop and nobody else can open it."
      ),
      p(
        "Each of these is fixed in minutes once someone owns the page, and each is easy to catch at the yearly confirmation date."
      ),
    ],
    faqs: [
      {
        q: "Must the privacy official be a lawyer?",
        a: "The rule does not say so. It asks the practice to designate a responsible person and to document the choice. Many small offices name the practice manager or the owner.",
      },
      {
        q: "Can one person hold both roles?",
        a: "The rule does not forbid it. Writing both rows on the page, each with its own backup, keeps the duties easy to see.",
      },
      {
        q: "Does the record include client names?",
        a: "No. It lists jobs, dates and contact routes only. Complaints themselves go in a separate log that uses a reference number.",
      },
      {
        q: "How often should the page be confirmed?",
        a: "Whenever a listed person changes jobs or takes leave, and on one fixed calendar date each year. The date of each confirmation goes on the row.",
      },
      {
        q: "Where does this page live?",
        a: "In a shared folder with limited editing rights, so staff can read it but only the owner or manager can change a row.",
      },
    ],
    citations: [CFR_530],
    links: [
      g("naming-the-privacy-contact-by-job-title-and-phone-number-on-a-primary-care-practice-website-so-a-client-knows-whom-to-ask", "Naming The Privacy Contact On The Website", "Public wording for the contact by job title."),
      g("a-one-line-log-for-every-privacy-complaint-a-counseling-practice-receives-with-the-date-and-how-it-was-resolved-and-no-health-details", "The One-Line Privacy Complaint Log", "Recording each complaint and its result."),
      g("a-one-page-privacy-training-log-for-new-front-desk-staff-at-a-primary-care-practice", "A Privacy Training Log", "Recording who was trained and when."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2560 paper disposal log
  {
    slug: "a-one-page-paper-disposal-and-printed-schedule-log-so-a-counseling-practice-limits-incidental-disclosures",
    keyword: "paper disposal and printed schedule log for a counseling practice",
    category: "Checklist",
    title: "A Paper Disposal And Printed Schedule Log",
    metaTitle: "Paper Disposal And Printed Schedule Log",
    metaDescription:
      "A one-page log for printed schedules and loose paper at a counseling practice, so incidental disclosures stay limited. Free guide. Call (561) 291-2681.",
    answer:
      "The federal privacy rule at 45 CFR 164.530(c) asks a practice to keep reasonable safeguards and to limit incidental disclosures. For paper, a one-page log shows which printed schedules and forms were made, who held them, where they were put away or destroyed, and the date, with no client names on the log itself.",
    author: AUTHOR,
    publishDate: PUB,
    dateModified: MOD,
    readMinutes: 7,
    sections: [
      h2("Paper still walks out of counseling offices"),
      p(
        "Most counseling practices run on software, yet paper keeps appearing. A clinician prints tomorrow's schedule to carry between rooms. A sign-in sheet sits on a clipboard. A form is printed, corrected and left in the tray. None of it is careless in the moment, and all of it can end up in the wrong hands if nobody owns what happens next."
      ),
      p(
        "This guide gives a practice owner a one-page log that makes the end of each piece of paper visible. It is general office guidance, not legal advice. The practice's privacy lead and counsel decide what the rule requires in a given office."
      ),
      h2("What the safeguard paragraph says"),
      p(
        "Section 164.530(c) of the federal privacy rule says a covered practice must have appropriate administrative, technical and physical safeguards to protect the privacy of health information. It must reasonably safeguard that information from any intentional or unintentional use or disclosure that breaks the rule, and it must limit incidental uses and disclosures that happen alongside an otherwise permitted one."
      ),
      p(
        "The rule leaves the method to the practice. A log is one plain way to show that the practice thought about paper and acts on it."
      ),
      h2("What the log records"),
      table(
        ["Field", "What to write"],
        ["Item type", "Printed daily schedule, sign-in sheet, intake form copy, label sheet or other."],
        ["Made by and date", "The job title of the person who printed it and the date."],
        ["Where it travelled", "Which rooms or desks it was carried to."],
        ["End of the day", "Locked in a drawer, returned to the record, or placed in the disposal bin."],
        ["Closed by", "The initials of the person who put it away or destroyed it, with the date."],
        ["Exceptions", "Anything left out overnight, noted without client names."]
      ),
      p(
        "The log lists kinds of paper and the people who handled them. It never copies what was printed. If a reviewer later needs to know which sheet was involved, the privacy lead can match the date and item type to the record."
      ),
      h2("Printed schedules deserve extra care"),
      p(
        "A printed schedule is a list of names in time order, which is exactly what a passer-by can read at a glance. Many offices decide that a schedule is printed only when a screen cannot do the job, and that it is closed out before the clinician leaves."
      ),
      h3("A simple end-of-day rule"),
      ul(
        "Every printed schedule is either returned to its folder or placed in the disposal bin before the person leaves.",
        "The bin is emptied into the practice's destruction process on a set day, not whenever it is full.",
        "Nothing printed is used as scrap paper for notes or messages.",
        "Whoever closes the office checks the printer tray and the copier glass."
      ),
      p(
        "The same evening walk-through is described in our guide on [a closing-time checklist for a primary care front desk](/guides/a-closing-time-walk-through-checklist-for-a-primary-care-front-desk-so-screens-papers-and-fax-trays-are-safeguarded-each-evening). The log adds a record of what the walk-through found."
      ),
      h2("Choosing a destruction method"),
      p(
        "The rule does not name one method, so each practice picks what suits its size. Some offices use a locked bin collected by a destruction service, and others use a cross-cut shredder at the desk. Whichever the practice chooses, write the method on the log's header so every new staff member sees it."
      ),
      p(
        "A reviewer will also ask who has the key or the shredder and who checks that it works. Put that person's job title on the page, with a backup, using the approach in our guide on [a one-page record naming the privacy official and the complaint contact person](/guides/a-one-page-record-naming-the-privacy-official-and-the-complaint-contact-person-with-dates-and-a-backup-at-a-primary-care-practice)."
      ),
      h2("When something is found on the floor"),
      p(
        "Staff who find a loose printout should pick it up, hand it to the privacy lead and write one line on the log without repeating its content. The lead then decides whether the event belongs in the mitigation log described in our guide on [a mitigation log for a misdirected message or letter](/guides/a-one-page-mitigation-log-for-a-misdirected-message-or-letter-at-a-counseling-practice-with-no-health-details)."
      ),
      h2("Common slips with paper"),
      ul(
        "A schedule printed for a meeting is left in the room afterward.",
        "The disposal bin is emptied irregularly and overflows at the front desk.",
        "Scrap paper for phone messages is made from old printouts.",
        "Nobody is named to check the copier glass after a busy day."
      ),
      p(
        "Most of these are fixed by naming one person for each item and writing the habit on the log header."
      ),
    ],
    faqs: [
      {
        q: "Does the rule say paper must be shredded?",
        a: "The safeguard paragraph asks for reasonable protection and does not name a method. The practice chooses one, writes it down and follows it.",
      },
      {
        q: "Should the log list the clients on a printed schedule?",
        a: "No. It records the kind of paper, who handled it and how it ended. Names stay in the protected record.",
      },
      {
        q: "Who should check the printer tray?",
        a: "Whoever closes the office, with a named backup. Put the job title on the log header.",
      },
      {
        q: "Is a sign-in sheet covered too?",
        a: "Yes, it is paper that carries names. Many practices replace it with a check-in that shows nothing to the next person in line.",
      },
      {
        q: "How long is the log kept?",
        a: "The documentation paragraph, 164.530(j), sets six years from creation or last effect for records the rule requires. Ask the privacy lead whether the log falls under it in your office.",
      },
    ],
    citations: [CFR_530],
    links: [
      g("a-closing-time-walk-through-checklist-for-a-primary-care-front-desk-so-screens-papers-and-fax-trays-are-safeguarded-each-evening", "A Closing-Time Walk-Through Checklist", "Evening checks for screens, papers and trays."),
      g("a-front-desk-monitor-position-and-screen-lock-routine-so-a-patient-at-the-counter-cannot-read-the-schedule-at-a-primary-care-practice", "Monitor Position And Screen Lock Routine", "Keeping the schedule off the counter view."),
      g("a-privacy-note-for-the-check-in-tablet-or-kiosk-in-a-primary-care-waiting-room-that-mentions-no-health-details", "A Privacy Note For The Check-In Tablet", "Wording that shows no health details."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2561 no retaliation wording
  {
    slug: "front-desk-wording-that-reminds-staff-a-client-who-says-they-will-complain-is-never-treated-worse-at-a-counseling-practice",
    keyword: "front desk wording when a client says they will complain at a counseling practice",
    category: "How-to",
    title: "Front Desk Wording When A Client Says They Will Complain",
    metaTitle: "When A Client Says They Will Complain",
    metaDescription:
      "Plain front desk wording so a client at a counseling practice who says they will complain is never treated worse. Free guide. Call (561) 291-2681.",
    answer:
      "Section 164.530(g) of the federal privacy rule says a covered practice may not intimidate, threaten, coerce, discriminate against or retaliate against a person for using a privacy right, including filing a complaint. A short card at the front desk gives staff calm words to use and the route to the privacy lead.",
    author: AUTHOR,
    publishDate: PUB,
    dateModified: MOD,
    readMinutes: 6,
    sections: [
      h2("The hard minute at the counter"),
      p(
        "A client is unhappy about how a message was handled, or what was said in the waiting room, and says out loud that they plan to complain. Everyone at the desk feels it. The urge to defend the office, to sigh, or to quietly be a little cooler at the next visit is human, and it is exactly the behavior a practice has to train away."
      ),
      p(
        "This guide gives a counseling practice owner a short script and a card for the desk. It is general office guidance, not legal advice. The practice's privacy lead and counsel decide how the rule applies."
      ),
      h2("What the rule says in plain words"),
      p(
        "Paragraph (g) of section 164.530 is titled refraining from intimidating or retaliatory acts. It says a covered practice may not intimidate, threaten, coerce, discriminate against or take other retaliatory action against any individual for exercising a right the privacy rule gives, including the right to file a complaint."
      ),
      p(
        "Paragraph (d) separately asks the practice to give people a way to make complaints. Together the two paragraphs mean the office offers the door and then never punishes anyone for walking through it."
      ),
      h2("Words that help, and words that do not"),
      table(
        ["Say this", "Not this"],
        ["You are welcome to raise that, and I will give you the person who handles it.", "You will not get anywhere with that."],
        ["Thank you for telling me. I am writing down that you asked, with the date.", "Go ahead, nothing will change."],
        ["Your next appointment stays exactly as it is.", "Let us see how your next visit goes."],
        ["The privacy contact will call you back, and I will give you the number now.", "I am not the one you need to be upset with."]
      ),
      h2("The four steps for the desk"),
      ol(
        "Stay level. Do not argue the facts or explain the office's side at the counter.",
        "Offer the route by name. Give the privacy contact's job title and the phone number.",
        "Write one line with the date, using a reference number and no health details.",
        "Hand the line to the privacy lead the same day."
      ),
      h3("What staff never do afterward"),
      ul(
        "Move or shorten the client's next appointment because of the remark.",
        "Share the remark with clinicians in a way that changes how the client is greeted.",
        "Ask the client to withdraw or soften the complaint.",
        "Mention the complaint to other clients or in the waiting room."
      ),
      p(
        "A client who feels cared for after complaining is far more likely to stay. That is also the practical reason to keep the rule, apart from the legal one."
      ),
      h2("Where the line goes"),
      p(
        "Each complaint is recorded with its outcome, which is the habit described in our guide on [a one-line log for every privacy complaint](/guides/a-one-line-log-for-every-privacy-complaint-a-counseling-practice-receives-with-the-date-and-how-it-was-resolved-and-no-health-details). Paragraph (d)(2) of the rule asks the practice to document complaints it receives and what happened to them."
      ),
      h2("Teaching it once and again"),
      p(
        "Put the card in new-hire training and repeat it at a yearly refresher. Our guide on [a privacy training log for new front desk staff](/guides/a-one-page-privacy-training-log-for-new-front-desk-staff-at-a-primary-care-practice) shows how to record who heard it and when, and the consequence note in [a sanctions note for a privacy policy lapse](/guides/a-one-page-sanctions-note-so-staff-know-what-follows-a-privacy-policy-lapse-at-a-primary-care-practice) tells staff what follows if the rule is broken."
      ),
      h2("Mistakes to avoid at the desk"),
      ul(
        "Explaining why the client is wrong while they are still standing there.",
        "Telling a clinician about the remark in a way that changes the greeting.",
        "Promising an outcome for the complaint that the staff member cannot control.",
        "Leaving the line unwritten because the moment passed quickly."
      ),
      p(
        "A calm, plain routine protects the client, the staff member and the practice at once."
      ),
    ],
    faqs: [
      {
        q: "Does a client have to file a formal complaint for the rule to apply?",
        a: "The protection covers people who use the rights the privacy rule gives them, and the complaint process is one of those. Treat any stated intention to complain the same way.",
      },
      {
        q: "Can staff explain what happened at the counter?",
        a: "It is better not to argue the facts. Give the client the privacy contact, write one line and let the privacy lead respond.",
      },
      {
        q: "What if the complaint is about a clinician?",
        a: "The route is the same. Give the privacy contact and write the line. The privacy lead decides who else is told.",
      },
      {
        q: "Should the card quote the rule?",
        a: "A short plain-words card works better at a busy counter. Keep the rule's citation on the training page instead.",
      },
      {
        q: "Who owns the card?",
        a: "The privacy lead, with a named backup. Update it whenever the contact route changes.",
      },
    ],
    citations: [CFR_530],
    links: [
      g("a-one-line-log-for-every-privacy-complaint-a-counseling-practice-receives-with-the-date-and-how-it-was-resolved-and-no-health-details", "The One-Line Privacy Complaint Log", "Recording each complaint and its result."),
      g("patient-rights-and-complaint-process-page-for-a-primary-care-practice", "A Rights And Complaint Process Page", "Public page that points clients to the right person."),
      g("a-one-page-sanctions-note-so-staff-know-what-follows-a-privacy-policy-lapse-at-a-primary-care-practice", "A Sanctions Note For Staff", "What follows a privacy policy lapse."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2562 policy index
  {
    slug: "a-one-page-index-of-office-privacy-policies-with-the-owner-and-next-review-date-at-a-primary-care-practice",
    keyword: "index of office privacy policies with owner and review date at a primary care practice",
    category: "Checklist",
    title: "One-Page Index Of Office Privacy Policies",
    metaTitle: "Index Of Office Privacy Policies",
    metaDescription:
      "A one-page index listing each privacy policy at a primary care practice with its owner and next review date. Free guide. Call (561) 291-2681.",
    answer:
      "Section 164.530(i) of the federal privacy rule asks a covered practice to implement privacy policies and procedures and to change them when the law changes. A one-page index lists every policy by name, with its owner, the date it took effect, the next review date and where the current copy is kept.",
    author: AUTHOR,
    publishDate: PUB,
    dateModified: "2026-12-18",
    readMinutes: 7,
    sections: [
      h2("Where is the current version"),
      p(
        "Ask three staff members where the practice keeps its records-request policy and you may get three answers. One points to a binder, one to a shared drive and one to an old email. Each could be a different version, and none of them is wrong on purpose."
      ),
      p(
        "A one-page index fixes the first problem, which is finding the policy. This guide shows a primary care practice owner how to build it. It is general office guidance, not legal advice, and counsel decides what the rule requires of a particular office."
      ),
      h2("What the rule asks"),
      p(
        "Paragraph (i)(1) of section 164.530 says a covered practice must implement policies and procedures about protected health information that are designed to comply with the privacy rule. Paragraph (i)(2) says the practice changes them as necessary and appropriate to follow changes in the law, and documents the revised version before it takes effect."
      ),
      p(
        "Paragraph (j) then asks the practice to keep those policies in written or electronic form. An index is the simplest way to show which policies exist and which version is in force. The written security pages need the same treatment, and [a one-page note on how often the written security pages are reviewed and who updates them after a change](/guides/a-one-page-note-on-how-often-the-written-security-pages-are-reviewed-and-who-updates-them-after-a-change-in-the-office-at-a-counseling-practice) sets the schedule and the owners."
      ),
      h2("The index"),
      table(
        ["Column", "What to write"],
        ["Policy name", "The plain name used in the office, such as records requests or complaints."],
        ["Owner", "The job title of the person responsible for it."],
        ["Effective date", "The day the current version took effect."],
        ["Next review date", "A real calendar date, not a phrase such as annually."],
        ["Where the copy lives", "The folder or binder location of the current version."],
        ["Older versions", "Where the superseded copies are kept, with their end dates."],
        ["Last staff briefing", "The date staff were last told about a change."]
      ),
      h3("Keep the names in the office's own words"),
      p(
        "Staff look for the policy by what they are trying to do, so name each one that way. A policy called release of information is easier to find than one named after a section number."
      ),
      h2("Setting an owner and a review date"),
      p(
        "Each row needs one owner, not a committee. The owner reads the policy on its review date and either confirms it or sends a change to the privacy lead. A policy with no owner is the first to drift out of date."
      ),
      ul(
        "Pick review dates that spread across the year so one month does not carry every policy.",
        "Put the next review date on the policy's own first page as well as on the index.",
        "When the law or a practice changes, review the affected policies at once and do not wait for the date.",
        "Record each review even when nothing changed, with the date and the reviewer's initials."
      ),
      h2("What happens when a policy changes"),
      p(
        "A change has three small steps. The owner writes the new version and its effective date, the index row is updated and the old copy moves to the older-versions folder, and staff whose work is affected are told. The note to record that last step is described in our guide on [a short re-training note after a privacy routine changes](/guides/a-short-re-training-note-after-the-office-changes-a-privacy-routine-with-the-date-and-who-was-told-at-a-primary-care-practice)."
      ),
      p(
        "The public notice of privacy practices has its own history, which our guide on [a dated version log for the notice of privacy practices](/guides/a-dated-version-log-for-the-notice-of-privacy-practices-so-a-primary-care-practice-can-show-which-version-was-posted-and-when) covers. The index points to that log rather than repeating it."
      ),
      h2("Keeping the index itself"),
      p(
        "Store the index with the policies and treat it as one of them. Our guide on [a retention calendar for privacy documents](/guides/a-one-page-retention-calendar-for-privacy-documents-and-logs-at-a-counseling-practice-so-nothing-is-discarded-before-six-years) explains why older rows and versions are kept after they are replaced. The index says what each page is and who owns it, and [a note on where the written security pages are kept and who can open them](/guides/a-one-page-note-on-where-the-written-security-pages-are-kept-and-which-staff-can-open-them-at-a-counseling-practice) says where to find it."
      ),
      h2("Common slips with the index"),
      ul(
        "Policies named by section number, which staff cannot search for.",
        "Two copies of the same policy in different folders with different dates.",
        "A review date that has passed with no initials beside it.",
        "An owner who has changed roles and was never replaced on the row."
      ),
      p(
        "A short look at the index each quarter catches nearly all of these before they spread."
      ),
    ],
    faqs: [
      {
        q: "How many policies belong on the index?",
        a: "Every written privacy policy or procedure the office uses. A small practice often lists between eight and fifteen, each with its own owner.",
      },
      {
        q: "Who owns the index itself?",
        a: "The privacy lead, with a named backup. Each policy's owner updates their own row.",
      },
      {
        q: "Does the index contain client information?",
        a: "No. It lists policy names, owners, dates and locations only.",
      },
      {
        q: "What counts as a changed policy?",
        a: "Any edit to the procedure that staff follow. Fixing a typo does not need a new effective date, but a change to who may do a task does.",
      },
      {
        q: "Where should the index be stored?",
        a: "With the policies themselves, in a folder every staff member can read and only the privacy lead or owner can edit.",
      },
    ],
    citations: [CFR_530],
    links: [
      g("a-dated-version-log-for-the-notice-of-privacy-practices-so-a-primary-care-practice-can-show-which-version-was-posted-and-when", "A Dated Version Log For The Privacy Notice", "Showing which version was posted and when."),
      g("a-one-page-privacy-training-log-for-new-front-desk-staff-at-a-primary-care-practice", "A Privacy Training Log", "Recording who was trained and when."),
      g("where-the-notice-of-privacy-practices-is-posted-on-a-primary-care-practice-website-so-clients-can-find-it", "Posting The Notice Of Privacy Practices", "Where clients can find it on the website."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2563 retention calendar
  {
    slug: "a-one-page-retention-calendar-for-privacy-documents-and-logs-at-a-counseling-practice-so-nothing-is-discarded-before-six-years",
    keyword: "retention calendar for privacy documents and logs at a counseling practice",
    category: "Checklist",
    title: "A Retention Calendar For Privacy Documents And Logs",
    metaTitle: "Retention Calendar For Privacy Documents",
    metaDescription:
      "A one-page calendar so a counseling practice keeps privacy logs and policies for six years before discarding any. Free guide. Call (561) 291-2681.",
    answer:
      "Under 45 CFR 164.530(j)(2), a covered practice keeps required privacy documentation for six years from the date it was created or the date it last was in effect, whichever is later. A one-page calendar lists each document type with its start date and the first date it may be discarded.",
    author: AUTHOR,
    publishDate: PUB,
    dateModified: "2026-12-18",
    readMinutes: 7,
    sections: [
      h2("Cleaning out the cabinet too early"),
      p(
        "Offices tidy up. A new manager finds two drawers of old logs, a stack of superseded policies and a folder of training sign-ins, and clears space. Months later someone asks for the record of who held a role or which version of a policy applied, and the answer is in the recycling."
      ),
      p(
        "This guide gives a counseling practice owner a one-page calendar that says when each kind of privacy document may finally be discarded. It is general office guidance, not legal advice. Counsel confirms the right periods for your state and your records."
      ),
      h2("The six-year rule in plain words"),
      p(
        "Paragraph (j)(2) of section 164.530 says a covered practice must retain the documentation that paragraph (j)(1) requires for six years from the date of its creation or the date when it last was in effect, whichever is later. The later date is the one that matters for a policy that stayed in force for years."
      ),
      p(
        "A policy written in 2022 and replaced in 2026 is not safe to discard in 2028. The clock for that policy starts in 2026, when it was last in effect."
      ),
      h2("Which documents the calendar covers"),
      p(
        "Paragraph (j)(1) lists what is kept. The practice keeps its policies and procedures, any communication the rule requires to be in writing, and a record of any action, activity or designation the rule requires to be documented. For an office, that usually means the following."
      ),
      ul(
        "Privacy policies and procedures, with every older version.",
        "The record of who is the privacy official and the complaint contact.",
        "The privacy complaint log and each outcome.",
        "Training records for new and existing staff.",
        "Notice of privacy practices versions and their posting dates.",
        "Logs the practice keeps to show a safeguard was carried out."
      ),
      h2("The calendar"),
      table(
        ["Document type", "Clock starts when"],
        ["Policy or procedure", "The day that version stopped being in effect."],
        ["Privacy official and contact record", "The day each assignment ended."],
        ["Complaint log entry", "The day the entry was made or its outcome was recorded, whichever is later."],
        ["Training record", "The day the training took place."],
        ["Notice version", "The day the next version replaced it."],
        ["Safeguard or mitigation log", "The date of the last entry on the page."]
      ),
      p(
        "Add one more column, the first date it may be discarded, and fill it by adding six years to the start date. Colour or sort the rows by that date so the next year's clean-out is a short list instead of a guess."
      ),
      h3("Say what this calendar does not decide"),
      p(
        "The six-year period applies to the privacy documentation described above. How long the practice keeps clinical records, billing records and anything covered by a state rule is a separate question with its own periods, and the practice's counsel or licensing board answers it. Never use this calendar to discard those."
      ),
      h2("Running the calendar"),
      ol(
        "Add each new document or log page to the calendar the day it is created or closed.",
        "Once a year, on a fixed date, list rows whose discard date has passed.",
        "The privacy lead approves the list in writing before anything is destroyed.",
        "Record the destruction itself, with the date and method, using no client names."
      ),
      p(
        "The people who approve and carry out the clean-out should be the ones named in [a one-page record of the privacy official and the complaint contact](/guides/a-one-page-record-naming-the-privacy-official-and-the-complaint-contact-person-with-dates-and-a-backup-at-a-primary-care-practice). The destruction itself follows the habits described in [a paper disposal log](/guides/a-one-page-paper-disposal-and-printed-schedule-log-so-a-counseling-practice-limits-incidental-disclosures). Before any clean-out, check [where the written security pages are kept and which staff can open them](/guides/a-one-page-note-on-where-the-written-security-pages-are-kept-and-which-staff-can-open-them-at-a-counseling-practice), since a page filed in two places can be discarded from only one."
      ),
      h2("Common slips with the calendar"),
      ul(
        "Clearing a cabinet because it is full, without checking the calendar first.",
        "Counting six years from the day a policy was written instead of the day it stopped being in effect.",
        "Mixing clinical records into the clean-out because they sit in the same drawer.",
        "Destroying documents without writing down that it was done."
      ),
      p(
        "Keeping the calendar beside the cabinet, and having the privacy lead sign the list, prevents each of these."
      ),
    ],
    faqs: [
      {
        q: "Does the six-year rule cover client records?",
        a: "No. It covers the privacy documentation the rule requires. Clinical record retention follows state law and the practice's own rules, which counsel confirms.",
      },
      {
        q: "What if a document was never replaced?",
        a: "While a policy is still in effect, it stays. The six years begin only after it stops being in effect.",
      },
      {
        q: "Can the calendar be a spreadsheet?",
        a: "Yes. A sheet that sorts by the discard date works well, as long as one person owns it and a backup can find it.",
      },
      {
        q: "Should destruction be recorded?",
        a: "Yes. Note the date, the document types and the method, and keep that note too.",
      },
      {
        q: "Who approves a clean-out?",
        a: "The privacy lead, in writing, before anything is destroyed.",
      },
    ],
    citations: [CFR_530],
    links: [
      g("a-one-line-log-for-every-privacy-complaint-a-counseling-practice-receives-with-the-date-and-how-it-was-resolved-and-no-health-details", "The One-Line Privacy Complaint Log", "Recording each complaint and its result."),
      g("a-dated-version-log-for-the-notice-of-privacy-practices-so-a-primary-care-practice-can-show-which-version-was-posted-and-when", "A Dated Version Log For The Privacy Notice", "Showing which version was posted and when."),
      g("practice-closing-and-records-custodian-notice-for-a-counseling-practice-without-legal-advice", "A Records Custodian Notice", "Who holds the records if a practice closes."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2564 billing desk payment sharing
  {
    slug: "what-the-billing-desk-checks-before-sharing-information-with-another-providers-office-for-payment-at-a-primary-care-practice",
    keyword: "what the billing desk checks before sharing information with another provider for payment",
    category: "How-to",
    title: "Sharing Information With Another Provider For Payment",
    metaTitle: "Sharing Information For Another Provider's Payment",
    metaDescription:
      "What a primary care billing desk checks before sharing information with another provider's office for payment. Free guide. Call (561) 291-2681.",
    answer:
      "Under 45 CFR 164.506(c)(3), a covered practice may disclose protected health information to another covered entity or a health care provider for that receiver's payment activities. The billing desk still confirms who is asking, shares only what the purpose needs, and writes a short note.",
    author: AUTHOR,
    publishDate: PUB,
    dateModified: MOD,
    readMinutes: 7,
    sections: [
      h2("A billing call from another office"),
      p(
        "The billing office of a lab, a specialist or an ambulance service calls and asks for details about a visit so they can finish their own claim. The biller wants to be helpful and also does not want to hand over more than the practice should. Knowing the rule in plain words turns that call from a worry into a short routine."
      ),
      p(
        "This guide is for a primary care practice owner or billing lead. It is general office guidance, not legal advice. Anything outside the routine goes to the privacy lead, and counsel decides how the rule applies to a particular situation."
      ),
      h2("What 164.506(c)(3) says"),
      p(
        "Section 164.506(c) sets out when a covered practice may use or disclose protected health information for treatment, payment or health care operations. Paragraph (c)(3) says a practice may disclose protected health information to another covered entity or a health care provider for the payment activities of the entity that receives the information."
      ),
      p(
        "The key words are the entity that receives the information. The request has to be about the other office getting paid for its own work, not about the practice's own claim and not about something unrelated."
      ),
      h2("The five checks"),
      ol(
        "Who is asking. Confirm the name of the office, call back on a number you already have, and note the caller's role.",
        "Whose payment it is. The caller should be able to say which service of theirs they are billing for.",
        "What exactly is needed. Share only the items that purpose needs, such as the date of service, and not the whole record.",
        "How it will travel. Use the secure route the practice already uses for outside offices, not a personal email or a text.",
        "The note. Record the date, the office, the purpose and what was shared, using a reference number rather than health details."
      ),
      h3("Why call back"),
      p(
        "Section 164.514(h) asks a practice to verify the identity and authority of a person asking for protected health information when neither is already known. Calling a published number is a quick way to do it."
      ),
      h2("Sharing only what the purpose needs"),
      p(
        "Section 164.514(d) deals with the minimum necessary idea. For disclosures that happen again and again, paragraph (d)(3) asks for written standard protocols that limit the information to what the purpose requires. A billing desk that sends the same few items to the same kind of office every week fits that description exactly."
      ),
      table(
        ["Type of request", "What the desk usually prepares"],
        ["Another office confirming a date of service", "The date and the kind of visit, not notes."],
        ["A claim question from a supplier", "The identifiers the claim needs, nothing about the visit's content."],
        ["Anything about counseling visits", "Hold it and send it to the privacy lead before answering."],
        ["A request that is not about payment", "Treat it as a different kind of request and ask the privacy lead."]
      ),
      p(
        "Write the standard list on one page, have the privacy lead approve it, and keep it with the billing desk's other procedures. The index described in [a one-page index of office privacy policies](/guides/a-one-page-index-of-office-privacy-policies-with-the-owner-and-next-review-date-at-a-primary-care-practice) is a good place to record where it lives."
      ),
      h2("When the answer is no or not yet"),
      p(
        "A biller who cannot confirm the caller should say so politely and ask for the request in writing on the office's letterhead or through its portal. Delay is cheaper than a wrong disclosure. If the request seems to be for treatment rather than payment, the checks in our guide on [when a practice may share records with another provider for treatment](/guides/when-a-primary-care-practice-may-share-records-with-another-provider-for-treatment-and-what-the-front-desk-still-checks) apply instead."
      ),
      p(
        "The caller-check routine in [verifying who is calling before the front desk shares anything](/guides/verifying-who-is-calling-before-the-front-desk-shares-anything-at-a-counseling-practice) fits billing calls as well."
      ),
      h2("Common slips at the billing desk"),
      ul(
        "Answering a friendly voice on the phone without calling back.",
        "Sending the whole account history when one date was asked for.",
        "Using a personal email address because the secure route is slow.",
        "Skipping the note because the call was short."
      ),
      p(
        "The five checks take little time once they are routine, and the note is what lets the office show later what was done."
      ),
    ],
    faqs: [
      {
        q: "Does the practice need the patient's signature to share for another provider's payment?",
        a: "Paragraph 164.506(c)(3) permits the disclosure for that receiver's payment activities. The practice's own policy and any stricter state rule still apply, so the privacy lead confirms.",
      },
      {
        q: "What if the request is for the other office's treatment?",
        a: "That is a different paragraph, 164.506(c)(2), and a different set of checks. Route it by the treatment routine.",
      },
      {
        q: "Should the billing desk send the whole record?",
        a: "No. Send the items the payment purpose needs. Anything more goes to the privacy lead first.",
      },
      {
        q: "Is a verbal request enough?",
        a: "A call can start the process, but confirm the caller by calling back a number you already hold, and keep a short note.",
      },
      {
        q: "Where is the standard list kept?",
        a: "With the billing desk's procedures, listed on the policy index with an owner and a review date.",
      },
    ],
    citations: [CFR_506, CFR_514],
    links: [
      g("when-a-primary-care-practice-may-share-records-with-another-provider-for-treatment-and-what-the-front-desk-still-checks", "Sharing Records For Treatment", "What the front desk checks."),
      g("verifying-who-is-calling-before-the-front-desk-shares-anything-at-a-counseling-practice", "Verifying Who Is Calling", "Checks before sharing anything by phone."),
      g("insurance-statements-and-billing-privacy-page-for-a-counseling-practice-what-the-policyholder-may-see", "Insurance Statements And Billing Privacy", "What a policyholder may see."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2565 video interpreter setup
  {
    slug: "a-setup-check-before-a-video-interpreter-session-at-a-primary-care-front-desk-so-picture-sound-and-trained-staff-are-ready",
    keyword: "setup check before a video interpreter session at a primary care front desk",
    category: "Checklist",
    title: "A Setup Check Before A Video Interpreter Session",
    metaTitle: "Setup Check For A Video Interpreter Session",
    metaDescription:
      "A short setup check so picture, sound and trained staff are ready before a video interpreter session at the front desk. Free guide. Call (561) 291-2681.",
    answer:
      "When a practice offers video remote interpreting, 45 CFR 92.201(f) asks for real-time full-motion video and audio over a high-speed connection, a sharp image large enough to show both faces, clear audible voices, and trained users. A short front desk check covers each point before the client sits down.",
    author: AUTHOR,
    publishDate: PUB,
    dateModified: MOD,
    readMinutes: 7,
    sections: [
      h2("The frozen screen at the worst moment"),
      p(
        "A client who speaks little English sits down at the desk. The staff member opens the interpreter app, and the picture freezes, the sound crackles and the interpreter's face is a blur. Everyone waits, the client grows anxious and the staff member starts to guess at words. A check before the client arrives prevents most of this."
      ),
      p(
        "This guide gives a primary care practice owner a short setup check for the video station. It is general office guidance, not legal advice. The practice's compliance lead and counsel decide what the rule requires in a given office."
      ),
      h2("What the video paragraph says"),
      p(
        "Paragraph (f) of 45 CFR 92.201 applies when a covered practice uses video remote interpreting. It asks for real-time, full-motion video and audio over a dedicated high-speed, wide-bandwidth connection, so that the picture does not lag, turn choppy or blur, and does not pause irregularly."
      ),
      p(
        "It also asks for a sharply delineated image large enough to show the interpreter's face and the participant's face, whatever the participant's body position. Voices have to be clear and audible. The practice has to give users and other involved persons adequate training so they can set up and operate the system quickly and efficiently."
      ),
      h2("The setup check, one line per point"),
      table(
        ["Point", "What the staff member checks"],
        ["Connection", "The station uses the connection set aside for it, and a test call runs without freezing."],
        ["Picture", "The interpreter's face is sharp and large enough to read, and the client's face is in view."],
        ["Position", "The screen can be moved so the client can see it whether seated, standing or using a mobility aid."],
        ["Sound", "Voices are clear at the volume the room needs, with no echo."],
        ["Privacy", "The screen faces away from the waiting room and the door is closed or the area is screened."],
        ["Staff", "The person at the station is on the trained list and knows who to call if the link fails."]
      ),
      h3("Run the check at a fixed time"),
      p(
        "Test the station when the office opens, not when the client arrives. A morning test call tells you about the connection before the first visit of the day."
      ),
      h2("Training the people who use it"),
      p(
        "The rule names training as part of the standard. Keep a short list of staff who have practiced setting up the station, and have each person run one test session with the service. The list belongs with the record described in our guide on [qualified bilingual staff](/guides/a-one-page-record-of-which-staff-members-are-qualified-bilingual-staff-for-client-communication-at-a-primary-care-practice), since both pages answer who is ready to help a client with limited English."
      ),
      ul(
        "Write the steps to start a session on one card at the station.",
        "Write the support number for the interpreter service on the same card.",
        "Record the date of each staff member's practice session.",
        "Replace the card whenever the service or the device changes."
      ),
      h2("If the link fails"),
      p(
        "Decide ahead of time what the desk does when the picture will not come up. A phone interpreter line is the usual fallback, and our guide on [a setup check for a phone interpreter line](/guides/a-setup-check-for-a-phone-interpreter-line-at-a-counseling-practice-so-audio-is-clear-and-staff-know-how-to-dial-it) covers it. Keep the client informed in plain words and never ask a child or a relative to step in as a quick fix, as our guide on [never asking a minor child to interpret](/guides/never-asking-a-minor-child-to-interpret-at-a-primary-care-visit-the-front-desk-wording-and-the-log-entry) explains."
      ),
      h2("Keep a short record"),
      p(
        "A single line on a log, with the date, the language, whether the link worked and the fix if it did not, is enough. It lets the practice see whether one device or one hour of the day causes most failures, and it contains no health details."
      ),
      h2("Common slips at the station"),
      ul(
        "The device was moved for cleaning and nobody reset the position.",
        "The speaker volume was left low from the last session.",
        "The support number on the card belongs to a former service.",
        "A new hire was never shown how to start a session."
      ),
      p(
        "A short test at opening time and a dated card catch most of these before a client is waiting."
      ),
    ],
    faqs: [
      {
        q: "Does a practice have to offer video interpreting?",
        a: "The rule asks for qualified interpreters when interpretation is required and sets standards for video if the practice uses it. The practice chooses the method, and counsel confirms what applies.",
      },
      {
        q: "What makes the video image good enough?",
        a: "The rule describes a sharply delineated image large enough to show the faces of the interpreter and the participant, regardless of body position.",
      },
      {
        q: "Who should be trained?",
        a: "Everyone who sets up or runs the station, and the people who may be in the room with the client.",
      },
      {
        q: "Can the check be done by the person at the desk?",
        a: "Yes. The point is a short habit with a named owner and a named backup.",
      },
      {
        q: "What if the connection is poor on some days?",
        a: "Write down the date and time, tell the person who manages the network and the service, and use the phone line as the fallback until it is fixed.",
      },
    ],
    citations: [CFR_92_201],
    links: [
      g("a-one-page-record-of-which-staff-members-are-qualified-bilingual-staff-for-client-communication-at-a-primary-care-practice", "A Record Of Qualified Bilingual Staff", "Who may help with client communication."),
      g("never-asking-a-minor-child-to-interpret-at-a-primary-care-visit-the-front-desk-wording-and-the-log-entry", "Never Asking A Minor Child To Interpret", "Front desk wording and the log entry."),
      g("where-the-notice-of-availability-of-language-assistance-services-and-auxiliary-aids-goes-on-a-primary-care-practice-website", "Where The Language Assistance Notice Goes", "Placing the notice on the website."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2566 phone interpreter setup
  {
    slug: "a-setup-check-for-a-phone-interpreter-line-at-a-counseling-practice-so-audio-is-clear-and-staff-know-how-to-dial-it",
    keyword: "setup check for a phone interpreter line at a counseling practice",
    category: "Checklist",
    title: "A Setup Check For A Phone Interpreter Line",
    metaTitle: "Setup Check For A Phone Interpreter Line",
    metaDescription:
      "A short check so a counseling practice's phone interpreter line has clear audio and staff who know how to dial it. Free guide. Call (561) 291-2681.",
    answer:
      "Paragraph (g) of 45 CFR 92.201 covers audio remote interpreting. It asks for real-time audio over a high-speed connection without lags or irregular pauses, clear and audible voices, and training for the people who use it. A one-page check gives each point an owner and a test date.",
    author: AUTHOR,
    publishDate: PUB,
    dateModified: MOD,
    readMinutes: 7,
    sections: [
      h2("The line that nobody has dialed in months"),
      p(
        "Most counseling offices have an interpreter line on paper. It is a number in a binder, an account set up long ago and a login card in a drawer. The first real call happens with a client waiting, and the staff member discovers that the card is out of date or nobody remembers the access code."
      ),
      p(
        "This guide is a short check for a practice owner or office manager so the line works when it is needed. It is general office guidance, not legal advice. Counsel decides what the rule requires of a particular practice."
      ),
      h2("What the audio paragraph says"),
      p(
        "Paragraph (g) of 45 CFR 92.201 applies when a covered practice offers interpreting by phone or other audio-only service. It asks for real-time audio over a dedicated high-speed, wide-bandwidth connection, wired or wireless, that does not lag or pause irregularly. Voices must be clear and audible, and users and other involved persons must be trained so they can set up and operate the service quickly and efficiently."
      ),
      p(
        "The definition of a qualified interpreter in section 92.4 includes one who works through a remote interpreting service, so the phone line is held to the same standard of accurate and impartial interpreting as an in-person visit."
      ),
      h2("The check, with an owner for each line"),
      table(
        ["Point", "What is checked and by whom"],
        ["Account and access", "The account is active and the access code on the card works. The office manager tests it."],
        ["Handset or speaker", "The device is placed so the client and the staff member can both hear, with the volume set before the call."],
        ["Line quality", "A test call is clear with no dropouts. Repeat after any phone system change."],
        ["Privacy", "The call is made in a room where a person in the waiting area cannot overhear it."],
        ["Dial card", "One card lists the number, the code and the language request steps, and sits where staff can find it."],
        ["Training", "Every person who may use it has made one practice call and is on the list."]
      ),
      h3("Place the dial card where staff will look"),
      p(
        "Tape it to the desk or the clinician's room phone, not inside a binder. A card that takes more than a few seconds to find will not be used at the moment of need."
      ),
      h2("Making the first minute smooth"),
      ol(
        "Tell the client in plain words what is about to happen and that the service is free.",
        "Dial from the card and state the language needed.",
        "Introduce the staff member and the client to the interpreter, and say the call is confidential.",
        "Speak in short sentences and pause so the interpreter can keep up.",
        "End by asking the interpreter whether anything was unclear, then note the date and the language on the log."
      ),
      p(
        "Section 92.201 also asks that language assistance be free of charge to the client, so the card should never suggest the client brings or pays for an interpreter. The restriction on relying on family members and children is covered in our guide on [when an adult companion may help interpret](/guides/when-an-adult-companion-may-help-interpret-and-the-private-question-a-front-desk-asks-first-at-a-primary-care-practice)."
      ),
      h2("Testing on a calendar"),
      p(
        "Put a test call on the first working day of each month and record it with one line. Test again after any change to the phone system, the internet service or the interpreter service account. If a test fails, note the cause and the fix with the date."
      ),
      p(
        "The video version of this check is in our guide on [a setup check before a video interpreter session](/guides/a-setup-check-before-a-video-interpreter-session-at-a-primary-care-front-desk-so-picture-sound-and-trained-staff-are-ready), and the questions to ask when choosing a service are in [questions to ask an interpreter service before signing](/guides/questions-to-ask-an-interpreter-service-before-a-primary-care-practice-signs-based-on-what-makes-an-interpreter-qualified)."
      ),
      h2("Common slips with the line"),
      ul(
        "The access code was changed by the service and the card was not updated.",
        "The call is placed from a desk where the waiting room can hear.",
        "Staff speak in long passages and the interpreter cannot keep up.",
        "The monthly test call is skipped during a busy week."
      ),
      p(
        "The monthly test and one fresh card keep the line ready for the day it is needed."
      ),
    ],
    faqs: [
      {
        q: "Is a phone interpreter line enough for every visit?",
        a: "The rule sets standards for audio interpreting when a practice uses it. Which method suits a visit is a judgement for the practice, and counsel confirms what applies.",
      },
      {
        q: "What does clear audio mean in practice?",
        a: "Voices that both sides hear clearly without dropouts, which a test call before the visit will show.",
      },
      {
        q: "Who should be trained?",
        a: "Anyone who may place the call, including front desk staff and clinicians, each with one practice call on record.",
      },
      {
        q: "Can the client be asked to bring someone to interpret?",
        a: "The rule restricts relying on a family member or companion in most cases, and a practice may not require a client to supply an interpreter. See the guide on adult companions.",
      },
      {
        q: "Should calls be logged?",
        a: "A short line with the date, the language and whether the connection worked is enough, with no health details.",
      },
    ],
    citations: [CFR_92_201, CFR_92_4],
    links: [
      g("a-one-page-record-of-which-staff-members-are-qualified-bilingual-staff-for-client-communication-at-a-primary-care-practice", "A Record Of Qualified Bilingual Staff", "Who may help with client communication."),
      g("haitian-creole-contact-and-interpreter-information-page-for-a-florida-primary-care-practice", "A Haitian Creole Interpreter Information Page", "Contact wording for a language group."),
      g("a-language-preference-question-on-a-new-patient-form-that-asks-only-which-language-the-patient-prefers-for-visits-and-papers", "A Language Preference Question", "Asking which language a patient prefers."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2567 questions for an interpreter service
  {
    slug: "questions-to-ask-an-interpreter-service-before-a-primary-care-practice-signs-based-on-what-makes-an-interpreter-qualified",
    keyword: "questions to ask an interpreter service before a primary care practice signs",
    category: "Checklist",
    title: "Questions To Ask An Interpreter Service Before Signing",
    metaTitle: "Questions To Ask An Interpreter Service",
    metaDescription:
      "Questions a primary care practice can ask an interpreter service before signing, built on what makes one qualified. Free guide. Call (561) 291-2681.",
    answer:
      "Section 92.4 defines a qualified interpreter as one with demonstrated proficiency in English and another language, who interprets accurately and impartially with specialized vocabulary, without changes, omissions or additions, and who follows interpreter ethics, including confidentiality. Each question below tests one part of that definition.",
    author: AUTHOR,
    publishDate: PUB,
    dateModified: MOD,
    readMinutes: 7,
    sections: [
      h2("Choosing a service without a legal background"),
      p(
        "A salesperson from an interpreter service tells a practice owner that its interpreters are certified, fast and available at any hour. The owner has no easy way to tell what that means. A list of plain questions, tied to the federal definition, makes the conversation much easier."
      ),
      p(
        "This guide is for a primary care practice owner or office manager. It is general office guidance, not legal advice, and the practice's counsel decides what the rule requires. It names no vendor and does not recommend one."
      ),
      h2("What the definition says"),
      p(
        "The federal definition in 45 CFR 92.4 describes a qualified interpreter for a person with limited English proficiency as one who, in person or through a remote service, meets three tests. The first is demonstrated proficiency in speaking and understanding both English and at least one other spoken language."
      ),
      p(
        "The second is the ability to interpret effectively, accurately and impartially to and from that language and English, using any necessary specialized vocabulary, without changes, omissions or additions, and while keeping the tone, sentiment and emotional level of the original. The third is adherence to generally accepted interpreter ethics principles, including client confidentiality."
      ),
      h2("Questions that match each part"),
      table(
        ["Part of the definition", "Question to ask the service"],
        ["Demonstrated proficiency", "How do you test an interpreter's skill in both languages before assigning them, and how is it shown to us?"],
        ["Specialized vocabulary", "Do your interpreters have training in medical terms, and how do you match one to a primary care or counseling visit?"],
        ["Accuracy and impartiality", "What do you do if an interpreter adds, drops or changes what was said, and how do we report a concern?"],
        ["Tone and sentiment", "Are interpreters expected to keep the speaker's tone, and how is that taught?"],
        ["Ethics and confidentiality", "What code of ethics do your interpreters follow, and what is signed about confidentiality?"],
        ["Remote delivery", "What are the audio and video connection requirements, and what training do you give our staff?"]
      ),
      h3("Ask for the answers in writing"),
      p(
        "A verbal promise is hard to rely on later. Ask the service to put the answers in the proposal or an attached page, and keep the page with the contract."
      ),
      h2("Practical questions for the office"),
      ul(
        "Which languages are available on demand, and which need to be booked ahead.",
        "How quickly a call is connected, and what happens if it is not.",
        "Whether the service can supply an interpreter for a relay between two non-English languages.",
        "How the service handles a request to change interpreters.",
        "What the service does with call records and who can see them."
      ),
      p(
        "Section 92.201(e) also limits when a practice may rely on staff or family members to interpret, so the contract should cover the languages the office actually sees. Our guide on [the record of qualified bilingual staff](/guides/a-one-page-record-of-which-staff-members-are-qualified-bilingual-staff-for-client-communication-at-a-primary-care-practice) shows which languages in-house staff can cover and which need a service."
      ),
      h2("After signing"),
      p(
        "Before the contract takes effect, set up the line or the video station and test it. The two setup checks are described in [a setup check for a phone interpreter line](/guides/a-setup-check-for-a-phone-interpreter-line-at-a-counseling-practice-so-audio-is-clear-and-staff-know-how-to-dial-it) and in [a video session setup check](/guides/a-setup-check-before-a-video-interpreter-session-at-a-primary-care-front-desk-so-picture-sound-and-trained-staff-are-ready)."
      ),
      p(
        "A date to review the service, such as the anniversary of the contract, belongs on the policy index. Note who owns the review and what will be asked, using the same six questions."
      ),
      p(
        "Keep the written answers, the date of the test call and the name of the person who signed in one folder. If the service changes its staffing, its technology or its terms, ask the same questions again and file the new answers beside the old ones, so the practice can see what changed and when."
      ),
      h2("Common slips when choosing a service"),
      ul(
        "Accepting the word certified without asking what was tested.",
        "Signing before a test call has been made from the practice's own phone.",
        "Leaving out the languages the office sees most often.",
        "Forgetting to ask where call records go and who can read them."
      ),
      p(
        "Writing down the answers beside the contract means the next person can see what the practice was promised."
      ),
    ],
    faqs: [
      {
        q: "Does a certificate prove an interpreter is qualified?",
        a: "The definition in 92.4 describes what the interpreter must be able to do rather than naming a certificate. Ask how the service tests and shows those abilities.",
      },
      {
        q: "Can a bilingual employee replace the service?",
        a: "Only a qualified bilingual staff member designated by the practice may be relied on, as defined in 92.4. Many offices use a service for languages their staff do not cover.",
      },
      {
        q: "Should the contract mention confidentiality?",
        a: "Yes. The definition includes adherence to interpreter ethics, which includes client confidentiality, so ask how it is documented.",
      },
      {
        q: "Who decides which service to use?",
        a: "The practice owner, with the privacy lead and counsel if needed. Record the choice and the date.",
      },
      {
        q: "How often should the service be reviewed?",
        a: "At least once a year, and again if there are complaints or changes in the languages clients speak.",
      },
      {
        q: "What if the service cannot answer a question?",
        a: "Note the question and the date, ask for a written reply, and weigh the missing answer before signing. A service that cannot explain how it checks its interpreters is a signal worth recording.",
      },
    ],
    citations: [CFR_92_4, CFR_92_201],
    links: [
      g("a-one-page-record-of-which-staff-members-are-qualified-bilingual-staff-for-client-communication-at-a-primary-care-practice", "A Record Of Qualified Bilingual Staff", "Who may help with client communication."),
      g("when-an-adult-companion-may-help-interpret-and-the-private-question-a-front-desk-asks-first-at-a-primary-care-practice", "When An Adult Companion May Help Interpret", "The private question the front desk asks first."),
      g("where-the-notice-of-availability-of-language-assistance-services-and-auxiliary-aids-goes-on-a-primary-care-practice-website", "Where The Language Assistance Notice Goes", "Placing the notice on the website."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2568 retraining note
  {
    slug: "a-short-re-training-note-after-the-office-changes-a-privacy-routine-with-the-date-and-who-was-told-at-a-primary-care-practice",
    keyword: "re-training note after the office changes a privacy routine at a primary care practice",
    category: "How-to",
    title: "A Short Re-Training Note After A Privacy Routine Changes",
    metaTitle: "Re-Training Note After A Privacy Change",
    metaDescription:
      "A short note a primary care practice writes when a privacy routine changes, with the date and who was told. Free guide. Call (561) 291-2681.",
    answer:
      "Section 164.530(b)(2) asks a covered practice to retrain staff whose duties are affected by a material change in its privacy policies, within a reasonable time after the change takes effect. A short note records the change, the effective date, who was told, how and when, and who has not yet been reached.",
    author: AUTHOR,
    publishDate: PUB,
    dateModified: "2026-12-18",
    readMinutes: 6,
    sections: [
      h2("Changing the routine is the easy part"),
      p(
        "An office decides that faxes now go out with a second person's check, or that the sign-in sheet is gone. The manager announces it at a meeting, and half the team nods while the other half is on lunch. Three weeks later the old habit is still alive at one desk and nobody can say who was told."
      ),
      p(
        "A short note closes that gap. This guide shows a primary care practice owner how to write one. It is general office guidance, not legal advice. Counsel decides what the rule requires of a given office."
      ),
      h2("What the rule says about retraining"),
      p(
        "Paragraph (b)(2) of section 164.530 sets out timing for privacy training. New staff are trained within a reasonable time after joining. Each member of the workforce whose functions are affected by a material change in the policies or procedures is trained within a reasonable time after the change becomes effective."
      ),
      p(
        "The rule also asks the practice to document that training as paragraph (j) describes. The note below is one simple way to do both."
      ),
      h2("The note, field by field"),
      table(
        ["Field", "What to write"],
        ["What changed", "One or two plain sentences naming the routine, with no client details."],
        ["Effective date", "The day the new routine starts."],
        ["Who is affected", "The job titles whose work changes."],
        ["How they were told", "Meeting, walk-through at the desk, written card or a mix."],
        ["Date and who delivered it", "The date, and the job title of the person who explained it."],
        ["Who was told", "Each affected person's initials or signature and the date."],
        ["Not yet reached", "Names of anyone absent, with the date they will be told."]
      ),
      h3("Close the loop on absent staff"),
      p(
        "The last row matters most. A change is not finished until the person on leave has heard it too, so the note stays open until that row is empty."
      ),
      h2("Teaching so it sticks"),
      ul(
        "Show the change at the real desk or workstation, not only in a meeting room.",
        "Give a one-line reason, so staff understand the purpose and not just the rule.",
        "Ask each person to say back what they will do differently.",
        "Put the new step on the same card or checklist staff already use."
      ),
      p(
        "A routine that changes in the morning should not wait until the end of the quarter to be taught. The note should be written the day the change is decided and updated as each person is reached."
      ),
      h2("Where the note goes"),
      p(
        "File the note beside the policy it relates to, and add the effective date to the row in [an index of office privacy policies](/guides/a-one-page-index-of-office-privacy-policies-with-the-owner-and-next-review-date-at-a-primary-care-practice). The general training record for new hires is described in [a privacy training log for new front desk staff](/guides/a-one-page-privacy-training-log-for-new-front-desk-staff-at-a-primary-care-practice), and the re-training note is its companion for changes."
      ),
      p(
        "The note belongs with the other required records, so the calendar in [a retention calendar for privacy documents](/guides/a-one-page-retention-calendar-for-privacy-documents-and-logs-at-a-counseling-practice-so-nothing-is-discarded-before-six-years) should list it too."
      ),
      h2("A small example of wording"),
      p(
        "A note might read that, from the first of next month, outgoing faxes are checked by a second staff member before sending, that the front desk and billing staff were shown the new step at their desks on a named date, and that one person on leave will be shown on return. It names jobs and dates and says nothing about any client."
      ),
      h2("Common slips with the note"),
      ul(
        "Writing the note weeks after the change, when memory has faded.",
        "Recording that a meeting was held without recording who was there.",
        "Closing the note while a person on leave has still not been told.",
        "Describing the change in words that mention a client."
      ),
      p(
        "A note started on the day the change is decided and closed when the last person has been told avoids all four. The note is easier to write when the change itself was approved and dated, as described in [how a change to a written security page is approved and dated before staff follow it](/guides/a-one-page-note-on-how-a-change-to-a-written-security-page-is-approved-and-dated-before-staff-follow-it-at-a-counseling-practice)."
      ),
    ],
    faqs: [
      {
        q: "Does every small edit need a retraining note?",
        a: "The rule speaks of material changes that affect a person's functions. When in doubt, write the note. It takes a few minutes.",
      },
      {
        q: "How soon after the change must staff be told?",
        a: "The rule says within a reasonable time after the change takes effect. Many offices tell staff before the date so the first day is smooth.",
      },
      {
        q: "Must each person sign the note?",
        a: "The rule asks for documentation, not a specific form. Initials with the date on the note is a simple way to show who was told.",
      },
      {
        q: "Who writes the note?",
        a: "The owner of the changed policy, with the privacy lead reviewing it.",
      },
      {
        q: "How long is the note kept?",
        a: "As required documentation, it falls under the six-year period in 164.530(j). Ask the privacy lead to confirm for your office.",
      },
    ],
    citations: [CFR_530],
    links: [
      g("a-one-page-privacy-training-log-for-new-front-desk-staff-at-a-primary-care-practice", "A Privacy Training Log", "Recording who was trained and when."),
      g("five-minute-staff-huddle-after-a-website-change-so-the-front-desk-knows-what-patients-will-see", "A Staff Huddle After A Website Change", "Telling the front desk what changed."),
      g("a-one-page-sanctions-note-so-staff-know-what-follows-a-privacy-policy-lapse-at-a-primary-care-practice", "A Sanctions Note For Staff", "What follows a privacy policy lapse."),
      LOC,
    ],
  },
];
