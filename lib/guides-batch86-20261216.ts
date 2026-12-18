// -- Guides batch 86 - 2026-12-16 (page factory) --
// Five guides for a primary care or counseling practice owner. Sources fetched and read on 2026-12-16:
// Cornell LII 45 CFR 164.310(a)(2)(iii), (iv); 164.308(a)(5)(ii)(A), (C), (D).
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
const CFR_310 = cfr("164.310", "Physical safeguards");
const CFR_308 = cfr("164.308", "Administrative safeguards");

const LOC = { href: "/locations/medical-seo-west-palm-beach", label: "Medical SEO In West Palm Beach", description: "How we help practices get found." };
const g = (slug: string, label: string, description: string) => ({ href: `/guides/${slug}`, label, description });

const AUTHOR = "Gio LaRoche" as const;
const PUB = "2026-12-16T15:00:00Z";
const MOD = "2026-12-16";

export const guidesPartForty49: Guide[] = [
  // ---------------------------------------------------------------- 2639 visitor sign-in sheet record
  {
    slug: "a-one-page-record-of-when-the-visitor-sign-in-sheet-was-replaced-and-where-old-sheets-are-kept-at-a-primary-care-practice",
    keyword: "visitor sign-in sheet record at a primary care practice",
    category: "Checklist",
    title: "One-Page Visitor Sign-In Sheet Record",
    metaTitle: "Visitor Sign-In Sheet Record For A Practice",
    metaDescription:
      "One-page record of when the visitor sign-in sheet was replaced and who checked that old sheets are kept out of public view. Call (561) 291-2681.",
    answer:
      "Section 164.310(a)(2)(iii) lists visitor control among the procedures a covered practice uses to control and validate who enters its facility. Keep one page that records each sheet's start date, the date it was replaced, who replaced it and who confirmed the old sheet is stored out of public view.",
    author: AUTHOR,
    publishDate: PUB,
    dateModified: MOD,
    readMinutes: 6,
    sections: [
      h2("The sheet on the counter tells a story"),
      p(
        "Delivery drivers, equipment technicians, a cleaner and a visiting vendor all come through a medical office. Many practices ask them to write a name on a sheet by the door. That sheet is a small record of who was in the building and when, and it sits on a counter where anyone can read it."
      ),
      p(
        "This guide is for the owner or office manager of a primary care practice who wants one page that shows when the sheet was changed and where the old ones went. It is general office guidance, not legal advice. The practice's own counsel or security adviser decides how the rule applies to a particular office."
      ),
      h2("What the rule says"),
      p(
        "Under the facility access controls standard, 45 CFR 164.310(a)(2)(iii) is titled access control and validation procedures. It asks a practice to implement procedures to control and validate a person's access to facilities based on their role or function, including visitor control, and control of access to software programs for testing and revision. The rule marks it addressable, so the practice assesses it and writes down what it decided."
      ),
      p(
        "Nothing in the text says a paper sheet is required. A sign-in sheet is one common way a small office shows it controls visitors. The page below records how that sheet is handled so the routine is the same every week. A repair person or vendor who walks past the sheet and into a computer room needs more than a signature, and [a note on how the office checks a repair person or vendor before they enter rooms with computers](/guides/a-one-page-note-on-how-the-office-checks-a-repair-person-or-vendor-before-they-enter-rooms-with-computers-at-a-primary-care-practice) says who confirms the visit and who escorts them."
      ),
      h2("Who signs and who does not"),
      ul(
        "Vendors, repair people, delivery staff and visiting professionals sign the visitor sheet.",
        "Patients and clients use the separate check-in routine at the front desk.",
        "Staff do not sign, because they are known by their badge or their job.",
        "Anyone who goes past the waiting room is met by a staff member and walked back."
      ),
      h3("Keep the sheet itself minimal"),
      p(
        "Ask for a name, the company, the time in, the time out and the name of the staff member being visited. Leave out the reason for the visit if it could mention a client. Use one sheet at a time, with the earlier lines covered or tucked under a clipboard cover, so a visitor does not read the names above theirs."
      ),
      h2("The record, one line per sheet"),
      table(
        ["Column", "What to write"],
        ["Sheet started", "The date the first visitor signed."],
        ["Sheet replaced", "The date a fresh sheet went on the counter."],
        ["Replaced by", "The name or job title of the person who swapped it."],
        ["Old sheet stored", "The locked drawer or cabinet where it now lives."],
        ["Checked by", "A second person who looked at the storage spot, with the date."],
        ["Notes", "Anything odd, such as a missing sheet or a name nobody recognized."]
      ),
      h2("Choosing how often to replace it"),
      p(
        "A weekly swap suits a busy office and a monthly swap suits a quiet one. Pick a day and put it on the same calendar as other routines. A sheet that fills the whole page is replaced that day, whatever the schedule says."
      ),
      p(
        "Ask the adviser how long to keep old sheets and write the answer on the page. The practice may decide to keep them for a set period and then dispose of them with the printed-paper routine described in the guide on [a paper disposal and printed schedule log](/guides/a-one-page-paper-disposal-and-printed-schedule-log-so-a-counseling-practice-limits-incidental-disclosures)."
      ),
      h2("Where the sheet fits in the day"),
      ol(
        "At opening, put out the current sheet and a pen on the counter.",
        "During the day, a staff member meets each visitor and watches the sign-out time get written.",
        "At closing, the sheet comes off the counter and goes into the locked drawer with the day's other papers.",
        "On replacement day, log the swap and have a second person look at the storage spot."
      ),
      p(
        "The closing step pairs well with the evening checks in [a closing-time walk-through checklist](/guides/a-closing-time-walk-through-checklist-for-a-primary-care-front-desk-so-screens-papers-and-fax-trays-are-safeguarded-each-evening), where a loose sheet is one more thing to put away. What happens to the equipment and records rooms after the last person leaves is covered in [a one-page note on protecting equipment and records rooms when no one is there](/guides/a-one-page-note-on-how-the-office-protects-the-equipment-and-records-rooms-when-no-one-is-there-at-a-counseling-practice)."
      ),
    ],
    faqs: [
      {
        q: "Does the rule require a paper visitor sheet?",
        a: "No. Section 164.310(a)(2)(iii) asks for procedures that control and validate access, including visitor control. A sheet is one way to show the procedure. Another office might use a badge or an escort rule.",
      },
      {
        q: "Should clients sign the visitor sheet?",
        a: "Clients and patients check in through the front desk routine, not the visitor sheet. Keep the two separate so one list never shows who is seeing the practice.",
      },
      {
        q: "How long should old sheets be kept?",
        a: "The rule text does not give a number for visitor sheets. Ask the practice's adviser, write the answer on the page and follow it each time.",
      },
      {
        q: "What if a sheet goes missing?",
        a: "Write the date and what happened in the notes column, tell the person who owns the routine and have the adviser say whether anything further is needed.",
      },
      {
        q: "Who checks the storage spot?",
        a: "A second person, so the same hand does not swap the sheet and approve it. Write that person's name and the date next to the line.",
      },
    ],
    citations: [CFR_310],
    links: [
      g("a-one-page-record-of-who-holds-keys-door-codes-and-badges-at-a-counseling-practice-so-physical-safeguards-stay-current", "Who Holds Keys, Door Codes And Badges", "The other half of door control."),
      g("a-clear-counter-routine-so-printed-schedules-and-sign-in-notes-are-not-visible-to-people-in-a-primary-care-reception-area", "A Clear Counter Routine", "Keeping papers off the counter."),
      g("a-one-page-paper-disposal-and-printed-schedule-log-so-a-counseling-practice-limits-incidental-disclosures", "One-Page Paper Disposal Log", "What happens to old paper."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2640 security repairs record
  {
    slug: "a-one-page-record-of-repairs-to-locks-doors-and-walls-that-protect-client-records-at-a-counseling-practice-with-the-date-and-who-approved",
    keyword: "record of repairs to locks doors and walls that protect client records at a counseling practice",
    category: "Checklist",
    title: "One-Page Record Of Lock, Door And Wall Repairs",
    metaTitle: "Lock And Door Repair Record For A Practice",
    metaDescription:
      "One-page record of lock, door and wall repairs that protect client records at a counseling practice, with who approved. Call (561) 291-2681.",
    answer:
      "Section 164.310(a)(2)(iv) asks a covered practice to document repairs and modifications to the physical parts of its facility that relate to security, such as hardware, walls, doors and locks. Keep one page that lists each repair with the date, what was fixed, who approved it and who checked it.",
    author: AUTHOR,
    publishDate: PUB,
    dateModified: MOD,
    readMinutes: 6,
    sections: [
      h2("A lock that was fixed last spring"),
      p(
        "Ask a counseling practice owner when the file room lock was last replaced and the answer is often a shrug. The work happened, a locksmith came, an invoice sits somewhere, and nobody wrote down the date or who said yes. When a client later asks how the office protects records, the owner has no page to show."
      ),
      p(
        "This guide is for the owner or office manager of a counseling practice who wants one page for that history. It is general office guidance, not legal advice, and the practice's counsel or security adviser decides how the rule applies to a particular office."
      ),
      h2("What the rule says"),
      p(
        "Within the facility access controls standard, 45 CFR 164.310(a)(2)(iv) is titled maintenance records. It asks a practice to implement policies and procedures to document repairs and modifications to the physical components of a facility which are related to security, and it gives examples: hardware, walls, doors and locks. The rule marks it addressable."
      ),
      p(
        "That is a short sentence with a clear picture behind it. Anything that keeps the wrong person away from client records, and that was repaired or changed, belongs on the page."
      ),
      h2("What counts as a security repair"),
      ul(
        "A new lock or a re-keyed lock on the records room, a cabinet or the front door.",
        "A door that was sticking or would not latch, then fixed.",
        "A wall or ceiling opening between two rooms that was closed up.",
        "A broken window latch on a room where records are kept.",
        "A keypad, card reader or alarm panel that was repaired or replaced."
      ),
      h3("What does not need a line"),
      p(
        "Painting, a new carpet or a light bulb does not relate to security. When the office is unsure, write the line anyway. A short extra line costs less than a gap."
      ),
      h2("The record, one line per repair"),
      table(
        ["Column", "What to write"],
        ["Date noticed", "The day someone reported the problem."],
        ["What it was", "The lock, door, wall or device, and the room it protects."],
        ["Approved by", "The name or job title of the person who said go ahead."],
        ["Done by", "The locksmith, contractor or staff member, and the date finished."],
        ["Interim step", "What protected the room until the repair was done."],
        ["Checked by", "A second person who tried the lock or door afterward, with the date."]
      ),
      h2("Cover the gap while waiting"),
      p(
        "A broken lock does not wait for a convenient week. Write the interim step on the line: records moved to another locked room, a door kept shut with a staff member in view or a temporary lock fitted. That one note answers the first question anyone asks, which is who protected the records in the meantime."
      ),
      p(
        "Keys matter in the same way. If a repair involved changing a lock, update the people who now hold keys using the page described in [a record of who holds keys, door codes and badges](/guides/a-one-page-record-of-who-holds-keys-door-codes-and-badges-at-a-counseling-practice-so-physical-safeguards-stay-current), so the two pages agree."
      ),
      h2("Keep it with the other physical pages"),
      p(
        "File the page in the same binder as the visitor and key records. Once a year, read it end to end and ask whether any repair is still open. An open line that is six months old is a finding, not a filing problem. A third page, [a note on how the office protects the equipment and records rooms when no one is there](/guides/a-one-page-note-on-how-the-office-protects-the-equipment-and-records-rooms-when-no-one-is-there-at-a-counseling-practice), says what guards each room between the last client out and the first one in."
      ),
      p(
        "The evening routine in [a closing-time walk-through checklist](/guides/a-closing-time-walk-through-checklist-for-a-primary-care-front-desk-so-screens-papers-and-fax-trays-are-safeguarded-each-evening) is a natural place to notice a lock that is sticking before it fails."
      ),
      h2("A short example of a filled line"),
      p(
        "A file room latch stops catching on a Monday. The office manager writes the date, the room and the words latch not catching. The owner approves a locksmith visit by email the same day. Until Thursday the records stay in a locked cabinet in the owner's office, and that goes in the interim column. On Thursday the locksmith replaces the latch, and a second staff member tries the door and signs the line. That is the whole record, and it took five minutes."
      ),
    ],
    faqs: [
      {
        q: "Is this record required?",
        a: "Section 164.310(a)(2)(iv) is marked addressable. That means the practice assesses it and documents what it decided. Many offices keep the page because it is quick and shows the routine.",
      },
      {
        q: "Do I need an invoice for every line?",
        a: "The rule asks for documentation of the repair. A line with the date, the approver and the person who did the work is the core. Keep the invoice with it if there is one.",
      },
      {
        q: "Do repairs to a rented office count?",
        a: "Yes, if the part protects client records. When the landlord does the work, write the landlord's contact and the date they confirmed it was done.",
      },
      {
        q: "Who approves a repair?",
        a: "Name one owner and one backup by job title, so a repair is never waiting for a single person who is away.",
      },
      {
        q: "How long should the page be kept?",
        a: "Ask the practice's adviser how long to keep it, write the answer at the top and follow it. The rule text does not give a number for this record.",
      },
    ],
    citations: [CFR_310],
    links: [
      g("a-one-page-record-of-who-holds-keys-door-codes-and-badges-at-a-counseling-practice-so-physical-safeguards-stay-current", "Who Holds Keys, Door Codes And Badges", "Keys and codes after a lock change."),
      g("a-closing-time-walk-through-checklist-for-a-primary-care-front-desk-so-screens-papers-and-fax-trays-are-safeguarded-each-evening", "A Closing-Time Walk-Through Checklist", "Evening checks at the front desk."),
      g("a-one-page-index-of-office-privacy-policies-with-the-owner-and-next-review-date-at-a-primary-care-practice", "An Index Of Office Privacy Policies", "Where each page is kept."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2641 password note
  {
    slug: "a-one-page-note-on-how-new-staff-passwords-are-created-and-changed-and-who-may-never-be-told-them-at-a-primary-care-practice",
    keyword: "note on how new staff passwords are created and changed at a primary care practice",
    category: "Playbook",
    title: "One-Page Note On Staff Passwords",
    metaTitle: "Staff Password Note For A Medical Practice",
    metaDescription:
      "One-page note on how new staff passwords are created and changed and who may never be told them at a primary care practice. Call (561) 291-2681.",
    answer:
      "Section 164.308(a)(5)(ii)(D) asks a covered practice for procedures for creating, changing and safeguarding passwords. Keep one page that says who sets a first sign-in, when staff choose their own password, when it changes and the short list of people who may never be told it, including the owner.",
    author: AUTHOR,
    publishDate: PUB,
    dateModified: "2026-12-18",
    readMinutes: 6,
    sections: [
      h2("The first day of a new hire"),
      p(
        "A new front desk hire sits down at a computer and needs to sign in to the scheduling system. Someone says the password out loud, or writes it on a note, or sends it in a text. By lunch that password has traveled further than anyone planned."
      ),
      p(
        "This guide is for the owner or office manager of a primary care practice who wants a one-page note that settles how passwords begin, how they change and who is never told one. It is general office guidance, not legal advice, and the practice's adviser decides how the rule applies to a particular office."
      ),
      h2("What the rule says"),
      p(
        "The security awareness and training standard at 45 CFR 164.308(a)(5) asks for a training program for all members of the workforce, including management. One of its implementation specifications is password management, marked addressable, which reads as procedures for creating, changing and safeguarding passwords."
      ),
      p(
        "The text names no length, no change interval and no tool. Those choices belong to the practice and its adviser. The note below puts the choices on one page so every employee hears the same thing. Where staff sign in from is another choice worth writing down, and [a note on which networks staff may use to reach the records system](/guides/a-one-page-note-on-which-networks-staff-may-use-to-reach-the-records-system-and-which-they-may-not-at-a-primary-care-practice) covers it for the office."
      ),
      h2("The four parts of the note"),
      h3("Creating"),
      p(
        "A first password is temporary. The office manager or the adviser sets it up, and the new hire is asked to choose their own at first sign-in. The temporary one is never reused for another person."
      ),
      h3("Changing"),
      p(
        "Write when a password changes: at first sign-in, after any sign that someone else may have seen it, and when the adviser says the system requires it. The adviser, not this page, supplies the length and the interval."
      ),
      h3("Safeguarding"),
      ul(
        "A password is never written on a sticky note, a calendar or the underside of a keyboard.",
        "A password is never sent in an email or a text message.",
        "A password manager approved by the adviser may hold passwords for shared tools.",
        "A forgotten password is reset through the approved method, never read back to the person."
      ),
      h3("Who may never be told"),
      p(
        "List the people by job: other staff, the office manager, the owner, the vendor's support line and anyone who calls claiming to be from the software company. If a vendor needs access, the vendor gets its own account or a reset, not a coworker's password."
      ),
      h2("The page itself"),
      table(
        ["Question", "The office's answer"],
        ["Who sets the first sign-in?", "A job title and a backup."],
        ["When does the new hire choose their own?", "At first sign-in, before any work."],
        ["What changes a password?", "The reasons the practice agreed on with its adviser."],
        ["Where may passwords be kept?", "Only in the tool the adviser approved."],
        ["Who may never be told one?", "The list above, with job titles."],
        ["Who answers questions?", "One named person and one backup."]
      ),
      h2("Say it on day one and again later"),
      p(
        "Read the page aloud during the first day and ask the new hire to initial it. A password rule that is read once and never seen again fades fast. The reminder routine in [a security reminder note sent to all staff](/guides/a-one-page-security-reminder-note-the-privacy-official-sends-to-all-staff-with-the-date-and-who-received-it-at-a-primary-care-practice) is a good place to repeat it every few months. A new hire should also get a sign-in of their own on day one, since [a list of shared sign-ins and the date each is replaced](/guides/a-one-page-list-of-shared-sign-ins-at-a-primary-care-front-desk-and-the-date-each-one-is-replaced-with-one-sign-in-per-person) shows why a name used by several people cannot say who did what."
      ),
      p(
        "When someone leaves, their sign-ins end the same day. The steps in [removing a former employee's access to Google, website and email accounts](/guides/removing-a-former-employees-access-to-google-website-and-email-accounts-at-a-medical-practice) cover the accounts people forget."
      ),
      h2("If a password may have been seen"),
      ol(
        "Change it at once through the approved method.",
        "Tell the privacy official the same day, without repeating the old password.",
        "Write the date and the account name on the page, with no password."
      ),
      p(
        "A staff member who reports a seen password is doing exactly what the page asks. Thank them, change it and move on. The office also asks the adviser whether any other account used the same password, since people often reuse one without thinking about it."
      ),
    ],
    faqs: [
      {
        q: "Does the rule set a password length?",
        a: "No. Section 164.308(a)(5)(ii)(D) asks for procedures for creating, changing and safeguarding passwords. The length and interval are decisions for the practice and its adviser.",
      },
      {
        q: "Is the owner allowed to know a staff password?",
        a: "The page should say no. An owner or manager can reset a password but should never be told the one in use.",
      },
      {
        q: "Can the practice use a password manager?",
        a: "Many offices do. Have the adviser approve the tool, and write on the page which accounts it holds and who administers it.",
      },
      {
        q: "What if two staff share one computer sign-in?",
        a: "Ask the adviser to give each person their own account. A shared sign-in makes it impossible to tell who did what, so write down the plan to end it.",
      },
      {
        q: "Should real passwords appear on the page?",
        a: "Never. The page describes the routine only. A real password on paper defeats the whole purpose of the note.",
      },
    ],
    citations: [CFR_308],
    links: [
      g("removing-a-former-employees-access-to-google-website-and-email-accounts-at-a-medical-practice", "Removing A Former Employee's Access", "Accounts when someone leaves."),
      g("a-role-based-list-of-what-each-job-at-a-primary-care-front-desk-may-open-in-the-patient-record-so-access-stays-limited-to-what-the-job-needs", "A Role-Based Access List", "What each job may open."),
      g("a-one-page-privacy-training-log-for-new-front-desk-staff-at-a-primary-care-practice", "A Privacy Training Log For New Staff", "Day-one training record."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2642 log-in monitoring
  {
    slug: "a-one-page-record-of-who-watches-repeated-failed-sign-ins-on-the-records-system-and-what-they-do-at-a-counseling-practice",
    keyword: "record of who watches repeated failed sign-ins on the records system at a counseling practice",
    category: "Playbook",
    title: "One-Page Record For Watching Failed Sign-Ins",
    metaTitle: "Failed Sign-In Watch Record For A Practice",
    metaDescription:
      "One-page record of who watches repeated failed sign-ins on the records system and what they do next. Call (561) 291-2681.",
    answer:
      "Section 164.308(a)(5)(ii)(C) asks a covered practice for procedures for monitoring log-in attempts and reporting discrepancies. Keep one page that names who looks at sign-in attempts, how often, what counts as a repeated failure and who is told and what happens next when the person sees one.",
    author: AUTHOR,
    publishDate: PUB,
    dateModified: MOD,
    readMinutes: 6,
    sections: [
      h2("Someone keeps knocking on the door"),
      p(
        "Most failed sign-ins are a tired clerk who typed the wrong letter. A few are not. Ten attempts in two minutes on one account, or a staff name trying to sign in at three in the morning, deserves a person looking at it and a plan for what that person does."
      ),
      p(
        "This guide is for the owner or office manager of a counseling practice who wants one page that names the watcher and the next step. It is general office guidance, not legal advice, and the practice's adviser decides how the rule applies to a particular office."
      ),
      h2("What the rule says"),
      p(
        "Among the specifications under the security awareness and training standard, log-in monitoring in 45 CFR 164.308(a)(5)(ii)(C) reads as procedures for monitoring log-in attempts and reporting discrepancies. The rule marks it addressable."
      ),
      p(
        "This is different from reading the overall activity report, which looks at what people did after they signed in. Log-in monitoring looks at the attempts to get in and at whether anything looks wrong."
      ),
      h2("What a discrepancy might look like"),
      ul(
        "Many failed attempts on one account in a short time.",
        "A sign-in at an hour when that person does not work.",
        "A sign-in from a device or place the office does not recognize.",
        "A staff member who says they did not sign in when the system shows they did.",
        "A sign-in on an account that belongs to someone who has left."
      ),
      p(
        "The adviser can say what the records system actually reports and how to set a warning. The page does not need to know the technical detail. It needs to say who looks and what the next step is."
      ),
      h2("The record the office keeps"),
      table(
        ["Part", "What to write"],
        ["Who watches", "A job title and a backup."],
        ["Where they look", "The sign-in or security report in the records system."],
        ["How often", "The day or days each week, chosen with the adviser."],
        ["What counts", "The list of discrepancies the office agreed on."],
        ["First step", "Tell the privacy official and the adviser the same day."],
        ["Written down", "A dated line with what was seen and what was done."]
      ),
      h2("When the watcher sees one"),
      ol(
        "Write the date, the time and the account involved. Do not include client names.",
        "Tell the privacy official, who tells the adviser.",
        "Ask the adviser whether the account should be locked and how the staff member gets back in safely.",
        "Reset the password through the approved method and tell the staff member why.",
        "Write what happened and what was decided on the same line."
      ),
      h3("Keep it calm and blame-free"),
      p(
        "A staff member who mistyped is not in trouble. If people fear a lecture they stop mentioning odd sign-in screens, and the office loses its early warning."
      ),
      h2("How it fits with the other pages"),
      p(
        "The watcher's weekly look pairs with the review described in [a record that someone read the system access and activity reports](/guides/a-one-page-record-that-someone-read-the-system-access-and-activity-reports-on-a-set-date-at-a-primary-care-practice). One page covers who tried to get in, the other covers what they did once inside. If a sign-in turns out to be a real problem, the steps in [a one-page mitigation log](/guides/a-one-page-mitigation-log-for-a-misdirected-message-or-letter-at-a-counseling-practice-with-no-health-details) show how to write down what was done to limit harm."
      ),
      h2("Keeping the watcher's job small"),
      p(
        "A weekly look takes minutes when the office knows what normal looks like. Ask the adviser to point out the usual pattern for the office's own system, such as the normal opening hour and the normal number of mistyped passwords on a Monday. Write that normal on the page, so the watcher compares against something."
      ),
      ul(
        "Write the usual sign-in hours for the front desk, the billing desk and the clinicians.",
        "Write which accounts belong to people who are on leave this month.",
        "Write the phone number to call after hours if something looks odd."
      ),
    ],
    faqs: [
      {
        q: "Does the rule say how often to review sign-ins?",
        a: "No. Section 164.308(a)(5)(ii)(C) asks for procedures for monitoring log-in attempts and reporting discrepancies. The practice and its adviser choose how often to look.",
      },
      {
        q: "Who should be the watcher?",
        a: "A person who already reviews reports, often the privacy official or the office manager. Name a backup by job title so a vacation does not leave a gap.",
      },
      {
        q: "What if the system does not show sign-in attempts?",
        a: "Ask the vendor or adviser what it can report. Write the answer on the page, including a plan if the answer is that it cannot.",
      },
      {
        q: "Is a single failed sign-in a discrepancy?",
        a: "Usually not. The office decides what repeated means for its own system. Write the number the adviser suggests and review it each year.",
      },
      {
        q: "Should staff be told when the watcher looks?",
        a: "Yes. A short line in the staff handbook that sign-ins are watched helps people report odd screens early.",
      },
    ],
    citations: [CFR_308],
    links: [
      g("a-one-page-record-that-someone-read-the-system-access-and-activity-reports-on-a-set-date-at-a-primary-care-practice", "A Record That Someone Read The Activity Reports", "What people did once inside."),
      g("a-one-page-mitigation-log-for-a-misdirected-message-or-letter-at-a-counseling-practice-with-no-health-details", "One-Page Mitigation Log For A Misdirected Message", "Writing down what limited harm."),
      g("a-role-based-list-of-what-each-job-at-a-primary-care-front-desk-may-open-in-the-patient-record-so-access-stays-limited-to-what-the-job-needs", "A Role-Based Access List", "What each job may open."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2643 security reminder note
  {
    slug: "a-one-page-security-reminder-note-the-privacy-official-sends-to-all-staff-with-the-date-and-who-received-it-at-a-primary-care-practice",
    keyword: "security reminder note the privacy official sends to all staff at a primary care practice",
    category: "Playbook",
    title: "One-Page Security Reminder Note To Staff",
    metaTitle: "Security Reminder Note To Staff",
    metaDescription:
      "One-page security reminder note the privacy official sends to all staff, with the date and who got it, at a primary care practice. Call (561) 291-2681.",
    answer:
      "Section 164.308(a)(5)(ii)(A) lists security reminders, which it describes as periodic security updates, among the parts of a security awareness program. Keep one page: a short note with a single topic, the date it went out, who sent it and a signed line from each person who received it.",
    author: AUTHOR,
    publishDate: PUB,
    dateModified: "2026-12-18",
    readMinutes: 6,
    sections: [
      h2("Small and often beats long and rare"),
      p(
        "A yearly training day is useful, and by March people have forgotten most of it. A short note every month or two, about one thing, is easier to read and easier to act on. The rule has a line for exactly that."
      ),
      p(
        "This guide is for the owner or office manager of a primary care practice who wants one page the privacy official can send to all staff and keep a record of. It is general office guidance, not legal advice, and the practice's adviser decides how the rule applies to a particular office."
      ),
      h2("What the rule says"),
      p(
        "The security awareness and training standard at 45 CFR 164.308(a)(5) asks for a program for all members of the workforce, including management. The first implementation specification, 164.308(a)(5)(ii)(A), is security reminders. The text describes them as periodic security updates and marks them addressable."
      ),
      p(
        "Periodic is not defined. Monthly, every other month or each quarter are all choices the practice can make and write down. Keeping the office computers updated is one reminder worth putting on a calendar, and [a note on who keeps the office computers updated and how the office knows it was done](/guides/a-one-page-note-on-who-keeps-the-office-computers-updated-and-how-the-office-knows-it-was-done-at-a-primary-care-practice) gives that routine a named owner and a dated record."
      ),
      h2("The note itself"),
      p(
        "Use one page, one topic and plain words. Print it and also send it by the office's own email. Keep it short enough to read at the front desk in under a minute."
      ),
      ol(
        "A title that names the topic, such as locking the screen when leaving the desk.",
        "Two or three sentences saying what to do and why it matters.",
        "One example from an ordinary day at the office, with no client details.",
        "Who to tell if something looks wrong, with a name and a phone extension.",
        "The date and the sender's name at the bottom."
      ),
      h3("Topics worth a note"),
      ul(
        "Locking the screen when stepping away from the desk.",
        "Not reading passwords aloud or writing them down.",
        "Checking who is at the door before letting someone through.",
        "Pausing before opening an unexpected attachment or link.",
        "Putting printed papers in the locked drawer at closing.",
        "Telling the privacy official quickly when something goes wrong."
      ),
      h2("The record that goes with it"),
      table(
        ["Column", "What to write"],
        ["Date sent", "The day the note went out."],
        ["Topic", "The one-line title."],
        ["Sent by", "The privacy official or the delegate."],
        ["Who received it", "Each person's name and the date they read it."],
        ["Missed by", "Anyone absent, and the date they caught up."]
      ),
      p(
        "A signed line from each person takes seconds and gives the office proof the reminder reached everyone. For anyone on leave, add a line when they return so the gap is closed. The owner and office manager should receive the same reminders, and [a note of what management is trained on and when](/guides/a-one-page-note-listing-what-the-owner-and-office-manager-are-trained-on-and-when-at-a-primary-care-practice) records their own sessions."
      ),
      h2("How this differs from the yearly training"),
      p(
        "The yearly agenda covers the whole routine in one sitting, as described in [an annual privacy refresher agenda](/guides/an-annual-privacy-refresher-agenda-for-a-counseling-practice-front-desk-with-the-date-and-who-attended). The reminder note is the small thing between sessions. When a routine changes, a note can also carry the news, in the style of [a short re-training note after the office changes a privacy routine](/guides/a-short-re-training-note-after-the-office-changes-a-privacy-routine-with-the-date-and-who-was-told-at-a-primary-care-practice)."
      ),
      p(
        "Rotate through the topic list and write the next three topics at the bottom of the record page. Then nobody has to invent a subject on a busy Monday."
      ),
      h2("A year of topics on one page"),
      table(
        ["Month", "Reminder topic"],
        ["January", "Locking the screen when leaving the desk."],
        ["March", "Pausing before opening an unexpected attachment."],
        ["May", "Not saying names or reasons for a visit aloud."],
        ["July", "Visitors sign in and are walked back."],
        ["September", "Putting papers in the locked drawer at closing."],
        ["November", "Telling the privacy official when something goes wrong."]
      ),
      p(
        "Six notes a year is a gentle rhythm. If the office has a bad week, an extra note can follow the same page. Keep the sheet for the year so a new privacy official can see exactly what staff were told."
      ),
      h2("Make it easy to read at the desk"),
      p(
        "Keep the note to about a hundred words, in the same layout each time, so staff recognize it at a glance. Put the one action in the first sentence. If a note needs a long explanation, it is probably two notes. Read it aloud once before sending, because any sentence that trips the tongue will trip the reader. Offer a two-minute chat to anyone with a question, and write the common questions into the next note."
      ),
    ],
    faqs: [
      {
        q: "How often must reminders go out?",
        a: "The rule says periodic and gives no number. Choose a rhythm the office can keep, write it on the page and follow it.",
      },
      {
        q: "Is a reminder the same as training?",
        a: "No. Training teaches the routine. A reminder keeps it fresh. The rule lists both within its security awareness and training standard.",
      },
      {
        q: "Does an emailed note count?",
        a: "It can. Keep a record that each person received it, and add a signed or dated line so the office can show who saw it.",
      },
      {
        q: "Who writes the note?",
        a: "The privacy official or a named delegate. Writing it yourself keeps it short and plain, which is the point.",
      },
      {
        q: "What if a note names a real incident?",
        a: "Leave out names and client details. Describe the mistake in general words and focus on what to do next time.",
      },
    ],
    citations: [CFR_308],
    links: [
      g("an-annual-privacy-refresher-agenda-for-a-counseling-practice-front-desk-with-the-date-and-who-attended", "An Annual Privacy Refresher Agenda", "The yearly session."),
      g("a-short-re-training-note-after-the-office-changes-a-privacy-routine-with-the-date-and-who-was-told-at-a-primary-care-practice", "A Short Re-Training Note", "When a routine changes."),
      g("a-one-page-plain-words-job-description-for-the-privacy-official-at-a-primary-care-practice", "A Job Description For The Privacy Official", "Who sends the note."),
      LOC,
    ],
  },
];
