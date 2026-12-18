// -- Guides batch 88 - 2026-12-16 PM (page factory) --
// Five guides for a primary care or counseling practice owner. Source text fetched and read on 2026-12-16
// from Cornell LII: 45 CFR 164.308(a)(1)(ii)(A)-(B), (a)(3)(ii)(B), (a)(7)(ii)(A)-(E); 164.312(a)(2)(ii).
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
const CFR_308 = cfr("164.308", "Administrative safeguards");
const CFR_312 = cfr("164.312", "Technical safeguards");

const LOC = { href: "/locations/medical-seo-west-palm-beach", label: "Medical SEO In West Palm Beach", description: "How we help practices get found." };
const g = (slug: string, label: string, description: string) => ({ href: `/guides/${slug}`, label, description });

const AUTHOR = "Gio LaRoche" as const;
const PUB = "2026-12-16T21:00:00Z";
const MOD = "2026-12-16";

export const guidesPartForty51: Guide[] = [
  // ---------------------------------------------------------------- 2688 new hire clearance check
  {
    slug: "a-one-page-check-made-before-a-new-hire-is-given-access-to-the-records-system-and-who-signs-it-at-a-primary-care-practice",
    keyword: "check made before a new hire is given access to the records system at a primary care practice",
    category: "Checklist",
    title: "One-Page Check Before A New Hire Gets Records Access",
    metaTitle: "New Hire Records Access Check Page",
    metaDescription:
      "One-page check made before a new hire is given access to the records system, and who signs it. Call (561) 291-2681.",
    answer:
      "Section 164.308(a)(3)(ii)(B) asks a covered practice for a workforce clearance procedure: a way to determine that a staff member's access to electronic health information is appropriate. Keep one page with the checks made before the first sign-in, the date and the name of the person who signs.",
    author: AUTHOR,
    publishDate: PUB,
    dateModified: MOD,
    readMinutes: 6,
    sections: [
      h2("Before the first sign-in, not after"),
      p(
        "A new hire's first morning is busy. Someone creates the account, someone else says to give her the same access as the last person, and by lunch the new employee can open more than the job needs. Nothing was malicious, and nobody decided it. A short check made before the account exists turns that drift into a decision."
      ),
      p(
        "This guide is for the owner or office manager of a primary care practice who wants one page that records the check and the person who signed it. It is general office guidance, not legal advice, and the practice's adviser decides how the rule applies to a particular office."
      ),
      h2("What the rule says"),
      p(
        "The workforce security standard at 45 CFR 164.308(a)(3) asks a practice to make sure everyone in its workforce has appropriate access to electronic protected health information and to keep out those who should not have it. Under it, the workforce clearance procedure is marked addressable and reads as procedures to determine that a workforce member's access is appropriate."
      ),
      p(
        "The rule does not list what the clearance must contain. That is left to each office, which is why a plain page of questions is a sensible way to meet it."
      ),
      h2("The checks, in the order they happen"),
      ol(
        "Write the job title and the start date at the top of the page.",
        "Name the role list the job falls under, so the access follows the job and not the person.",
        "Confirm the hiring steps the office normally takes were finished, such as reference calls or license checks for roles that need them.",
        "Confirm the new person has done the privacy and security introduction, even a short one, before any sign-in is turned on.",
        "Write down which systems will be opened, and leave out any the role does not need.",
        "The signer reads the page, adds the date and signs."
      ),
      h3("Who signs"),
      p(
        "The person who signs should be the owner, the practice manager or the privacy official, and should not be the person who creates the account. Two people, two steps. In a very small office where one person does everything, ask a second person to read the page once a quarter and initial it."
      ),
      h2("A page that stays short"),
      table(
        ["Line on the page", "What to write"],
        ["Name and job title", "Who is starting and in what role."],
        ["Start date", "The first day the person will work."],
        ["Role list used", "The name of the list the access follows."],
        ["Systems to open", "Only what the role needs."],
        ["Introduction done", "The date the new person finished it."],
        ["Signed by", "Name, job and date."]
      ),
      p(
        "Leave client names off the page. It is a record about a staff member and a system."
      ),
      h2("Where this page fits"),
      p(
        "The role list this page points to is described in [a role-based list of what each front desk job may open in the patient record](/guides/a-role-based-list-of-what-each-job-at-a-primary-care-front-desk-may-open-in-the-patient-record-so-access-stays-limited-to-what-the-job-needs). The history of each change after the first day belongs in [a record of who approved each person's access and when it changed](/guides/a-one-page-record-of-who-approved-each-persons-access-to-the-records-system-and-the-date-it-changed-at-a-primary-care-practice)."
      ),
      p(
        "The other end of the same story is covered in [removing a former employee's access to Google, website and email accounts](/guides/removing-a-former-employees-access-to-google-website-and-email-accounts-at-a-medical-practice). A page at the start and a checklist at the end mean the practice can answer the question of who had access, and why, at any date in between."
      ),
      h2("Keep it with the hiring file"),
      p(
        "Store the page where the office keeps training records, and keep it for as long as the practice keeps its other security paperwork. The practice's adviser can say how long that is for the office."
      ),
      ul(
        "Print a blank copy for every new hire packet.",
        "Check the role list is current before each use.",
        "Write the date the page was last reviewed at the bottom."
      ),
    ],
    faqs: [
      {
        q: "Is a clearance check required for every new hire?",
        a: "The clearance procedure at 164.308(a)(3)(ii)(B) is addressable, which means the practice either implements it, implements an equivalent, or documents why not. A one-page check is the simplest way to implement it.",
      },
      {
        q: "Does this mean a background check?",
        a: "Not necessarily. The rule asks for a way to determine that access is appropriate and does not say how. What the office checks depends on the role, and the practice's adviser can say what fits.",
      },
      {
        q: "Who should sign the page?",
        a: "The owner, practice manager or privacy official, and not the person who sets up the account. Separate hands for approving and setting up is the point.",
      },
      {
        q: "What about temps and students?",
        a: "The same page works for anyone who will touch the system. For people who only work nearby, a separate supervision note is a better fit.",
      },
      {
        q: "How long does the check take?",
        a: "A few minutes once the role list exists. Most of the time goes to deciding which systems the job needs, which is worth deciding once.",
      },
    ],
    citations: [CFR_308],
    links: [
      g("a-one-page-record-of-who-approved-each-persons-access-to-the-records-system-and-the-date-it-changed-at-a-primary-care-practice", "Record Of Who Approved Each Person's Access", "The history after the first day."),
      g("removing-a-former-employees-access-to-google-website-and-email-accounts-at-a-medical-practice", "Removing A Former Employee's Access", "The end of the same story."),
      g("a-one-page-privacy-training-log-for-new-front-desk-staff-at-a-primary-care-practice", "A Privacy Training Log For New Staff", "Day-one training record."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2691 risk list
  {
    slug: "a-one-page-list-of-the-risks-the-office-found-who-fixes-each-and-the-date-it-was-fixed-at-a-counseling-practice",
    keyword: "list of the risks the office found, who fixes each and the date it was fixed at a counseling practice",
    category: "Checklist",
    title: "One-Page List Of Risks Found, Owner And Fix Date",
    metaTitle: "Office Risk List With Owner And Fix Date",
    metaDescription:
      "One-page list of the risks the office found, who fixes each and the date it was fixed at a counseling practice. Call (561) 291-2681.",
    answer:
      "Section 164.308(a)(1)(ii)(A) and (B) require a risk analysis and risk management: find the risks to electronic health information, then put in measures that reduce them to a reasonable level. Keep one page with a line per risk: what it is, who fixes it, the date it was fixed and the date someone checked.",
    author: AUTHOR,
    publishDate: PUB,
    dateModified: "2026-12-18",
    readMinutes: 6,
    sections: [
      h2("Finding a problem is half the job"),
      p(
        "A counseling office that looks hard at its own systems will find things. A shared password on the scheduling computer. A laptop that goes home with a clinician. A printer that stores what it prints. None of these is unusual. What matters later is whether the office can show that each one was written down, given to a person and closed on a date."
      ),
      p(
        "This guide is for the owner or office manager of a counseling practice who wants one running list. It is general office guidance, not legal advice. The practice's adviser decides how the rule applies to a particular office and what the technical fix is."
      ),
      h2("What the rule says"),
      p(
        "The security management process standard at 45 CFR 164.308(a)(1) has four required specifications. Risk analysis asks for an accurate and thorough assessment of the potential risks and vulnerabilities to the confidentiality, integrity and availability of electronic protected health information. Risk management asks the practice to implement security measures sufficient to reduce those risks and vulnerabilities to a reasonable and appropriate level."
      ),
      p(
        "The analysis finds. The management fixes. A list with owners and dates is the bridge between them, and it is the part most small offices never write down. An unlabeled flash drive found in a drawer is a typical entry, and [what staff do before a flash drive or backup disk is used again](/guides/a-one-page-note-on-what-staff-do-before-a-flash-drive-or-backup-disk-is-used-again-at-a-primary-care-practice) gives the office a fix to write beside it."
      ),
      h2("The list, one line per risk"),
      table(
        ["Column", "What to write"],
        ["Risk", "One plain sentence, such as the front desk computer is shared by two people with one sign-in."],
        ["Where it was found", "The review, walk-through or event that raised it, with the date."],
        ["Who fixes it", "One named person, by job title."],
        ["Planned fix", "What will change, in a sentence the adviser agrees with."],
        ["Fixed on", "The date the change was made."],
        ["Checked on", "The date a second person confirmed it."]
      ),
      h3("What goes in the first column"),
      ul(
        "Anything the practice's inventory of where client information lives shows is unprotected.",
        "A finding from the yearly look-back at office systems.",
        "A surprise from the system access and activity reports.",
        "A lost device, a mistaken email or any incident that exposed a weakness."
      ),
      h2("One owner, one date"),
      p(
        "A line with two owners has none. Pick a single person, even if others help. Pick a date that is a real calendar date and not the word soon. If the fix needs money or a vendor, write the date the owner will decide, then update the line when the decision is made."
      ),
      p(
        "Not every risk gets fixed. Some are accepted, with a reason. Write that on the line too, with the date and the name of the person who made the call. An honest page shows some lines closed, some open and a few accepted."
      ),
      h3("What a good line sounds like"),
      p(
        "Compare the words fix passwords with the words give each of the two front desk staff their own sign-in on the scheduling computer, owner the office manager, done by a named Friday. The second can be checked by a stranger. If a line cannot be checked, rewrite it until it can, because the quarterly reader has to decide whether it was done."
      ),
      p(
        "Keep closed lines on the page for the year instead of deleting them. Move them to a closed section at the bottom so the history stays in one place and the open section stays short."
      ),
      h2("Link it to the pages you already keep"),
      p(
        "Finding risks starts with knowing where information lives, which is the subject of [a plain-words inventory of where client information lives in a small practice](/guides/a-plain-words-inventory-of-where-client-information-lives-in-a-small-practice-as-the-first-page-of-a-security-risk-analysis). Once a year the list can be read next to [the yearly look-back that records what changed in the office systems](/guides/a-one-page-yearly-look-back-that-records-what-changed-in-the-office-systems-and-whether-the-security-routines-still-fit-at-a-counseling-practice)."
      ),
      p(
        "When a risk comes from a real event, such as a message opened by mistake, the record in [what staff do when a suspicious link is opened by mistake](/guides/a-one-page-note-naming-what-staff-do-when-a-suspicious-attachment-or-link-is-opened-by-mistake-at-a-counseling-practice) feeds a new line on this page."
      ),
      h2("Review it on a set date"),
      p(
        "Read the list once a quarter with the adviser. Ask three questions. What is overdue? What new risk has appeared? What was closed and never checked? The answers become the next quarter's work, and the page shows the office kept doing it. Each line's priority can come from the four factors in the rule, written out in [a note on the four factors a small practice weighs when choosing its security steps](/guides/a-one-page-note-on-the-four-factors-the-rule-says-a-small-practice-weighs-when-it-chooses-its-security-steps-written-for-a-counseling-practice-owner)."
      ),
    ],
    faqs: [
      {
        q: "Is this the same as a risk analysis?",
        a: "No. The analysis at 164.308(a)(1)(ii)(A) is the assessment. This page records what the office does about the findings, which is the risk management specification at (B).",
      },
      {
        q: "Who should keep the list?",
        a: "The privacy official or office manager, in a place two people can open. The owner reads it each quarter.",
      },
      {
        q: "What if a risk is too costly to fix now?",
        a: "Write that down with the date and the name of the person who decided. A recorded decision is better than a line that sits blank.",
      },
      {
        q: "Should it name clients?",
        a: "No. The page is about systems, devices and routines. Leave client names and health details off it.",
      },
      {
        q: "How many lines is normal?",
        a: "A small office often starts with five to ten. The number matters less than every line having an owner and a date.",
      },
    ],
    citations: [CFR_308],
    links: [
      g("a-plain-words-inventory-of-where-client-information-lives-in-a-small-practice-as-the-first-page-of-a-security-risk-analysis", "Inventory Of Where Client Information Lives", "The first page of a risk analysis."),
      g("a-one-page-yearly-look-back-that-records-what-changed-in-the-office-systems-and-whether-the-security-routines-still-fit-at-a-counseling-practice", "Yearly Look-Back At Office Systems", "What changed and whether routines fit."),
      g("a-one-page-record-that-someone-read-the-system-access-and-activity-reports-on-a-set-date-at-a-primary-care-practice", "Record Of Reading Access And Activity Reports", "A set date, a named reader."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2692 backup open test
  {
    slug: "a-one-page-record-of-the-date-the-office-checked-that-a-backup-copy-of-the-records-can-be-opened-at-a-primary-care-practice",
    keyword: "record of the date the office checked that a backup copy of the records can be opened at a primary care practice",
    category: "Checklist",
    title: "One-Page Record That A Backup Copy Can Be Opened",
    metaTitle: "Backup Open Check Record For A Practice",
    metaDescription:
      "One-page record of the date the office checked that a backup copy of the records can be opened. Call (561) 291-2681.",
    answer:
      "Section 164.308(a)(7)(ii)(A) requires procedures to create and maintain retrievable exact copies of electronic health information, and (D) asks for periodic testing of contingency plans. Keep one page with the date someone opened a backup copy, what they opened, how long it took and who checked.",
    author: AUTHOR,
    publishDate: PUB,
    dateModified: "2026-12-18",
    readMinutes: 6,
    sections: [
      h2("A backup nobody has opened is a guess"),
      p(
        "Most primary care offices have some kind of backup. A vendor says it runs every night, a light on a box is green, a message arrives saying the job finished. None of that shows that a person can open a copy and find a record in it. The check that matters is a small one: someone opens a backup and looks."
      ),
      p(
        "This guide is for the owner or office manager of a primary care practice who wants one page showing that the check was done, on what date and by whom. It is general office guidance, not legal advice, and the practice's adviser decides the technical steps for its own systems."
      ),
      h2("What the rule says"),
      p(
        "The contingency plan standard at 45 CFR 164.308(a)(7) lists five specifications. The data backup plan is required and reads as procedures to create and maintain retrievable exact copies of electronic protected health information. The word retrievable is the reason for this page: a copy that cannot be retrieved does not meet it."
      ),
      p(
        "Testing and revision procedures, at (D), are addressable and ask for periodic testing and revision of contingency plans. A dated opening check is a simple form of testing."
      ),
      h2("What to do on the check day"),
      ol(
        "Pick a backup that is at least a few days old, so the test reflects a normal copy and not one made a minute ago.",
        "Ask the vendor or adviser how to open it on a spare computer or in a test area, not over the live records.",
        "Find one ordinary record in it, such as a scheduling entry from a day you can verify, and confirm it matches what the live system shows.",
        "Note how long the whole thing took, from the first click to the record on the screen.",
        "Close it and make sure no copy was left open on a shared computer.",
        "Fill in the page."
      ),
      h3("Use test data where you can"),
      p(
        "Choose a record that tells you the copy is real without needing anyone to read client details. A date and time stamp or a count of entries for a day is often enough, and it keeps the check from becoming a second exposure."
      ),
      h2("The page"),
      table(
        ["Line", "What to write"],
        ["Check date", "The day it was done."],
        ["Backup opened", "Which copy, by the date it was made."],
        ["Where it was opened", "The spare computer or test area."],
        ["What was confirmed", "The entry or count that matched."],
        ["Time taken", "In minutes."],
        ["Problems", "Anything that failed, and who was told."],
        ["Done by and seen by", "Two names and a date."]
      ),
      h2("When it fails"),
      p(
        "A failed check is a good result for the week, because it happened on a quiet day. Write what went wrong, tell the vendor and the adviser, and set a date to repeat the check. Put the failure on the office's list of risks so it has an owner. The list described in [a one-page list of risks, who fixes each and the date](/guides/a-one-page-list-of-the-risks-the-office-found-who-fixes-each-and-the-date-it-was-fixed-at-a-counseling-practice) is the place for it."
      ),
      h2("How often"),
      p(
        "The rule says periodic and does not name a number. Many offices pick a calendar quarter, which is easy to remember and leaves four dated pages a year. Whatever interval you choose, write it at the top of the page and put the next date on the office calendar before you file this one."
      ),
      p(
        "Put the next check date on the calendar of two people, so the page does not depend on one person's memory. A page dated eight months ago with no later one is the clearest sign the habit slipped, and it is easy for a reviewer to spot. The same two people can also practice the paper steps once a year and write the date on [a record of the practice run of the paper downtime steps](/guides/a-one-page-record-of-the-date-the-office-practiced-its-paper-downtime-steps-and-what-it-changed-afterward-at-a-counseling-practice)."
      ),
      p(
        "The website has the same need, and [website backups, uptime monitoring and maintenance](/guides/website-backups-uptime-monitoring-and-maintenance-for-a-medical-practice) describes a yearly recovery drill for it. When a computer is being retired, see [a log for retiring or selling an old office computer](/guides/a-one-page-log-for-retiring-or-selling-an-old-office-computer-phone-or-copier-so-stored-client-information-is-removed-first-at-a-primary-care-practice), since old backups can hide there."
      ),
    ],
    faqs: [
      {
        q: "Is testing a backup required?",
        a: "The backup itself is required at 164.308(a)(7)(ii)(A). Periodic testing at (D) is addressable. A dated opening check is how most small offices show the copy is retrievable.",
      },
      {
        q: "Who should do the check?",
        a: "Someone other than the person who runs the backup, with the vendor or adviser on call. A second pair of eyes is the point.",
      },
      {
        q: "Can the vendor just tell us it works?",
        a: "Their report is useful, but it is not the same as the office seeing a record open. Keep the report and the page together.",
      },
      {
        q: "Should we restore the whole system?",
        a: "Not for this page. Opening one copy and finding one entry is enough for a routine check. A fuller restore belongs in the recovery plan.",
      },
      {
        q: "Where do we keep the page?",
        a: "With the other security paperwork, somewhere two people can open it, for as long as the practice keeps those records.",
      },
    ],
    citations: [CFR_308],
    links: [
      g("website-backups-uptime-monitoring-and-maintenance-for-a-medical-practice", "Website Backups And Maintenance", "The same habit for the website."),
      g("a-one-page-log-for-retiring-or-selling-an-old-office-computer-phone-or-copier-so-stored-client-information-is-removed-first-at-a-primary-care-practice", "Retiring An Old Office Computer", "Removing stored information first."),
      g("a-one-page-paper-downtime-procedure-for-the-front-desk-when-the-scheduling-or-records-system-is-unavailable-at-a-primary-care-practice", "Paper Downtime Procedure For The Front Desk", "When the system is unavailable."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2693 restore order
  {
    slug: "a-one-page-order-for-what-the-office-restores-first-after-a-loss-of-data-and-who-decides-at-a-counseling-practice",
    keyword: "order for what the office restores first after a loss of data and who decides at a counseling practice",
    category: "Playbook",
    title: "One-Page Order For What The Office Restores First",
    metaTitle: "What To Restore First After Data Loss",
    metaDescription:
      "One-page order for what a counseling office restores first after a loss of data, and who decides. Call (561) 291-2681.",
    answer:
      "Section 164.308(a)(7)(ii)(B) requires procedures to restore any loss of data, and (E) asks the practice to assess how critical each application and data set is. Keep one page that lists what comes back first, second and third, who decides when the order changes and who is told.",
    author: AUTHOR,
    publishDate: PUB,
    dateModified: "2026-12-18",
    readMinutes: 6,
    sections: [
      h2("When everything is down, something comes first"),
      p(
        "After a lost drive, a failed update or a ransomware message, a counseling office wants everything back at once. That is not how restoring works. Systems come back one at a time, and the office will be asked, in a stressed moment, which one should be first. A page written on a calm day answers that."
      ),
      p(
        "This guide is for the owner or office manager of a counseling practice who wants a one-page order of restoring. It is general office guidance, not legal advice. The adviser or vendor does the technical work, and this page tells them what the office needs first."
      ),
      h2("What the rule says"),
      p(
        "The contingency plan standard at 45 CFR 164.308(a)(7) includes a disaster recovery plan, which is required and reads as procedures to restore any loss of data. It also lists an applications and data criticality analysis, marked addressable, which asks the practice to assess the relative criticality of specific applications and data in support of the other parts of the plan."
      ),
      p(
        "Relative criticality is a plain idea. Which things does the office need first, and which can wait a day? The page writes the answer down."
      ),
      h2("Building the order"),
      ol(
        "List every system and file set the office uses, such as the scheduling program, the notes system, billing, email, the phone system and shared documents.",
        "For each one, write what the office cannot do while it is down.",
        "Sort them into first, second and third, using that answer.",
        "Next to each, write the person who confirms it is working once it returns.",
        "Name who decides if the order has to change on the day, and a backup for that person."
      ),
      h3("Questions that help you sort"),
      ul(
        "Can the office reach a client who has an appointment today?",
        "Can staff see the schedule, even on paper?",
        "Can the office receive messages and calls?",
        "Can billing wait a few days without harm?"
      ),
      h2("A sample layout"),
      table(
        ["Order", "What goes on the line"],
        ["First", "What the office needs to run the day: schedule and contact details."],
        ["Second", "What clinicians need to continue their work."],
        ["Third", "Billing, reports and older files."],
        ["Decides", "A named person, with a backup."],
        ["Told", "The adviser, the vendor, and the staff in a set order."]
      ),
      p(
        "The list above is an example of the shape. The order for your office is yours, and a counseling practice may sort differently from a primary care one."
      ),
      h3("Test the order on paper"),
      p(
        "Once a year, read the order aloud and ask whether the office could work for a morning if only the first item came back. If the answer is no, sort again. Then pretend each system is down in turn and see who the page tells you to call. The exercise takes a quarter of an hour and finds missing phone numbers before a real loss does."
      ),
      p(
        "Ask clinicians separately from the front desk. Their first item is often different, and the page should show both views before a final order is chosen. Add a practice of the paper steps, recorded on [a one-page record of the date the office practiced its paper downtime steps](/guides/a-one-page-record-of-the-date-the-office-practiced-its-paper-downtime-steps-and-what-it-changed-afterward-at-a-counseling-practice), to the same yearly session."
      ),
      h2("Who decides, and who is told"),
      p(
        "One person decides, so staff are not asked to choose between the owner and the manager. Write the name and the backup, and put both phone numbers on the page. Below that, list who is told in what order: the adviser first, then staff, and then anyone outside the office the practice's own plan says to tell."
      ),
      p(
        "The breach rules may apply if the loss involved an unauthorized outsider, and the adviser decides that. This page covers restoring, not the notice."
      ),
      h2("Tie it to the other pages"),
      p(
        "The order assumes there is a copy to restore, which is why [a record that a backup copy can be opened](/guides/a-one-page-record-of-the-date-the-office-checked-that-a-backup-copy-of-the-records-can-be-opened-at-a-primary-care-practice) sits beside it. While restoring takes place, staff can work from [a paper downtime procedure for the front desk](/guides/a-one-page-paper-downtime-procedure-for-the-front-desk-when-the-scheduling-or-records-system-is-unavailable-at-a-primary-care-practice), and the website side has its own steps in [what a practice does when its website goes down during office hours](/guides/what-a-medical-practice-does-when-its-website-goes-down-during-office-hours)."
      ),
      p(
        "Read the page aloud once a year with everyone who has a name on it, correct what has changed, and write the new date at the bottom. Add a line naming who may enter the building to start the restore, using [a note on who may enter the building and the records room after an emergency](/guides/a-one-page-note-on-who-may-enter-the-building-and-the-records-room-after-an-emergency-to-restore-records-and-how-it-is-written-down-at-a-primary-care-practice)."
      ),
    ],
    faqs: [
      {
        q: "Is a restore order required?",
        a: "The disaster recovery plan at 164.308(a)(7)(ii)(B) is required, and the criticality analysis at (E) is addressable. A one-page order is a plain way to document both.",
      },
      {
        q: "Who writes the order?",
        a: "The owner or office manager, with the adviser checking that it can be done. The office knows what it needs first. The adviser knows what is possible.",
      },
      {
        q: "Should clinicians be involved?",
        a: "Yes. Ask each one what they need first, and put the answers on the page. They will know things the manager does not.",
      },
      {
        q: "Does the page include passwords?",
        a: "No. Keep credentials out of it. The page names systems and people, never secrets.",
      },
      {
        q: "How often should it be updated?",
        a: "Once a year and whenever a system is added or replaced.",
      },
    ],
    citations: [CFR_308],
    links: [
      g("a-one-page-record-of-the-date-the-office-checked-that-a-backup-copy-of-the-records-can-be-opened-at-a-primary-care-practice", "Record That A Backup Copy Can Be Opened", "The copy this page depends on."),
      g("a-one-page-paper-downtime-procedure-for-the-front-desk-when-the-scheduling-or-records-system-is-unavailable-at-a-primary-care-practice", "Paper Downtime Procedure", "Working while systems return."),
      g("what-a-medical-practice-does-when-its-website-goes-down-during-office-hours", "When The Website Goes Down", "The website side of recovery."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2694 emergency access
  {
    slug: "a-one-page-note-on-how-staff-reach-records-during-an-emergency-when-the-usual-sign-in-is-not-working-at-a-primary-care-practice",
    keyword: "how staff reach records during an emergency when the usual sign-in is not working at a primary care practice",
    category: "Playbook",
    title: "One-Page Note On Reaching Records When Sign-In Fails",
    metaTitle: "Emergency Records Access When Sign-In Fails",
    metaDescription:
      "One-page note on how staff reach records during an emergency when the usual sign-in is not working. Call (561) 291-2681.",
    answer:
      "Section 164.312(a)(2)(ii) requires an emergency access procedure: procedures for obtaining necessary electronic health information during an emergency. Keep one page that says who may use it, how it is approved, what it opens, how long it lasts and how each use is written down afterward.",
    author: AUTHOR,
    publishDate: PUB,
    dateModified: "2026-12-18",
    readMinutes: 6,
    sections: [
      h2("The sign-in is down and a visit is under way"),
      p(
        "Every office has a morning when the usual sign-in does not work. The identity service is down, the one person who holds the administrator password is out, or a phone that approves logins is lost. The question in that moment is how the right person reaches the records the office needs without opening the doors for everyone."
      ),
      p(
        "This guide is for the owner or office manager of a primary care practice who wants one page that answers it. It is general office guidance, not legal advice. The practice's adviser decides what the emergency route is in the records system, and this page records the decision."
      ),
      h2("What the rule says"),
      p(
        "The access control standard at 45 CFR 164.312(a) includes a required specification, emergency access procedure. It reads as: establish, and implement as needed, procedures for obtaining necessary electronic protected health information during an emergency."
      ),
      p(
        "The rule does not define the route. It requires that one exists, so the office can say who may use it and what happens when they do."
      ),
      h2("What the page says"),
      ol(
        "Who may use the emergency route, by job title, with a backup.",
        "Who approves its use, and how to reach that person at any hour.",
        "What the route opens, and what it does not.",
        "How long it lasts before it must be turned off.",
        "Who turns it off and writes it down."
      ),
      h3("Keep it narrow"),
      p(
        "An emergency route should be the smallest door that solves the problem. If the issue is that a clinician cannot sign in, the route opens that clinician's usual view, not everything. Ask the adviser whether the system can limit the route and for how long."
      ),
      h2("The record afterward"),
      table(
        ["Line", "What to write"],
        ["Date and time", "When the route was used."],
        ["Who used it", "A job title."],
        ["Why", "A short reason, such as the sign-in service was unavailable."],
        ["Approved by", "The person who said yes."],
        ["Turned off", "The time it ended and who did it."],
        ["Checked", "The date someone read the system's activity record for that window."]
      ),
      p(
        "Leave client names and details out of the line. The activity record in the system shows who opened what, and the page only needs to point to the date."
      ),
      h3("Who should not use it"),
      p(
        "The route is for the person who needs a record to do the job at that moment. It is not for convenience, for a manager who forgot a password or for a vendor who asks. Say so in one line on the page, so the person approving by phone has something to point to when a colleague pushes."
      ),
      p(
        "Ask the records vendor whether the system offers an emergency route and what it calls it, since the name can differ from system to system. Write the vendor's name for it on the page, so staff know the words to use when they call."
      ),
      h2("Practice it once"),
      p(
        "Choose a quiet time, with the adviser on the line, and try the route on a test account. Time how long it takes and note what the page forgot. If the route needs a phone number or a code stored somewhere, check that the place can be opened at six in the morning."
      ),
      p(
        "Write the date of the practice at the bottom of the page. Do not write any password, code or key on it. The paper side of the same practice is recorded on [a one-page record of the day the office practiced its paper downtime steps and what it changed](/guides/a-one-page-record-of-the-date-the-office-practiced-its-paper-downtime-steps-and-what-it-changed-afterward-at-a-counseling-practice)."
      ),
      h2("What it sits beside"),
      p(
        "When the problem is a longer outage, the front desk follows [a paper downtime procedure for when the scheduling or records system is unavailable](/guides/a-one-page-paper-downtime-procedure-for-the-front-desk-when-the-scheduling-or-records-system-is-unavailable-at-a-primary-care-practice). Afterward, the person who reads the activity record can use [a record of who watches repeated failed sign-ins](/guides/a-one-page-record-of-who-watches-repeated-failed-sign-ins-on-the-records-system-and-what-they-do-at-a-counseling-practice) to see whether the failed sign-ins that day were routine or not. If the building itself cannot be entered, [a note on who may enter the building and the records room after an emergency](/guides/a-one-page-note-on-who-may-enter-the-building-and-the-records-room-after-an-emergency-to-restore-records-and-how-it-is-written-down-at-a-primary-care-practice) names the people allowed in first."
      ),
      p(
        "The emergency route should also appear on [a list of what each front desk job may open](/guides/a-role-based-list-of-what-each-job-at-a-primary-care-front-desk-may-open-in-the-patient-record-so-access-stays-limited-to-what-the-job-needs), so staff see that the route is an exception to the list and is written down."
      ),
    ],
    faqs: [
      {
        q: "Is an emergency access procedure required?",
        a: "Yes. Section 164.312(a)(2)(ii) is marked required, which means the practice must establish it and implement it as needed.",
      },
      {
        q: "Does emergency mean a medical emergency?",
        a: "The rule says an emergency without defining it. The practice, with its adviser, decides what the page treats as one, and a failed sign-in during the workday is a common example.",
      },
      {
        q: "Can everyone use the route?",
        a: "No. Name the people by job title, and keep the list short. A route open to all is only a second front door.",
      },
      {
        q: "Should the page include the codes?",
        a: "Never. Say where the code is kept and who may open that place, and keep the secret itself elsewhere.",
      },
      {
        q: "What happens afterward?",
        a: "The route is turned off, a line is written and someone reads the system's activity record for that window.",
      },
    ],
    citations: [CFR_312],
    links: [
      g("a-one-page-paper-downtime-procedure-for-the-front-desk-when-the-scheduling-or-records-system-is-unavailable-at-a-primary-care-practice", "Paper Downtime Procedure", "When the system is unavailable."),
      g("a-one-page-record-of-who-watches-repeated-failed-sign-ins-on-the-records-system-and-what-they-do-at-a-counseling-practice", "Who Watches Failed Sign-Ins", "Reading the activity afterward."),
      g("a-role-based-list-of-what-each-job-at-a-primary-care-front-desk-may-open-in-the-patient-record-so-access-stays-limited-to-what-the-job-needs", "What Each Front Desk Job May Open", "The role list."),
      LOC,
    ],
  },
];
