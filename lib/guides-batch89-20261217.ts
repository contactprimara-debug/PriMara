// -- Guides batch 89 - 2026-12-17 (page factory) --
// Guides for a primary care or counseling practice owner. Source text fetched and read on 2026-12-17
// from the Electronic Code of Federal Regulations (eCFR, 2026-12-01 version): 45 CFR 164.308(a)(2) and (a)(3)(ii)(A);
// 164.310(b) and (c); 164.312(c)(1)-(2).
// Plain practical guidance, no legal advice, no clinical claims, no outcome promises, no patient details, no prices.

import type { Guide, GuideSection } from "@/lib/guides";

const h2 = (text: string): GuideSection => ({ type: "h2", text });
const h3 = (text: string): GuideSection => ({ type: "h3", text });
const p = (text: string): GuideSection => ({ type: "p", text });
const ul = (...items: string[]): GuideSection => ({ type: "ul", items });
const ol = (...items: string[]): GuideSection => ({ type: "ol", items });
const table = (headers: [string, string], ...rows: [string, string][]): GuideSection => ({ type: "table", headers, rows });

const ecfr = (n: string, title: string) => ({
  publisher: "Electronic Code of Federal Regulations (eCFR)",
  label: `45 CFR ${n}, ${title}`,
  href: `https://www.ecfr.gov/current/title-45/section-${n}`,
});
const CFR_308 = ecfr("164.308", "Administrative safeguards");
const CFR_310 = ecfr("164.310", "Physical safeguards");
const CFR_312 = ecfr("164.312", "Technical safeguards");

const LOC = { href: "/locations/medical-seo-west-palm-beach", label: "Medical SEO In West Palm Beach", description: "How we help practices get found." };
const g = (slug: string, label: string, description: string) => ({ href: `/guides/${slug}`, label, description });

const AUTHOR = "Gio LaRoche" as const;
const PUB = "2026-12-17T21:00:00Z";
const MOD = "2026-12-17";

export const guidesPartForty52: Guide[] = [
  // ---------------------------------------------------------------- 2689 supervision of students, temps, volunteers
  {
    slug: "a-one-page-note-on-who-supervises-a-student-temp-or-volunteer-who-works-near-client-records-at-a-counseling-practice",
    keyword: "who supervises a student temp or volunteer who works near client records at a counseling practice",
    category: "Checklist",
    title: "One-Page Note On Who Supervises A Student, Temp Or Volunteer Near Client Records",
    metaTitle: "Who Supervises Students, Temps And Volunteers Near Records",
    metaDescription:
      "One-page note naming who supervises a student, temp or volunteer working near client records at a counseling practice. Call (561) 291-2681.",
    answer:
      "Section 164.308(a)(3)(ii)(A) asks a practice to have procedures for the authorization and supervision of people who work with electronic health information or in places where it might be seen. Keep one page naming, for each student, temp or volunteer, the person who supervises them and the dates.",
    author: AUTHOR,
    publishDate: PUB,
    dateModified: MOD,
    readMinutes: 6,
    sections: [
      h2("The person who is in the room but not on the payroll"),
      p(
        "A counseling practice often has people around the records who are not regular employees: a graduate student who observes the office routine, a temp covering the front desk for two weeks, a volunteer who stuffs envelopes and answers the door. They are friendly and helpful, and each of them can see a screen, a sign-in sheet or a folder on the counter without anyone having decided that they should."
      ),
      p(
        "This guide is for the owner or office manager who wants one page that says who is responsible for each of them. It is general office guidance, not legal advice, and the practice's adviser decides how the rule applies to a particular office. It does not cover clinical supervision of a student, which belongs to the practice's professional and licensing arrangements."
      ),
      h2("What the rule says"),
      p(
        "The workforce security standard at 45 CFR 164.308(a)(3) asks a practice to make sure the people who work for it have appropriate access to electronic protected health information. Its first implementation specification, marked addressable, reads as procedures for the authorization and/or supervision of workforce members who work with electronic protected health information or in locations where it might be accessed."
      ),
      p(
        "The last part of that sentence matters here. A volunteer who never opens the records system but sits at the front desk is still in a location where information might be accessed. The rule does not say how supervision must look, which is why a plain page of names works."
      ),
      h2("What the page holds"),
      table(
        ["Line on the page", "What to write"],
        ["Person and role", "Name, and whether student, temp or volunteer."],
        ["Where they work", "The room or desk, for example the front desk or the file room."],
        ["Supervisor", "The one staff member responsible, and a backup for days off."],
        ["What they may touch", "Only the tasks the supervisor assigned, in plain words."],
        ["What they may not touch", "The records system, the paper files, the phone messages."],
        ["Dates", "First day, last day and the date the supervisor signed."]
      ),
      p(
        "Leave client names off the page. It is a record about a staff arrangement and a location."
      ),
      h2("Choosing the supervisor"),
      p(
        "The supervisor should be someone who is in the building during the person's shifts and who knows the office routine, such as the practice manager or the lead front desk staff member. A supervisor who works the other side of town on Tuesdays cannot supervise a Tuesday volunteer."
      ),
      ul(
        "Name one supervisor per person, not a group.",
        "Name a backup for the days the supervisor is away.",
        "Tell the supervisor in writing that the role is on the page."
      ),
      h3("What the supervisor does on day one"),
      p(
        "Walk the person through the room, show where the screens and papers are, and say plainly which things are off limits. Ask the person to read the office's confidentiality statement and sign it if the practice has one, and write the date on the page. The same day, check that the person has no account in the records system unless the role needs one, in which case the approval steps in [a record of who approved each person's access to the records system and the date it changed](/guides/a-one-page-record-of-who-approved-each-persons-access-to-the-records-system-and-the-date-it-changed-at-a-primary-care-practice) apply."
      ),
      h2("Where this page fits"),
      p(
        "A patient-facing notice for a student who sits in on a visit is a different document, covered in [a notice page about medical students and trainee observers](/guides/medical-student-and-trainee-observer-notice-page-for-a-primary-care-practice). The page in this guide is the internal side, naming who watches the person and when."
      ),
      p(
        "Front desk privacy habits that a temp should learn in the first hour are set out in [a privacy training log for new front desk staff](/guides/a-one-page-privacy-training-log-for-new-front-desk-staff-at-a-primary-care-practice), and the end-of-day routine they will be asked to follow is in [a closing time walk-through checklist for a front desk](/guides/a-closing-time-walk-through-checklist-for-a-primary-care-front-desk-so-screens-papers-and-fax-trays-are-safeguarded-each-evening)."
      ),
      h2("Close the page on the last day"),
      p(
        "On the person's last day the supervisor writes the date, collects any key or badge, and confirms no account was left open. A key left in a volunteer's coat pocket is the usual way an arrangement outlives its page, so check it against [a record of who holds keys, door codes and badges](/guides/a-one-page-record-of-who-holds-keys-door-codes-and-badges-at-a-counseling-practice-so-physical-safeguards-stay-current)."
      ),
    ],
    faqs: [
      {
        q: "Is supervision of a volunteer required by the rule?",
        a: "The authorization and supervision specification at 164.308(a)(3)(ii)(A) is addressable, which means the practice either implements it, implements an equivalent measure, or documents why not. A one-page note is the simplest way to implement it.",
      },
      {
        q: "Does this cover clinical supervision of a student?",
        a: "No. This page is about who watches a person near the records and the front desk. Clinical supervision follows the practice's professional and licensing arrangements, which the practice's adviser can describe.",
      },
      {
        q: "What if the temp comes through an agency?",
        a: "Write the person on the page anyway, with the agency name in the role line. The supervisor on your side is still the person who walks them through the room and the limits.",
      },
      {
        q: "Should the page name what the person may not touch?",
        a: "Yes. A short list of off-limits items, such as the records system and the paper files, is the part a supervisor will actually reread on a busy morning.",
      },
      {
        q: "How long should the page be kept?",
        a: "Keep it with the other security paperwork for as long as the practice keeps those records. The practice's adviser can say how long that is for the office.",
      },
    ],
    citations: [CFR_308],
    links: [
      g("medical-student-and-trainee-observer-notice-page-for-a-primary-care-practice", "Notice Page For Student Observers", "The patient-facing side."),
      g("a-one-page-privacy-training-log-for-new-front-desk-staff-at-a-primary-care-practice", "A Privacy Training Log For New Staff", "Day-one training record."),
      g("a-one-page-record-of-who-holds-keys-door-codes-and-badges-at-a-counseling-practice-so-physical-safeguards-stay-current", "Record Of Keys, Codes And Badges", "Who holds what."),
      LOC,
    ],
  },
  // ---------------------------------------------------------------- 2690 security official
  {
    slug: "a-one-page-note-naming-the-person-responsible-for-office-security-a-backup-and-how-staff-reach-them-at-a-primary-care-practice",
    keyword: "person responsible for office security and backup at a primary care practice",
    category: "Checklist",
    title: "One-Page Note Naming The Person Responsible For Office Security",
    metaTitle: "Name The Person Responsible For Office Security",
    metaDescription:
      "One-page note naming the person responsible for office security, a backup and how staff reach them at a primary care practice. Call (561) 291-2681.",
    answer:
      "Section 164.308(a)(2) says a practice must identify the security official responsible for developing and implementing its security policies and procedures. Keep one page naming that person, a backup, how staff reach each of them, and the date the page was last confirmed.",
    author: AUTHOR,
    publishDate: PUB,
    dateModified: MOD,
    readMinutes: 6,
    sections: [
      h2("When a screen freezes, who does the office call"),
      p(
        "A front desk computer shows an odd message, a staff member thinks she typed her password into a fake page, or a laptop is missing from the back office. Each of these needs one named person to call, quickly, and in many small practices nobody has been told who that is. The owner assumes the office manager has it, the office manager assumes the outside IT company does, and the IT company assumes it only answers when the server is down."
      ),
      p(
        "This guide is for the owner of a primary care practice who wants one page that names the person responsible and shows how staff reach them. It is general office guidance, not legal advice, and the practice's adviser decides how the rule applies to a particular office."
      ),
      h2("What the rule says"),
      p(
        "The assigned security responsibility standard at 45 CFR 164.308(a)(2) reads, in short, that a practice must identify the security official who is responsible for the development and implementation of the policies and procedures the security rule requires. It names a role and does not set qualifications, a title or a minimum number of hours."
      ),
      p(
        "In a small office the security official is often the owner or the practice manager, and the outside IT company is a helper that person can call. The rule asks for someone inside the practice who answers for the work, even when others carry it out."
      ),
      h2("How this differs from the privacy official"),
      p(
        "The privacy official handles the notice of privacy practices, complaints and requests from patients, and a guide to [naming the privacy official and the complaint contact person](/guides/a-one-page-record-naming-the-privacy-official-and-the-complaint-contact-person-with-dates-and-a-backup-at-a-primary-care-practice) covers that page. The security official looks after the computers, accounts, devices and locks that keep records safe. One person can hold both jobs, but the two pages should each say so."
      ),
      h2("What the page holds"),
      table(
        ["Line on the page", "What to write"],
        ["Security official", "Name and job title."],
        ["Backup", "A second named person for days off and vacations."],
        ["How to reach them", "Office extension, mobile number staff may call, and a hours note."],
        ["Outside helper", "The IT company's name and the number the official uses to reach it."],
        ["What to report", "Lost device, odd message, wrong person given access, a door left unlocked."],
        ["Last confirmed", "The date the owner read the page and signed it."]
      ),
      p(
        "Put no passwords, account numbers or client names on the page. It is a contact sheet, and it may sit on a wall."
      ),
      h3("Where to post it"),
      ul(
        "Inside the staff room or by the time clock, where everyone passes.",
        "In the new staff packet, beside the privacy official page.",
        "As the first page of the office's security folder."
      ),
      h2("Keep it current"),
      p(
        "Staff change, phone numbers change and a backup goes on leave. Add a line to the quarterly office meeting agenda: is the page still right? A yearly look back, such as the one described in [a yearly look-back on what changed in the office systems](/guides/a-one-page-yearly-look-back-that-records-what-changed-in-the-office-systems-and-whether-the-security-routines-still-fit-at-a-counseling-practice), is also a natural moment to confirm the names."
      ),
      p(
        "When the security official leaves, the page changes the same day. A reminder note that goes to all staff, like the one in [a one-page security reminder note](/guides/a-one-page-security-reminder-note-the-privacy-official-sends-to-all-staff-with-the-date-and-who-received-it-at-a-primary-care-practice), is a good place to announce the new name."
      ),
      h2("Tell staff what reporting looks like"),
      p(
        "A page only helps if people use it. In the next staff meeting, read the what-to-report line aloud and ask people to call, not email, when a device is lost, because a lost laptop cannot wait for someone to check their inbox. A short note on what to do after a suspicious link is opened is in [what staff do when a suspicious attachment or link is opened by mistake](/guides/a-one-page-note-naming-what-staff-do-when-a-suspicious-attachment-or-link-is-opened-by-mistake-at-a-counseling-practice)."
      ),
    ],
    faqs: [
      {
        q: "Does a small office really need a named security official?",
        a: "Section 164.308(a)(2) is a standard, not an addressable item, and it asks the practice to identify one person. In a small office that is usually the owner or office manager.",
      },
      {
        q: "Can the outside IT company be the security official?",
        a: "The rule asks for a security official responsible for the practice's policies and procedures. Many offices name a staff member for that and use the IT company as a helper, and the practice's adviser can say what fits a given office.",
      },
      {
        q: "Can one person be both privacy official and security official?",
        a: "Yes, in a small office one person often holds both. Keep two short pages anyway, so each job is easy to find and easy to hand over.",
      },
      {
        q: "What belongs on the page besides names?",
        a: "How staff reach each person, the backup, the outside helper's contact and a short list of what to report. Leave off passwords and client information.",
      },
      {
        q: "How often should the page be checked?",
        a: "At least once a year and whenever a named person changes. Putting it on the quarterly meeting agenda keeps it from going stale.",
      },
    ],
    citations: [CFR_308],
    links: [
      g("a-one-page-record-naming-the-privacy-official-and-the-complaint-contact-person-with-dates-and-a-backup-at-a-primary-care-practice", "Naming The Privacy Official", "The patient-facing side."),
      g("a-one-page-plain-words-job-description-for-the-privacy-official-at-a-primary-care-practice", "A Plain-Words Privacy Official Job Description", "What the role covers."),
      g("a-one-page-security-reminder-note-the-privacy-official-sends-to-all-staff-with-the-date-and-who-received-it-at-a-primary-care-practice", "A Security Reminder Note To Staff", "Announce the new name."),
      LOC,
    ],
  },
  // ---------------------------------------------------------------- 2695 workstation use
  {
    slug: "a-one-page-note-naming-what-each-front-desk-computer-may-be-used-for-and-what-it-may-not-at-a-primary-care-practice",
    keyword: "what a front desk computer may be used for at a primary care practice",
    category: "Checklist",
    title: "One-Page Note On What Each Front Desk Computer May Be Used For",
    metaTitle: "What A Front Desk Computer May Be Used For",
    metaDescription:
      "One-page note naming what each front desk computer may be used for and what it may not at a primary care practice. Call (561) 291-2681.",
    answer:
      "Section 164.310(b) asks a practice to specify the proper functions performed on a workstation, the manner in which they are performed and the physical surroundings of workstations that can reach electronic health information. Keep one page per kind of computer listing what it is for and what it is not for.",
    author: AUTHOR,
    publishDate: PUB,
    dateModified: "2026-12-18",
    readMinutes: 6,
    sections: [
      h2("One computer, five jobs, no list"),
      p(
        "The computer at the check-in counter takes appointments, prints a visit summary, opens the insurance portal, and then, at 12:40 on a slow day, plays a video while a staff member eats lunch. Nobody ever decided that it should do all of that. A one-page note decides it, in words a new hire can read in two minutes."
      ),
      p(
        "This guide is for the owner or office manager of a primary care practice. It is general office guidance, not legal advice, and the practice's adviser decides how the rule applies to a particular office."
      ),
      h2("What the rule says"),
      p(
        "The workstation use standard at 45 CFR 164.310(b) asks a practice to implement policies and procedures that specify the proper functions to be performed, the manner in which those functions are to be performed, and the physical attributes of the surroundings of a specific workstation or class of workstation that can access electronic protected health information."
      ),
      p(
        "That sentence has three parts, and the page below follows them. What the computer is for, how those tasks are done, and what the area around it should look like. The word class means the page can cover all front desk computers at once if they are set up alike."
      ),
      h2("Part one: what it is for"),
      p(
        "List the handful of jobs the computer is there to do. For a front desk that is usually checking patients in, scheduling, taking payments, looking up insurance details and sending messages through the practice's own system."
      ),
      ul(
        "Check in and schedule through the practice's records system.",
        "Look up insurance eligibility through the portals the practice has approved.",
        "Send and receive messages through the practice's own email or portal.",
        "Print only to the printer behind the counter."
      ),
      h2("Part two: what it is not for"),
      p(
        "The not-for list is the part staff will actually quote. Keep it short, specific and free of blame."
      ),
      ul(
        "Personal email, social media and streaming video.",
        "Installing programs or browser add-ons without the security official's say-so.",
        "Plugging in a personal phone, flash drive or charger that has not been approved.",
        "Saving files to the desktop instead of the records system."
      ),
      h3("How staff do the allowed jobs"),
      p(
        "Add two lines on manner. Sign in with your own account, not a shared one, and lock the screen when you step away, as set out in [a front desk monitor position and screen lock routine](/guides/a-front-desk-monitor-position-and-screen-lock-routine-so-a-patient-at-the-counter-cannot-read-the-schedule-at-a-primary-care-practice). If a task needs something the page does not allow, ask the security official first. A computer's allowed jobs also include who may add programs to it, which the office can settle with [a one-page note on who may install or change software and how each change is written down](/guides/a-one-page-note-on-who-may-install-or-change-software-on-the-office-computers-and-how-a-change-is-written-down-at-a-counseling-practice)."
      ),
      h2("Part three: the surroundings"),
      table(
        ["Surrounding", "What to note"],
        ["Screen direction", "Faces staff, not the counter or waiting room."],
        ["Printer", "Behind the counter, emptied at close."],
        ["Phone and notes", "No sticky notes with passwords or client names."],
        ["Walk-up space", "A line or marker where patients wait."]
      ),
      p(
        "Where each computer sits and what keeps others away from it is a separate record, which the practice can keep beside this one."
      ),
      h2("Use the page, not just file it"),
      p(
        "Read the page aloud at the next staff meeting and give a copy to every new hire along with the privacy basics in [a privacy training log for new front desk staff](/guides/a-one-page-privacy-training-log-for-new-front-desk-staff-at-a-primary-care-practice). The person to ask when something is not listed is named in [a note naming the person responsible for office security](/guides/a-one-page-note-naming-the-person-responsible-for-office-security-a-backup-and-how-staff-reach-them-at-a-primary-care-practice), and the end-of-day shut-down steps are in [a closing time walk-through checklist](/guides/a-closing-time-walk-through-checklist-for-a-primary-care-front-desk-so-screens-papers-and-fax-trays-are-safeguarded-each-evening)."
      ),
    ],
    faqs: [
      {
        q: "Does the rule say what a computer may not be used for?",
        a: "Section 164.310(b) asks for the proper functions, the manner in which they are performed and the physical surroundings. A not-for list is how many offices make the proper functions clear.",
      },
      {
        q: "Does the page have to be written for each computer?",
        a: "Not necessarily. The rule refers to a specific workstation or a class of workstation, so one page can cover every front desk computer set up the same way.",
      },
      {
        q: "Is personal web browsing always banned?",
        a: "That is the office's decision. The page records whatever the office decides, and the practice's adviser can say what is sensible for the equipment and the records it can reach.",
      },
      {
        q: "Who approves a new program or device?",
        a: "Name one person, usually the security official, and write the name on the page so staff know who to ask.",
      },
      {
        q: "How long should the page be?",
        a: "One page. If it runs longer, staff will not read it, and the three parts of the rule are covered in a few lines each.",
      },
    ],
    citations: [CFR_310],
    links: [
      g("a-front-desk-monitor-position-and-screen-lock-routine-so-a-patient-at-the-counter-cannot-read-the-schedule-at-a-primary-care-practice", "Monitor Position And Screen Lock Routine", "Screens and locks."),
      g("a-one-page-privacy-training-log-for-new-front-desk-staff-at-a-primary-care-practice", "A Privacy Training Log For New Staff", "Day-one training record."),
      g("a-closing-time-walk-through-checklist-for-a-primary-care-front-desk-so-screens-papers-and-fax-trays-are-safeguarded-each-evening", "Closing Time Walk-Through Checklist", "End-of-day steps."),
      LOC,
    ],
  },
  // ---------------------------------------------------------------- 2697 integrity
  {
    slug: "a-one-page-note-on-how-the-office-notices-and-fixes-an-entry-in-the-record-that-was-changed-by-mistake-at-a-primary-care-practice",
    keyword: "how an office notices and fixes a record entry changed by mistake at a primary care practice",
    category: "Checklist",
    title: "One-Page Note On Noticing And Fixing A Record Entry Changed By Mistake",
    metaTitle: "Noticing And Fixing A Record Entry Changed By Mistake",
    metaDescription:
      "One-page note on how the office notices and fixes an entry in the record that was changed by mistake at a primary care practice. Call (561) 291-2681.",
    answer:
      "Section 164.312(c)(1) asks a practice to protect electronic health information from improper alteration or destruction. Keep one page that says who checks for wrong or missing entries, how a change is traced to a user and date, and who fixes it. The page names people and steps, not clinical details.",
    author: AUTHOR,
    publishDate: PUB,
    dateModified: "2026-12-18",
    readMinutes: 6,
    sections: [
      h2("The entry that is not what it was yesterday"),
      p(
        "A front desk staff member notices that a phone number on a file looks different, or that a visit has vanished from the schedule. Maybe it was a typing slip, maybe a double click, maybe a setting that changed. Without a routine, the person shrugs, retypes the number and moves on, and nobody learns why it happened. With a one-page note, the same minute produces a small record and a name."
      ),
      p(
        "This guide is for the owner or office manager of a primary care practice. It covers changes to office record entries such as contact details, appointment times and account notes, and says nothing about clinical content. It is general office guidance, not legal advice, and the practice's adviser decides how the rule applies to a particular office."
      ),
      h2("What the rule says"),
      p(
        "The integrity standard at 45 CFR 164.312(c)(1) asks a practice to implement policies and procedures to protect electronic protected health information from improper alteration or destruction. Under it, the specification at (c)(2), marked addressable, asks for electronic mechanisms to corroborate that the information has not been altered or destroyed in an unauthorized manner."
      ),
      p(
        "A practice's records software usually supplies the mechanism, such as a change history that shows who edited an entry and when. The practice's job is to know that the history exists, to look at it, and to have someone responsible for acting when an entry looks wrong."
      ),
      h2("Four questions the page answers"),
      ol(
        "Who looks? Name the person who checks the change history and how often, for example the practice manager each Friday.",
        "What counts as a wrong change? A different phone number, a missing appointment, an edit by someone whose job does not include it.",
        "Who fixes it? One named person restores the entry from the history or the backup and writes down what was done.",
        "Who is told? The security official hears about every case, even a harmless one."
      ),
      h3("Ask the vendor three plain questions"),
      p(
        "Call or email the software company and ask whether the system keeps a change history, how far back it goes and who in the practice can see it. Write the answers on the page. If the answer to the first question is no, tell the security official so a different safeguard can be chosen, and ask the practice's adviser what suits the office."
      ),
      h2("What to write when it happens"),
      table(
        ["Line on the page", "What to write"],
        ["Date noticed", "The day and who noticed."],
        ["What looked wrong", "The kind of entry, not the person's details."],
        ["What the history showed", "Which user changed it and when, or that it showed nothing."],
        ["Fix", "What was restored and by whom."],
        ["Cause, if known", "Slip, setting, shared sign-in or other."]
      ),
      p(
        "Never copy the client's details onto the page. Write the kind of entry and the date."
      ),
      h2("How this connects to the rest of the office"),
      p(
        "A client who asks for an entry to be changed is making a request, handled through [a one-page request form for amending an entry in a client record](/guides/a-one-page-request-form-for-amending-an-entry-in-a-client-record-at-a-counseling-practice-written-in-plain-words). The page in this guide is different, because it covers a change nobody asked for."
      ),
      p(
        "Shared sign-ins make a change history useless, because the history shows one name for three people, so each person signs in with their own account as described in [a note on confirming the person signing in to a shared system is who they claim to be](/guides/a-one-page-note-on-how-the-office-confirms-the-person-signing-in-to-a-shared-system-is-who-they-claim-to-be-at-a-primary-care-practice). If the problem turns out to be lost data and not a wrong entry, [a check that a backup copy of the records can be opened](/guides/a-one-page-record-of-the-date-the-office-checked-that-a-backup-copy-of-the-records-can-be-opened-at-a-primary-care-practice) shows the office whether it can restore. The integrity goal behind this note is one of three words front desk staff hear in training, each explained in [a plain-words meaning of confidentiality, integrity and availability](/guides/a-plain-words-meaning-of-confidentiality-integrity-and-availability-for-front-desk-staff-at-a-counseling-practice)."
      ),
    ],
    faqs: [
      {
        q: "Is a change history required by the rule?",
        a: "The rule asks for policies and procedures to protect against improper alteration, and an addressable specification for electronic mechanisms that corroborate information has not been altered. A change history is a common way to do that, and the practice's adviser can say what fits the office.",
      },
      {
        q: "Does this page cover clinical notes?",
        a: "No. It covers the office's own record entries, such as contact details and appointment times. Clinical content is outside this guide.",
      },
      {
        q: "What if the software has no change history?",
        a: "Tell the security official, write the vendor's answer on the page, and ask the practice's adviser what other safeguard suits the office.",
      },
      {
        q: "How often should someone look?",
        a: "Name a routine the office will actually keep, such as a weekly look by the practice manager, and write it on the page.",
      },
      {
        q: "Should the page record who made the mistake?",
        a: "It records which user account made the change and the cause, so the office can fix the routine. It is a tool for correcting the process.",
      },
    ],
    citations: [CFR_312],
    links: [
      g("a-one-page-request-form-for-amending-an-entry-in-a-client-record-at-a-counseling-practice-written-in-plain-words", "Request Form For Amending An Entry", "A client's request."),
      g("a-one-page-record-of-the-date-the-office-checked-that-a-backup-copy-of-the-records-can-be-opened-at-a-primary-care-practice", "Record Of A Backup Check", "Can the copy be opened."),
      g("a-one-page-note-on-how-the-office-confirms-the-person-signing-in-to-a-shared-system-is-who-they-claim-to-be-at-a-primary-care-practice", "Confirming Who Is Signing In", "One account per person."),
      LOC,
    ],
  },
  // ---------------------------------------------------------------- 2696 workstation security
  {
    slug: "a-one-page-record-of-where-each-office-computer-sits-who-may-use-it-and-what-keeps-others-away-at-a-counseling-practice",
    keyword: "record of where each office computer sits and who may use it at a counseling practice",
    category: "Checklist",
    title: "One-Page Record Of Where Each Office Computer Sits And Who May Use It",
    metaTitle: "Record Of Where Each Office Computer Sits",
    metaDescription:
      "One-page record of where each office computer sits, who may use it and what keeps others away at a counseling practice. Call (561) 291-2681.",
    answer:
      "Section 164.310(c) asks a practice to put physical safeguards on every workstation that reaches electronic health information, so only authorized users can get to it. Keep one table listing each computer, its room, the people allowed to use it and the physical barrier in place, and walk the building twice a year to check it.",
    author: AUTHOR,
    publishDate: PUB,
    dateModified: MOD,
    readMinutes: 6,
    sections: [
      h2("Count the computers before counting the safeguards"),
      p(
        "Ask a counseling practice how many computers touch client records and the first answer is usually wrong. There are the therapists' desktops in each session room, the front desk machine, the laptop that goes home on Thursdays, the tablet used at intake and the old computer in the supply closet that still has a sign-in. Each one is a door to the records, and a door that nobody counted is a door that nobody locked."
      ),
      p(
        "This guide is for the owner or office manager of a counseling practice. It is general office guidance, not legal advice, and the practice's adviser decides how the rule applies to a particular office."
      ),
      h2("What the rule says"),
      p(
        "The workstation security standard at 45 CFR 164.310(c) reads, in short, that a practice must implement physical safeguards for all workstations that access electronic protected health information, to restrict access to authorized users. The word all is the reason for the count. The rule does not list safeguards, so a table that matches each computer to its barrier is a plain way to show the practice looked at every one."
      ),
      h2("The table"),
      table(
        ["Column", "What to write"],
        ["Computer", "A plain label, such as Room 2 desktop or front desk laptop."],
        ["Where it sits", "The room, and which way the screen faces."],
        ["Who may use it", "Names or job titles, not whoever happens to walk by."],
        ["What keeps others away", "A closed door, a cable lock, a privacy filter, a locked cabinet or an automatic screen lock."],
        ["Last checked", "The date someone looked at it in person."]
      ),
      p(
        "Leave client names and passwords off the table. It is a record of equipment and rooms."
      ),
      h2("Barriers worth asking about"),
      ul(
        "A session room that locks when the therapist steps out, with the screen angled away from the doorway.",
        "A cable lock or locked cabinet for a laptop that stays in the office overnight.",
        "A privacy filter on any screen a visitor could see from the waiting area.",
        "A short automatic lock time on every machine, set by the person who manages the computers."
      ),
      h3("The ones people forget"),
      p(
        "Cleaners and maintenance staff come when nobody is there, so write down which rooms they enter and whether the computers in those rooms are signed out. A laptop taken home belongs on the table too, with a note on where it is kept overnight."
      ),
      h2("Walk the building twice a year"),
      p(
        "Take the table, a pen and ten minutes. Stand in each room and compare it to the line. Did a computer move? Is there a new one? Does the screen still face away from the door? Write the date on each line you check and fix what you find, or add it to [a list of the risks the office found, who fixes each and the date](/guides/a-one-page-list-of-the-risks-the-office-found-who-fixes-each-and-the-date-it-was-fixed-at-a-counseling-practice)."
      ),
      p(
        "What each computer may be used for is a different question, set out in [a note naming what each front desk computer may be used for](/guides/a-one-page-note-naming-what-each-front-desk-computer-may-be-used-for-and-what-it-may-not-at-a-primary-care-practice). The two pages sit well side by side, one about tasks and one about places."
      ),
      h2("When a computer leaves the building"),
      p(
        "A machine that is sold, donated or sent for repair carries stored information with it, so follow [a log for retiring or selling an old office computer, phone or copier](/guides/a-one-page-log-for-retiring-or-selling-an-old-office-computer-phone-or-copier-so-stored-client-information-is-removed-first-at-a-primary-care-practice) and take it off the table the same day. Doors and locks that protect these rooms are tracked in [a record of who holds keys, door codes and badges](/guides/a-one-page-record-of-who-holds-keys-door-codes-and-badges-at-a-counseling-practice-so-physical-safeguards-stay-current)."
      ),
    ],
    faqs: [
      {
        q: "Does the rule require a record like this?",
        a: "The rule at 164.310(c) requires physical safeguards for all workstations that access electronic protected health information. It does not require a table, but a table is an easy way to show every computer was considered.",
      },
      {
        q: "Does a laptop count as a workstation?",
        a: "The practice's adviser can confirm how the rule treats portable devices for the office. Listing every laptop and tablet on the table, with where it is kept, is the safe habit either way.",
      },
      {
        q: "How is this different from a screen lock routine?",
        a: "A screen lock routine is a habit staff follow at one desk. This table is the building-wide record of where each computer is and what physically keeps others away from it.",
      },
      {
        q: "What if a session room has no door lock?",
        a: "Write that on the line and name another barrier, such as a screen that faces away from the doorway, an automatic lock and a rule that the room is closed when empty. Add the gap to the office's risk list.",
      },
      {
        q: "Who keeps the table?",
        a: "The security official or office manager, with a second person checking it twice a year so it does not rely on one memory.",
      },
    ],
    citations: [CFR_310],
    links: [
      g("a-one-page-list-of-the-risks-the-office-found-who-fixes-each-and-the-date-it-was-fixed-at-a-counseling-practice", "List Of Risks The Office Found", "Who fixes each."),
      g("a-one-page-record-of-who-holds-keys-door-codes-and-badges-at-a-counseling-practice-so-physical-safeguards-stay-current", "Record Of Keys, Codes And Badges", "Who holds what."),
      g("a-one-page-log-for-retiring-or-selling-an-old-office-computer-phone-or-copier-so-stored-client-information-is-removed-first-at-a-primary-care-practice", "Log For Retiring An Old Computer", "Remove stored information first."),
      LOC,
    ],
  },
  // ---------------------------------------------------------------- 2626 leaving-day checklist
  {
    slug: "a-one-page-checklist-for-the-day-a-staff-member-leaves-that-ends-their-access-to-systems-accounts-and-the-building-at-a-primary-care-practice",
    keyword: "checklist for the day a staff member leaves that ends access to systems and the building at a primary care practice",
    category: "Checklist",
    title: "One-Page Checklist For The Day A Staff Member Leaves",
    metaTitle: "Checklist For The Day A Staff Member Leaves",
    metaDescription:
      "One-page checklist for the day a staff member leaves that ends access to systems, accounts and the building at a primary care practice. Call (561) 291-2681.",
    answer:
      "Section 164.308(a)(3)(ii)(C) asks a practice to have procedures for ending access to electronic health information when a staff member's employment or other arrangement ends. Keep one page sorted by time: what happens before the conversation, during it, at the door and in the first week, with two signatures.",
    author: AUTHOR,
    publishDate: PUB,
    dateModified: MOD,
    readMinutes: 6,
    sections: [
      h2("A last day has an order"),
      p(
        "Most offices remember the key and forget the rest. The records system sign-in stays alive, the voicemail box still takes messages, a work phone sits in a drawer at home and a laptop is returned two weeks later. A leaving-day page sorted by time stops that, because the person running the day can see what comes next and who signs when it is done."
      ),
      p(
        "This guide is for the owner or practice manager of a primary care practice. It is general office guidance, not legal advice, and the practice's adviser decides how the rule applies to a particular office. It covers the whole building and the records system. The website, Google and email accounts have their own list in [removing a former employee's access to Google, website and email accounts](/guides/removing-a-former-employees-access-to-google-website-and-email-accounts-at-a-medical-practice)."
      ),
      h2("What the rule says"),
      p(
        "The workforce security standard at 45 CFR 164.308(a)(3) includes termination procedures, marked addressable. They read as procedures for terminating access to electronic protected health information when the employment of, or other arrangement with, a workforce member ends, or as required by determinations made under the clearance specification."
      ),
      p(
        "The words other arrangement cover students, temps, contractors and volunteers, so the same page works for them. The rule does not set a deadline in hours or days, so the office writes its own, and the safest one is the end of the last shift."
      ),
      h2("Before the conversation"),
      ol(
        "Check who is leaving and the last day, and tell the person who will run the page.",
        "List every system the person uses, from the role list and the access record.",
        "Decide the order. If the departure is unfriendly, access comes off during the conversation, not after."
      ),
      h2("During the last shift"),
      table(
        ["Item", "What to do"],
        ["Records system", "Turn off the account or set the end date. Do not delete it, so the change history stays."],
        ["Phone and voicemail", "Forward the line, reset the voicemail code and change the greeting if it names the person."],
        ["Shared sign-ins", "Change any password the person knew, and note the date."],
        ["Devices", "Collect laptop, work phone, tablet and any storage drive, and write down what came back."],
        ["Keys, codes and badges", "Collect keys and badges and change any door code the person knew."]
      ),
      h3("At the door"),
      p(
        "Ask the person to confirm nothing office-related is left on a personal phone or at home, such as a photo of a schedule or a printed list. Thank them, and have a second staff member watch the handover so one person is not alone with the checklist."
      ),
      h2("In the first week"),
      ul(
        "Check the records system change history for any sign-in after the last day.",
        "Confirm the forwarded phone line is working and a named person reads the messages.",
        "Update the role list, the contact sheet and the security official's page.",
        "File the checklist with the other security papers."
      ),
      h2("Two signatures"),
      p(
        "The person who ran the checklist signs and dates it, and a second person reads it and signs. In a two-person office the second reader can be the owner. The keys part of the page should match [a record of who holds keys, door codes and badges](/guides/a-one-page-record-of-who-holds-keys-door-codes-and-badges-at-a-counseling-practice-so-physical-safeguards-stay-current), and the access part should match [a record of who approved each person's access](/guides/a-one-page-record-of-who-approved-each-persons-access-to-the-records-system-and-the-date-it-changed-at-a-primary-care-practice)."
      ),
      p(
        "The same person's first day is covered in [a check made before a new hire is given access](/guides/a-one-page-check-made-before-a-new-hire-is-given-access-to-the-records-system-and-who-signs-it-at-a-primary-care-practice), so the office can show who had access from the start date to the end date."
      ),
    ],
    faqs: [
      {
        q: "Is a leaving-day checklist required?",
        a: "The termination procedures specification at 164.308(a)(3)(ii)(C) is addressable, which means the practice implements it, implements an equivalent, or documents why not. A one-page checklist is the simplest way to implement it.",
      },
      {
        q: "Should the person's records system account be deleted?",
        a: "Usually it is turned off or given an end date so the change history stays. The practice's adviser and the software company can say what is right for the system in use.",
      },
      {
        q: "Does the page work for a student, temp or volunteer?",
        a: "Yes. The rule refers to employment or another arrangement ending, so use the same page for anyone who had access or worked near the records.",
      },
      {
        q: "What if the person leaves with no notice?",
        a: "Run the same page the day the office learns of it, starting with the records system and the keys, and write the real dates on it.",
      },
      {
        q: "Who should sign the page?",
        a: "The person who ran it and a second reader, such as the owner or practice manager. Two signatures show someone checked.",
      },
    ],
    citations: [CFR_308],
    links: [
      g("removing-a-former-employees-access-to-google-website-and-email-accounts-at-a-medical-practice", "Removing A Former Employee's Access", "Website, Google and email."),
      g("a-one-page-record-of-who-approved-each-persons-access-to-the-records-system-and-the-date-it-changed-at-a-primary-care-practice", "Record Of Who Approved Each Person's Access", "The access history."),
      g("a-one-page-record-of-who-holds-keys-door-codes-and-badges-at-a-counseling-practice-so-physical-safeguards-stay-current", "Record Of Keys, Codes And Badges", "Who holds what."),
      LOC,
    ],
  },
];
