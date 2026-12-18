// -- Guides batch 85 - 2026-12-15 PM (page factory) --
// Five guides for a primary care or counseling practice owner. Sources fetched and read on 2026-12-15:
// Cornell LII 45 CFR 164.310(d); 164.308(a)(1)(ii)(A), (D); 164.308(a)(7); 164.312(b); 164.530(h).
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
const CFR_312 = cfr("164.312", "Technical safeguards");
const CFR_530 = cfr("164.530", "Administrative requirements");

const LOC = { href: "/locations/medical-seo-west-palm-beach", label: "Medical SEO In West Palm Beach", description: "How we help practices get found." };
const g = (slug: string, label: string, description: string) => ({ href: `/guides/${slug}`, label, description });

const AUTHOR = "Gio LaRoche" as const;
const PUB = "2026-12-15T21:00:00Z";
const MOD = "2026-12-15";

export const guidesPartForty48: Guide[] = [
  // ---------------------------------------------------------------- 2625 retiring a computer, phone or copier
  {
    slug: "a-one-page-log-for-retiring-or-selling-an-old-office-computer-phone-or-copier-so-stored-client-information-is-removed-first-at-a-primary-care-practice",
    keyword: "log for retiring an old office computer phone or copier at a primary care practice",
    category: "Checklist",
    title: "One-Page Log For Retiring An Old Office Computer, Phone Or Copier",
    metaTitle: "Log For Retiring An Old Office Computer",
    metaDescription:
      "One-page log so stored client information is removed before an old office computer, phone or copier is sold or given away. Call (561) 291-2681.",
    answer:
      "Section 164.310(d)(2) says a covered practice needs procedures for the final disposition of electronic health information and for removing it from media before the media are reused. Keep one log line per retired device: what it was, who wiped it, how that was confirmed and where it went.",
    author: AUTHOR,
    publishDate: PUB,
    dateModified: "2026-12-18",
    readMinutes: 7,
    sections: [
      h2("The device leaves, the information must not"),
      p(
        "Offices replace computers, phones and copiers on a rolling basis. The old machine often goes into a closet, to a relative, to a recycler or to a buyer. Each of those trips carries the same question: is anything about a client still stored on it?"
      ),
      p(
        "This guide is for the owner or office manager of a primary care practice who wants a single page that answers that question the same way every time. It is general office guidance, not legal advice, and the practice's own counsel or security adviser decides how the rule applies to a particular office."
      ),
      h2("What the rule says"),
      p(
        "The device and media controls standard at 45 CFR 164.310(d)(1) says a covered entity must have policies and procedures that govern the receipt and removal of hardware and electronic media that contain electronic protected health information into and out of a facility, and the movement of these items within the facility."
      ),
      p(
        "Four implementation specifications follow. Disposal and media re-use are marked required: one asks for procedures on the final disposition of the information or of the hardware that holds it, and the other asks for procedures that remove the information from media before the media are made available for re-use. Accountability, a record of the movements of hardware and electronic media and the person responsible, is addressable. So is data backup and storage, which asks for a retrievable, exact copy of the information before equipment is moved."
      ),
      h3("What the rule leaves to the practice"),
      p(
        "The text does not name a wiping method, a vendor or a form. The page below is one way to record the practice's own choices, and the adviser should confirm the method that fits each type of device. The same plain approach works for devices that stay in use, and [a one-page list of which office laptops and phones are set up to scramble stored information](/guides/a-one-page-list-of-which-office-laptops-and-phones-are-set-up-to-scramble-stored-information-and-who-confirmed-it-at-a-counseling-practice) records who confirmed each one."
      ),
      h2("The log, one line per device"),
      table(
        ["Column", "What to write"],
        ["Device", "Type, brand and the asset tag or serial number."],
        ["Where it sat", "The room or desk, and the job of the person who used it."],
        ["Copy made first", "Whether a retrievable copy of what mattered was saved, and where."],
        ["Information removed", "The method the adviser approved and the date it was done."],
        ["Done by", "The name of the person who did the work."],
        ["Checked by", "A second person who confirmed it, with the date."],
        ["Where it went", "Recycler, buyer, donation or storage, with the date it left."]
      ),
      h2("Before the wipe"),
      p(
        "Saving a copy comes first, because wiping cannot be undone. Confirm the files the practice still needs exist somewhere else that is retrievable, and write down where. The rule's own wording on data backup before equipment is moved is the reason this column exists. A computer that will come back or be replaced needs the same copy first, and [a one-page checklist before an office computer is moved, replaced or sent for repair](/guides/a-one-page-checklist-before-an-office-computer-is-moved-replaced-or-sent-for-repair-so-a-copy-of-the-records-is-made-first-at-a-primary-care-practice) lists the steps and who signs off."
      ),
      ul(
        "List every device type, because copiers, printers and phones can store information too.",
        "Ask the supplier whether a copier or scanner keeps stored images and how they are removed.",
        "Sign out of every account and remove the device from the practice's accounts.",
        "Remove memory cards, SIM cards and any attached drives, and log them separately."
      ),
      h2("After the wipe"),
      p(
        "A second person looks at the device and signs the log. The person who did the work should not be the only one who says it is clean. If the practice hands the job to an outside recycler, put the recycler's name on the line and keep whatever written confirmation they give."
      ),
      p(
        "Paper has its own record. The guide on [a one-page paper disposal and printed schedule log](/guides/a-one-page-paper-disposal-and-printed-schedule-log-so-a-counseling-practice-limits-incidental-disclosures) covers the printed side, and this page covers the machines. Departing staff often hold devices too, which the guide on [removing a former employee's access](/guides/removing-a-former-employees-access-to-google-website-and-email-accounts-at-a-medical-practice) helps the office remember at the same time."
      ),
      h2("Keep the log where two people can find it"),
      p(
        "File the page with the other privacy and security records, in a folder the owner and one backup person can open. Keep the log even after the device is gone. A dated line is the only proof that the question was asked. The same folder can hold [a record of who may install or change software and each change made](/guides/a-one-page-note-on-who-may-install-or-change-software-on-the-office-computers-and-how-a-change-is-written-down-at-a-counseling-practice), so a device's history from first install to final wipe can be read in one place."
      ),
      p(
        "Name the person responsible for starting a new line whenever anyone mentions replacing equipment. The best prompt is the purchase itself: when new equipment is ordered, the old device gets its line the same day."
      ),
      h2("A short example of the wording"),
      p(
        "A line might read: front desk computer, asset tag on the case, copy of shared folders saved to the practice's backup, information removed by the adviser's method on the date shown, checked by the office manager, sent to the recycler named on the receipt. Nothing about any client belongs on the page."
      ),
      h2("When equipment leaves in a less formal way"),
      p(
        "Equipment sometimes leaves quietly: a monitor offered to a staff member's family, an old phone handed to a neighbor, a printer donated to a school. Each one still gets a line. The question is the same whoever receives it: was stored information removed first, and who confirmed it? A device that is only borrowed for a day and then comes back belongs on a different sheet, and [a one-page record of who takes a laptop or tablet out of the office](/guides/a-one-page-record-of-who-takes-a-laptop-or-tablet-out-of-the-office-when-and-when-it-comes-back-at-a-counseling-practice) covers that case."
      ),
      p(
        "Decide ahead of time who may approve an exception. A single named person, such as the office manager, prevents the friendly favor that never reaches the log."
      ),
      ul(
        "Write the recipient's name or organization, never a client's name.",
        "Record the date the item physically left the office.",
        "File any receipt or written note from the recipient with the log line."
      ),
      p(
        "Once a year, read the older lines and look for any device missing its second signature. Fix the gap by asking the person who did the work what was done, and write the answer beside the line."
      ),
    ],
    faqs: [
      {
        q: "Does the rule say which wiping method to use?",
        a: "No. Section 164.310(d)(2) requires procedures for final disposition and for removing information before media are reused. The method is the practice's choice, confirmed with a security adviser.",
      },
      {
        q: "Do copiers and printers belong on the log?",
        a: "Add any device that could store client information, and ask the supplier whether the machine does. A device that stores nothing still gets a line saying so.",
      },
      {
        q: "Is the accountability record required?",
        a: "The rule marks accountability as addressable, which means the practice assesses it and documents its decision. Many offices keep the record because it is simple.",
      },
      {
        q: "Who should sign the log?",
        a: "One person who did the work and a second who checked it. Write job titles as well as names so the page still makes sense after staff change.",
      },
      {
        q: "What if the device is broken and cannot be wiped?",
        a: "Write that on the line and ask the adviser about the practice's procedure for final disposition of broken hardware before it leaves the building.",
      },
    ],
    citations: [CFR_310],
    links: [
      g("a-one-page-paper-disposal-and-printed-schedule-log-so-a-counseling-practice-limits-incidental-disclosures", "One-Page Paper Disposal Log", "The printed side of disposal."),
      g("removing-a-former-employees-access-to-google-website-and-email-accounts-at-a-medical-practice", "Removing A Former Employee's Access", "Accounts when someone leaves."),
      g("a-one-page-record-of-who-holds-keys-door-codes-and-badges-at-a-counseling-practice-so-physical-safeguards-stay-current", "Who Holds Keys, Door Codes And Badges", "Physical safeguards record."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2627 paper downtime procedure
  {
    slug: "a-one-page-paper-downtime-procedure-for-the-front-desk-when-the-scheduling-or-records-system-is-unavailable-at-a-primary-care-practice",
    keyword: "paper downtime procedure for the front desk when the scheduling system is unavailable at a primary care practice",
    category: "Playbook",
    title: "One-Page Paper Downtime Procedure For The Front Desk",
    metaTitle: "Paper Downtime Procedure For The Front Desk",
    metaDescription:
      "A one-page paper procedure for the front desk when the scheduling or records system is unavailable at a primary care practice. Free guide. Call (561) 291-2681.",
    answer:
      "Section 164.308(a)(7)(ii)(C) asks a covered practice for emergency mode operation procedures that keep critical business processes running while the information stays protected. At the front desk that means one page: who declares downtime, what paper to use, where the paper is kept and how it is entered afterward.",
    author: AUTHOR,
    publishDate: PUB,
    dateModified: "2026-12-18",
    readMinutes: 7,
    sections: [
      h2("When the screen goes dark, the line still rings"),
      p(
        "A scheduling or records system can become unavailable for many reasons: a lost connection, a vendor problem, a power failure. Patients keep arriving and the phone keeps ringing. Without a written plan, each person at the desk invents one, and the notes end up on sticky pads."
      ),
      p(
        "This guide is for the owner or office manager of a primary care practice who wants a one-page paper procedure the front desk can follow. It is general office guidance, not legal advice, and the practice's counsel or security adviser decides what the rule requires of a particular office."
      ),
      h2("What the rule says"),
      p(
        "The contingency plan standard at 45 CFR 164.308(a)(7) asks for procedures for responding to an emergency or other occurrence, such as fire, vandalism, system failure and natural disaster, that damages systems that contain electronic protected health information. Among its specifications, a data backup plan and a disaster recovery plan are required, and so is an emergency mode operation plan."
      ),
      p(
        "The emergency mode operation plan is described as procedures that enable continuation of critical business processes for protection of the security of the information while operating in emergency mode. Testing and revision procedures and an applications and data criticality analysis are addressable. The rule does not say what the front desk's paper should look like, so that part is the practice's own design. A computer carried to another room or sent for repair is a smaller version of the same risk, and [a checklist before an office computer is moved or sent for repair](/guides/a-one-page-checklist-before-an-office-computer-is-moved-replaced-or-sent-for-repair-so-a-copy-of-the-records-is-made-first-at-a-primary-care-practice) asks whether a copy exists first."
      ),
      h2("The page the front desk keeps at hand"),
      table(
        ["Part", "What to write"],
        ["Who declares downtime", "A job title and a backup, so the desk is never waiting on one person."],
        ["Where the paper is", "The locked drawer or cabinet that holds the printed forms."],
        ["What the paper captures", "Name, contact number and the reason for the call, kept minimal."],
        ["Who to call", "The vendor or adviser contact, in the order to try them."],
        ["How it ends", "Who confirms the system is back and who starts the entry."],
        ["Where the paper goes", "Entered, checked and then handled under the paper disposal routine."]
      ),
      h2("Keep the paper short"),
      p(
        "A downtime sheet is not a second record system. It holds only what the desk needs to carry on until the system returns. Print a small stack on a color the office does not use for anything else, so a loose sheet is easy to spot and easy to collect."
      ),
      ul(
        "Print the sheets ahead of time and keep them in one marked, locked place.",
        "Number each sheet and write the date and the name of the person using it.",
        "Keep used sheets in a closed folder at the desk, never in view of the counter.",
        "Count the sheets at the end so none is missing."
      ),
      h2("When the system comes back"),
      p(
        "Name one person to enter the paper entries and a second to check them against the sheets. Mark each sheet when it has been entered. Then the sheets go to the same place as other printed schedules, following the routine in the guide on [a paper disposal and printed schedule log](/guides/a-one-page-paper-disposal-and-printed-schedule-log-so-a-counseling-practice-limits-incidental-disclosures)."
      ),
      p(
        "The end of the day matters too. The closing routine in [a closing-time walk-through checklist](/guides/a-closing-time-walk-through-checklist-for-a-primary-care-front-desk-so-screens-papers-and-fax-trays-are-safeguarded-each-evening) should add a line for downtime sheets so none is left on the desk overnight."
      ),
      h2("Practice it once"),
      p(
        "The rule lists periodic testing and revision of contingency plans as addressable. Whatever the practice decides about that, a single rehearsal teaches more than the page does. Pick a quiet day, unplug nothing, and ask the desk to walk through the sheet as if the screen were unavailable. Write down what was missing and fix the page."
      ),
      p(
        "Keep the date of the rehearsal and the names of those who took part on the same page. A page that has never been tried is a guess."
      ),
      h2("Tell patients what happened, plainly"),
      p(
        "A patient who waits longer than expected wants a calm sentence, not an explanation of the technology. Give the desk one line to say, such as: our system is slow today, so we are working on paper and will have you checked in shortly. Nobody is asked to repeat health details out loud while the desk catches up."
      ),
      h2("What not to do on paper"),
      p(
        "Paper downtime brings its own temptations. Staff may jot a number on a hand, write a name on a coffee cup or take a sheet home to enter later. Say plainly on the page that none of these is allowed."
      ),
      ul(
        "Keep sheets at the desk until the system returns, and never carry them out of the office.",
        "Do not photograph a sheet with a personal phone.",
        "Do not read a sheet aloud to a colleague across a waiting room.",
        "Do not leave a sheet under the keyboard or inside an appointment book."
      ),
      p(
        "If a sheet goes missing, tell the privacy official the same day. The privacy official decides what comes next with counsel, and the note belongs in the same place as other incident records."
      ),
      p(
        "Review the page each time the practice changes its scheduling or records system, since the paper should mirror the screens it replaces. Availability is the goal this page serves, and [a plain-words meaning of confidentiality, integrity and availability for front desk staff](/guides/a-plain-words-meaning-of-confidentiality-integrity-and-availability-for-front-desk-staff-at-a-counseling-practice) shows staff why the paper steps matter."
      ),
    ],
    faqs: [
      {
        q: "Does the rule require a paper procedure?",
        a: "Section 164.308(a)(7)(ii)(C) requires emergency mode operation procedures. Paper is one way a front desk may carry them out. Your adviser confirms what fits your systems.",
      },
      {
        q: "What should the downtime sheet collect?",
        a: "Only what the desk needs to keep going: a name, a way to reach the person and the reason for the visit or call. Keep health detail off it.",
      },
      {
        q: "Who decides that downtime has started?",
        a: "Name a job title and a backup on the page. A single named decision-maker stops each person at the desk from guessing.",
      },
      {
        q: "How should the used sheets be stored?",
        a: "In a closed folder in a locked place until they are entered and checked. Then follow the practice's paper disposal routine.",
      },
      {
        q: "How often should the page be tested?",
        a: "The rule treats periodic testing as addressable and sets no schedule. Choose a date with your adviser and write it on the page.",
      },
    ],
    citations: [CFR_308],
    links: [
      g("a-one-page-paper-disposal-and-printed-schedule-log-so-a-counseling-practice-limits-incidental-disclosures", "One-Page Paper Disposal Log", "Where used paper goes."),
      g("a-closing-time-walk-through-checklist-for-a-primary-care-front-desk-so-screens-papers-and-fax-trays-are-safeguarded-each-evening", "A Closing-Time Walk-Through Checklist", "Evening safeguards."),
      g("what-a-medical-practice-does-when-its-website-goes-down-during-office-hours", "When The Website Goes Down", "The first steps at the front desk."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2628 activity review record
  {
    slug: "a-one-page-record-that-someone-read-the-system-access-and-activity-reports-on-a-set-date-at-a-primary-care-practice",
    keyword: "record that someone reviewed system access and activity reports at a primary care practice",
    category: "Checklist",
    title: "One-Page Record That Someone Read The System Activity Reports",
    metaTitle: "Record That Activity Reports Were Reviewed",
    metaDescription:
      "A one-page record showing who read the system access and activity reports, on what date, and what followed, at a primary care practice. Call (561) 291-2681.",
    answer:
      "Section 164.308(a)(1)(ii)(D) requires procedures to regularly review records of information system activity, such as audit logs, access reports and security incident tracking reports. A one-page record of the date, the reader, the reports opened and what followed shows that the review happened.",
    author: AUTHOR,
    publishDate: PUB,
    dateModified: MOD,
    readMinutes: 7,
    sections: [
      h2("A report nobody reads protects no one"),
      p(
        "Most practice systems keep a record of who signed in and what they opened. The record sits in a menu most staff never visit. The rule does not stop at keeping the record. It asks the practice to look at it."
      ),
      p(
        "This guide is for the owner or office manager of a primary care practice who wants a single page that shows the looking happened. It is general office guidance, not legal advice, and the practice's security adviser decides what to review and what counts as unusual."
      ),
      h2("What the rule says"),
      p(
        "Under the security management process at 45 CFR 164.308(a)(1), the information system activity review specification is marked required. It says to implement procedures to regularly review records of information system activity, such as audit logs, access reports, and security incident tracking reports."
      ),
      p(
        "A related technical standard, 164.312(b) on audit controls, asks for hardware, software or procedural mechanisms that record and examine activity in information systems that contain or use electronic protected health information. Put together, the system must record, and a person must examine."
      ),
      h3("What the rule does not say"),
      p(
        "It sets no schedule and names no report. The word is regularly, and the practice decides what that means with its adviser. Write the choice on the page so every reader knows it."
      ),
      h2("The record, one line per review"),
      table(
        ["Column", "What to write"],
        ["Date", "The calendar date the reports were opened."],
        ["Reader", "Name and job title of the person who read them."],
        ["Reports opened", "The names of the screens or exports, such as the sign-in report."],
        ["Anything unusual", "A plain yes or no, with the line number of the note if yes."],
        ["Follow-up", "Who was asked to look, and the date it was closed."],
        ["Checked by", "A second person who read the record, with the date."]
      ),
      h2("What the reader looks for"),
      p(
        "The adviser should define unusual for the practice's own systems. A plain list can start the conversation. It names things anyone would want to notice without any special training."
      ),
      ul(
        "Sign-ins at hours when the office is closed.",
        "Accounts that belong to people who no longer work at the practice.",
        "Repeated failed sign-ins on one account.",
        "A person opening records outside the work their role calls for."
      ),
      p(
        "The role-based list in [what each job at the front desk may open in the patient record](/guides/a-role-based-list-of-what-each-job-at-a-primary-care-front-desk-may-open-in-the-patient-record-so-access-stays-limited-to-what-the-job-needs) gives the reader something to compare against. Without a written role, nobody can say what was out of place."
      ),
      h2("When something does look wrong"),
      p(
        "The reader writes the line number on the record and tells the privacy official or the security contact the same day. The rule lists security incident tracking reports among the things to review, so a note about an odd line belongs in the same file. Do not investigate alone and do not open the client's chart to see what happened."
      ),
      p(
        "The guide on [naming the privacy official and the complaint contact](/guides/a-one-page-record-naming-the-privacy-official-and-the-complaint-contact-person-with-dates-and-a-backup-at-a-primary-care-practice) helps the reader know whom to tell. A misdirected message found this way can be recorded as in the [one-page mitigation log](/guides/a-one-page-mitigation-log-for-a-misdirected-message-or-letter-at-a-counseling-practice-with-no-health-details)."
      ),
      h2("Keep an empty review on the record"),
      p(
        "Most reviews will find nothing. Write that anyway, with the date and the reader's initials. A blank space looks the same as a skipped review. A line that says no unusual activity is what separates a review that happened from one that did not."
      ),
      p(
        "Put the next review date on the calendar the office already uses for payroll or license renewals. A routine that lives only on a page gets forgotten."
      ),
      h2("Who sees the record itself"),
      p(
        "The record of reviews is a document about security, so keep it with the practice's other security files and limit who can edit it. The reader signs each line and a second person signs below, so neither can quietly rewrite history alone."
      ),
      p(
        "When the reader is away, the backup uses the same page. Name the backup and the way each one gets into the reports, since a reader who cannot sign in cannot read anything. Test that access before the day it matters."
      ),
      ul(
        "Write the reader's job title on the page, not only a name.",
        "Keep last year's page in the same folder as this year's.",
        "Note any report the system could not produce, with the date."
      ),
      p(
        "The adviser may later suggest more reports or a different pattern. Add those changes to the page with the date so a new reader can see how the routine grew."
      ),
    ],
    faqs: [
      {
        q: "How often must the reports be reviewed?",
        a: "The rule says regularly and gives no schedule. Choose a date pattern with your adviser and write it at the top of the page.",
      },
      {
        q: "Which reports count?",
        a: "The rule names audit logs, access reports and security incident tracking reports as examples. Your systems decide which of these exist and where.",
      },
      {
        q: "Who should read the reports?",
        a: "Often the privacy or security official, with a named backup. The reader should not be the only person who checks the record.",
      },
      {
        q: "Do we write what we saw about specific clients?",
        a: "No. The page names the report and the line number. It never carries a client's name or any health detail.",
      },
      {
        q: "What if our system has no activity report?",
        a: "Write that on the page and ask the adviser and the vendor how the system records and examines activity under section 164.312(b).",
      },
    ],
    citations: [CFR_308, CFR_312],
    links: [
      g("a-role-based-list-of-what-each-job-at-a-primary-care-front-desk-may-open-in-the-patient-record-so-access-stays-limited-to-what-the-job-needs", "A Role-Based Access List", "What each job may open."),
      g("a-one-page-record-naming-the-privacy-official-and-the-complaint-contact-person-with-dates-and-a-backup-at-a-primary-care-practice", "Naming The Privacy Official", "Whom to tell."),
      g("a-one-page-mitigation-log-for-a-misdirected-message-or-letter-at-a-counseling-practice-with-no-health-details", "One-Page Mitigation Log", "For a misdirected message."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2632 no waiver of privacy rights on intake
  {
    slug: "why-an-intake-form-never-asks-a-client-to-waive-privacy-rights-as-a-condition-of-care-and-a-quick-check-for-the-wording-at-a-counseling-practice",
    keyword: "intake form never asks a client to waive privacy rights as a condition of care at a counseling practice",
    category: "Checklist",
    title: "Why An Intake Form Never Asks A Client To Waive Privacy Rights",
    metaTitle: "Intake Forms And Waiving Privacy Rights",
    metaDescription:
      "Why an intake form never asks a client to waive privacy rights as a condition of care, with a wording check for a counseling practice. Call (561) 291-2681.",
    answer:
      "Section 164.530(h) says a covered practice may not require individuals to waive their rights under the privacy rule, the breach notification rules or the complaint provision as a condition of treatment or payment. A quick wording check on every intake form keeps a sentence like that from slipping in.",
    author: AUTHOR,
    publishDate: PUB,
    dateModified: MOD,
    readMinutes: 7,
    sections: [
      h2("One sentence on a form can undo a lot of care"),
      p(
        "Intake paperwork often grows by copying. A form from a prior office, a template from a vendor or a clause added after a bad day gets pasted into the packet. Years later nobody remembers why a line is there."
      ),
      p(
        "This guide is for the owner or office manager of a counseling practice who wants a short check that catches any line asking a client to give up privacy rights. It is general office guidance, not legal advice, and the practice's attorney decides what each form may say."
      ),
      h2("What the rule says"),
      p(
        "The waiver of rights standard at 45 CFR 164.530(h) says a covered entity may not require individuals to waive their rights under section 160.306 of the subchapter, under the privacy subpart or under the breach notification subpart, as a condition of the provision of treatment, payment, enrollment in a health plan or eligibility for benefits."
      ),
      p(
        "In plain words, the rights it protects include the right to file a complaint, the rights the privacy rule gives clients and the rights that come with breach notification. A form that makes care depend on giving them up is the thing the standard is aimed at."
      ),
      h3("What this guide does not do"),
      p(
        "It does not interpret which clauses are allowed, and it does not draft form language. Those are decisions for counsel. The check below only finds lines that deserve a lawyer's eyes."
      ),
      h2("The wording check, one pass per form"),
      table(
        ["Look for", "Why it deserves a second look"],
        ["Give up the right to complain", "Complaint rights are among those the rule names."],
        ["Agree not to ask for records", "It may limit rights the privacy rule gives the client."],
        ["Release the practice from any privacy claim", "It reads as a waiver tied to receiving care."],
        ["Care depends on signing", "The rule speaks of a condition of treatment or payment."],
        ["Waive notice if information is exposed", "Breach notification rights are covered by the standard."]
      ),
      h2("How to run the check"),
      p(
        "Gather every form a new client sees, in the order they see it. Include the online version and the paper version, since they drift apart. One person reads each form with the table beside it and marks any matching line."
      ),
      ol(
        "List every form and its version date on one sheet.",
        "Read each form once with the table open.",
        "Mark any line that matches and write the form name and page.",
        "Send the marked lines to counsel and record the date sent.",
        "Record what counsel decided and the date the form changed."
      ),
      h2("Separate a signature from a waiver"),
      p(
        "A client may sign to acknowledge receiving the notice of privacy practices or to agree to something the office explains plainly. That is different from giving up a right. The wording check does not forbid signatures. It looks for lines that ask for a giving-up."
      ),
      p(
        "Keep the plain-language summary consistent with the form, as in [an informed consent summary page](/guides/informed-consent-summary-page-in-plain-language-for-a-counseling-practice-without-legal-advice). If the summary says one thing and the form says another, the form is the one that counts and the summary needs fixing."
      ),
      h2("Where the check lives"),
      p(
        "Put the sheet in the folder with the forms, and review it whenever a form changes and at the annual refresher. The guide on [an annual privacy refresher agenda](/guides/an-annual-privacy-refresher-agenda-for-a-counseling-practice-front-desk-with-the-date-and-who-attended) is a natural place to add a line for it."
      ),
      p(
        "Front desk staff should know what to say when a client asks about a clause: the office will check with the privacy official and call back. They never tell a client to sign anyway."
      ),
      p(
        "A client who raises a concern is never treated worse for raising it. The wording in [front desk wording that reminds staff](/guides/front-desk-wording-that-reminds-staff-a-client-who-says-they-will-complain-is-never-treated-worse-at-a-counseling-practice) helps keep that steady."
      ),
      h2("Write the plain version beside the form"),
      p(
        "When a clause is changed, write one sentence in plain words about what the old line said and why it was replaced. File it with the form version. A year later, nobody has to guess why the wording differs."
      ),
      p(
        "Offer the same check to any vendor form the office uses, such as an online scheduling or payment form. The practice cannot rewrite a vendor's terms, but it can read them and ask counsel before it sends clients there."
      ),
      ul(
        "Check the online form and the paper form in the same sitting.",
        "Check forms translated into another language against the English version.",
        "Check any form a client signs on a tablet at the desk."
      ),
      p(
        "Keep the sheet of marked lines even when counsel says a line is fine. The decision and its date are part of the record."
      ),
    ],
    faqs: [
      {
        q: "Does the rule ban every signature on an intake form?",
        a: "No. Section 164.530(h) is about requiring a waiver of rights as a condition of care or payment. Acknowledgments and other consents are separate questions for counsel.",
      },
      {
        q: "Which rights does the rule name?",
        a: "Rights under section 160.306, which covers complaints to the Secretary, under the privacy subpart and under the breach notification subpart.",
      },
      {
        q: "Who should do the wording check?",
        a: "The privacy official or office manager reads the forms, and counsel decides what each marked line means. Do not rely on a vendor template alone.",
      },
      {
        q: "How often should the forms be checked?",
        a: "Whenever a form changes, and once a year at the privacy refresher. Write the form version date on the sheet each time.",
      },
      {
        q: "What does the front desk say if a client questions a clause?",
        a: "That the office will check with the privacy official and call back. Staff do not interpret clauses and do not tell anyone to sign anyway.",
      },
    ],
    citations: [CFR_530],
    links: [
      g("informed-consent-summary-page-in-plain-language-for-a-counseling-practice-without-legal-advice", "An Informed Consent Summary Page", "Plain-language summary of the form."),
      g("an-annual-privacy-refresher-agenda-for-a-counseling-practice-front-desk-with-the-date-and-who-attended", "An Annual Privacy Refresher Agenda", "A yearly review."),
      g("front-desk-wording-that-reminds-staff-a-client-who-says-they-will-complain-is-never-treated-worse-at-a-counseling-practice", "A Client Who Complains Is Not Treated Worse", "Front desk wording."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2634 inventory of where client information lives
  {
    slug: "a-plain-words-inventory-of-where-client-information-lives-in-a-small-practice-as-the-first-page-of-a-security-risk-analysis",
    keyword: "inventory of where client information lives in a small practice as the first page of a security risk analysis",
    category: "How-to",
    title: "A Plain-Words Inventory Of Where Client Information Lives",
    metaTitle: "Inventory Of Where Client Information Lives",
    metaDescription:
      "A plain-words inventory of where client information lives in a small practice, as a starting page before a security risk analysis. Call (561) 291-2681.",
    answer:
      "Section 164.308(a)(1)(ii)(A) requires an accurate and thorough assessment of potential risks to electronic health information. You cannot assess what you have not listed. A one-page inventory of every place client information lives is the usual first page, and it does not replace the analysis.",
    author: AUTHOR,
    publishDate: PUB,
    dateModified: "2026-12-18",
    readMinutes: 8,
    sections: [
      h2("You cannot protect a place you forgot about"),
      p(
        "Ask a small practice where client information lives and the first answer is the records system. The second answer, a day later, is a shared inbox. The third turns up a phone, a scanner and a drawer. The list is almost always longer than anyone remembers."
      ),
      p(
        "This guide is for the owner or office manager of a primary care or counseling practice who wants to build the list on one page. It is general office guidance, not legal advice, and the practice's security adviser decides what the analysis must cover."
      ),
      h2("What the rule says"),
      p(
        "The risk analysis specification at 45 CFR 164.308(a)(1)(ii)(A) is marked required. It says to conduct an accurate and thorough assessment of the potential risks and vulnerabilities to the confidentiality, integrity and availability of electronic protected health information held by the covered entity or business associate."
      ),
      p(
        "The word held matters. The assessment covers information wherever the practice or its business associates keep it. An inventory is the plain way to find out where that is. This page does not claim that a list satisfies the rule. It only prepares the ground."
      ),
      h2("The inventory, one line per place"),
      table(
        ["Column", "What to write"],
        ["Place", "A name anyone would recognize, such as the front desk computer."],
        ["What kind", "Records system, email, phone, paper, copier, backup or website form."],
        ["Who uses it", "Job titles, not names."],
        ["Who looks after it", "The person or outside vendor responsible."],
        ["Last checked", "The date someone confirmed this line is still true."]
      ),
      h2("Places that are easy to miss"),
      p(
        "Walk through a day in the office, from the first phone call to the last backup, and write down every place information passes through or rests. Use the list below to jog memory, then add whatever is particular to your office. Removable storage such as flash drives, backup disks and memory cards belongs on that list, and [a note on what staff do before a flash drive or backup disk is used again](/guides/a-one-page-note-on-what-staff-do-before-a-flash-drive-or-backup-disk-is-used-again-at-a-primary-care-practice) says who clears each one first."
      ),
      ul(
        "The records and scheduling systems, and any exports saved from them.",
        "Email accounts, including shared inboxes and the sent folder.",
        "Voicemail and call recordings on the phone system.",
        "Text messaging apps and secure message portals.",
        "Fax and scan-to-email on the copier or scanner.",
        "Backups, including copies kept off site.",
        "Laptops, tablets and phones, whether owned by the practice or by staff.",
        "Website forms and the inbox or sheet that receives them.",
        "Paper charts, sign-in sheets and printed schedules."
      ),
      h3("Outside vendors"),
      p(
        "Add every outside company that stores or touches client information, such as a billing service, a transcription service or a form tool. Write the name and who at the practice owns the relationship. Whether a written agreement is required is a question for counsel."
      ),
      h2("Make it a living page"),
      p(
        "The inventory is only useful if it stays true. Choose one person to keep it and one date a year to review it. Add a line whenever the office adopts a new tool and strike a line when one is retired, as in [a log for retiring an old office computer, phone or copier](/guides/a-one-page-log-for-retiring-or-selling-an-old-office-computer-phone-or-copier-so-stored-client-information-is-removed-first-at-a-primary-care-practice)."
      ),
      p(
        "A similar sheet already exists on the website side. The guide on [a page inventory spreadsheet](/guides/a-page-inventory-spreadsheet-listing-every-page-on-a-medical-practice-website-and-what-each-page-is-for) works the same way and can be kept in the same folder."
      ),
      h2("What comes after the list"),
      p(
        "Once the list exists, the adviser can ask the harder questions for each line: who could get to it, what could go wrong, and what the office already does about it. Those answers form the analysis itself. The inventory does not answer them, and the page should not say that it does. One of those questions is whether stored information on each laptop and phone is scrambled, and [a one-page list of which office devices scramble stored information](/guides/a-one-page-list-of-which-office-laptops-and-phones-are-set-up-to-scramble-stored-information-and-who-confirmed-it-at-a-counseling-practice) records the answer and who confirmed it."
      ),
      p(
        "Keep the page free of anything about a client. It names places, not people. A copy kept where two people can open it will survive a vacation or a resignation. The inventory feeds the technical setup factor in [a note on the four factors a small practice weighs when choosing security steps](/guides/a-one-page-note-on-the-four-factors-the-rule-says-a-small-practice-weighs-when-it-chooses-its-security-steps-written-for-a-counseling-practice-owner), so keep it current."
      ),
      h2("Start small and finish the page"),
      p(
        "The first version does not need to be perfect. A walk through the office with a clipboard finds most places, and the rest turn up in conversation. Ask each person who works at the practice the same two questions: where do you keep or send client information, and where else?"
      ),
      ul(
        "Ask the front desk about voicemail, sticky notes and texting.",
        "Ask clinicians about notes kept on their own devices.",
        "Ask the billing contact about exports and spreadsheets."
      ),
      p(
        "Lines that surprise the owner are the most useful ones. Mark each with a star, and give the adviser the starred lines first."
      ),
    ],
    faqs: [
      {
        q: "Is an inventory the same as a risk analysis?",
        a: "No. Section 164.308(a)(1)(ii)(A) asks for an assessment of risks and vulnerabilities. The inventory only lists where information lives so the assessment can cover every place.",
      },
      {
        q: "Who should build the list?",
        a: "The office manager or privacy official, with input from each role at the front desk and from the practice's adviser or IT contact.",
      },
      {
        q: "Do paper records belong on it?",
        a: "The rule's risk analysis covers electronic information. Many offices list paper on the same page so physical and electronic places are reviewed together.",
      },
      {
        q: "Do vendors belong on it?",
        a: "Yes, any outside company that stores or touches client information. Whether an agreement is needed is a question for counsel.",
      },
      {
        q: "How often should the list be reviewed?",
        a: "At least once a year and whenever the office adopts or retires a tool. Write the date on the page each time.",
      },
    ],
    citations: [CFR_308],
    links: [
      g("a-one-page-log-for-retiring-or-selling-an-old-office-computer-phone-or-copier-so-stored-client-information-is-removed-first-at-a-primary-care-practice", "A Log For Retiring An Old Office Computer", "Devices that leave."),
      g("a-page-inventory-spreadsheet-listing-every-page-on-a-medical-practice-website-and-what-each-page-is-for", "A Page Inventory Spreadsheet", "The website side."),
      g("a-front-desk-monitor-position-and-screen-lock-routine-so-a-patient-at-the-counter-cannot-read-the-schedule-at-a-primary-care-practice", "A Monitor Position And Screen Lock Routine", "At the counter."),
      LOC,
    ],
  },
];
