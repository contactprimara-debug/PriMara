// -- Guides batch 91 - 2026-12-18 (page factory) --
// Guides for a primary care or counseling practice owner. Source text fetched and read on 2026-12-18
// from the Electronic Code of Federal Regulations (eCFR, 2026-12-01 version): 45 CFR 164.304 (definitions),
// 164.306(a)-(b), 164.308(a)(5)(i) and (a)(7)(ii)(D), 164.310(a)(2)(i) and (iii), 164.312(a)(2)(i) and (c)-(e), 164.316(b)(2).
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
const CFR_304 = ecfr("164.304", "Definitions");
const CFR_306 = ecfr("164.306", "Security standards: General rules");
const CFR_308 = ecfr("164.308", "Administrative safeguards");
const CFR_310 = ecfr("164.310", "Physical safeguards");
const CFR_312 = ecfr("164.312", "Technical safeguards");
const CFR_316 = ecfr("164.316", "Policies and procedures and documentation requirements");

const LOC = { href: "/locations/medical-seo-west-palm-beach", label: "Medical SEO In West Palm Beach", description: "How we help practices get found." };
const g = (slug: string, label: string, description: string) => ({ href: `/guides/${slug}`, label, description });

const AUTHOR = "Gio LaRoche" as const;
const PUB = "2026-12-18T21:00:00Z";
const MOD = "2026-12-18";

// Existing guides these pages point to (all live in the sitemap on 2026-12-18).
const S_RESPONSIBLE = "a-one-page-note-naming-the-person-responsible-for-office-security-a-backup-and-how-staff-reach-them-at-a-primary-care-practice";
const S_PASSWORDS = "a-one-page-note-on-how-new-staff-passwords-are-created-and-changed-and-who-may-never-be-told-them-at-a-primary-care-practice";
const S_CONFIRM_SIGNIN = "a-one-page-note-on-how-the-office-confirms-the-person-signing-in-to-a-shared-system-is-who-they-claim-to-be-at-a-primary-care-practice";
const S_APPROVED = "a-one-page-record-of-who-approved-each-persons-access-to-the-records-system-and-the-date-it-changed-at-a-primary-care-practice";
const S_LEAVES = "a-one-page-checklist-for-the-day-a-staff-member-leaves-that-ends-their-access-to-systems-accounts-and-the-building-at-a-primary-care-practice";
const S_ROLES = "a-role-based-list-of-what-each-job-at-a-primary-care-front-desk-may-open-in-the-patient-record-so-access-stays-limited-to-what-the-job-needs";
const S_FAILED = "a-one-page-record-of-who-watches-repeated-failed-sign-ins-on-the-records-system-and-what-they-do-at-a-counseling-practice";
const S_REPORTS = "a-one-page-record-that-someone-read-the-system-access-and-activity-reports-on-a-set-date-at-a-primary-care-practice";
const S_TRAINING_LOG = "a-one-page-privacy-training-log-for-new-front-desk-staff-at-a-primary-care-practice";
const S_REMINDER = "a-one-page-security-reminder-note-the-privacy-official-sends-to-all-staff-with-the-date-and-who-received-it-at-a-primary-care-practice";
const S_RETRAIN = "a-short-re-training-note-after-the-office-changes-a-privacy-routine-with-the-date-and-who-was-told-at-a-primary-care-practice";
const S_SANCTIONS = "a-one-page-sanctions-note-so-staff-know-what-follows-a-privacy-policy-lapse-at-a-primary-care-practice";
const S_OFFICIAL_JOB = "a-one-page-plain-words-job-description-for-the-privacy-official-at-a-primary-care-practice";
const S_UPDATES = "a-one-page-note-on-who-keeps-the-office-computers-updated-and-how-the-office-knows-it-was-done-at-a-primary-care-practice";
const S_USE = "a-one-page-note-naming-what-each-front-desk-computer-may-be-used-for-and-what-it-may-not-at-a-primary-care-practice";
const S_WHERE = "a-one-page-record-of-where-each-office-computer-sits-who-may-use-it-and-what-keeps-others-away-at-a-counseling-practice";
const S_RETIRE = "a-one-page-log-for-retiring-or-selling-an-old-office-computer-phone-or-copier-so-stored-client-information-is-removed-first-at-a-primary-care-practice";
const S_BEFORE_MOVE = "a-one-page-checklist-before-an-office-computer-is-moved-replaced-or-sent-for-repair-so-a-copy-of-the-records-is-made-first-at-a-primary-care-practice";
const S_SUSPICIOUS = "a-one-page-note-naming-what-staff-do-when-a-suspicious-attachment-or-link-is-opened-by-mistake-at-a-counseling-practice";
const S_VENDORS = "a-one-page-list-of-website-and-software-vendors-a-primary-care-practice-reviews-for-a-business-associate-agreement";
const S_DISCLOSURE = "a-one-page-standard-protocol-for-routine-disclosures-to-the-same-lab-or-specialist-a-primary-care-practice-sends-the-same-items-to-each-week";
const S_MISTAKE = "a-one-page-note-on-how-the-office-notices-and-fixes-an-entry-in-the-record-that-was-changed-by-mistake-at-a-primary-care-practice";
const S_MISDIRECT = "a-one-page-mitigation-log-for-a-misdirected-message-or-letter-at-a-counseling-practice-with-no-health-details";
const S_BACKUP_CHECK = "a-one-page-record-of-the-date-the-office-checked-that-a-backup-copy-of-the-records-can-be-opened-at-a-primary-care-practice";
const S_RESTORE_ORDER = "a-one-page-order-for-what-the-office-restores-first-after-a-loss-of-data-and-who-decides-at-a-counseling-practice";
const S_DOWNTIME = "a-one-page-paper-downtime-procedure-for-the-front-desk-when-the-scheduling-or-records-system-is-unavailable-at-a-primary-care-practice";
const S_EMERG_REACH = "a-one-page-note-on-how-staff-reach-records-during-an-emergency-when-the-usual-sign-in-is-not-working-at-a-primary-care-practice";
const S_KEYS = "a-one-page-record-of-who-holds-keys-door-codes-and-badges-at-a-counseling-practice-so-physical-safeguards-stay-current";
const S_AFTER_HOURS = "a-one-page-note-on-how-the-office-protects-the-equipment-and-records-rooms-when-no-one-is-there-at-a-counseling-practice";
const S_VISITOR = "a-one-page-note-on-how-the-office-checks-a-repair-person-or-vendor-before-they-enter-rooms-with-computers-at-a-primary-care-practice";
const S_INVENTORY = "a-plain-words-inventory-of-where-client-information-lives-in-a-small-practice-as-the-first-page-of-a-security-risk-analysis";
const S_RISKS = "a-one-page-list-of-the-risks-the-office-found-who-fixes-each-and-the-date-it-was-fixed-at-a-counseling-practice";
const S_YEARLY = "a-one-page-yearly-look-back-that-records-what-changed-in-the-office-systems-and-whether-the-security-routines-still-fit-at-a-counseling-practice";
const S_REVIEW = "a-one-page-note-on-how-often-the-written-security-pages-are-reviewed-and-who-updates-them-after-a-change-in-the-office-at-a-counseling-practice";
const S_INDEX = "a-one-page-index-of-office-privacy-policies-with-the-owner-and-next-review-date-at-a-primary-care-practice";
const S_RETENTION = "a-one-page-retention-calendar-for-privacy-documents-and-logs-at-a-counseling-practice-so-nothing-is-discarded-before-six-years";
const S_RULE_CHANGE = "a-routine-for-noticing-a-change-in-the-privacy-rules-and-who-updates-the-office-policy-at-a-primary-care-practice";
const S_SUPERVISE = "a-one-page-note-on-who-supervises-a-student-temp-or-volunteer-who-works-near-client-records-at-a-counseling-practice";
const S_LAPTOP = "a-one-page-record-of-who-takes-a-laptop-or-tablet-out-of-the-office-when-and-when-it-comes-back-at-a-counseling-practice";
const S_NETWORKS = "a-one-page-note-on-which-networks-staff-may-use-to-reach-the-records-system-and-which-they-may-not-at-a-primary-care-practice";
const S_ENCRYPT = "a-one-page-list-of-which-office-laptops-and-phones-are-set-up-to-scramble-stored-information-and-who-confirmed-it-at-a-counseling-practice";
const S_EMAIL_TEXT = "a-one-page-note-on-when-staff-may-email-or-text-an-appointment-detail-and-when-they-pick-up-the-phone-instead-at-a-counseling-practice";
const S_PRIVACY_COMPLAINT = "a-one-line-log-for-every-privacy-complaint-a-counseling-practice-receives-with-the-date-and-how-it-was-resolved-and-no-health-details";
const S_FLASH = "a-one-page-note-on-what-staff-do-before-a-flash-drive-or-backup-disk-is-used-again-at-a-primary-care-practice";
const S_LOCK = "a-front-desk-monitor-position-and-screen-lock-routine-so-a-patient-at-the-counter-cannot-read-the-schedule-at-a-primary-care-practice";
const S_VERSION_LOG = "a-dated-version-log-for-the-notice-of-privacy-practices-so-a-primary-care-practice-can-show-which-version-was-posted-and-when";

export const guidesPartForty54: Guide[] = [
  // ---------------------------------------------------------------- 2758 shared sign-ins
  {
    slug: "a-one-page-list-of-shared-sign-ins-at-a-primary-care-front-desk-and-the-date-each-one-is-replaced-with-one-sign-in-per-person",
    keyword: "shared front desk login replaced with one sign-in per person at a primary care practice",
    category: "Checklist",
    title: "One-Page List Of Shared Sign-Ins And The Date Each Is Replaced",
    metaTitle: "Shared Front Desk Login: A List And A Date To Replace It",
    metaDescription:
      "One-page list of shared sign-ins at a primary care front desk and the date each is replaced by one sign-in per person. Call (561) 291-2681.",
    answer:
      "Section 164.312(a)(2)(i) requires a unique name or number for identifying and tracking each user. A shared front desk login cannot do that. Write down every shared sign-in the office still uses, who uses it, and the date each one is replaced with one sign-in per person.",
    author: AUTHOR,
    publishDate: PUB,
    dateModified: MOD,
    readMinutes: 6,
    sections: [
      h2("The login everybody knows"),
      p(
        "Almost every small office has one. It was set up the week the practice opened, it has a name like frontdesk, and the password is written on the underside of the keyboard or remembered by everyone. It works, nobody has to wait for an account, and a new hire can start at ten in the morning. The trouble shows up later, when something in the record needs explaining and the only answer the system can give is that the front desk did it."
      ),
      p(
        "This guide is for the owner or office manager who wants to find the shared sign-ins in the office, list them on one page, and set a date for each to be replaced. It is general office guidance, not legal advice, and the practice's adviser or IT company decides how the rule fits a particular system. It names no product and makes no claim about what any setting prevents."
      ),
      h2("What the rule says"),
      p(
        "The access control standard at 45 CFR 164.312(a) lists a required item called unique user identification. The text is one line: assign a unique name and/or number for identifying and tracking user identity. Required means the practice does not get to decide whether to do it, only how."
      ),
      p(
        "A sign-in used by five people identifies a desk, not a person. When the practice later needs to know who opened a record, who changed an entry or who was working at four o'clock on a given day, a shared name gives no answer."
      ),
      h3("Shared sign-ins hide in more places than the records system"),
      ul(
        "The scheduling system, the billing site and the fax or scanning service.",
        "The office email account everyone reads, and the voicemail box.",
        "A tablet at check-in that stays signed in all day.",
        "A visitor or student account kept alive for anyone who asks."
      ),
      p(
        "Walk the building with the office manager and ask each person which accounts they open on a normal morning. The answers usually surface two or three the owner did not know about."
      ),
      h2("What goes on the page"),
      table(
        ["Column", "What to write"],
        ["System", "The name of the system or service, not the password."],
        ["Shared name", "The sign-in name that more than one person uses."],
        ["Who uses it today", "Job titles or first names, never client names."],
        ["Replace by", "The date each person gets their own sign-in."],
        ["Who sets it up", "The person or the IT company that creates the new accounts."],
        ["Done on", "The date the shared name was switched off or changed."]
      ),
      p(
        "Keep passwords, answers to security questions and client details off the page. It lists accounts, not what is inside them."
      ),
      h3("Some systems charge for each extra sign-in"),
      p(
        "A small office may find a system that limits how many named users it offers. Write that on the page as the reason a shared sign-in still exists, name the date the office will ask the vendor about it, and note what the office does meanwhile. An honest line explaining a gap is more useful than a page that pretends there is none."
      ),
      h2("Retiring a shared sign-in"),
      ol(
        "Create a named account for each person who used the shared one, with the access their job needs.",
        "Tell staff the date the shared name stops working and why.",
        "Change the shared password on that date, or ask the vendor to disable the account.",
        "Write the date in the Done on column and keep the page."
      ),
      p(
        "Give staff a few days of overlap, then end it on the date promised. Accounts that linger past their date tend to stay forever. The checklist in [what the office does on the day a staff member leaves](/guides/" + S_LEAVES + ") is easier to follow when every person already has their own account to close."
      ),
      h2("Where this page fits"),
      p(
        "A sign-in per person works together with the rest of the access routine. The way new passwords are handed out is covered in [creating and changing staff passwords](/guides/" + S_PASSWORDS + "), and who approved each person's level of access belongs on [the access approval record](/guides/" + S_APPROVED + "). Once everyone signs in under their own name, the reports described in [the access and activity report check](/guides/" + S_REPORTS + ") start to mean something."
      ),
    ],
    faqs: [
      {
        q: "Is a shared front desk login ever acceptable?",
        a: "The rule treats unique user identification as required, so the safer plan is one sign-in per person. If a system truly cannot do that, write down why, the date the office will ask the vendor, and who is responsible. Your adviser decides how the rule applies to your setup.",
      },
      {
        q: "Do email and voicemail boxes count?",
        a: "Yes, list any shared account that staff use for work, including a common email address or voicemail box. Some offices keep one shared address for patients and give each staff member a personal sign-in to read it.",
      },
      {
        q: "What should the page say about passwords?",
        a: "Nothing. The page lists the account name and the replacement date only. Passwords stay in the office's password routine, never on a printed list.",
      },
      {
        q: "How fast should shared sign-ins be replaced?",
        a: "The rule sets no deadline. Pick a date for each one that the office will keep, usually within a month or two, and write it on the page so the date is visible to the owner.",
      },
      {
        q: "Who creates the new accounts?",
        a: "The office manager or the outside IT company, depending on the system. The page names the person so the work has an owner, and the access level follows the person's job.",
      },
    ],
    citations: [CFR_312],
    links: [
      g(S_CONFIRM_SIGNIN, "Confirming Who Is Signing In", "How the office checks the person is who they claim."),
      g(S_ROLES, "What Each Front Desk Job May Open", "Access limited to the job."),
      g(S_FAILED, "Who Watches Failed Sign-Ins", "A named person and a next step."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2760 owner and manager training
  {
    slug: "a-one-page-note-listing-what-the-owner-and-office-manager-are-trained-on-and-when-at-a-primary-care-practice",
    keyword: "security training for the practice owner and office manager at a primary care practice",
    category: "Checklist",
    title: "One-Page Note Of What The Owner And Office Manager Are Trained On",
    metaTitle: "Security Training For The Owner And Office Manager",
    metaDescription:
      "One-page note listing what the owner and office manager of a primary care practice are trained on and when. Call (561) 291-2681.",
    answer:
      "The security awareness and training standard at 164.308(a)(5)(i) covers all members of the workforce, including management. Keep one page showing what the owner and office manager were trained on, the date, and when the next session is, kept apart from the staff training log.",
    author: AUTHOR,
    publishDate: PUB,
    dateModified: MOD,
    readMinutes: 6,
    sections: [
      h2("The people who write the rules also need the lesson"),
      p(
        "In many small practices the training log has a line for every front desk hire and no line for the two people who set the routines. The owner assumes the office manager covers it, and the office manager assumes the owner read the material years ago. Both then lead staff meetings about habits that neither has refreshed since the practice opened."
      ),
      p(
        "This guide is for the owner or office manager of a primary care practice who wants a single page showing that management is part of the training, not outside it. It is general office guidance, not legal advice, and the practice's adviser decides how the rule applies. It recommends no course or provider and makes no claim about outcomes."
      ),
      h2("What the standard says"),
      p(
        "The standard at 45 CFR 164.308(a)(5)(i) reads: implement a security awareness and training program for all members of its workforce (including management). The parenthetical is part of the rule text. The listed items under it, such as security reminders, protection from malicious software, log-in monitoring and password management, are addressable, which means the practice carries each out, uses an equivalent measure, or writes down why not."
      ),
      p(
        "Nothing in the text sets the length, the format or the provider of the training. A short session the office will actually hold twice a year is a better plan than a long course it will never schedule."
      ),
      h2("What the page holds"),
      table(
        ["Line on the page", "What to write"],
        ["Person and role", "Owner, office manager, or a practice manager by name."],
        ["Topic covered", "A plain label, such as passwords, suspicious email or sign-in routine."],
        ["Date taken", "The day the session happened."],
        ["How it was done", "Read together, a staff meeting, a call with the IT company or an online session."],
        ["Next session", "The date set, not a vague promise."],
        ["Kept by", "The person who files the page."]
      ),
      p(
        "Leave test scores, personal remarks and client details off the page. It records that training happened and when."
      ),
      h3("Topics management usually needs more than staff"),
      ul(
        "How a new person's access is approved and later ended.",
        "What to do first when a lost device or a suspicious message is reported.",
        "Who decides when a routine changes and how staff are told.",
        "How the practice reads the reports that show activity in its systems."
      ),
      p(
        "The first topic matches the record in [who approved each person's access](/guides/" + S_APPROVED + "), and the last one is the check described in [reading the access and activity reports](/guides/" + S_REPORTS + "). Management is the group that signs and reads those pages, so the training should cover how."
      ),
      h2("Keep it separate from the staff log"),
      p(
        "A front desk log lists who finished onboarding. The management page lists a different thing: the topics that only the people in charge decide. Keeping them apart avoids a common problem, where the owner adds a line to the staff log only to discover three years later that the rest of the page is out of date."
      ),
      h3("A twice-a-year rhythm"),
      ol(
        "Pick two dates a year and put them in the owner's calendar.",
        "Choose one topic from the page that the office changed since the last session.",
        "Hold the session, which can be thirty minutes with the office manager.",
        "Write the date, the topic and the next date on the page the same day."
      ),
      h3("When a new owner or manager arrives"),
      p(
        "A change in management is the moment this page matters most. A new office manager inherits the systems and routines on the first day, usually without the history behind them. Put the page in the handover folder, schedule the first session within the first month, and write the date. The same applies when the owner steps back for a leave and another person acts in their place, since that person now answers staff questions about the routines."
      ),
      h2("Where this page fits"),
      p(
        "The staff side of training sits in [the privacy training log for new front desk staff](/guides/" + S_TRAINING_LOG + "), and a change to a routine is announced through [a short re-training note](/guides/" + S_RETRAIN + "). The person who owns all of it is described in [the plain-words job description for the privacy official](/guides/" + S_OFFICIAL_JOB + ")."
      ),
    ],
    faqs: [
      {
        q: "Does the rule really include the owner?",
        a: "The standard says the program covers all members of the workforce and adds the words including management. Whether the owner is a workforce member in your particular structure is a question for your adviser, but a page that lists the owner by name is a simple, safe habit.",
      },
      {
        q: "How long should the owner's session be?",
        a: "The rule sets no length. Thirty focused minutes on one topic, held twice a year, is a routine most small offices can keep.",
      },
      {
        q: "Can the IT company do the session?",
        a: "Yes, if it explains the topic in plain words and the office writes the date and topic on the page afterward. The page records that the training happened, not who delivered it.",
      },
      {
        q: "Should training notes include quiz scores?",
        a: "No. Dates and topics are enough. Personal scores or remarks about a person do not belong on a page that others may read.",
      },
      {
        q: "What if the owner and office manager are the same person?",
        a: "Write one line with that person's name and the topics covered. Name a second person who knows the routines, so the page still works during a vacation or a sick week.",
      },
    ],
    citations: [CFR_308],
    links: [
      g(S_REMINDER, "A Security Reminder Note To Staff", "Periodic reminders in writing."),
      g(S_SANCTIONS, "What Follows A Policy Lapse", "A note staff can read."),
      g(S_RESPONSIBLE, "Who Is Responsible For Office Security", "The named person behind the routines."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2759 software changes
  {
    slug: "a-one-page-note-on-who-may-install-or-change-software-on-the-office-computers-and-how-a-change-is-written-down-at-a-counseling-practice",
    keyword: "who may install or change software on the office computers at a counseling practice",
    category: "Checklist",
    title: "One-Page Note On Who May Install Or Change Software In The Office",
    metaTitle: "Who May Install Software On Office Computers",
    metaDescription:
      "One-page note naming who may install or change software on office computers and how each change is written down. Call (561) 291-2681.",
    answer:
      "A counseling practice owner can name one person, or one IT company, who installs or changes software on office computers, and keep a dated line for each change. Section 164.310(a)(2)(iii) mentions control of access to software programs for testing and revision, so a short written routine is a sensible record.",
    author: AUTHOR,
    publishDate: PUB,
    dateModified: MOD,
    readMinutes: 6,
    sections: [
      h2("The small program somebody added last spring"),
      p(
        "Nobody remembers who installed it. A staff member wanted a faster way to share large files, or a screen recording tool, or a free app that turns a phone call into text. It worked, so it stayed. Months later the practice cannot say which computers carry it, what it was set up to do, or whether it connects to anything that holds client information."
      ),
      p(
        "This guide is for the owner or office manager of a counseling practice who wants a plain one-page rule on who may install or change software, and a log of each change. It is general office guidance, not legal advice, and the practice's IT company explains what any program does. It names no product and says nothing about whether a program is safe."
      ),
      h2("What the rule text says, and what it does not"),
      p(
        "The physical safeguards section at 45 CFR 164.310(a)(2)(iii) lists an addressable item called access control and validation procedures. It says to control and validate a person's access to facilities based on their role or function, including visitor control, and control of access to software programs for testing and revision."
      ),
      p(
        "That line sits under facility access, and it does not say that every program on every computer needs approval. A practice that takes it sensibly keeps a short written routine for who may add or change programs on computers that reach client information, and a record that the routine was followed. Your adviser decides how it applies to your office."
      ),
      h3("Questions the page should answer"),
      ul(
        "Who is allowed to install a program on an office computer, by name or by company.",
        "Who a staff member asks when they want a new program.",
        "What the office writes down when a program is added, changed or removed.",
        "Who checks that the change did not stop an everyday task, such as printing or scanning."
      ),
      h2("A change log in six columns"),
      table(
        ["Column", "What to write"],
        ["Date", "The day the change was made."],
        ["Computer", "The room and desk, such as billing or front desk two."],
        ["What changed", "Added, updated, removed, with the program name."],
        ["Asked by", "The staff member or role that wanted it."],
        ["Done by", "The named person or the IT company."],
        ["Checked by", "Who confirmed the computer still did its everyday jobs."]
      ),
      p(
        "Keep serial numbers, licence keys and passwords off the page. It describes what changed, not how to get in."
      ),
      h2("Handling a request from staff"),
      ol(
        "The staff member tells the named person what they want to do, in a sentence.",
        "The named person decides whether an existing program already does it.",
        "If not, the program is added by the named person or the IT company, never by the staff member.",
        "The change is written on the log the same day.",
        "The office manager reads the log monthly and asks about any line that surprises them."
      ),
      p(
        "Make it easy to ask. If staff hear no for every request they will install the program anyway, and the log will miss it. A fast yes or a clear alternative keeps the log honest."
      ),
      h3("Programs the office already has"),
      p(
        "Start by writing down what is on each computer today, with the help of the IT company. A first list is the baseline from which every later line on the log makes sense. The record of [what each front desk computer may be used for](/guides/" + S_USE + ") gives you a natural place to start."
      ),
      h3("Programs nobody remembers adding"),
      p(
        "Also ask about programs that arrive without anyone choosing them, such as browser add-ons and small tools bundled with a printer or scanner. Add each to the first list and mark who is responsible for it, so the log starts from an honest picture of the office and not from a tidy guess."
      ),
      h2("Where this page fits"),
      p(
        "Software changes are one routine among several. Keeping computers current is covered in [who keeps the office computers updated](/guides/" + S_UPDATES + "), and the practice's outside software suppliers are listed in [the vendor review list](/guides/" + S_VENDORS + "). If a staff member installs something suspicious by mistake, they follow [the steps for an attachment or link opened by mistake](/guides/" + S_SUSPICIOUS + ")."
      ),
    ],
    faqs: [
      {
        q: "Does the rule say staff may never install software?",
        a: "No. The text mentions control of access to software programs for testing and revision under facility access controls and says nothing more specific. The practice chooses who may install, writes it down and follows it. Your adviser can say how it applies to your office.",
      },
      {
        q: "Who should be the named installer?",
        a: "One person in the office, or the outside IT company, with a named backup. A single point of contact keeps the log complete.",
      },
      {
        q: "Do updates count as changes?",
        a: "Routine updates are covered by the page on keeping computers updated. Record a new program, a removed program or a change to what a program does here.",
      },
      {
        q: "What about programs on staff phones?",
        a: "If staff use a phone to reach the records system or office email, list the phone and who may add programs to it, the same as a desktop computer.",
      },
      {
        q: "How long should the log be kept?",
        a: "Keep it with the office's other written security pages. The rule sets a six-year retention period for required documentation, so ask your adviser how long this log belongs under that period.",
      },
    ],
    citations: [CFR_310, CFR_316],
    links: [
      g(S_WHERE, "Where Each Office Computer Sits", "The list of machines."),
      g(S_BEFORE_MOVE, "Before A Computer Is Moved Or Repaired", "A copy of the records first."),
      g(S_RETIRE, "Retiring An Old Computer Or Phone", "Stored information removed first."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2756 file arrived unchanged
  {
    slug: "a-one-page-note-on-how-the-office-knows-a-file-sent-to-a-lab-or-specialist-arrived-unchanged-at-a-primary-care-practice",
    keyword: "how the office knows a file sent to a lab or specialist arrived unchanged at a primary care practice",
    category: "Checklist",
    title: "One-Page Note On How The Office Knows A Sent File Arrived Unchanged",
    metaTitle: "Did The File Sent To A Lab Arrive Unchanged?",
    metaDescription:
      "One-page note on how a primary care office knows a file sent to a lab or specialist arrived intact, with no technical claims. Call (561) 291-2681.",
    answer:
      "Section 164.312(c)(1) asks a practice to protect electronic health information from improper alteration or destruction. For a file sent to a lab or specialist, keep one page saying who sends it, how the receiver confirms it arrived complete, and who is told when the answer is no.",
    author: AUTHOR,
    publishDate: PUB,
    dateModified: MOD,
    readMinutes: 6,
    sections: [
      h2("Sent is not the same as received"),
      p(
        "The front desk sends a referral packet to a specialist and the system shows a green tick. A week later the specialist's office says three pages are missing, or the file opened as blank, or it never arrived. The tick said the system handed the file off. It never said the other office could open the whole thing."
      ),
      p(
        "This guide is for the owner or office manager of a primary care practice who wants a one-page habit for confirming that a file sent to an outside lab or specialist arrived complete. It is general office guidance, not legal advice or a technical specification. The practice's IT company explains how any particular system moves files, and this page makes no claim about what any tool does."
      ),
      h2("What the rule text says"),
      p(
        "The technical safeguards section at 45 CFR 164.312(c)(1) is a standard called integrity. It reads: implement policies and procedures to protect electronic protected health information from improper alteration or destruction. The related line at 164.312(e)(2)(i), under transmission security, is addressable and talks about security measures to ensure that information sent electronically is not improperly modified without detection until disposed of."
      ),
      p(
        "The wording asks for measures and procedures, and it leaves the choice of tool to the practice. A front desk routine that confirms what arrived is a procedure a small office can write and follow."
      ),
      h3("What the office can control without any technical skill"),
      ul(
        "A short list of what each packet should contain, such as pages and attachments.",
        "A confirmation from the receiver that the same items came through.",
        "A named person who follows up when no confirmation comes back.",
        "A note of the date and the answer."
      ),
      h2("The page in six lines"),
      table(
        ["Line", "What to write"],
        ["Who we send to", "The lab or specialist office, by name."],
        ["What each send contains", "A plain list, such as order form, summary page and two attachments."],
        ["How the receiver confirms", "A reply, a phone call or a note in the system."],
        ["Who watches for it", "A named person at the front desk and a backup."],
        ["When we follow up", "A time limit, such as the next business day."],
        ["Who is told if it fails", "The office manager, with the date."]
      ),
      p(
        "Leave client names and details out of the page. It describes the routine for a kind of send, not any individual send."
      ),
      h3("A five-step routine"),
      ol(
        "Count the items in the packet before it goes and write the number on the send record.",
        "Send it by the route the office has chosen for that receiver.",
        "Ask the receiver to confirm the same number of items came through.",
        "If no answer arrives by the time on the page, the named person phones the receiver.",
        "Write the date and the result on the send record."
      ),
      p(
        "A mismatch is a finding, not a failure. Note what was missing, resend, and tell the office manager so a pattern shows up if one exists."
      ),
      h2("What the practice leaves to the IT company"),
      p(
        "Whether a given system checks a file for changes, and how, is a technical question. Ask the IT company to explain in a sentence what the system does on a send, write that sentence on the page, and do not add claims of your own. The page records the routine staff follow, not the engineering behind it."
      ),
      h3("When the receiver uses a website portal"),
      p(
        "Some labs and specialists accept files through their own website portal. The routine is the same: write down what was uploaded, keep the date and wording of any confirmation screen the portal gives, and ask the receiver's office to confirm if it gives none. Do not copy the confirmation onto this page, since it may carry a client's name; file it with the send record instead."
      ),
      h2("Where this page fits"),
      p(
        "When the office sends the same items to the same lab each week, the standard in [the routine disclosure protocol](/guides/" + S_DISCLOSURE + ") sets out what goes in each send. A packet that went to the wrong office is handled with [the misdirected message log](/guides/" + S_MISDIRECT + "), and an entry in the record that changed by accident is covered by [noticing and fixing a changed entry](/guides/" + S_MISTAKE + ")."
      ),
    ],
    faqs: [
      {
        q: "Does the rule require a specific way to check a sent file?",
        a: "No. The integrity standard asks for policies and procedures to protect information from improper alteration or destruction, and the related transmission item is addressable. The practice picks a routine suited to its office and writes it down.",
      },
      {
        q: "Is a confirmation call enough?",
        a: "A call that confirms the receiver opened every item is a reasonable front desk step for a small office. Write the date and what was confirmed. Your IT company can add system-level checks if it offers them.",
      },
      {
        q: "What if the lab never confirms?",
        a: "The named person follows up at the time set on the page, writes the answer, and tells the office manager if the same office stays silent more than once.",
      },
      {
        q: "Should this page name the software the office uses?",
        a: "Only if the IT company confirms the description in plain words. Avoid claims about security features. The page records what staff do.",
      },
      {
        q: "Does this apply to faxes?",
        a: "The same idea works for any route: count the items, ask the receiver to confirm, write the result. Name the route on the page so staff know which routine to follow.",
      },
    ],
    citations: [CFR_312],
    links: [
      g(S_DISCLOSURE, "Routine Disclosures To The Same Lab Or Specialist", "What goes in each weekly send."),
      g(S_EMAIL_TEXT, "When Staff May Email Or Text A Detail", "And when they phone instead."),
      g(S_NETWORKS, "Which Networks Staff May Use", "A short rule for reaching the records system."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2755 entry after an emergency
  {
    slug: "a-one-page-note-on-who-may-enter-the-building-and-the-records-room-after-an-emergency-to-restore-records-and-how-it-is-written-down-at-a-primary-care-practice",
    keyword: "who may enter the building and records room after an emergency to restore records at a primary care practice",
    category: "Checklist",
    title: "One-Page Note On Who May Enter The Building After An Emergency",
    metaTitle: "Who May Enter The Office After An Emergency To Restore Records",
    metaDescription:
      "One-page note on who may enter the building and records room after an emergency to restore records, written down for a primary care practice. Call (561) 291-2681.",
    answer:
      "Section 164.310(a)(2)(i) asks a practice to establish procedures that allow facility access in support of restoring lost data after an emergency. Keep one page naming the two or three people who may enter the building and the records room then, how they are reached, and how the visit is written down.",
    author: AUTHOR,
    publishDate: PUB,
    dateModified: MOD,
    readMinutes: 6,
    sections: [
      h2("The night the pipe burst"),
      p(
        "A water pipe lets go on a Saturday night. By Sunday morning the landlord has turned off the power, the building manager has the only key to the suite, and the practice owner is standing in the parking lot with no idea who is allowed inside. The computer that holds the schedule is in a room that is damp and dark. Everyone wants to help, and nobody has a written answer to the first question: who goes in?"
      ),
      p(
        "This guide is for the owner or office manager of a primary care practice who wants that answer on one page before the day it is needed. It is general office guidance, not legal advice, and it is not an emergency or safety plan for the building. The practice's adviser and landlord decide what applies to the premises, and this page makes no claim about any outcome."
      ),
      h2("What the rule text says"),
      p(
        "The facility access controls standard at 45 CFR 164.310(a)(1) asks the practice to limit physical access to its electronic information systems and the facilities that house them, while ensuring that properly authorized access is allowed. One addressable item beneath it is contingency operations: establish, and implement as needed, procedures that allow facility access in support of restoration of lost data under the disaster recovery plan and emergency mode operations plan in the event of an emergency."
      ),
      p(
        "The rule balances two things. Doors stay controlled, and the right people can still get in when something goes wrong. A one-page note is the plain way to show that balance."
      ),
      h2("What the page names"),
      table(
        ["Line on the page", "What to write"],
        ["Who may enter first", "Two or three people by name, such as the owner, the office manager and the IT contact."],
        ["How they get in", "Who holds the keys, door codes or badges, by job and not by code."],
        ["Who they call", "The building manager and the landlord, with numbers."],
        ["What they bring", "A printed copy of this page and the restore order."],
        ["What they write down", "Who entered, the time in and out, and what they did."],
        ["Who approves anyone else", "The owner or a named backup."]
      ),
      p(
        "Leave actual door codes and key numbers off the page. They belong in the key record, which this page points to."
      ),
      h3("A short script for the first hour"),
      ol(
        "Confirm the building is safe to enter with the landlord or the authorities before anyone goes in.",
        "The owner or the named backup tells the people on the page that they may enter.",
        "The first person in writes the time, the names of everyone present and the room.",
        "The IT contact checks the computers and the backup, in the order set in the restore note.",
        "Everyone writes the time they left, and the owner reads the page the same day."
      ),
      p(
        "Safety comes first and always overrides this page. Nobody enters a damaged building to rescue a computer."
      ),
      h2("Outside helpers"),
      p(
        "A repair person, a restoration crew or the IT company's technician may need to enter rooms with computers or paper records. The page should say who may let them in and who stays with them. The check described in [how the office checks a repair person or vendor](/guides/" + S_VISITOR + ") gives you the questions to ask, and a short written entry for each visit keeps the record clean."
      ),
      h3("Paper and electronic records are different problems"),
      p(
        "Electronic records restore from backup, and the order matters. Paper records may be damaged and cannot be copied from anywhere. Ask the owner which paper records, if any, need the first visit and write them on the page."
      ),
      h2("Where this page fits"),
      p(
        "Entering the building is one step in the plan. The order in which things come back is set in [the restore order note](/guides/" + S_RESTORE_ORDER + "), and the front desk keeps working meanwhile using [the paper downtime procedure](/guides/" + S_DOWNTIME + "). Keys and codes are tracked in [the key and badge record](/guides/" + S_KEYS + "), and the way staff reach records when the usual sign-in fails is in [the emergency reach note](/guides/" + S_EMERG_REACH + ")."
      ),
    ],
    faqs: [
      {
        q: "Does the rule say who must be allowed in?",
        a: "No. It asks for procedures that allow facility access in support of restoring data after an emergency, and leaves the names to the practice. The page records the practice's choice.",
      },
      {
        q: "Should the page include the door code?",
        a: "No. Put codes only in the key and badge record and keep that record locked. The emergency page names the people and points to the record.",
      },
      {
        q: "What if the landlord controls the doors?",
        a: "Write the landlord or building manager's name and number on the page, and ask them in advance who can let the named people in on a weekend. Add the answer to the page.",
      },
      {
        q: "Who approves a person who is not on the page?",
        a: "The owner or the named backup, with the decision written down: who, why, time in and time out.",
      },
      {
        q: "How often should the page be checked?",
        a: "Read it with the office's other written security pages at the regular review, and any time a key holder, the IT company or the landlord changes.",
      },
    ],
    citations: [CFR_310],
    links: [
      g(S_AFTER_HOURS, "Protecting Equipment And Records Rooms After Hours", "What happens when no one is there."),
      g(S_BACKUP_CHECK, "The Backup Check Record", "A dated check that a backup can be opened."),
      g(S_RESPONSIBLE, "Who Is Responsible For Office Security", "The named person behind the routines."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2762 confidentiality integrity availability
  {
    slug: "a-plain-words-meaning-of-confidentiality-integrity-and-availability-for-front-desk-staff-at-a-counseling-practice",
    keyword: "confidentiality integrity and availability in plain words for front desk staff at a counseling practice",
    category: "Checklist",
    title: "Confidentiality, Integrity And Availability In Plain Words For The Front Desk",
    metaTitle: "Confidentiality, Integrity, Availability: Front Desk Words",
    metaDescription:
      "Plain-words meaning of confidentiality, integrity and availability for counseling practice front desk staff, with everyday examples. Call (561) 291-2681.",
    answer:
      "Section 164.306(a)(1) names three goals for electronic health information: confidentiality, integrity and availability. In office words: only the right people see it, it is not changed by accident or by the wrong person, and the right person can open it when they need it. Give staff one line each.",
    author: AUTHOR,
    publishDate: PUB,
    dateModified: MOD,
    readMinutes: 6,
    sections: [
      h2("Three words that appear on every security page"),
      p(
        "Confidentiality, integrity and availability appear at the top of the security rule, and they appear in nearly every training deck. Front desk staff hear them once and nod. Weeks later, when someone asks why the screen locks after a few minutes or why a changed entry gets written down, the three words have faded into jargon."
      ),
      p(
        "This guide is for the owner or office manager of a counseling practice who wants to hand staff a one-page note with each word in plain language and one everyday habit that goes with it. It is general office guidance, not legal advice, and it does not describe how any system works technically. Your adviser decides how the rule applies to the office."
      ),
      h2("What the regulation says"),
      p(
        "The general requirements at 45 CFR 164.306(a)(1) say a practice must ensure the confidentiality, integrity, and availability of all electronic protected health information it creates, receives, maintains, or transmits. The definitions at 45 CFR 164.304 give each word one sentence. Confidentiality is the property that information is not made available or disclosed to unauthorized persons or processes. Integrity is the property that information has not been altered or destroyed in an unauthorized manner. Availability is the property that information is accessible and useable upon demand by an authorized person."
      ),
      h2("The three words at the front desk"),
      table(
        ["Word", "In office words"],
        ["Confidentiality", "Only the people who should see it, see it."],
        ["Integrity", "It is not changed or lost by accident or by the wrong person."],
        ["Availability", "The right person can open it when they need it."]
      ),
      h3("Confidentiality in a normal morning"),
      ul(
        "The screen faces away from the counter, and locks when the desk is empty.",
        "Names and reasons for a visit are spoken quietly.",
        "Printed schedules are turned over or kept out of view."
      ),
      h3("Integrity in a normal morning"),
      ul(
        "A correction to an entry is made once, by the right person, and written down.",
        "A file sent to another office is checked to have arrived complete.",
        "Nobody types over an entry to tidy it."
      ),
      h3("Availability in a normal morning"),
      ul(
        "Backups exist and someone has tried opening one.",
        "The paper steps for a slow system are posted by the desk.",
        "A person who needs the record for their job can open it, and a person who does not cannot."
      ),
      p(
        "Notice that availability pulls in a different direction from confidentiality. Locking everything down protects privacy and can stop a clinician from reaching a record at the wrong moment. The rule asks for both, which is why a small office writes routines instead of relying on instinct."
      ),
      h2("How to use the page"),
      ol(
        "Print one page with the table and three or four habits under each word.",
        "Go through it in a ten-minute staff meeting and ask each person for one habit from their own desk.",
        "Add the date and attendees to the training log.",
        "Repeat once a year, or when a routine changes."
      ),
      p(
        "Use staff's own examples. A habit a person names themselves is far more likely to stay with them than one read off a slide."
      ),
      h3("A one-minute check at the end of a shift"),
      p(
        "Staff can ask themselves three questions before they leave: who could see my screen today who should not have, did I change anything I was not sure about, and can the next person open what they need in the morning. One question maps to each word, and the habit takes a minute."
      ),
      h3("Privacy and security are not the same word"),
      p(
        "In this handout, privacy is about who may see or share information, and security is the set of office habits and tools that keep those rules working. Confidentiality is the privacy goal that security protects, which is why the three words appear together in the rule."
      ),
      h2("Where this page fits"),
      p(
        "The three words are the reason behind many of the practice's other notes. Confidentiality shows up in [the screen lock and monitor position routine](/guides/" + S_LOCK + "), integrity in [noticing and fixing an entry changed by mistake](/guides/" + S_MISTAKE + "), and availability in [the paper downtime procedure](/guides/" + S_DOWNTIME + "). A staff member who learns the three words can connect each routine to its reason, and the dated session belongs on [the training log](/guides/" + S_TRAINING_LOG + ")."
      ),
    ],
    faqs: [
      {
        q: "Where do the three words come from?",
        a: "They are in the general requirements of the security rule at 45 CFR 164.306(a)(1), and the definitions are in 45 CFR 164.304. This page rewords them for the front desk and does not replace the regulation.",
      },
      {
        q: "Do staff need to memorize the definitions?",
        a: "No. They need to recognize the habit that goes with each word. One line per word and an everyday example is enough for most front desk teams.",
      },
      {
        q: "Why does availability matter at a counseling practice?",
        a: "A record that cannot be opened when a clinician needs it is a problem even if it is perfectly private. Backups and a paper plan keep the record reachable.",
      },
      {
        q: "Is this page legal advice?",
        a: "No. It is a plain-words handout for staff. Your adviser decides how the rule applies to the office.",
      },
      {
        q: "How often should staff see it?",
        a: "Once a year at minimum, and again when the office changes a routine that touches one of the three words.",
      },
    ],
    citations: [CFR_306, CFR_304],
    links: [
      g(S_REMINDER, "A Security Reminder Note To Staff", "Periodic reminders in writing."),
      g(S_INVENTORY, "Where Client Information Lives", "The first page of a risk analysis."),
      g(S_ROLES, "What Each Front Desk Job May Open", "Access limited to the job."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2763 four factors
  {
    slug: "a-one-page-note-on-the-four-factors-the-rule-says-a-small-practice-weighs-when-it-chooses-its-security-steps-written-for-a-counseling-practice-owner",
    keyword: "four factors a small practice weighs when choosing security steps at a counseling practice",
    category: "Checklist",
    title: "The Four Factors A Small Practice Weighs When Choosing Security Steps",
    metaTitle: "Four Factors A Small Practice Weighs For Security Steps",
    metaDescription:
      "One-page note on the four factors the security rule says a small practice weighs when choosing its steps, for a counseling practice owner. Call (561) 291-2681.",
    answer:
      "Section 164.306(b)(2) lists four factors a practice takes into account when it chooses security measures: its size, complexity and capabilities; its technical setup; the cost of the measures; and the probability and seriousness of the risks. Write one sentence per factor next to each choice the office makes.",
    author: AUTHOR,
    publishDate: PUB,
    dateModified: MOD,
    readMinutes: 6,
    sections: [
      h2("Why a three-chair office does not copy a hospital"),
      p(
        "A counseling practice with four clinicians and one front desk person cannot run the way a hospital system does, and the rule does not ask it to. It asks the practice to choose reasonable measures for its own situation and to be able to say why. The difficulty is that an owner who has never written the reasoning down has only a feeling that the choices were sensible."
      ),
      p(
        "This guide is for the owner of a counseling practice who wants a one-page way to record the reasons behind security choices using the four factors in the rule. It is general office guidance, not legal advice, and it does not tell any practice which measures are enough. The practice's adviser decides that, and no page can promise that a practice satisfies the rule."
      ),
      h2("What the rule says"),
      p(
        "The flexibility of approach paragraph at 45 CFR 164.306(b) says a practice may use any security measures that allow it to reasonably and appropriately implement the standards. In deciding which measures to use, it must take into account four factors."
      ),
      ol(
        "The size, complexity and capabilities of the practice.",
        "Its technical infrastructure, hardware and software security capabilities.",
        "The costs of security measures.",
        "The probability and criticality of potential risks to electronic protected health information."
      ),
      p(
        "The same four factors are repeated in the policies and procedures standard at 164.316(a), so they matter again when the practice writes its routines down."
      ),
      h2("A page with one row per decision"),
      table(
        ["Factor", "One sentence the owner writes"],
        ["Size and capabilities", "Four clinicians, one front desk and a part-time manager, so one person holds each routine."],
        ["Technical setup", "Cloud records system, three office computers and two phones, supported by one outside IT company."],
        ["Cost", "What the office can sustain each month, described in words and never in the page itself."],
        ["Risk", "What could go wrong here, how likely it is, and how much harm it would do."]
      ),
      p(
        "The sentences above are examples of the style. Use your own facts, and leave client details and figures off the page."
      ),
      h3("How the owner uses it"),
      ol(
        "Pick one security choice the office made, for example a screen lock time.",
        "Write the four sentences next to it in a few minutes.",
        "Look for a factor the office had not considered, such as a computer outside the usual list.",
        "Date the page and file it with the office's other written security pages."
      ),
      h2("Cost is a factor, not an excuse"),
      p(
        "The third factor lets a small office weigh what a measure costs. It does not let the office skip a measure because it would rather not pay. Where a measure is too costly for the practice, the page should name a cheaper way to reach a similar result and the date the office will look at it again."
      ),
      h3("Risk is the factor that moves most"),
      p(
        "A new building, a new records system or a staff change can move a risk from unlikely to likely overnight. Reread the risk line whenever the office changes something about how it works, and use the list of problems the office has already found."
      ),
      h3("A worked set of sentences"),
      p(
        "For a screen lock choice, the four sentences might read: the office has five staff and one manager; the records system is hosted and the computers are managed by an outside company; the setting costs nothing to turn on; and a screen left open at the counter is a likely and easily avoided risk. The decision, a short lock time, follows from them. None of the sentences contains a figure or a client detail, and each can be checked by the IT company."
      ),
      h2("Where this page fits"),
      p(
        "The page sits beside the office's list of found risks. See [the list of risks the office found and who fixes each](/guides/" + S_RISKS + ") for the columns to use, and [the yearly look-back at what changed](/guides/" + S_YEARLY + ") for the moment to reread the four sentences. The first page of any risk review is [an inventory of where client information lives](/guides/" + S_INVENTORY + "), because the technical setup line depends on it."
      ),
    ],
    faqs: [
      {
        q: "Does the rule let a small practice do less?",
        a: "It lets a practice choose measures that fit its size, setup, cost and risks. It does not remove a required item. Your adviser can say which items are required and which are addressable for your office.",
      },
      {
        q: "Do I write four sentences for every choice?",
        a: "No. Start with the five or six choices that matter most, such as the records system, backups and sign-in routine, and add others over time.",
      },
      {
        q: "Should the page include what each measure costs?",
        a: "Describe the cost in words, such as what the office can sustain, and keep figures off the page. The page is a record of reasoning, and it may be read by staff.",
      },
      {
        q: "Can this page show the practice follows the rule?",
        a: "No. It records the thinking behind a choice. Whether a practice satisfies the rule is a question for its adviser, and the page makes no such claim.",
      },
      {
        q: "Who should write the page?",
        a: "The owner with the office manager and the IT company, since each knows one or two of the factors best.",
      },
    ],
    citations: [CFR_306, CFR_316],
    links: [
      g(S_RESPONSIBLE, "Who Is Responsible For Office Security", "The named person behind the routines."),
      g(S_VENDORS, "Vendors Reviewed For A Business Associate Agreement", "Outside suppliers on one list."),
      g(S_RULE_CHANGE, "Noticing A Change In The Privacy Rules", "Who updates the office policy."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2757 where the pages are kept
  {
    slug: "a-one-page-note-on-where-the-written-security-pages-are-kept-and-which-staff-can-open-them-at-a-counseling-practice",
    keyword: "where the written security pages are kept and which staff can open them at a counseling practice",
    category: "Checklist",
    title: "One-Page Note On Where The Written Security Pages Are Kept",
    metaTitle: "Where Written Security Pages Are Kept, And Who Can Open Them",
    metaDescription:
      "One-page note on where a counseling practice keeps its written security pages and which staff may open each. Call (561) 291-2681.",
    answer:
      "Section 164.316(b)(2)(ii) says documentation must be available to the persons responsible for implementing the procedures it covers. Keep one page that says where each written security page is stored, who can open it, and how a new or temporary staff member is shown where to find it.",
    author: AUTHOR,
    publishDate: PUB,
    dateModified: MOD,
    readMinutes: 6,
    sections: [
      h2("A routine nobody can find is not a routine"),
      p(
        "The office has a password page, a closing checklist and a note on what to do after a lost phone. They were written carefully and signed on a certain date. A new office manager asks where they are. One is in a binder in the owner's office, one is on a laptop that was replaced, and one is attached to an email from a former employee. The routines exist, and the people who must follow them cannot reach them."
      ),
      p(
        "This guide is for the owner or office manager of a counseling practice who wants one page saying where each written security page is kept, who can open it and how someone new is shown the location. It is general office guidance, not legal advice, and your adviser decides how the rule applies. The page lists locations, not the contents of any system."
      ),
      h2("What the rule says"),
      p(
        "The documentation standard at 45 CFR 164.316(b)(1) asks the practice to keep its written policies and procedures, in writing which may be electronic. Three required items follow at 164.316(b)(2): keep the documentation for 6 years, make it available to those persons responsible for implementing the procedures, and review and update it periodically as the environment or operations change."
      ),
      p(
        "The middle item is the subject of this page. A page that exists but sits where the responsible person cannot open it does not do its job."
      ),
      h2("A location table"),
      table(
        ["Written page", "Where it is kept and who can open it"],
        ["Password and sign-in routine", "Shared drive folder named Security, office manager and owner."],
        ["Closing and screen routines", "Printed copy at the front desk and the drive folder, all staff."],
        ["Emergency entry and restore order", "Owner, office manager and IT contact, with a printed copy off site."],
        ["Training log", "Drive folder, privacy official and owner."],
        ["Retired pages", "Drive subfolder named Old, privacy official only."]
      ),
      p(
        "The examples show the style. Use your own folder names, and never put a password or a door code on this page."
      ),
      h3("Questions to answer for each page"),
      ul(
        "Where is the current version, and where are the older ones?",
        "Who can open it, and who can change it?",
        "Is there a printed copy, and where does it sit?",
        "What does the office do if the usual place is unavailable?"
      ),
      h2("Opening versus changing"),
      p(
        "Staff need to read the pages that apply to their job, and fewer people should be able to edit them. A shared folder where every staff member can edit every page leads to quiet edits that nobody approved. Ask the IT company to set the folder so everyone reads and only the named people edit."
      ),
      h3("Temporary and new staff"),
      ol(
        "Show each new person the location on their first day and write the date on the training log.",
        "Give a student, temp or volunteer only the pages their work needs.",
        "Remove their access on the last day, using the departure checklist.",
        "Record the removal on the same page."
      ),
      h3("Printed copies and an off-site copy"),
      p(
        "Some pages are most needed when the computers are not working. Keep a printed set of those pages, write on this page where the set sits, and ask the owner to hold a second set away from the office in case the building cannot be entered. When a page changes, replace the printed copy the same day and shred the old one."
      ),
      h3("A yearly walk to find the pages"),
      p(
        "Once a year, ask someone who did not write the pages to find each one using only this note. Where they get stuck is where the note needs fixing. Write the date and what they could not find, then correct it that week."
      ),
      h2("Where this page fits"),
      p(
        "The list of written pages itself is kept in [the index of office privacy policies](/guides/" + S_INDEX + "), and how long each is kept is set in [the retention calendar](/guides/" + S_RETENTION + "). When a person leaves, the steps in [the staff departure checklist](/guides/" + S_LEAVES + ") remove their access to the folder too, and a visiting student or volunteer is covered by [the note on who supervises them](/guides/" + S_SUPERVISE + ")."
      ),
    ],
    faqs: [
      {
        q: "Does the documentation have to be on paper?",
        a: "No. The standard says written, which may be electronic. Many offices keep an electronic folder and one printed copy off site for emergencies.",
      },
      {
        q: "Who counts as a person responsible for the procedures?",
        a: "Whoever carries out a given routine, such as the front desk for the closing checklist or the office manager for the password routine. The page lists who needs which page.",
      },
      {
        q: "Should the whole team see every page?",
        a: "Not necessarily. Each person needs the pages that apply to their work. The privacy official and owner usually see them all.",
      },
      {
        q: "What if the folder is unavailable during an outage?",
        a: "Keep a printed copy of the pages needed in an emergency, such as the entry note and restore order, in a place named on the page.",
      },
      {
        q: "Does this page need to be reviewed?",
        a: "Yes. Read it with the other written pages at the regular review, and whenever the office changes where files are kept.",
      },
    ],
    citations: [CFR_316],
    links: [
      g(S_REVIEW, "How Often Written Security Pages Are Reviewed", "Who updates them after a change."),
      g(S_VERSION_LOG, "A Dated Version Log For The Privacy Notice", "Which version was posted and when."),
      g(S_RETENTION, "A Retention Calendar For Privacy Documents", "Nothing discarded before six years."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2761 approving a change to a written page
  {
    slug: "a-one-page-note-on-how-a-change-to-a-written-security-page-is-approved-and-dated-before-staff-follow-it-at-a-counseling-practice",
    keyword: "how a change to a written security page is approved and dated before staff follow it at a counseling practice",
    category: "Checklist",
    title: "One-Page Note On Approving And Dating A Change To A Written Security Page",
    metaTitle: "Approving And Dating A Change To A Written Security Page",
    metaDescription:
      "One-page note on how a counseling practice approves and dates a change to a written security page before staff follow it. Call (561) 291-2681.",
    answer:
      "Section 164.316(b)(2)(iii) asks a practice to update its written documentation in response to changes in the environment or operations. Use a small change slip: what changed and why, who approved it, the date it takes effect, and the date staff were told. Attach it to the page it changes.",
    author: AUTHOR,
    publishDate: PUB,
    dateModified: MOD,
    readMinutes: 6,
    sections: [
      h2("The page that changed on a Tuesday"),
      p(
        "The office switches how it handles voicemail, and the front desk routine changes that afternoon. The written page still describes the old way. Two months later a new hire follows the page, the way the old routine worked, and gets it wrong. Nobody was careless. The change happened in conversation, and the page never caught up."
      ),
      p(
        "This guide is for the owner or office manager of a counseling practice who wants a plain way to approve a change to a written security page, date it, and tell staff before they are expected to follow it. It is general office guidance, not legal advice. It focuses on the single moment of change; how often the whole set is reviewed is a separate routine described elsewhere on this site."
      ),
      h2("What the rule text says"),
      p(
        "The documentation standard at 45 CFR 164.316(b)(2)(iii) is a required item called updates. It says to review documentation periodically, and update as needed, in response to environmental or operational changes affecting the security of electronic protected health information. The rule at 164.306(e) adds that the practice must review and modify its security measures as needed and update the documentation."
      ),
      p(
        "Neither paragraph names an approval step. A change slip is the practice's own way to show a change was thought through, authorized and communicated, so that a page never says one thing while the office does another."
      ),
      h2("The change slip"),
      table(
        ["Field", "What to write"],
        ["Page changed", "The title of the written page and the version it replaces."],
        ["What changed and why", "Two plain sentences, for example a new routine after a new system."],
        ["Approved by", "The owner or the named privacy official, with the date."],
        ["Takes effect", "The first day staff are expected to follow the new version."],
        ["Staff told on", "The date and how, such as a meeting or a written note."],
        ["Old version kept at", "The folder where the previous version is filed."]
      ),
      p(
        "A slip takes five minutes. Keep one for every change, even a small one, and keep it with the page."
      ),
      h3("Order of events"),
      ol(
        "The person who wants the change writes the slip and the new wording.",
        "The approver reads both and signs with the date.",
        "Staff are told before the effective date, not after it.",
        "The old version is moved to the retired folder and the new one is put in place.",
        "The date staff were told is written on the slip."
      ),
      p(
        "The sequence matters. A page that changes first and is announced later leaves a gap during which staff follow a routine nobody told them about."
      ),
      h2("Small changes and urgent ones"),
      p(
        "A small change, such as a corrected phone number, can be approved by the office manager alone. Say so on the page so the owner is not asked for every small edit. An urgent change, for example after a lost device, is made first and written up the same day, with the word urgent on the slip and the reason."
      ),
      h3("What the slip is not"),
      p(
        "It is not a legal opinion and it does not show that a change satisfies the rule. It records that the office decided, dated and communicated the change. Ask the practice's adviser about any change that touches how client information may be shared."
      ),
      h3("A worked example"),
      p(
        "Suppose the office changes how it handles voicemail. The slip says: page changed, front desk phone routine; what changed, voicemail is checked at nine and again at one instead of once a day; approved by the owner on the Monday; takes effect the Wednesday; staff told at the Tuesday meeting. A new hire reading the file months later sees what the page said, why it changed and when."
      ),
      h2("Where this page fits"),
      p(
        "The slip handles the moment of a change, and the regular review described in [how often the written security pages are reviewed](/guides/" + S_REVIEW + ") handles the calendar. Staff are told through [a short re-training note](/guides/" + S_RETRAIN + "), and the list of pages and their owners sits in [the index of office privacy policies](/guides/" + S_INDEX + "). A change to the posted privacy notice is tracked separately in [the dated version log for the notice of privacy practices](/guides/" + S_VERSION_LOG + ")."
      ),
    ],
    faqs: [
      {
        q: "Does the rule require an approval step?",
        a: "The text asks for periodic review and updates in response to changes. It does not describe an approval step. A change slip is a practical way to show the update was deliberate and dated.",
      },
      {
        q: "Who should approve a change?",
        a: "The owner or the named privacy official. Small corrections can go to the office manager if the page says so.",
      },
      {
        q: "Do we keep the old version?",
        a: "Yes. File it in a retired folder with the date it stopped applying. The rule sets a six-year retention period for required documentation, so ask your adviser how long to keep each old version.",
      },
      {
        q: "How soon must staff be told?",
        a: "Before the effective date. The rule sets no number of days, so choose one the office keeps, for example the Friday before.",
      },
      {
        q: "Is a staff meeting enough to tell people?",
        a: "A meeting works if the date and attendees are written on the slip. Send a short written note to anyone who was absent.",
      },
    ],
    citations: [CFR_316, CFR_306],
    links: [
      g(S_RULE_CHANGE, "Noticing A Change In The Privacy Rules", "Who updates the office policy."),
      g(S_SANCTIONS, "What Follows A Policy Lapse", "A note staff can read."),
      g(S_RESPONSIBLE, "Who Is Responsible For Office Security", "The named person behind the routines."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2754 drill record
  {
    slug: "a-one-page-record-of-the-date-the-office-practiced-its-paper-downtime-steps-and-what-it-changed-afterward-at-a-counseling-practice",
    keyword: "record of the date the office practiced its paper downtime steps and what it changed afterward at a counseling practice",
    category: "Checklist",
    title: "One-Page Record Of The Day The Office Practiced Its Paper Downtime Steps",
    metaTitle: "A Dated Record Of Practicing The Paper Downtime Steps",
    metaDescription:
      "One-page record of the date a counseling practice practiced its paper downtime steps and what it changed afterward. Call (561) 291-2681.",
    answer:
      "Section 164.308(a)(7)(ii)(D) lists procedures for periodic testing and revision of contingency plans as addressable. For a small office that means a short practice run of the paper steps, then one page recording the date, who took part, what went wrong, and the one change made afterward.",
    author: AUTHOR,
    publishDate: PUB,
    dateModified: MOD,
    readMinutes: 6,
    sections: [
      h2("A plan on paper is untested until somebody uses it"),
      p(
        "The office has a downtime page taped inside the front desk drawer. It says to use the paper schedule, write down each arrival and call the manager. Nobody has ever tried it. On the day the scheduling system goes down for an hour, the paper schedule turns out to be a month old, the pen drawer is empty, and the staff member on duty is new. A twenty-minute practice run would have found all three."
      ),
      p(
        "This guide is for the owner or office manager of a counseling practice who wants a dated record that the paper steps were practiced and that something was learned. It is general office guidance, not legal advice. It records a practice run with fictional entries only, it uses no real client information, and it makes no claim that a run proves the plan works."
      ),
      h2("What the rule text says"),
      p(
        "The contingency plan standard at 45 CFR 164.308(a)(7) lists required items for a data backup plan, a disaster recovery plan and an emergency mode operation plan, and then an addressable item at (a)(7)(ii)(D) called testing and revision procedures: implement procedures for periodic testing and revision of contingency plans."
      ),
      p(
        "Addressable means the practice either carries it out, uses an equivalent measure, or writes down why not. For a small office, a short practice run once or twice a year, written up on one page, is a plain way to carry it out."
      ),
      h2("Running the practice"),
      ol(
        "Pick a quiet half hour and tell staff it is a practice, not a real outage.",
        "Pretend the scheduling system is unavailable and take out the paper downtime page.",
        "Have the front desk handle three made-up arrivals and one made-up phone call using only the paper steps.",
        "Time how long it takes to find the paper schedule, a pen and the manager's number.",
        "Ask each person who took part what was confusing."
      ),
      p(
        "Use invented names such as Test Person One. Never use a real client's name in a practice run."
      ),
      h3("The record in one page"),
      table(
        ["Line", "What to write"],
        ["Date of practice", "The day it was run and the start and finish times."],
        ["Who took part", "Job titles or first names."],
        ["What was practiced", "The paper steps used, by page title."],
        ["What went wrong", "Two or three plain lines, such as paper schedule out of date."],
        ["What changed afterward", "One change made, by whom, and the date."],
        ["Next practice", "The date set, six or twelve months out."]
      ),
      p(
        "Keep the record short. One honest line under what went wrong is worth more than a long page that says everything went smoothly."
      ),
      h2("Make one change, then date it"),
      p(
        "It is tempting to fix everything at once. Pick the one change that would have helped most, such as printing a fresh paper schedule each Friday, assign it to a person and write the date. Changes made after the practice are recorded on the same page, which makes it a record of revision as well as testing."
      ),
      h3("What to leave out"),
      ul(
        "Real client names, phone numbers and appointment details.",
        "Passwords and access codes.",
        "Blame for anyone who found a step confusing."
      ),
      p(
        "The point is the plan. A confusing step usually means the page needs rewording, not that a person needs correcting."
      ),
      h3("Ask one person to watch"),
      p(
        "Ask one person to watch the practice run and take notes instead of taking part. They will see things the people involved miss, such as someone searching three drawers for a pen. Their notes become the what-went-wrong lines, and the observer should be someone other than the person who wrote the page."
      ),
      h2("Where this page fits"),
      p(
        "The page being practiced is [the paper downtime procedure for the front desk](/guides/" + S_DOWNTIME + "), and the order in which systems come back is set in [the restore order note](/guides/" + S_RESTORE_ORDER + "). The check that a backup copy can be opened is recorded in [the backup check record](/guides/" + S_BACKUP_CHECK + "), and a change made after the practice is also worth a line in [the yearly look-back at what changed](/guides/" + S_YEARLY + ")."
      ),
    ],
    faqs: [
      {
        q: "How often should the office practice?",
        a: "The rule says periodic and sets no interval. Once or twice a year works for many small offices. Pick dates the office will keep and put them in the owner's calendar.",
      },
      {
        q: "Can we practice without telling staff?",
        a: "Tell them it is a practice. The goal is to find weak spots in the page, not to catch anyone out.",
      },
      {
        q: "Do we use real client names?",
        a: "No. Use invented names and fictional entries so that no real information is written on practice paper.",
      },
      {
        q: "Does a smooth practice mean the plan works?",
        a: "No. It means the steps worked on that day. The record shows the office tried the plan and kept it current, and nothing more.",
      },
      {
        q: "What if the practice shows the plan is out of date?",
        a: "Write the problem, fix the page, and put the date of the fix on the record. That is exactly what the page is for.",
      },
    ],
    citations: [CFR_308],
    links: [
      g(S_RESTORE_ORDER, "What The Office Restores First", "A named person decides."),
      g(S_EMERG_REACH, "Reaching Records During An Emergency", "When the usual sign-in is not working."),
      g(S_BEFORE_MOVE, "Before A Computer Is Moved Or Repaired", "A copy of the records first."),
      LOC,
    ],
  },
];
