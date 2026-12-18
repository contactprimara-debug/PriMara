// -- Guides batch 87 - 2026-12-16 (page factory) --
// Five guides for a primary care or counseling practice owner. Sources fetched and read on 2026-12-16:
// Cornell LII 45 CFR 164.308(a)(4)(ii)(B), (C); 164.308(a)(5)(ii)(B); 164.308(a)(6)(ii); 164.308(a)(8);
// 164.312(d); 164.312(e)(1), (e)(2)(ii).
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
const PUB = "2026-12-16T17:00:00Z";
const MOD = "2026-12-16";

export const guidesPartForty50: Guide[] = [
  // ---------------------------------------------------------------- 2644 suspicious attachment opened by mistake
  {
    slug: "a-one-page-note-naming-what-staff-do-when-a-suspicious-attachment-or-link-is-opened-by-mistake-at-a-counseling-practice",
    keyword: "what staff do when a suspicious attachment or link is opened by mistake at a counseling practice",
    category: "Playbook",
    title: "One-Page Note For A Suspicious Link Opened By Mistake",
    metaTitle: "Suspicious Link Opened By Mistake Note",
    metaDescription:
      "One-page note naming what staff do when a suspicious attachment or link is opened by mistake at a counseling practice. Call (561) 291-2681.",
    answer:
      "Sections 164.308(a)(5)(ii)(B) and 164.308(a)(6)(ii) ask a covered practice for procedures to guard against and report malicious software, and to identify, respond to and document security incidents. Keep one page naming who staff tell at once, what they stop doing and what gets written down.",
    author: AUTHOR,
    publishDate: PUB,
    dateModified: MOD,
    readMinutes: 6,
    sections: [
      h2("The click already happened"),
      p(
        "Everyone who has used email has clicked something and then felt a sinking feeling. In a counseling office that moment can come with a client schedule open on the same computer. What matters in the next five minutes is whether the staff member knows exactly who to tell."
      ),
      p(
        "This guide is for the owner or office manager of a counseling practice who wants one page staff can follow without thinking. It is general office guidance, not legal advice. The practice's adviser decides the technical steps for its own systems, and this page leaves a blank for each one."
      ),
      h2("What the rules say"),
      p(
        "The security awareness and training standard at 45 CFR 164.308(a)(5) includes protection from malicious software, which it describes as procedures for guarding against, detecting and reporting malicious software. It is marked addressable."
      ),
      p(
        "The security incident procedures standard at 164.308(a)(6) goes further. Its response and reporting specification is required: identify and respond to suspected or known security incidents, mitigate the harmful effects to the extent practicable, and document the incidents and their outcomes."
      ),
      h2("The note staff can follow"),
      ol(
        "Stop. Do not click anything else, do not enter a password and do not forward the message.",
        "Tell the named person right away, by walking over or calling the number on the page.",
        "Follow the adviser's steps for the computer, which the office fills in ahead of time.",
        "Leave the message where it is until the adviser says what to do with it.",
        "Write down what you opened, when, and what you noticed on the screen."
      ),
      h3("The blanks the adviser fills in"),
      p(
        "Ask the adviser what to do with the computer: stay on the network, disconnect, shut down or keep running. The right answer depends on the system, so the page carries the adviser's answer rather than a guess. A staff member working from a cafe or hotel has the same question in a different form, which [a note on which networks staff may use to reach the records system](/guides/a-one-page-note-on-which-networks-staff-may-use-to-reach-the-records-system-and-which-they-may-not-at-a-primary-care-practice) answers ahead of time."
      ),
      h2("The record afterward"),
      table(
        ["Column", "What to write"],
        ["Date and time", "When the link or attachment was opened."],
        ["Who", "The staff member's job title, kept short."],
        ["What happened", "What was opened and what appeared on the screen."],
        ["Told", "Who was notified and the time."],
        ["Steps taken", "What the adviser had the office do."],
        ["Outcome", "What was found, and the date the matter was closed."]
      ),
      p(
        "Leave client names out of this page. The record is about the message and the computer, not about the clients whose files may live on it."
      ),
      h2("No blame, early reports"),
      p(
        "A staff member who reports in two minutes helps far more than one who hides it for two days. Say that aloud when the page is introduced. The reminder note described in [a security reminder note sent to all staff](/guides/a-one-page-security-reminder-note-the-privacy-official-sends-to-all-staff-with-the-date-and-who-received-it-at-a-primary-care-practice) is a good place to repeat it."
      ),
      p(
        "If the incident turns out to involve a misdirected message or letter, the log in [a one-page mitigation log](/guides/a-one-page-mitigation-log-for-a-misdirected-message-or-letter-at-a-counseling-practice-with-no-health-details) shows how to write down what was done to limit the harm. For scams that copy the practice's own name, see what to tell patients in [scam texts and emails that impersonate a medical practice](/guides/scam-texts-and-emails-that-impersonate-a-medical-practice-what-to-tell-patients)."
      ),
      h2("Practice it once a year"),
      p(
        "Read the page aloud at the yearly refresher and ask each person who they would tell and how. Time the answer. A two-minute rehearsal costs nothing, and it shows whether the phone number on the page is still right. Replace any name that has changed and write the new date at the bottom of the page."
      ),
      ul(
        "Check the named person and the backup are still on the staff.",
        "Check the adviser's phone number answers.",
        "Check every computer has the page nearby, printed or saved where staff can find it quickly."
      ),
      h2("What the adviser should supply"),
      p(
        "Before the page is final, ask the adviser for three things: the exact steps for each type of computer in the office, a direct phone number that is answered during office hours and a plain-words description of what a mistaken click can look like on the screen. Paste all three onto the page. A staff member under stress should not have to decide which steps apply to which machine."
      ),
    ],
    faqs: [
      {
        q: "Is reporting an opened link required?",
        a: "Section 164.308(a)(6)(ii) requires procedures to identify and respond to suspected or known security incidents and to document them. A staff report is how the office learns of one.",
      },
      {
        q: "Should staff delete the message?",
        a: "Not until the adviser says so. The message can help the adviser understand what happened, so it stays where it is.",
      },
      {
        q: "Who is the named person?",
        a: "Usually the privacy official or office manager, with a backup by job title. Put both phone numbers on the page.",
      },
      {
        q: "What if the person who clicked is the owner?",
        a: "The same page applies. The owner tells the adviser and writes the record like anyone else, which sets the tone for the whole office.",
      },
      {
        q: "Does every mistaken click count as an incident?",
        a: "The office decides with its adviser. Writing a short line each time is cheap and gives a clear history if something later turns out to matter.",
      },
    ],
    citations: [CFR_308],
    links: [
      g("a-one-page-mitigation-log-for-a-misdirected-message-or-letter-at-a-counseling-practice-with-no-health-details", "One-Page Mitigation Log For A Misdirected Message", "Writing down what limited harm."),
      g("scam-texts-and-emails-that-impersonate-a-medical-practice-what-to-tell-patients", "Scam Texts And Emails That Impersonate A Practice", "What to tell patients."),
      g("a-one-page-privacy-training-log-for-new-front-desk-staff-at-a-primary-care-practice", "A Privacy Training Log For New Staff", "Day-one training record."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2645 access approval record
  {
    slug: "a-one-page-record-of-who-approved-each-persons-access-to-the-records-system-and-the-date-it-changed-at-a-primary-care-practice",
    keyword: "record of who approved each person's access to the records system at a primary care practice",
    category: "Checklist",
    title: "One-Page Record Of Who Approved Each Person's Access",
    metaTitle: "Access Approval Record For A Practice",
    metaDescription:
      "One-page record of who approved each person's access to the records system and when it changed. Call (561) 291-2681.",
    answer:
      "Section 164.308(a)(4)(ii)(B) and (C) cover granting access to electronic health information and establishing, documenting, reviewing and modifying a user's right of access. Keep one page with a line per person: the job, what they may open, who approved it, the date and each date it changed.",
    author: AUTHOR,
    publishDate: PUB,
    dateModified: MOD,
    readMinutes: 6,
    sections: [
      h2("Who said yes, and when"),
      p(
        "A role list tells the office what each job may open. It does not say who agreed that a particular person could have it, or when. Six months later a billing clerk has more access than anyone remembers granting, and nobody can say who approved the extra."
      ),
      p(
        "This guide is for the owner or office manager of a primary care practice who wants a one-page approval record. It is general office guidance, not legal advice, and the practice's adviser decides how the rule applies to a particular office."
      ),
      h2("What the rule says"),
      p(
        "The information access management standard at 45 CFR 164.308(a)(4) has two specifications that matter here. Access authorization, marked addressable, asks for policies and procedures for granting access to electronic protected health information, for example through a workstation, transaction, program or process."
      ),
      p(
        "Access establishment and modification, also addressable, asks the practice to establish, document, review and modify a user's right of access to a workstation, transaction, program or process. The words document and review are the reason for a dated page."
      ),
      h2("What this page adds"),
      p(
        "The role-based list in [a list of what each job at a front desk may open in the patient record](/guides/a-role-based-list-of-what-each-job-at-a-primary-care-front-desk-may-open-in-the-patient-record-so-access-stays-limited-to-what-the-job-needs) is the standard. This page is the history. It shows that each person's actual access matched the standard when it was granted, and who agreed."
      ),
      h2("The record, one line per person"),
      table(
        ["Column", "What to write"],
        ["Person and job", "A name and a job title."],
        ["What they may open", "The systems and areas, named as in the role list."],
        ["Approved by", "The person who agreed, and the date."],
        ["Set up by", "Who actually made the change, and the date."],
        ["Changed on", "Each later change, with the date and reason."],
        ["Last reviewed", "The date someone compared the line to the person's real access."]
      ),
      h3("The moments that earn a new line"),
      ul(
        "A new hire starts.",
        "Someone takes on a new job or covers for a colleague.",
        "A person goes on leave, and their sign-in is paused.",
        "A staff member leaves, and every account ends the same day.",
        "An adviser or vendor needs temporary access for a repair."
      ),
      h2("Two people, two steps"),
      p(
        "The person who approves should not be the same person who sets up the access. A small office can still follow this by having the owner approve in writing and the office manager do the setup. If there is only one person, ask a second to look at the line each quarter."
      ),
      p(
        "Temporary access is where pages fall behind. Write the end date on the line when it is granted, and put that date on the calendar."
      ),
      h2("Review it on a set date"),
      p(
        "Once a quarter, the reviewer opens the records system, looks at who has access and compares it with the page. Anything that does not match is either fixed or written down with the reason. When a person leaves, the checklist in [removing a former employee's access to Google, website and email accounts](/guides/removing-a-former-employees-access-to-google-website-and-email-accounts-at-a-medical-practice) shows the accounts that often get missed."
      ),
      h2("A filled example"),
      p(
        "A new billing clerk starts on the first of the month. The owner approves read access to the billing screens and the schedule, and nothing in the clinical notes. The office manager sets it up the same day. Three months later the clerk covers the front desk for a week, so the owner approves the schedule edit rights for those days only, and the line shows the start and end dates. The review in the next quarter finds the edit rights were switched off on time."
      ),
      h2("Start with one week of work"),
      p(
        "If the office has never kept this page, start with the current staff. List each person, what they can open today and who is willing to say that access is right. Some lines will not match the role list, and those are the first fixes. Once the list is current, only changes need new lines, so the page stays short and stays true."
      ),
    ],
    faqs: [
      {
        q: "Is this record required?",
        a: "Sections 164.308(a)(4)(ii)(B) and (C) are marked addressable. The practice assesses them and documents its decision. A dated page is a simple way to show the routine.",
      },
      {
        q: "How is this different from the role list?",
        a: "The role list says what each job may open. This page says who approved a person's access and when it changed. The two should agree.",
      },
      {
        q: "Who should approve access?",
        a: "The owner or a named manager, by job title. Name a backup so approvals do not wait on one person.",
      },
      {
        q: "What about vendors with remote access?",
        a: "Give them a line too, with the end date. Ask the adviser how vendor access is set up and removed.",
      },
      {
        q: "How often should the page be reviewed?",
        a: "The rule says review but gives no interval. Quarterly works for many small offices. Write the date of the last review on the page.",
      },
    ],
    citations: [CFR_308],
    links: [
      g("a-role-based-list-of-what-each-job-at-a-primary-care-front-desk-may-open-in-the-patient-record-so-access-stays-limited-to-what-the-job-needs", "A Role-Based Access List", "What each job may open."),
      g("removing-a-former-employees-access-to-google-website-and-email-accounts-at-a-medical-practice", "Removing A Former Employee's Access", "Accounts when someone leaves."),
      g("a-one-page-record-that-someone-read-the-system-access-and-activity-reports-on-a-set-date-at-a-primary-care-practice", "A Record That Someone Read The Activity Reports", "Reviewing what people did."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2646 email/text vs phone
  {
    slug: "a-one-page-note-on-when-staff-may-email-or-text-an-appointment-detail-and-when-they-pick-up-the-phone-instead-at-a-counseling-practice",
    keyword: "when staff may email or text an appointment detail and when they call instead at a counseling practice",
    category: "Playbook",
    title: "One-Page Note: Text, Email Or Call",
    metaTitle: "Text, Email Or Call: A Staff Note",
    metaDescription:
      "One-page note on when staff may email or text an appointment detail and when they pick up the phone instead at a counseling practice. Call (561) 291-2681.",
    answer:
      "Section 164.312(e) asks a covered practice to guard against unauthorized access to health information sent over an electronic network, and lists encryption as an addressable measure to use whenever deemed appropriate. Keep one page that tells staff which details may go by text or email and which need a call.",
    author: AUTHOR,
    publishDate: PUB,
    dateModified: "2026-12-18",
    readMinutes: 6,
    sections: [
      h2("Thirty seconds to decide"),
      p(
        "A client asks the front desk to send the time of next week's appointment. The phone is right there, and so is the text window. The staff member has about thirty seconds to choose, and without a page every person chooses differently."
      ),
      p(
        "This guide is for the owner or office manager of a counseling practice who wants a one-page card that makes that choice easy. It is general office guidance, not legal advice, and the practice's adviser decides how the rule applies to the tools the office uses."
      ),
      h2("What the rule says"),
      p(
        "The transmission security standard at 45 CFR 164.312(e)(1) asks for technical security measures to guard against unauthorized access to electronic protected health information that is being transmitted over an electronic communications network."
      ),
      p(
        "Two specifications follow. Integrity controls, addressable, ask for measures so that transmitted information is not improperly modified without detection. Encryption, also addressable, asks the practice to implement a mechanism to encrypt electronic protected health information whenever deemed appropriate. Which tools meet that test is a question for the adviser. Once the adviser has answered for each tool, [a list of which office laptops and phones scramble stored information and who confirmed it](/guides/a-one-page-list-of-which-office-laptops-and-phones-are-set-up-to-scramble-stored-information-and-who-confirmed-it-at-a-counseling-practice) is the place to write the answers for devices."
      ),
      h2("The card at the front desk"),
      table(
        ["The message is about", "Staff"],
        ["The date and time of a visit, with the practice name only", "May send by the approved text or email tool, if the client chose that method."],
        ["A change to a time, such as moving to Thursday", "May send the new time, nothing else."],
        ["Anything about why the client comes in", "Never in a text or email. Call, or use the secure portal."],
        ["A balance, a form with questions or a record", "Secure portal or phone, never a plain message."],
        ["A client who has not said how to be reached", "Call the number on file and ask."],
        ["Anything that feels unclear", "Pick up the phone."]
      ),
      h2("Ask first, then keep the answer"),
      p(
        "Confirm how each client wants to hear from the office before the first message, using the wording in [a message that confirms the preferred phone number and whether voicemail or text is allowed](/guides/a-message-that-confirms-the-preferred-phone-number-and-whether-voicemail-or-text-is-allowed-before-first-contact-with-a-counseling-practice). Write the answer in the client's record so every staff member sees the same instruction."
      ),
      h3("What to leave out of every message"),
      ul(
        "The reason for the visit or the name of any service.",
        "A diagnosis, a medicine or a test.",
        "A balance or a payment detail.",
        "A password or a link that signs the client in."
      ),
      h2("Voicemail is a message too"),
      p(
        "A voicemail can be played on a speaker in a kitchen or an office. Leave only the practice name, a call-back number and a request to call, unless the client agreed to more when asked. The same card can carry that line so the desk does not improvise."
      ),
      h2("When a message goes to the wrong person"),
      p(
        "It happens. A number is typed with a digit wrong, or a name auto-fills. The routine is the same as for any misdirected message: tell the privacy official the same day and write down what was done, as shown in [a one-page mitigation log](/guides/a-one-page-mitigation-log-for-a-misdirected-message-or-letter-at-a-counseling-practice-with-no-health-details)."
      ),
      p(
        "Review the card once a year with the adviser, in case the tools or the rules changed. Add the date of the review at the bottom. When a staff member sends a file instead of a message, [a one-page note on confirming a sent file arrived unchanged](/guides/a-one-page-note-on-how-the-office-knows-a-file-sent-to-a-lab-or-specialist-arrived-unchanged-at-a-primary-care-practice) gives the same kind of step for attachments."
      ),
      h2("Practice with three examples"),
      ul(
        "A client asks for the time of Thursday's visit: send the time and the practice name by the client's chosen method.",
        "A client asks why the balance changed: offer a call or the secure portal.",
        "A family member asks for the schedule: say the office cannot share it and follow the release routine."
      ),
      p(
        "Run these three at the staff meeting and ask each person what they would do. The right answers come from the card, and gaps in the card show up quickly when people hesitate."
      ),
      h2("Keep the card where the work happens"),
      p(
        "Print it large and put it near the phone and the keyboard, not in a binder. Use the client's own words when the card refers to a preference, such as no texts in the evening, and log it where the next staff member will see it. Revisit the card when a new tool joins the office, because each new tool changes what the card should say."
      ),
    ],
    faqs: [
      {
        q: "Does the rule forbid texting a client?",
        a: "No. Section 164.312(e) asks for technical measures that guard against unauthorized access in transit and lists encryption as addressable. The adviser can say which tools the practice may use.",
      },
      {
        q: "What may a reminder text say?",
        a: "Many offices keep it to the practice name, the date and the time. Leave out the reason for the visit and the service name.",
      },
      {
        q: "What if the client asks for details by text?",
        a: "Reply that the office will call or use the secure portal. A short, kind line is enough and keeps the client's details off the message thread.",
      },
      {
        q: "Who decides which tool is approved?",
        a: "The owner, with the adviser. Write the tool's name on the card and update it when the tool changes.",
      },
      {
        q: "Should staff use personal phones?",
        a: "The card should say. Ask the adviser, and write the answer in plain words so staff are not guessing.",
      },
    ],
    citations: [CFR_312],
    links: [
      g("a-message-that-confirms-the-preferred-phone-number-and-whether-voicemail-or-text-is-allowed-before-first-contact-with-a-counseling-practice", "Confirming The Preferred Phone Number", "Before first contact."),
      g("texting-between-sessions-policy-page-for-a-counseling-practice", "A Texting-Between-Sessions Policy Page", "What the client sees."),
      g("appointment-reminder-wording-for-a-counseling-practice-that-protects-client-privacy", "Appointment Reminder Wording", "Privacy-safe reminders."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2647 confirming who is signing in
  {
    slug: "a-one-page-note-on-how-the-office-confirms-the-person-signing-in-to-a-shared-system-is-who-they-claim-to-be-at-a-primary-care-practice",
    keyword: "how the office confirms the person signing in to a shared system is who they claim to be at a primary care practice",
    category: "Playbook",
    title: "One-Page Note On Confirming Who Is Signing In",
    metaTitle: "Confirming Who Is Signing In To A System",
    metaDescription:
      "One-page note on how the office confirms the person signing in to a shared system is who they claim to be at a primary care practice. Call (561) 291-2681.",
    answer:
      "Section 164.312(d) asks a covered practice to implement procedures to verify that a person or entity seeking access to electronic health information is the one claimed. Keep one page that says each person has their own sign-in, how the office confirms it is really them and what happens when it cannot.",
    author: AUTHOR,
    publishDate: PUB,
    dateModified: "2026-12-18",
    readMinutes: 6,
    sections: [
      h2("Is it really you?"),
      p(
        "A records system does not know who is sitting at the keyboard. It knows what was typed. The office has to decide how it knows the typed sign-in belongs to the person who owns it, whether that person is a nurse, a billing clerk or a vendor technician calling in."
      ),
      p(
        "This guide is for the owner or office manager of a primary care practice who wants one page that answers that question the same way every day. It is general office guidance, not legal advice, and the practice's adviser decides what the rule needs for the systems in use."
      ),
      h2("What the rule says"),
      p(
        "Person or entity authentication is its own standard at 45 CFR 164.312(d). It asks the practice to implement procedures to verify that a person or entity seeking access to electronic protected health information is the one claimed. It has no further specifications, so the standard itself is what the office writes to."
      ),
      p(
        "The text does not say how. A password, a code sent to a phone or a badge-based sign-in are different ways to reach the same goal. The adviser can tell the office which of them its systems support. Which network a person signs in from matters too, and [a one-page note on which networks staff may use to reach the records system](/guides/a-one-page-note-on-which-networks-staff-may-use-to-reach-the-records-system-and-which-they-may-not-at-a-primary-care-practice) lists the approved ones in plain words."
      ),
      h2("The three kinds of people who sign in"),
      h3("Staff"),
      p(
        "Each person has a personal account. Nobody signs in as someone else, and shared sign-ins are retired. The page names how the system confirms the person: a password, a second step or both. Where an old shared front desk name is still in use, [a one-page list of shared sign-ins and the date each is replaced](/guides/a-one-page-list-of-shared-sign-ins-at-a-primary-care-front-desk-and-the-date-each-one-is-replaced-with-one-sign-in-per-person) gives the office a way to retire it."
      ),
      h3("Vendors and advisers"),
      p(
        "A vendor asking for access is verified by calling the number the office already has on file, not the number the caller gives. The vendor receives its own account for the time needed, and the end date is written on the line."
      ),
      h3("Clients using a portal"),
      p(
        "A client who signs in to a portal is confirmed by the portal's own steps. The page notes who the office phones when a client says they cannot get in, and what the front desk may and may not say."
      ),
      h2("What the page says"),
      table(
        ["Question", "The office's answer"],
        ["Does each person have their own sign-in?", "Yes, and shared sign-ins are not used."],
        ["How is a staff member confirmed?", "The method the adviser set up, named here."],
        ["How is a vendor confirmed?", "A call back to the number already on file."],
        ["What if a sign-in looks wrong?", "Tell the privacy official the same day."],
        ["Who resets a locked account?", "One named person, after confirming who is asking."]
      ),
      h2("The reset is where things go wrong"),
      p(
        "Anyone who wants into a system will try the reset door. Write that a reset request is confirmed in person or by a call to a number already on file before the reset is done, and that nobody reads a new password aloud over the phone."
      ),
      ol(
        "Ask who is calling and why they need the reset.",
        "Call the person back on the number in the staff list.",
        "Reset through the system's own process, not by sharing a password.",
        "Write the date and who asked on the log line."
      ),
      p(
        "The same instinct applies to callers who ask for client information, described in [verifying who is calling before the front desk shares anything at a counseling practice](/guides/verifying-who-is-calling-before-the-front-desk-shares-anything-at-a-counseling-practice). Locked screens help too, as explained in [a front desk monitor position and screen lock routine](/guides/a-front-desk-monitor-position-and-screen-lock-routine-so-a-patient-at-the-counter-cannot-read-the-schedule-at-a-primary-care-practice)."
      ),
      h2("A short line for each new tool"),
      p(
        "Whenever the office adds a tool that holds client information, add a line to the page saying how people sign in and how the office confirms it is them. A new tool without that line is a gap, and the yearly look-back is the moment to find it. Ask the adviser to say what the tool supports before the office signs up."
      ),
    ],
    faqs: [
      {
        q: "Is a password enough?",
        a: "The rule does not say. Section 164.312(d) asks for procedures that verify the person is the one claimed. The adviser can say whether the practice's systems should add a second step.",
      },
      {
        q: "Can two staff share one sign-in?",
        a: "The page should say no. A shared account makes it impossible to tell who did what and defeats the point of confirming identity.",
      },
      {
        q: "How do we confirm a vendor on the phone?",
        a: "Hang up and call back on the number the practice already has. A caller who offers a different number to use is a reason to slow down.",
      },
      {
        q: "Who owns this page?",
        a: "The privacy official or the office manager, with the adviser's input on the technical choices. Put the name and the review date at the top.",
      },
      {
        q: "Does this cover clients who sign in to a portal?",
        a: "Yes, as a separate line. The portal handles its own steps, and the page says who the office calls and what staff may say.",
      },
    ],
    citations: [CFR_312],
    links: [
      g("verifying-who-is-calling-before-the-front-desk-shares-anything-at-a-counseling-practice", "Verifying Who Is Calling", "Before the front desk shares anything."),
      g("a-front-desk-monitor-position-and-screen-lock-routine-so-a-patient-at-the-counter-cannot-read-the-schedule-at-a-primary-care-practice", "A Screen Lock Routine", "Monitor position at the counter."),
      g("a-role-based-list-of-what-each-job-at-a-primary-care-front-desk-may-open-in-the-patient-record-so-access-stays-limited-to-what-the-job-needs", "A Role-Based Access List", "What each job may open."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2648 yearly look-back
  {
    slug: "a-one-page-yearly-look-back-that-records-what-changed-in-the-office-systems-and-whether-the-security-routines-still-fit-at-a-counseling-practice",
    keyword: "yearly look-back of what changed in the office systems and whether the security routines still fit at a counseling practice",
    category: "Checklist",
    title: "One-Page Yearly Look-Back At Office Systems",
    metaTitle: "Yearly Look-Back At Office Systems",
    metaDescription:
      "One-page yearly look-back that records what changed in the office systems and whether routines still fit. Call (561) 291-2681.",
    answer:
      "Section 164.308(a)(8) asks a covered practice to perform a periodic evaluation, and again in response to environmental or operational changes that affect security. Keep one page a year that lists what changed in the office systems, whether each security routine still fits and who looked on what date.",
    author: AUTHOR,
    publishDate: PUB,
    dateModified: "2026-12-18",
    readMinutes: 7,
    sections: [
      h2("The office you have now is not last year's"),
      p(
        "A year brings a new scheduling tool, a laptop for the owner, a second phone line, a new cleaning company and two staff changes. Each of those quietly shifts which routines still make sense. A look-back is a single sitting that notices what moved."
      ),
      p(
        "This guide is for the owner or office manager of a counseling practice who wants one page for that yearly sitting. It is general office guidance, not legal advice, and the practice's adviser decides how the rule applies to a particular office."
      ),
      h2("What the rule says"),
      p(
        "The evaluation standard at 45 CFR 164.308(a)(8) asks a practice to perform a periodic technical and nontechnical evaluation. The first one is based on the standards in the rule, and later ones come in response to environmental or operational changes affecting the security of electronic protected health information."
      ),
      p(
        "The evaluation establishes the extent to which the practice's security policies and procedures meet the requirements of the rule. The text does not set a date, so the practice writes its own, and a calendar reminder is enough to start. Between those yearly sittings, [a note on how the security pages are reviewed and who updates them after a change](/guides/a-one-page-note-on-how-often-the-written-security-pages-are-reviewed-and-who-updates-them-after-a-change-in-the-office-at-a-counseling-practice) says who keeps each page true."
      ),
      h2("Part one: what changed"),
      p(
        "Walk the office with a notebook. Ask each person what is new since last year, and write the answers on the page."
      ),
      ul(
        "New software, a new version or a tool that was switched off.",
        "New or replaced computers, phones, printers and copiers.",
        "A new vendor, or a vendor that changed how it works.",
        "A move, a new room, new locks or a change to the front desk layout.",
        "Staff who joined, left or changed jobs.",
        "A telephone or internet provider change."
      ),
      h2("Part two: does each routine still fit"),
      table(
        ["Routine", "Still fits?"],
        ["Who may open what in the records system", "Yes or no, with the date and a note."],
        ["Passwords and sign-ins", "Yes or no, with the date and a note."],
        ["Visitors, keys and door repairs", "Yes or no, with the date and a note."],
        ["Paper, devices and disposal", "Yes or no, with the date and a note."],
        ["Messages by text, email and phone", "Yes or no, with the date and a note."],
        ["Vendor agreements", "Yes or no, with the date and a note."]
      ),
      p(
        "A no is not a failure. It is a task with a name and a date beside it."
      ),
      h2("Part three: who looked and what is next"),
      p(
        "Write the date of the sitting, the names of those who joined and the adviser's name if the adviser took part. Then list two or three actions with an owner and a date. Put the next look-back date at the bottom and add it to the calendar before the page is filed."
      ),
      h3("Use the pages you already have"),
      p(
        "The look-back goes faster if the office already keeps its other pages current. The map of where information lives in [a plain-words inventory of where client information lives](/guides/a-plain-words-inventory-of-where-client-information-lives-in-a-small-practice-as-the-first-page-of-a-security-risk-analysis) shows what changed in the systems. The vendor list in [a one-page list of website and software vendors reviewed for a business associate agreement](/guides/a-one-page-list-of-website-and-software-vendors-a-primary-care-practice-reviews-for-a-business-associate-agreement) shows which tools were added."
      ),
      p(
        "Drop the page into the same binder as the policy index described in [an index of office privacy policies with the owner and next review date](/guides/a-one-page-index-of-office-privacy-policies-with-the-owner-and-next-review-date-at-a-primary-care-practice)."
      ),
      h2("What a finished page looks like"),
      p(
        "A finished page for a small counseling office might list three changes, two routines marked yes, one marked no with a named owner and a date, and the next sitting on the calendar. That is short on purpose. The value is the habit of looking, and a page that fits on one sheet is a page the office will actually fill in next year."
      ),
      h2("Ask one more question"),
      p(
        "Ask every person in the room what they do now that they did not do a year ago. The answers often reveal a new tool or a workaround that never reached the page, and that is exactly what the look-back exists to catch. At the same sitting, reread the reasons behind the main choices using [the four factors a small practice weighs when it chooses its security steps](/guides/a-one-page-note-on-the-four-factors-the-rule-says-a-small-practice-weighs-when-it-chooses-its-security-steps-written-for-a-counseling-practice-owner)."
      ),
    ],
    faqs: [
      {
        q: "How often must the evaluation happen?",
        a: "The rule says periodic and also after changes that affect security. It gives no interval. A yearly page plus a quick note after any big change is a common approach.",
      },
      {
        q: "Does the practice need an outside expert?",
        a: "The rule does not say. Many offices ask their adviser to join the sitting, and the page records whether they did.",
      },
      {
        q: "Is the look-back the same as a risk analysis?",
        a: "No. A risk analysis is a separate requirement. The look-back asks whether the routines still fit after the year's changes. Ask the adviser how the two fit together.",
      },
      {
        q: "What counts as a change worth writing down?",
        a: "Anything new that touches client information: software, devices, vendors, rooms, staff and phone or internet providers. When unsure, write the line.",
      },
      {
        q: "Who keeps the page?",
        a: "The privacy official or the office manager, with the owner's initials. File it with the policy index and the date of the next sitting.",
      },
    ],
    citations: [CFR_308],
    links: [
      g("a-plain-words-inventory-of-where-client-information-lives-in-a-small-practice-as-the-first-page-of-a-security-risk-analysis", "Where Client Information Lives", "The first page of a risk analysis."),
      g("a-one-page-list-of-website-and-software-vendors-a-primary-care-practice-reviews-for-a-business-associate-agreement", "A List Of Website And Software Vendors", "Reviewing vendor agreements."),
      g("a-yearly-calendar-of-website-google-profile-and-phone-checks-for-a-primary-care-practice-with-named-owners-and-dates", "A Yearly Calendar Of Practice Checks", "Named owners and dates."),
      LOC,
    ],
  },
];
