// -- Guides batch 90 - 2026-12-17 (page factory, afternoon) --
// Guides for a primary care or counseling practice owner. Source text fetched and read on 2026-12-17
// from the Electronic Code of Federal Regulations (eCFR, 2026-12-01 version): 45 CFR 164.308(a)(5)(ii)(A)-(B) and (a)(8);
// 164.310(a)(1)-(2) and (d)(1)-(2); 164.312(a)(2)(iv) and (e)(1)-(2); 164.316(b)(2).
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
const CFR_316 = ecfr("164.316", "Policies and procedures and documentation requirements");

const LOC = { href: "/locations/medical-seo-west-palm-beach", label: "Medical SEO In West Palm Beach", description: "How we help practices get found." };
const g = (slug: string, label: string, description: string) => ({ href: `/guides/${slug}`, label, description });

const AUTHOR = "Gio LaRoche" as const;
const PUB = "2026-12-17T21:00:00Z";
const MOD = "2026-12-17";

export const guidesPartForty53: Guide[] = [
  // ---------------------------------------------------------------- 2728 computer updates
  {
    slug: "a-one-page-note-on-who-keeps-the-office-computers-updated-and-how-the-office-knows-it-was-done-at-a-primary-care-practice",
    keyword: "who keeps the office computers updated and how the office knows it was done at a primary care practice",
    category: "Checklist",
    title: "One-Page Note On Who Keeps The Office Computers Updated",
    metaTitle: "Who Keeps The Office Computers Updated, And How You Know",
    metaDescription:
      "One-page note naming who keeps office computers updated and how a primary care practice knows it was done. Call (561) 291-2681.",
    answer:
      "Section 164.308(a)(5)(ii) asks a practice to have periodic security updates and procedures for guarding against, detecting and reporting malicious software. Keep one page naming the person who keeps each office computer updated, how often they check, and where they write down the date it was done.",
    author: AUTHOR,
    publishDate: PUB,
    dateModified: MOD,
    readMinutes: 6,
    sections: [
      h2("The message nobody clicked on"),
      p(
        "Every computer in a primary care office eventually shows a small message saying that an update is waiting. The front desk clicks \"later\" because a patient is standing there. The nurse station machine has said \"later\" since the summer. Nobody is careless; nobody was ever told that updating is a named person's job, so it is everyone's job, which means it belongs to no one."
      ),
      p(
        "This guide is for the owner or office manager who wants a single page saying who keeps the computers updated and how the office would know it happened. It is general office guidance, not legal advice, and the practice's adviser and IT company decide how the rule applies to a particular office. It does not recommend any product, and it makes no claim about what any update prevents."
      ),
      h2("What the rule says"),
      p(
        "The security awareness and training standard at 45 CFR 164.308(a)(5) lists addressable items, which means the practice either carries each one out, carries out an equivalent measure, or writes down why not. Two of them matter here. One is security reminders, described as periodic security updates. The other is protection from malicious software, described as procedures for guarding against, detecting, and reporting malicious software."
      ),
      p(
        "The rule does not name a tool, a schedule or a person. That is useful for a small office, because it leaves the practice free to write the plainest routine that actually gets followed, and then to follow it."
      ),
      h2("What the page holds"),
      table(
        ["Line on the page", "What to write"],
        ["Computer", "The room and desk, for example front desk, billing or exam room two."],
        ["Who keeps it updated", "One named person, and the outside IT company if it does the work."],
        ["How often they check", "A plain interval, such as the first Monday of the month."],
        ["Where the date is written", "The log, shared sheet or ticket where each check is recorded."],
        ["Who is told if it fails", "The security official, by name and number."],
        ["Last confirmed", "The date the owner read the page."]
      ),
      p(
        "Leave passwords, account numbers and client names off the page. It describes a routine, not the contents of any system."
      ),
      h3("How the office knows it was done"),
      p(
        "A routine without a record is a hope. Ask the person who keeps the computers updated to write a date and initials after each check, or to send a short note to the owner. If an outside IT company does the work, ask it to send the same note after each visit or on a set day of the month, and keep the notes together."
      ),
      h2("Small habits that make it stick"),
      ul(
        "Pick a day that is already quiet, such as the first slow morning of the month.",
        "Name a backup for the weeks the usual person is away.",
        "Include phones and tablets used for work, not only desktop computers.",
        "Read the log aloud at a quarterly staff meeting for one minute."
      ),
      p(
        "A computer that has to be restarted to finish an update should be restarted at closing time, not left for the next morning. The closing routine in [a closing-time walk-through for the front desk](/guides/a-closing-time-walk-through-checklist-for-a-primary-care-front-desk-so-screens-papers-and-fax-trays-are-safeguarded-each-evening) is a natural place to add that line."
      ),
      h2("Where this page fits"),
      p(
        "Updates are one routine among several. The person who answers for all of them is the one named in [a note naming the person responsible for office security](/guides/a-one-page-note-naming-the-person-responsible-for-office-security-a-backup-and-how-staff-reach-them-at-a-primary-care-practice), and a staff member who thinks something odd happened after a message should follow [what staff do when a suspicious attachment or link is opened by mistake](/guides/a-one-page-note-naming-what-staff-do-when-a-suspicious-attachment-or-link-is-opened-by-mistake-at-a-counseling-practice)."
      ),
      p(
        "When the office takes inventory of where records live, the list in [a plain-words inventory of where client information lives](/guides/a-plain-words-inventory-of-where-client-information-lives-in-a-small-practice-as-the-first-page-of-a-security-risk-analysis) gives you every computer that belongs on this page. A yearly look at the whole set, as described in [a yearly look-back at what changed in the office systems](/guides/a-one-page-yearly-look-back-that-records-what-changed-in-the-office-systems-and-whether-the-security-routines-still-fit-at-a-counseling-practice), catches any machine that was added without being added to the list."
      ),
    ],
    faqs: [
      {
        q: "Does the rule say how often computers must be updated?",
        a: "No. Section 164.308(a)(5)(ii)(A) says periodic security updates and leaves the interval to the practice. Choose one the person responsible will keep, write it on the page, and have your IT company confirm it suits your setup.",
      },
      {
        q: "Who should keep the computers updated in a small office?",
        a: "One named staff member who is in the building, with the outside IT company as helper if you have one. The page names the person, because a shared duty tends to go undone until something goes wrong.",
      },
      {
        q: "Do phones and tablets belong on the page?",
        a: "Yes, if staff use them for work or to reach the records system. List each one with its owner, the same as a desktop computer, so the check covers every device that touches the practice's information.",
      },
      {
        q: "Does this page promise that updates keep the office safe?",
        a: "No. It records that a routine exists and that someone followed it. The practice's IT company can explain what a particular update does, and the page makes no claim about outcomes.",
      },
      {
        q: "What if an update is skipped for a month?",
        a: "Write the skip and the reason on the log, tell the security official, and do the check at the next opportunity. An honest gap in the record is more useful than a tidy page that hides one.",
      },
    ],
    citations: [CFR_308],
    links: [
      g("a-one-page-note-naming-the-person-responsible-for-office-security-a-backup-and-how-staff-reach-them-at-a-primary-care-practice", "Who Is Responsible For Office Security", "The named person behind the routines."),
      g("a-one-page-record-of-where-each-office-computer-sits-who-may-use-it-and-what-keeps-others-away-at-a-counseling-practice", "Where Each Office Computer Sits", "The list of machines."),
      g("a-one-page-security-reminder-note-the-privacy-official-sends-to-all-staff-with-the-date-and-who-received-it-at-a-primary-care-practice", "A Security Reminder Note To Staff", "Periodic reminders in writing."),
      LOC,
    ],
  },
  // ---------------------------------------------------------------- 2729 laptop/tablet out of office
  {
    slug: "a-one-page-record-of-who-takes-a-laptop-or-tablet-out-of-the-office-when-and-when-it-comes-back-at-a-counseling-practice",
    keyword: "record of who takes a laptop or tablet out of the office and when it comes back at a counseling practice",
    category: "Checklist",
    title: "One-Page Record Of Who Takes A Laptop Or Tablet Out Of The Office",
    metaTitle: "Record Of Who Takes A Laptop Or Tablet Out Of The Office",
    metaDescription:
      "One-page record of who takes a laptop or tablet out of the office, when, and when it comes back at a counseling practice. Call (561) 291-2681.",
    answer:
      "Section 164.310(d)(2)(iii) asks a practice to maintain a record of the movements of hardware and electronic media and any person responsible for them. For a counseling practice that means one sheet showing who took each laptop or tablet out, the dates out and back, and who confirmed its return.",
    author: AUTHOR,
    publishDate: PUB,
    dateModified: MOD,
    readMinutes: 6,
    sections: [
      h2("The tablet that went home for the weekend"),
      p(
        "A counselor takes the office tablet to a training day. A manager carries a laptop home to finish the schedule. A new hire borrows a second tablet for two weeks while a first one is repaired. In each case a device that may hold client information leaves the building, and the office learns where it is only by remembering who asked."
      ),
      p(
        "This guide is for the owner of a counseling practice who wants a simple sign-out record for portable equipment. It is general office guidance, not legal advice, and the practice's adviser decides how the rule applies to a particular office. It says nothing about the contents of any device and asks the office to record none."
      ),
      h2("What the rule says"),
      p(
        "The device and media controls standard at 45 CFR 164.310(d)(1) asks a practice to govern the receipt and removal of hardware and electronic media that contain electronic protected health information into and out of the facility, and the movement of these items within the facility. One of its addressable specifications, accountability, reads as maintaining a record of the movements of hardware and electronic media and any person responsible therefore."
      ),
      p(
        "The words that carry the weight are movement and person responsible. A page that shows what left, who took it, and who is answerable for it meets the plain sense of that sentence."
      ),
      h2("What the sign-out page holds"),
      table(
        ["Column", "What to write"],
        ["Device", "The label you gave it, such as Tablet 2 or Laptop B, never a serial number copied from a bill."],
        ["Taken by", "The staff member's name."],
        ["Date and time out", "When the device left the front door."],
        ["Reason", "A short phrase, such as a training day or an offsite meeting."],
        ["Date and time back", "Filled in on return."],
        ["Confirmed by", "A second person who saw it come back and initialed."]
      ),
      p(
        "Keep the sheet at the front desk or in a shared file that the office manager checks. Do not write what the device holds or whose records it can reach."
      ),
      h3("Five rules that keep the page honest"),
      ol(
        "A device never leaves without a line on the page.",
        "Whoever signs it out is responsible until someone else initials the return.",
        "A device that is not back by the stated date is raised with the security official the same day.",
        "A device that changes hands outside the office, even to a colleague, is written down as a new line.",
        "The office manager reads the page at the end of each week and initials it."
      ),
      h2("What to do when a device does not come back"),
      p(
        "Start with a phone call to the person who signed it out. If the device is lost or stolen, follow the office's incident steps and tell the security official at once. The page proves who had the device and when, which is exactly what an adviser will ask for first. The steps for reporting are covered in [a note naming what staff do when a suspicious attachment or link is opened by mistake](/guides/a-one-page-note-naming-what-staff-do-when-a-suspicious-attachment-or-link-is-opened-by-mistake-at-a-counseling-practice), and the same reporting habit applies to a missing device."
      ),
      h2("Fit it with the rest of your paperwork"),
      p(
        "A sign-out sheet for portable equipment covers devices that come and go. Fixed machines stay on the list in [a record of where each office computer sits](/guides/a-one-page-record-of-where-each-office-computer-sits-who-may-use-it-and-what-keeps-others-away-at-a-counseling-practice), and a device that is being sold or recycled belongs on [a log for retiring or selling an old office computer, phone or copier](/guides/a-one-page-log-for-retiring-or-selling-an-old-office-computer-phone-or-copier-so-stored-client-information-is-removed-first-at-a-primary-care-practice)."
      ),
      p(
        "Staff who take devices out should also know what the office expects once they are away from the building. A line in the new staff packet, alongside the training record described in [a privacy training log for new front desk staff](/guides/a-one-page-privacy-training-log-for-new-front-desk-staff-at-a-primary-care-practice), is a simple way to say so."
      ),
    ],
    faqs: [
      {
        q: "Is a sign-out sheet required by the rule?",
        a: "Section 164.310(d)(2)(iii) is addressable and asks for a record of movements of hardware and electronic media. A sign-out sheet is one plain way to keep that record. The practice's adviser can say whether another measure fits the office better.",
      },
      {
        q: "Does the sheet need serial numbers?",
        a: "No. A label such as Tablet 2 is enough for the sheet. Keep any serial numbers in the office's equipment list, and keep the sign-out page free of anything that could identify a client.",
      },
      {
        q: "What about a counselor's own phone?",
        a: "A personal phone used for work is a device that touches the practice's information. Ask the practice's adviser how to treat it, and write the agreed answer on the page so staff know the rule.",
      },
      {
        q: "Who should confirm the return?",
        a: "A second person, such as the office manager, who saw the device come back and initials the line. A return confirmed only by the person who took the device is a weaker record.",
      },
      {
        q: "How long should the sheet be kept?",
        a: "Keep it with the other security paperwork. Section 164.316 sets a six-year retention period for required documentation, and the practice's adviser can confirm whether this sheet falls under it.",
      },
    ],
    citations: [CFR_310, CFR_316],
    links: [
      g("a-one-page-record-of-where-each-office-computer-sits-who-may-use-it-and-what-keeps-others-away-at-a-counseling-practice", "Where Each Office Computer Sits", "The list of fixed machines."),
      g("a-one-page-log-for-retiring-or-selling-an-old-office-computer-phone-or-copier-so-stored-client-information-is-removed-first-at-a-primary-care-practice", "Log For Retiring An Old Office Device", "The end of a device's life."),
      g("a-one-page-retention-calendar-for-privacy-documents-and-logs-at-a-counseling-practice-so-nothing-is-discarded-before-six-years", "Retention Calendar For Privacy Documents", "How long to keep the sheet."),
      LOC,
    ],
  },
  // ---------------------------------------------------------------- 2730 media re-use
  {
    slug: "a-one-page-note-on-what-staff-do-before-a-flash-drive-or-backup-disk-is-used-again-at-a-primary-care-practice",
    keyword: "what staff do before a flash drive or backup disk is used again at a primary care practice",
    category: "Checklist",
    title: "One-Page Note On What Staff Do Before A Flash Drive Or Backup Disk Is Used Again",
    metaTitle: "Before A Flash Drive Or Backup Disk Is Used Again",
    metaDescription:
      "One-page note on what staff do before a flash drive or backup disk is used again at a primary care practice. Call (561) 291-2681.",
    answer:
      "Section 164.310(d)(2)(ii) requires procedures for the removal of electronic protected health information from electronic media before the media are made available for re-use. Keep one page naming who clears a flash drive or backup disk, how they confirm it, and where the date is written.",
    author: AUTHOR,
    publishDate: PUB,
    dateModified: MOD,
    readMinutes: 6,
    sections: [
      h2("The drive in the drawer"),
      p(
        "Almost every office has one: a small flash drive in the supply drawer, a backup disk on a shelf, a memory card from an old scanner. Someone used it last spring to move a spreadsheet, and now someone else wants it to carry a poster file to the print shop. Nobody knows what is still on it, and nobody wrote down who is allowed to wipe it."
      ),
      p(
        "This guide is for a primary care practice owner who wants one page that says what happens before any removable storage is used again. It is general office guidance, not legal advice. The practice's adviser and IT company decide how the rule applies and which method of clearing a device fits the office, and this page does not describe a technical method."
      ),
      h2("What the rule says"),
      p(
        "The device and media controls standard at 45 CFR 164.310(d)(1) includes a media re-use specification marked required, which is different from the addressable items around it. It reads as implementing procedures for the removal of electronic protected health information from electronic media before the media are made available for re-use."
      ),
      p(
        "Required means the practice cannot skip it with a written reason. It also means the page should exist even in an office that rarely touches removable storage, because the day someone borrows a drive is the day the procedure matters."
      ),
      h2("What the page holds"),
      table(
        ["Line on the page", "What to write"],
        ["Who may clear removable storage", "One named person, plus the IT company if it does the work."],
        ["What counts as removable storage", "Flash drives, backup disks, memory cards, external drives."],
        ["Before any re-use", "The device goes to that person first, never straight to the next user."],
        ["How it is confirmed", "The method the IT company recommends, and who checked the result."],
        ["Where it is recorded", "A log line with the device label, the date and the initials."],
        ["Last confirmed", "The date the owner read the page."]
      ),
      p(
        "Leave out what any device held. The log shows that a clearing step happened, not the information that was cleared."
      ),
      h3("A simple order of steps"),
      ol(
        "A staff member who wants to re-use a drive hands it to the named person.",
        "That person clears it by the method the IT company has agreed, or sets it aside for the IT company.",
        "A second person looks at the result on the screen and initials the log.",
        "Only then does the device go into the supply drawer or to the next user.",
        "A drive nobody can account for is not re-used at all and goes to the retiring log."
      ),
      h2("Mistakes the page prevents"),
      ul(
        "Handing a used drive to a vendor, a student or a family member to carry something else.",
        "Using one drive for both a backup and everyday file moving.",
        "Re-using a disk after a quick delete that only hides the files from view.",
        "Letting an unlabeled drive sit in a shared drawer."
      ),
      p(
        "The last one is the quiet danger. Label every removable device and keep them in one place, so the page has something to point to. A device that is retired for good, rather than re-used, belongs on [a log for retiring or selling an old office computer, phone or copier](/guides/a-one-page-log-for-retiring-or-selling-an-old-office-computer-phone-or-copier-so-stored-client-information-is-removed-first-at-a-primary-care-practice)."
      ),
      h2("How it sits with your backups"),
      p(
        "A backup disk is the most important removable device the office owns, so it should never be cleared and re-used without the owner knowing. Before any backup disk is cleared, confirm that a newer copy exists and opens, using the routine in [a record of the date the office checked that a backup copy can be opened](/guides/a-one-page-record-of-the-date-the-office-checked-that-a-backup-copy-of-the-records-can-be-opened-at-a-primary-care-practice)."
      ),
      p(
        "Staff should also know that a drive handed back by a departing colleague counts as removable storage under this page. The day-of-leaving steps in [a checklist for the day a staff member leaves](/guides/a-one-page-checklist-for-the-day-a-staff-member-leaves-that-ends-their-access-to-systems-accounts-and-the-building-at-a-primary-care-practice) can include a line to collect any drive."
      ),
    ],
    faqs: [
      {
        q: "Is the media re-use step optional for a small office?",
        a: "No. Section 164.310(d)(2)(ii) is marked required, unlike the addressable items near it. A small office still writes a short procedure, and the practice's adviser can confirm what fits the setup.",
      },
      {
        q: "Does deleting the files count as clearing a drive?",
        a: "The rule asks for removal of the information before re-use, and it does not name a method. Ask the IT company which method it uses for each kind of device and write that answer on the page.",
      },
      {
        q: "Who should clear removable storage?",
        a: "One named person, with the IT company as helper if you use one. A second person looks at the result and initials the log, so no clearing step depends on a single pair of eyes.",
      },
      {
        q: "What if nobody knows what is on an old drive?",
        a: "Do not re-use it. Put it with the retiring log, label it, and let the IT company handle it. An unknown drive is a reason to stop, not a reason to guess.",
      },
      {
        q: "Does the page need to list every drive?",
        a: "A simple list of labeled removable devices makes the page far easier to follow. It can sit beside the log, with a label and a storage place for each one.",
      },
    ],
    citations: [CFR_310],
    links: [
      g("a-one-page-log-for-retiring-or-selling-an-old-office-computer-phone-or-copier-so-stored-client-information-is-removed-first-at-a-primary-care-practice", "Log For Retiring An Old Office Device", "When a device leaves for good."),
      g("a-one-page-record-of-the-date-the-office-checked-that-a-backup-copy-of-the-records-can-be-opened-at-a-primary-care-practice", "Check That A Backup Copy Opens", "Before any backup disk is cleared."),
      g("a-plain-words-inventory-of-where-client-information-lives-in-a-small-practice-as-the-first-page-of-a-security-risk-analysis", "Where Client Information Lives", "Find every place a copy may sit."),
      LOC,
    ],
  },
  // ---------------------------------------------------------------- 2731 protect equipment and records rooms
  {
    slug: "a-one-page-note-on-how-the-office-protects-the-equipment-and-records-rooms-when-no-one-is-there-at-a-counseling-practice",
    keyword: "how the office protects the equipment and records rooms when no one is there at a counseling practice",
    category: "Checklist",
    title: "One-Page Note On Protecting Equipment And Records Rooms After Hours",
    metaTitle: "Protecting Equipment And Records Rooms After Hours",
    metaDescription:
      "One-page note on how a counseling practice protects equipment and records rooms when no one is there. Call (561) 291-2681.",
    answer:
      "Section 164.310(a)(2)(ii) asks a practice to have policies and procedures to safeguard the facility and the equipment in it from unauthorized physical access, tampering and theft. Keep one page listing each room that holds equipment or records, what protects it after hours, and who checks.",
    author: AUTHOR,
    publishDate: PUB,
    dateModified: MOD,
    readMinutes: 6,
    sections: [
      h2("From the last client out to the first one in"),
      p(
        "A counseling office is quiet and unstaffed for far more hours than it is open. Between the last evening session and the first morning one, a server closet, a records room and a row of desktop computers sit alone behind a door and a lock. The owner knows what protects them. Nobody else does, which makes the protection a habit instead of a procedure."
      ),
      p(
        "This guide is for the owner of a counseling practice who wants one page that lists the rooms holding equipment or records, what protects each one when nobody is present, and who looks. It is general office guidance, not legal advice, and the practice's adviser decides how the rule applies. It does not recommend an alarm company, a lock brand or any product."
      ),
      h2("What the rule says"),
      p(
        "The facility access controls standard at 45 CFR 164.310(a)(1) asks a practice to limit physical access to its electronic information systems and the buildings that house them, while making sure properly authorized access is allowed. Its facility security plan specification, which is addressable, reads as policies and procedures to safeguard the facility and the equipment therein from unauthorized physical access, tampering, and theft."
      ),
      p(
        "The page this guide describes is a plain facility security plan for a small office. It states what exists and who is responsible, and it leaves the details of locks and alarms to the people who install them."
      ),
      h2("What the page holds"),
      table(
        ["Room or area", "What the page says"],
        ["Records room or cabinet", "What closes it, who holds the means to open it."],
        ["Equipment closet", "Whether it is locked and where it is out of public view."],
        ["Front desk and shared computers", "Screens locked, devices secured or put away at closing."],
        ["Windows and back door", "Who confirms they are closed and locked at the end of the day."],
        ["Alarm or camera, if any", "Who has the code and who is called if it sounds."],
        ["Who checks", "A named person for closing and a backup."]
      ),
      p(
        "A single line per room is enough. The page is a map of who is responsible, not a diagram of the building."
      ),
      h3("Questions to answer for each room"),
      ul(
        "What would someone have to get past to reach the equipment or records?",
        "Is anything left out in plain view that should be put away?",
        "Who last confirmed the room was secure, and when?",
        "What happens if a door, window or lock is found damaged?"
      ),
      h2("Mistakes that show up on a walk-through"),
      p(
        "Walk the office once at closing, with the page in hand, and compare what you see to what it says. The usual gaps are small: a back door propped open for deliveries, a laptop left on a desk for the weekend, a cabinet key kept in an unlocked drawer, a wall calendar showing a code. None of them needs a purchase to fix."
      ),
      p(
        "If something is found broken, the repair belongs on [a record of repairs to locks, doors and walls](/guides/a-one-page-record-of-repairs-to-locks-doors-and-walls-that-protect-client-records-at-a-counseling-practice-with-the-date-and-who-approved), with the date and who approved it."
      ),
      h2("Where this page sits"),
      p(
        "This page covers the rooms and the equipment in them. Who holds the keys and codes is a separate page, [a record of who holds keys, door codes and badges](/guides/a-one-page-record-of-who-holds-keys-door-codes-and-badges-at-a-counseling-practice-so-physical-safeguards-stay-current), and the evening checklist for desks and screens is [a closing-time walk-through for the front desk](/guides/a-closing-time-walk-through-checklist-for-a-primary-care-front-desk-so-screens-papers-and-fax-trays-are-safeguarded-each-evening)."
      ),
      p(
        "Read the three together once a year, along with the look-back described in [a yearly look-back at what changed in the office systems](/guides/a-one-page-yearly-look-back-that-records-what-changed-in-the-office-systems-and-whether-the-security-routines-still-fit-at-a-counseling-practice), because a new room, a new tenant or a moved cabinet changes what protects what."
      ),
    ],
    faqs: [
      {
        q: "Is a facility security plan required for a small office?",
        a: "Section 164.310(a)(2)(ii) is addressable. The practice carries it out, carries out an equivalent measure, or writes down why not. For a small office, a one-page room list is a plain way to carry it out.",
      },
      {
        q: "Does the page have to name the alarm company?",
        a: "No. It needs to say whether an alarm exists, who has the code and who is called. Leave the code itself off the page, since the page may be seen by people who should not have it.",
      },
      {
        q: "What counts as equipment on the page?",
        a: "Computers, phones used for work, the router and network closet, printers and copiers that store files, and any removable storage. List the room each one sits in rather than every device.",
      },
      {
        q: "How is this different from the keys and badges record?",
        a: "The keys page says who holds the means to enter. This page says what protects each room when no one is there and who checks. Each answers a different question, and the office needs both.",
      },
      {
        q: "Who should walk the office with the page?",
        a: "The owner or office manager, once a quarter and after any change to the space. A second person who has never closed the office often sees gaps the usual closer no longer notices.",
      },
    ],
    citations: [CFR_310],
    links: [
      g("a-one-page-record-of-who-holds-keys-door-codes-and-badges-at-a-counseling-practice-so-physical-safeguards-stay-current", "Who Holds Keys, Codes And Badges", "Who can enter."),
      g("a-one-page-record-of-repairs-to-locks-doors-and-walls-that-protect-client-records-at-a-counseling-practice-with-the-date-and-who-approved", "Record Of Repairs To Locks And Doors", "Fixes with dates."),
      g("a-closing-time-walk-through-checklist-for-a-primary-care-front-desk-so-screens-papers-and-fax-trays-are-safeguarded-each-evening", "Closing-Time Walk-Through Checklist", "The evening routine."),
      LOC,
    ],
  },
  // ---------------------------------------------------------------- 2732 repair person / vendor check
  {
    slug: "a-one-page-note-on-how-the-office-checks-a-repair-person-or-vendor-before-they-enter-rooms-with-computers-at-a-primary-care-practice",
    keyword: "how the office checks a repair person or vendor before they enter rooms with computers at a primary care practice",
    category: "Checklist",
    title: "One-Page Note On Checking A Repair Person Before They Enter A Computer Room",
    metaTitle: "Checking A Repair Person Before They Enter Computer Rooms",
    metaDescription:
      "One-page note on how a primary care practice checks a repair person or vendor before they enter rooms with computers. Call (561) 291-2681.",
    answer:
      "Section 164.310(a)(2)(iii) asks a practice to have procedures to control and validate a person's access to facilities based on their role or function, including visitor control. Keep one page saying who confirms a repair person or vendor is expected, who escorts them, and where the visit is written down.",
    author: AUTHOR,
    publishDate: PUB,
    dateModified: MOD,
    readMinutes: 6,
    sections: [
      h2("The person in the work shirt"),
      p(
        "A copier technician arrives to fix a paper jam. An electrician checks a panel behind the front desk. Someone says they are from the internet company and need to see the router. Each is wearing a shirt that looks official, and each is walking toward a room with computers in it. At a busy primary care front desk, the easiest thing in the world is to point down the hall."
      ),
      p(
        "This guide is for the owner or office manager who wants one page that says how the office checks a repair person or vendor before they enter. It is general office guidance, not legal advice, and the practice's adviser decides how the rule applies. It does not tell anyone how to screen a person's background, and it names no identification service."
      ),
      h2("What the rule says"),
      p(
        "The facility access controls standard at 45 CFR 164.310(a) includes an addressable specification for access control and validation procedures. It reads as procedures to control and validate a person's access to facilities based on their role or function, including visitor control, and control of access to software programs for testing and revision."
      ),
      p(
        "The phrase based on their role or function is the useful one here. A repair person has a function: one task, in one place. The page records what that task is and keeps the visit to it."
      ),
      h2("What the page holds"),
      table(
        ["Step", "What the page says"],
        ["Expected?", "Who at the practice booked the visit, and how the front desk finds out."],
        ["Who they are", "Company name and the name of the person, checked against the booking."],
        ["Where they may go", "The one room or equipment the visit covers."],
        ["Escort", "A named staff member stays with them while computers are in view."],
        ["Sign-in", "Name, company, time in, time out on the visitor sheet."],
        ["After the visit", "The escort writes what was done in the repair record."]
      ),
      p(
        "The checking is plain: the visit was booked, the name matches, the work fits the room. No special equipment is involved."
      ),
      h3("What the front desk says"),
      ul(
        "\"Thank you for coming. Who asked you to visit us?\"",
        "\"Let me confirm with our office manager, one moment.\"",
        "\"Please sign in, and someone will walk you back.\""
      ),
      p(
        "A short script helps a new front desk worker stay polite and still stop the visit until the booking is confirmed. A real vendor will not mind the pause."
      ),
      h2("When the visit is a surprise"),
      p(
        "A visit nobody booked waits at the front until a named person confirms it. If nobody can, the visitor is thanked and asked to schedule through the office manager. The same rule covers someone who calls and says they are on the way. A pause at the counter costs a few minutes, and the page tells the staff member that the pause is expected."
      ),
      p(
        "Some visits involve work on the computers themselves. For those, the practice should know what the vendor can see and handle, and whether a business associate agreement is needed, which the office can track on [a list of website and software vendors the practice reviews for a business associate agreement](/guides/a-one-page-list-of-website-and-software-vendors-a-primary-care-practice-reviews-for-a-business-associate-agreement)."
      ),
      h2("Where the record goes"),
      p(
        "Each visit leaves two lines: one on the visitor sheet and one in the repair record. The sheet is explained in [a record of when the visitor sign-in sheet was replaced and where old sheets are kept](/guides/a-one-page-record-of-when-the-visitor-sign-in-sheet-was-replaced-and-where-old-sheets-are-kept-at-a-primary-care-practice), and the repair side is covered in [a record of repairs to locks, doors and walls](/guides/a-one-page-record-of-repairs-to-locks-doors-and-walls-that-protect-client-records-at-a-counseling-practice-with-the-date-and-who-approved), which also fits repairs to equipment rooms."
      ),
      p(
        "Review the page when a vendor changes or a new service starts, and tell new front desk staff about it on their first day alongside the other items in the training record."
      ),
    ],
    faqs: [
      {
        q: "Does the rule require a visitor log?",
        a: "Section 164.310(a)(2)(iii) is addressable and mentions visitor control. A sign-in sheet with an escort is a common plain way to carry it out. The practice's adviser can say whether something else fits better.",
      },
      {
        q: "How does the front desk check a repair person is real?",
        a: "By confirming the visit was booked by someone at the practice, and that the name and company match the booking. If nobody can confirm it, the visitor waits or is asked to reschedule through the office manager.",
      },
      {
        q: "Should the repair person be escorted every time?",
        a: "Whenever computers, records or the network closet are within view, yes. A named escort stays for the whole visit and writes down what was done in the repair record.",
      },
      {
        q: "What about the cleaning crew?",
        a: "Treat a recurring vendor the same way: a named company, a booked schedule, rooms they may enter and rooms they may not. The practice's adviser can say whether an agreement is needed for the service.",
      },
      {
        q: "Does the page need the visitor's identification?",
        a: "The page needs a name, company, and the booked purpose. Whether to ask for identification is the practice's decision, and the page should say what the office does so every front desk worker acts the same way.",
      },
    ],
    citations: [CFR_310],
    links: [
      g("a-one-page-record-of-when-the-visitor-sign-in-sheet-was-replaced-and-where-old-sheets-are-kept-at-a-primary-care-practice", "The Visitor Sign-In Sheet", "Where each visit is signed."),
      g("a-one-page-list-of-website-and-software-vendors-a-primary-care-practice-reviews-for-a-business-associate-agreement", "Vendors Reviewed For An Agreement", "Who may handle records."),
      g("a-one-page-privacy-training-log-for-new-front-desk-staff-at-a-primary-care-practice", "A Privacy Training Log For New Staff", "Day-one training record."),
      LOC,
    ],
  },
  // ---------------------------------------------------------------- 2733 encryption list
  {
    slug: "a-one-page-list-of-which-office-laptops-and-phones-are-set-up-to-scramble-stored-information-and-who-confirmed-it-at-a-counseling-practice",
    keyword: "list of which office laptops and phones are set up to scramble stored information and who confirmed it at a counseling practice",
    category: "Checklist",
    title: "One-Page List Of Which Office Devices Scramble Stored Information",
    metaTitle: "Which Office Laptops And Phones Scramble Stored Information",
    metaDescription:
      "One-page list of which office laptops and phones scramble stored information and who confirmed it at a counseling practice. Call (561) 291-2681.",
    answer:
      "Section 164.312(a)(2)(iv) asks a practice to implement a mechanism to encrypt and decrypt electronic protected health information. In plain words, that means scrambling stored information so a lost device cannot be read. Keep one page listing each laptop and phone, whether it is set up that way, and who confirmed it.",
    author: AUTHOR,
    publishDate: PUB,
    dateModified: MOD,
    readMinutes: 6,
    sections: [
      h2("When a laptop is left on a train"),
      p(
        "A counselor leaves a work laptop in a rideshare. A phone used for scheduling slips out of a pocket at the grocery store. The first question the owner is asked afterward is the simplest one: was it set up so that a stranger cannot read what is stored on it? If nobody wrote down the answer, the honest reply is that nobody knows."
      ),
      p(
        "This guide is for the owner of a counseling practice who wants one page that answers that question for every laptop and phone. It is general office guidance, not legal advice, and the practice's adviser and IT company decide how the rule applies. It makes no technical claims. The IT company confirms what each device is set up to do, and the page records its answer."
      ),
      h2("What the rule says"),
      p(
        "The access control standard at 45 CFR 164.312(a) includes an addressable specification titled encryption and decryption. It reads as implementing a mechanism to encrypt and decrypt electronic protected health information. Addressable means the practice carries it out, carries out an equivalent measure, or writes down why neither fits."
      ),
      p(
        "Encrypt is the technical word for scrambling stored information so that it can be read only with the right key or sign-in. This page does not teach how to do it. It records which devices have been set up that way and who confirmed it."
      ),
      h2("What the list holds"),
      table(
        ["Column", "What to write"],
        ["Device label", "Laptop A, Phone 3, Tablet 1: the same labels used on the sign-out sheet."],
        ["Who uses it", "The staff member's name or the desk."],
        ["Set up to scramble stored information?", "Yes, no, or not yet confirmed."],
        ["Confirmed by", "The IT company or the staff member who looked at the setting."],
        ["Date confirmed", "The day the answer was seen, not the day the page was typed."],
        ["Next step", "For any no, the person responsible and the date."]
      ),
      p(
        "A not-yet-confirmed line is honest and useful. It tells the office what to ask the IT company next."
      ),
      h3("How to get an answer for each device"),
      ol(
        "List every laptop, tablet and phone that holds or reaches practice information.",
        "Ask the IT company to confirm, for each one, whether stored information is scrambled.",
        "Have the IT company show the setting on screen to the person who will initial the list.",
        "For any device where the answer is no, write a next step and a date.",
        "Repeat the check whenever a device is replaced or reset."
      ),
      h2("What the page does not do"),
      ul(
        "It does not promise that any device cannot be read by anyone.",
        "It does not replace a screen lock or a sign-in on each device.",
        "It does not say how to set a device up, which depends on the device.",
        "It does not record keys, codes or passwords of any kind."
      ),
      p(
        "A device that is lost should still be reported at once, whatever the list says. The reporting steps are in [a note naming what staff do when a suspicious attachment or link is opened by mistake](/guides/a-one-page-note-naming-what-staff-do-when-a-suspicious-attachment-or-link-is-opened-by-mistake-at-a-counseling-practice), and the same call to the security official applies to a missing laptop."
      ),
      h2("Keep the list current"),
      p(
        "A new phone or a replaced laptop is the moment the answer can change. Add a line to the new-device routine so the IT company confirms the setting before the device is used for work. The list pairs naturally with [a record of where each office computer sits](/guides/a-one-page-record-of-where-each-office-computer-sits-who-may-use-it-and-what-keeps-others-away-at-a-counseling-practice), which lists the fixed machines in the same way."
      ),
      p(
        "When a device is sold or recycled, it goes through [a log for retiring or selling an old office computer, phone or copier](/guides/a-one-page-log-for-retiring-or-selling-an-old-office-computer-phone-or-copier-so-stored-client-information-is-removed-first-at-a-primary-care-practice), whatever the list said about it while it was in use."
      ),
    ],
    faqs: [
      {
        q: "Does the rule require every device to be encrypted?",
        a: "Section 164.312(a)(2)(iv) is addressable. The practice carries it out, carries out an equivalent measure, or documents why not. The practice's adviser can say what fits a particular office.",
      },
      {
        q: "What does encrypt mean in plain words?",
        a: "It means stored information is scrambled so that someone who finds a lost device cannot read it without the right sign-in or key. The IT company can say how each of your devices is set up.",
      },
      {
        q: "Who confirms the setting?",
        a: "The outside IT company or the staff member who manages the devices, shown on screen to the person who initials the list. A confirmation nobody saw is weaker than one a second person watched.",
      },
      {
        q: "Do personal phones belong on the list?",
        a: "Any phone that holds or reaches practice information belongs on it, whoever owns it. The practice's adviser can help decide what the office allows, and the page records the answer for each phone.",
      },
      {
        q: "What if the answer for a device is no?",
        a: "Write a next step, a person and a date on that line, and ask the IT company what to do. A no with a plan is a normal result. A no left blank is the finding to avoid.",
      },
    ],
    citations: [CFR_312],
    links: [
      g("a-one-page-record-of-where-each-office-computer-sits-who-may-use-it-and-what-keeps-others-away-at-a-counseling-practice", "Where Each Office Computer Sits", "The list of fixed machines."),
      g("a-one-page-log-for-retiring-or-selling-an-old-office-computer-phone-or-copier-so-stored-client-information-is-removed-first-at-a-primary-care-practice", "Log For Retiring An Old Office Device", "When a device leaves for good."),
      g("a-one-page-note-naming-the-person-responsible-for-office-security-a-backup-and-how-staff-reach-them-at-a-primary-care-practice", "Who Is Responsible For Office Security", "The person to call."),
      LOC,
    ],
  },
  // ---------------------------------------------------------------- 2734 networks
  {
    slug: "a-one-page-note-on-which-networks-staff-may-use-to-reach-the-records-system-and-which-they-may-not-at-a-primary-care-practice",
    keyword: "which networks staff may use to reach the records system and which they may not at a primary care practice",
    category: "Checklist",
    title: "One-Page Note On Which Networks Staff May Use To Reach The Records System",
    metaTitle: "Which Networks Staff May Use To Reach The Records System",
    metaDescription:
      "One-page note on which networks staff may use to reach the records system and which they may not at a primary care practice. Call (561) 291-2681.",
    answer:
      "Section 164.312(e)(1) asks a practice to implement technical measures to guard against unauthorized access to health information sent over an electronic network. Keep one page naming the networks staff may use to reach the records system, the ones they may not, and who to ask when unsure.",
    author: AUTHOR,
    publishDate: PUB,
    dateModified: MOD,
    readMinutes: 6,
    sections: [
      h2("The coffee shop and the hotel lobby"),
      p(
        "A manager checks the schedule from a coffee shop. A physician reviews a message from a hotel lobby while traveling to a conference. A new hire uses the office guest network because the main one is slow. Each person is trying to be helpful, and each has made a choice about a network without ever having been told which ones are allowed."
      ),
      p(
        "This guide is for the owner of a primary care practice who wants one page naming which networks staff may use to reach the records system. It is general office guidance, not legal advice, and the practice's adviser and IT company decide how the rule applies. It makes no technical claim about how any network behaves, and it names no product."
      ),
      h2("What the rule says"),
      p(
        "The transmission security standard at 45 CFR 164.312(e)(1) reads as implementing technical security measures to guard against unauthorized access to electronic protected health information that is being transmitted over an electronic communications network. Two addressable items follow: integrity controls, and encryption whenever deemed appropriate."
      ),
      p(
        "The rule leaves the technical measures to the practice and its IT company. What the owner can do without any technical skill is write down which networks the office has approved and tell staff plainly."
      ),
      h2("What the page holds"),
      table(
        ["Network", "What the page says"],
        ["Office network", "Approved for work, with the name staff will see."],
        ["Office guest network", "Not approved for the records system, and why."],
        ["Home network", "Approved or not, and any condition the IT company sets."],
        ["Public networks", "Cafes, hotels, airports and waiting areas: say what staff do instead."],
        ["Phone hotspot", "Approved or not, and by whom."],
        ["Who to ask", "A named person and a number for any network not listed."]
      ),
      p(
        "The IT company supplies the right answers for each row. The page records them in words anyone on staff can follow."
      ),
      h3("Keep the page short and specific"),
      ul(
        "Use the network names staff will actually see, not technical terms.",
        "Write what staff do when no approved network is available, such as waiting until they are back at the office.",
        "Include the office guest network, since patients and visitors use it.",
        "Say plainly that the records system is not reached from a shared computer in a hotel business center."
      ),
      h2("Make it part of onboarding"),
      p(
        "A page nobody reads protects nothing. Read the table aloud in the first week of every new hire, and again in the quarterly staff meeting. A person who knows the answer in advance does not need to guess at a coffee shop counter."
      ),
      p(
        "The page also supports the rest of the sign-in routine. Staff who sign in from home should use the habits in [a note on how new staff passwords are created and changed and who may never be told them](/guides/a-one-page-note-on-how-new-staff-passwords-are-created-and-changed-and-who-may-never-be-told-them-at-a-primary-care-practice), and a person unable to sign in should follow [a note on how staff reach records during an emergency when the usual sign-in is not working](/guides/a-one-page-note-on-how-staff-reach-records-during-an-emergency-when-the-usual-sign-in-is-not-working-at-a-primary-care-practice)."
      ),
      h2("Where the page fits"),
      p(
        "Networks are one part of the picture. The devices that connect to them belong on [a list of which office laptops and phones scramble stored information](/guides/a-one-page-list-of-which-office-laptops-and-phones-are-set-up-to-scramble-stored-information-and-who-confirmed-it-at-a-counseling-practice), and the question of what a front desk computer may be used for is answered in [a note naming what each front desk computer may be used for and what it may not](/guides/a-one-page-note-naming-what-each-front-desk-computer-may-be-used-for-and-what-it-may-not-at-a-primary-care-practice)."
      ),
      p(
        "Review the network page whenever the office changes its internet provider, adds a remote worker or moves, because each of those changes the answers in the table."
      ),
    ],
    faqs: [
      {
        q: "Does the rule ban public Wi-Fi?",
        a: "The rule does not name any network. Section 164.312(e)(1) asks for technical measures to guard against unauthorized access in transit. The practice's IT company can say what is appropriate, and the page records the practice's answer.",
      },
      {
        q: "Who decides which networks are approved?",
        a: "The owner decides with advice from the IT company, and the page records the decision. The staff member who reads the page needs a list of names, not an explanation of how each network works.",
      },
      {
        q: "Should the guest network be on the page?",
        a: "Yes. Staff often choose it by mistake because it is easy. The page says that it is for visitors and is not used to reach the records system.",
      },
      {
        q: "What do staff do when no approved network is available?",
        a: "Write it on the page. A common answer is to wait until back at the office or to call the office instead. A clear fallback keeps staff from improvising on a public network.",
      },
      {
        q: "How often should the page be reviewed?",
        a: "Whenever the office changes internet provider, moves or adds remote work, and at the yearly look back. Each of those changes which networks are in use.",
      },
    ],
    citations: [CFR_312],
    links: [
      g("a-one-page-note-naming-what-each-front-desk-computer-may-be-used-for-and-what-it-may-not-at-a-primary-care-practice", "What Each Front Desk Computer May Be Used For", "Acceptable use."),
      g("a-one-page-note-on-how-new-staff-passwords-are-created-and-changed-and-who-may-never-be-told-them-at-a-primary-care-practice", "How Staff Passwords Are Created", "Sign-in habits."),
      g("a-one-page-note-on-how-staff-reach-records-during-an-emergency-when-the-usual-sign-in-is-not-working-at-a-primary-care-practice", "Reaching Records When Sign-In Fails", "The emergency route."),
      LOC,
    ],
  },
  // ---------------------------------------------------------------- 2736 checklist before computer moved/replaced
  {
    slug: "a-one-page-checklist-before-an-office-computer-is-moved-replaced-or-sent-for-repair-so-a-copy-of-the-records-is-made-first-at-a-primary-care-practice",
    keyword: "checklist before an office computer is moved replaced or sent for repair so a copy of the records is made first at a primary care practice",
    category: "Checklist",
    title: "One-Page Checklist Before An Office Computer Is Moved, Replaced Or Repaired",
    metaTitle: "Checklist Before An Office Computer Is Moved Or Repaired",
    metaDescription:
      "One-page checklist before an office computer is moved, replaced or sent for repair so a copy is made first. Call (561) 291-2681.",
    answer:
      "Section 164.310(d)(2)(iv) asks a practice to create a retrievable, exact copy of electronic protected health information, when needed, before movement of equipment. Keep one page of steps to run before a computer is moved, replaced or sent for repair: who confirms the copy exists, who opens it, and who signs off.",
    author: AUTHOR,
    publishDate: PUB,
    dateModified: MOD,
    readMinutes: 6,
    sections: [
      h2("Before the van comes for the old computer"),
      p(
        "A billing computer is slow, so the IT company will swap it on Thursday. A front desk machine will not turn on, so it goes to a repair shop. The office is moving rooms and every desktop will be carried across the hall. In each case the equipment is about to move, and the question nobody has time to ask is whether anything on it exists nowhere else."
      ),
      p(
        "This guide is for the owner of a primary care practice who wants a short checklist that is run each time a computer moves, is replaced or leaves for repair. It is general office guidance, not legal advice, and the practice's adviser and IT company decide how the rule applies. It describes no backup product and no technical method."
      ),
      h2("What the rule says"),
      p(
        "The device and media controls standard at 45 CFR 164.310(d)(1) includes an addressable specification titled data backup and storage. It reads as creating a retrievable, exact copy of electronic protected health information, when needed, before movement of equipment."
      ),
      p(
        "When needed is the practice's own judgment. A computer that holds only a printer driver may need no copy. A computer that stores the only version of a schedule or a spreadsheet does. The checklist makes that judgment visible, each time, and records who made it."
      ),
      h2("The checklist"),
      ol(
        "Write the device label, the date and the reason for the move.",
        "Ask the IT company or the named person: does this computer hold anything that exists nowhere else?",
        "If yes, confirm a copy was made, and note when and where it is stored.",
        "Ask someone to open the copy and look at it, not just confirm it exists.",
        "Record who confirmed it, then release the computer for the move.",
        "After the move or return, confirm the computer is back in service and the copy is no longer needed."
      ),
      p(
        "The whole list fits on half a page, and each line takes a minute when someone has been named to ask the questions."
      ),
      h3("The question that makes it work"),
      p(
        "Step two is the one that catches the problem. Staff often save files to a desktop, a downloads folder or a personal folder on one machine, and the office learns of it only when the machine is gone. Ask the person who uses the computer, and ask them before the IT company arrives."
      ),
      h2("What goes on the sign-off line"),
      table(
        ["Line", "What to write"],
        ["Device and reason", "The label, and moved, replaced or sent for repair."],
        ["Anything only here?", "Yes or no, and who answered."],
        ["Copy made", "The date and where the copy is kept."],
        ["Copy opened and seen", "Who looked, and the date."],
        ["Released for the move", "Initials of the person who approved."]
      ),
      p(
        "If a repair shop will have the device, ask the practice's adviser whether the shop needs an agreement before it is handed over. The office tracks such vendors on [a list of website and software vendors the practice reviews for a business associate agreement](/guides/a-one-page-list-of-website-and-software-vendors-a-primary-care-practice-reviews-for-a-business-associate-agreement)."
      ),
      h2("How it fits with your other pages"),
      p(
        "This checklist is about a device that will come back or be replaced. The regular backup routine is covered in [a record of the date the office checked that a backup copy of the records can be opened](/guides/a-one-page-record-of-the-date-the-office-checked-that-a-backup-copy-of-the-records-can-be-opened-at-a-primary-care-practice). A computer that will not return belongs on [a log for retiring or selling an old office computer, phone or copier](/guides/a-one-page-log-for-retiring-or-selling-an-old-office-computer-phone-or-copier-so-stored-client-information-is-removed-first-at-a-primary-care-practice)."
      ),
      p(
        "Check that the order for what comes back first after a loss matches your priorities, as set out in [an order for what the office restores first after a loss of data](/guides/a-one-page-order-for-what-the-office-restores-first-after-a-loss-of-data-and-who-decides-at-a-counseling-practice)."
      ),
    ],
    faqs: [
      {
        q: "Is a copy required before every move?",
        a: "No. Section 164.310(d)(2)(iv) says when needed, and the practice makes that call. The checklist asks the question each time and records the answer, so the decision is visible afterward.",
      },
      {
        q: "Who should ask whether anything exists only on the computer?",
        a: "The person who uses it, with the IT company or office manager present. Staff know where they saved things, and they are the only ones who can say what the machine holds that nothing else does.",
      },
      {
        q: "What does an exact copy mean?",
        a: "It means a copy that matches the original and can be retrieved. Ask the IT company how it makes one for each kind of computer, and have someone open the copy to see that it works.",
      },
      {
        q: "Does a repair shop need an agreement?",
        a: "It depends on what the shop can reach. The practice's adviser decides whether an agreement is needed, and the checklist reminds the office to ask before the device is handed over.",
      },
      {
        q: "Does the checklist apply to phones and tablets?",
        a: "Yes, for any device that holds information found nowhere else. Use the same steps and the same sign-off line, and keep the completed pages with the other security paperwork.",
      },
    ],
    citations: [CFR_310],
    links: [
      g("a-one-page-record-of-the-date-the-office-checked-that-a-backup-copy-of-the-records-can-be-opened-at-a-primary-care-practice", "Check That A Backup Copy Opens", "The regular backup routine."),
      g("a-one-page-log-for-retiring-or-selling-an-old-office-computer-phone-or-copier-so-stored-client-information-is-removed-first-at-a-primary-care-practice", "Log For Retiring An Old Office Device", "When a device is leaving for good."),
      g("a-one-page-order-for-what-the-office-restores-first-after-a-loss-of-data-and-who-decides-at-a-counseling-practice", "What The Office Restores First", "Priorities after a loss."),
      LOC,
    ],
  },
  // ---------------------------------------------------------------- 2737 review of written security pages
  {
    slug: "a-one-page-note-on-how-often-the-written-security-pages-are-reviewed-and-who-updates-them-after-a-change-in-the-office-at-a-counseling-practice",
    keyword: "how often the written security pages are reviewed and who updates them after a change in the office at a counseling practice",
    category: "Checklist",
    title: "One-Page Note On How Often The Written Security Pages Are Reviewed",
    metaTitle: "How Often The Written Security Pages Are Reviewed",
    metaDescription:
      "One-page note on how often a counseling practice reviews its written security pages and who updates them after a change. Call (561) 291-2681.",
    answer:
      "Section 164.316(b)(2)(iii) asks a practice to review its security documentation periodically and update it as needed in response to environmental or operational changes. Keep one page saying how often the written security pages are reviewed, who updates them after a change, and where the date of each review is written.",
    author: AUTHOR,
    publishDate: PUB,
    dateModified: MOD,
    readMinutes: 6,
    sections: [
      h2("The page that still names the old front desk"),
      p(
        "A counseling practice writes a handful of security pages: who is responsible, who holds the keys, which computers sit where. A year later the office has a new internet company, a second location, a new part-time assistant and a different laptop. The pages still say what was true the day they were written, and a new staff member follows them faithfully."
      ),
      p(
        "This guide is for the owner of a counseling practice who wants one page saying how often the written security pages are reviewed and who updates them after a change. It is general office guidance, not legal advice, and the practice's adviser decides how the rule applies. It is about keeping the pages true, not about adding more of them."
      ),
      h2("What the rule says"),
      p(
        "The documentation standard at 45 CFR 164.316(b) asks a practice to keep its security policies and procedures in writing. Its updates specification is marked required. It reads as reviewing documentation periodically and updating it as needed in response to environmental or operational changes affecting the security of electronic protected health information."
      ),
      p(
        "A related standard at 164.308(a)(8) asks for a periodic evaluation, based first on the rule's standards and later on changes in the environment or operations. Both point to the same habit: look again when something changes, and look on a schedule even when nothing seems to have."
      ),
      h2("What the page holds"),
      table(
        ["Line on the page", "What to write"],
        ["Scheduled review", "How often, such as every January and every July."],
        ["Who runs it", "One named person and a backup."],
        ["Changes that trigger an early review", "New location, new vendor, new system, new staff role, a lost device."],
        ["Who updates each page", "The person who owns that page, listed by page name."],
        ["Where the date is written", "The index or log that shows each page's last review."],
        ["Who signs off", "The owner, with the date."]
      ),
      p(
        "The page is short on purpose. The work happens when people use it, so keep the wording something a busy office manager would actually follow."
      ),
      h3("Changes that should trigger a look"),
      ul(
        "A new person starts, changes role or leaves.",
        "The office adds or removes a computer, phone or system.",
        "A vendor is added, replaced or ends its service.",
        "The office moves, adds a room or changes its hours.",
        "A device is lost or an incident is reported."
      ),
      h2("How to run a review in an hour"),
      ol(
        "Open the list of written pages and read the names aloud.",
        "For each page, ask the owner: is this still true today?",
        "Fix what is wrong, and write the date of the change on the page.",
        "Write the date of the review beside the page name on the list.",
        "Put the next review date on the calendar before leaving the room."
      ),
      p(
        "A page found to be true still gets a new review date, because the date is the proof that someone looked."
      ),
      h2("Keep the old versions"),
      p(
        "When a page changes, keep the old version with its date. The rule at 164.316(b)(2)(i) sets a six-year time limit for keeping required documentation, counted from creation or the date the page was last in effect, whichever is later, and [a retention calendar for privacy documents and logs](/guides/a-one-page-retention-calendar-for-privacy-documents-and-logs-at-a-counseling-practice-so-nothing-is-discarded-before-six-years) shows how to track that without guessing."
      ),
      p(
        "The list of every page, with an owner and next review date for each, is explained in [an index of office privacy policies](/guides/a-one-page-index-of-office-privacy-policies-with-the-owner-and-next-review-date-at-a-primary-care-practice), and a once-a-year review of everything that changed is described in [a yearly look-back at what changed in the office systems](/guides/a-one-page-yearly-look-back-that-records-what-changed-in-the-office-systems-and-whether-the-security-routines-still-fit-at-a-counseling-practice)."
      ),
      p(
        "Tell staff when a page changes. A short message through the process in [a security reminder note to all staff](/guides/a-one-page-security-reminder-note-the-privacy-official-sends-to-all-staff-with-the-date-and-who-received-it-at-a-primary-care-practice) closes the loop, because a corrected page nobody has seen changes nothing."
      ),
    ],
    faqs: [
      {
        q: "How often does the rule say pages must be reviewed?",
        a: "It says periodically and as needed in response to changes. It sets no number, so the practice picks an interval it will keep, such as twice a year, and adds an early review after any significant change.",
      },
      {
        q: "Who should update a page after a change?",
        a: "The person who owns that page, listed on the review page by name. A page with no named owner is the one most likely to stay out of date.",
      },
      {
        q: "Does a page that is still true need to be re-dated?",
        a: "Yes. The new review date is the record that someone looked and found it accurate. A page with an old date and no review mark gives no evidence it was checked.",
      },
      {
        q: "What counts as a change that triggers a review?",
        a: "New staff or roles, new equipment or systems, a new vendor, a move, and a reported incident. The page lists them so nobody has to decide from scratch whether a change is big enough.",
      },
      {
        q: "Is this the same as the yearly look-back?",
        a: "They are related. The look-back asks what changed in the year, and this page sets the schedule and the owners for keeping every written page true between look-backs.",
      },
    ],
    citations: [CFR_316, CFR_308],
    links: [
      g("a-one-page-index-of-office-privacy-policies-with-the-owner-and-next-review-date-at-a-primary-care-practice", "Index Of Office Privacy Policies", "Owners and review dates."),
      g("a-one-page-yearly-look-back-that-records-what-changed-in-the-office-systems-and-whether-the-security-routines-still-fit-at-a-counseling-practice", "A Yearly Look-Back At Office Systems", "What changed this year."),
      g("a-one-page-retention-calendar-for-privacy-documents-and-logs-at-a-counseling-practice-so-nothing-is-discarded-before-six-years", "Retention Calendar For Privacy Documents", "Keep each version."),
      LOC,
    ],
  },
];
