// -- Guides batch 71 - 2026-12-08 (page factory) --
// Front desk and intake guides for a primary care or counseling practice (rows 2382, 2383, 2384, 2385). Sources
// fetched and read before writing (2026-12-08): 45 CFR 164.530 (administrative requirements, safeguards at paragraph
// (c)), 45 CFR 164.522 (confidential communications at paragraph (b)) and 45 CFR 92.201 (meaningful access for
// individuals with limited English proficiency), all Cornell Legal Information Institute. Plain practical guidance,
// no legal advice, no clinical claims, no outcome promises, no patient details, no prices.

import type { Guide, GuideSection } from "@/lib/guides";

const h2 = (text: string): GuideSection => ({ type: "h2", text });
const h3 = (text: string): GuideSection => ({ type: "h3", text });
const p = (text: string): GuideSection => ({ type: "p", text });
const ul = (...items: string[]): GuideSection => ({ type: "ul", items });
const ol = (...items: string[]): GuideSection => ({ type: "ol", items });
const table = (headers: [string, string], ...rows: [string, string][]): GuideSection => ({ type: "table", headers, rows });

const CFR_164_530 = {
  publisher: "Cornell Legal Information Institute",
  label: "45 CFR 164.530 - Administrative requirements (safeguards at paragraph (c))",
  href: "https://www.law.cornell.edu/cfr/text/45/164.530",
};
const CFR_164_522 = {
  publisher: "Cornell Legal Information Institute",
  label: "45 CFR 164.522 - Rights to request privacy protection for protected health information",
  href: "https://www.law.cornell.edu/cfr/text/45/164.522",
};
const CFR_92_201 = {
  publisher: "Cornell Legal Information Institute",
  label: "45 CFR 92.201 - Meaningful access for individuals with limited English proficiency",
  href: "https://www.law.cornell.edu/cfr/text/45/92.201",
};

const LOC = { href: "/locations/medical-seo-west-palm-beach", label: "Medical SEO In West Palm Beach", description: "How we help practices get found." };

export const guidesPartForty34: Guide[] = [
  // ---------------------------------------------------------------- 2382
  {
    slug: "a-clear-counter-routine-so-printed-schedules-and-sign-in-notes-are-not-visible-to-people-in-a-primary-care-reception-area",
    keyword: "a clear-counter routine so printed schedules and sign-in notes are not visible to people in a primary care reception area",
    category: "Checklist",
    title: "A Clear-Counter Routine for the Reception Desk",
    metaTitle: "A Clear-Counter Routine for Reception",
    metaDescription:
      "A short routine that keeps printed schedules and sign-in notes off a primary care reception counter where patients can read them. Call (561) 291-2681.",
    answer:
      "A clear-counter routine means nothing with a patient's name on it rests face-up where a person standing at the desk can read it. Keep schedules in a folder, turn notes over, clear the counter at set moments and give every paper a home. It takes seconds and supports the reasonable safeguards the HIPAA rule asks for.",
    author: "Gio LaRoche",
    publishDate: "2026-12-08T19:10:00Z",
    dateModified: "2026-12-11",
    readMinutes: 6,
    sections: [
      h2("What a patient can read from the other side of the counter"),
      p(
        "Stand where a patient stands at the reception desk and look down. Printed schedules, a clipboard of names, a sticky note with a callback number, a returned form waiting for filing. Any of those can be read from there in the few seconds it takes to sign in. Nobody means harm by it, which is exactly why it needs a habit and not a lecture."
      ),
      h2("What the rule asks for"),
      p(
        "Paragraph (c) of 45 CFR 164.530 says a covered entity must have appropriate administrative, technical and physical safeguards to protect the privacy of protected health information. It adds that the entity must reasonably safeguard that information from any intentional or unintentional use or disclosure that violates the rules, and must limit incidental uses or disclosures made as part of an otherwise permitted use."
      ),
      p(
        "The key word is reasonable. The text does not demand a perfect office. It asks the practice to take sensible, ordinary steps, and a tidy counter is as ordinary as steps get. Questions about what your own office needs belong with your privacy officer or counsel, and this page only offers a routine to discuss with them. Visitors such as delivery and repair staff sign a separate sheet rather than the counter notes, and [a record of when the visitor sign-in sheet was replaced and where old sheets are kept](/guides/a-one-page-record-of-when-the-visitor-sign-in-sheet-was-replaced-and-where-old-sheets-are-kept-at-a-primary-care-practice) shows how to track it."
      ),
      h2("The five-part routine"),
      ol(
        "Give every paper a home. A folder, a drawer or a tray behind the counter, so nothing is set down just for a moment.",
        "Face down or out of sight. Any page with a name on it is turned over or slid into a folder before a patient reaches the desk.",
        "One at a time. Work with one patient's papers while that patient is at the counter, then put them away before calling the next.",
        "A set clearing moment. Before opening, after lunch and at close, walk the counter and put away anything left out.",
        "No names on the outside. A visible label such as a folder tab should carry only what the practice has decided is acceptable to show."
      ),
      h3("What goes where"),
      table(
        ["Item", "Where it lives"],
        ["Printed day schedule", "In a closed folder at the workstation, not on the counter"],
        ["Sign-in sheet or clipboard", "Replaced or covered between patients, or swapped for a tablet with a privacy screen"],
        ["Callback notes", "In the phone message system or a folder, not on loose sticky notes"],
        ["Returned forms and cards", "In a tray inside the desk until filed"],
        ["Appointment cards", "Handed over, never left face-up in a pile"]
      ),
      h2("Making it automatic"),
      p(
        "Routines last when they cost no extra effort. Put a shallow tray under the counter edge so putting a paper away is quicker than leaving it out. Keep a small sign on the staff side, not facing patients, that reads: counter clear before you call the next person. A one-line reminder on the staff side does more than a policy binder."
      ),
      ul(
        "Add the walk-the-counter moments to the opening and closing checklist.",
        "Show new staff on their first day, standing on the patient side.",
        "Pick one person each week to check the counter at a random moment and say so, kindly."
      ),
      h2("What this has to do with your website"),
      p(
        "A practice that cares about the reception counter usually cares about the same thing online. The [check-in kiosk privacy note](/guides/a-privacy-note-for-the-check-in-tablet-or-kiosk-in-a-primary-care-waiting-room-that-mentions-no-health-details) shows how to describe a tablet check-in without promising more than the practice can deliver, and the [waiting room and check-in page](/guides/waiting-room-and-check-in-expectations-page-for-a-primary-care-practice) tells patients what to expect at the desk."
      ),
      p(
        "Be honest on both pages. Describe the steps the practice takes, such as a privacy screen and a folder system, and avoid absolute words like guaranteed or fully private. A calm description of real habits earns more trust than a promise."
      ),
      h2("When it goes wrong anyway"),
      p(
        "Sometimes a paper is left out. Treat it as a reminder, not a scandal: put it away, tell the practice manager and note what made it easy to happen. If something sensitive was exposed, follow the practice's written procedure and ask the privacy officer what to do next. A closing-time walk-through with a dated sign-off catches the paper left behind, as [a closing-time checklist for the front desk](/guides/a-closing-time-walk-through-checklist-for-a-primary-care-front-desk-so-screens-papers-and-fax-trays-are-safeguarded-each-evening) shows."
      ),
    ],
    faqs: [
      {
        q: "What is a clear-counter routine?",
        a: "A habit of keeping anything with a patient's name off the reception counter where it can be read, by giving each paper a home, turning pages over and clearing the counter at set times.",
      },
      {
        q: "Does HIPAA require a clear counter?",
        a: "The rule requires reasonable administrative, technical and physical safeguards and asks the practice to limit incidental disclosures. It does not list a clear counter, so ask your privacy officer how your office applies it.",
      },
      {
        q: "Should the sign-in sheet be removed?",
        a: "That is a decision for the practice. Many offices replace it between patients or use a check-in tablet with a privacy screen. Whatever you choose, make sure the next patient cannot read earlier entries.",
      },
      {
        q: "How often should the counter be checked?",
        a: "At least before opening, after lunch and at close. A quick look between patients is better, and it only takes a few seconds once the habit forms.",
      },
      {
        q: "Who is responsible for the routine?",
        a: "Everyone at the desk, with the practice manager or privacy officer setting the standard and checking it. Shared habits work better than one person remembering for the whole team.",
      },
    ],
    citations: [CFR_164_530],
    links: [
      { href: "/guides/a-privacy-note-for-the-check-in-tablet-or-kiosk-in-a-primary-care-waiting-room-that-mentions-no-health-details", label: "Check-In Tablet Privacy Note", description: "Describe it honestly." },
      { href: "/guides/waiting-room-and-check-in-expectations-page-for-a-primary-care-practice", label: "Waiting Room Expectations", description: "What patients should expect." },
      { href: "/guides/front-desk-and-care-team-page-for-a-medical-practice-who-patients-meet-first", label: "Front Desk And Care Team Page", description: "Who patients meet first." },
      LOC,
    ],
  },
  // ---------------------------------------------------------------- 2383
  {
    slug: "a-front-desk-monitor-position-and-screen-lock-routine-so-a-patient-at-the-counter-cannot-read-the-schedule-at-a-primary-care-practice",
    keyword: "a front-desk monitor position and screen lock routine so a patient at the counter cannot read the schedule at a primary care practice",
    category: "Checklist",
    title: "Front-Desk Monitor Position and Screen Lock Routine",
    metaTitle: "Front-Desk Monitor Position and Screen Lock",
    metaDescription:
      "Angle the monitor, add a privacy filter and lock the screen when you step away so a patient at the counter cannot read the schedule. Call (561) 291-2681.",
    answer:
      "Angle the front-desk monitor so it faces the staff member and not the counter, add a privacy filter if the screen is still visible from the patient side, and lock the screen every time you step away. These are physical and technical safeguards in the sense the HIPAA safeguards rule describes.",
    author: "Gio LaRoche",
    publishDate: "2026-12-08T19:40:00Z",
    dateModified: "2026-12-18",
    readMinutes: 6,
    sections: [
      h2("The screen is the biggest sheet of paper on the desk"),
      p(
        "A scheduling screen shows more names, times and reasons for visits than any printed list, and it glows. A patient waiting for the receptionist to finish a call can read it without trying. The fix is a small number of physical and technical habits, none of which needs special equipment."
      ),
      h2("What the rule says"),
      p(
        "Under 45 CFR 164.530(c), a covered entity must have appropriate administrative, technical and physical safeguards to protect the privacy of protected health information, and must reasonably safeguard it from intentional or unintentional disclosures that violate the rules. Positioning a screen is a physical safeguard, and locking it is a technical one. The wording leaves the details to the practice, so agree the specifics with your privacy officer. Physical safeguards also include who can enter the room at all, which [a one-page record of keys, door codes and badges](/guides/a-one-page-record-of-who-holds-keys-door-codes-and-badges-at-a-counseling-practice-so-physical-safeguards-stay-current) helps an office keep current. A locked screen only helps if the password behind it stays private, and [a note on how staff passwords are created, changed and kept private](/guides/a-one-page-note-on-how-new-staff-passwords-are-created-and-changed-and-who-may-never-be-told-them-at-a-primary-care-practice) sets out who may never be told one."
      ),
      h2("Step one: face the screen away from the counter"),
      ul(
        "Turn the monitor so the front of the screen points at the staff member, not across the counter.",
        "Check from the patient's side at standing height, and again at the height of someone in a wheelchair or seated beside the counter.",
        "Check from the waiting area as well, because a screen visible from a chair is as exposed as one at the counter.",
        "Move glossy surfaces, such as a window or mirror, that bounce the screen toward visitors."
      ),
      h2("Step two: add a privacy filter where angling is not enough"),
      p(
        "Some desks cannot be rearranged. A privacy filter, a thin sheet that narrows the viewing angle, lets the person in front see the screen while anyone to the side sees a dark panel. Try it from the patient side before buying one for every desk, since it also dims the screen slightly for the staff member. Where each computer sits and which way its screen faces can be written down once, using [a one-page record of where each office computer sits, who may use it and what keeps others away](/guides/a-one-page-record-of-where-each-office-computer-sits-who-may-use-it-and-what-keeps-others-away-at-a-counseling-practice)."
      ),
      h2("Step three: lock it every time"),
      p(
        "A lock takes one shortcut and one second. On Windows, hold the Windows key and press L. On a Mac, hold Control and Command and press Q. Make it a reflex whenever you stand up, answer the door or walk a patient down the hall. A lock is one rule among several for a shared counter machine, and [a one-page note naming what each front desk computer may be used for and what it may not](/guides/a-one-page-note-naming-what-each-front-desk-computer-may-be-used-for-and-what-it-may-not-at-a-primary-care-practice) collects the rest on a single sheet."
      ),
      table(
        ["Moment", "What to do"],
        ["Standing to take a patient back", "Lock the screen before leaving the chair"],
        ["Answering the phone with a patient at the counter", "Keep the schedule off the screen until the patient has left"],
        ["Lunch or end of day", "Lock, then sign out if the computer is shared"],
        ["A visitor or delivery arrives", "Minimize the schedule window before they reach the desk"]
      ),
      h3("Add an automatic backup"),
      p(
        "A reflex fails sometimes, so also set the computer to lock itself after a short idle time. Your IT person or the system's help pages can set the delay. Pick a time short enough to protect the screen and long enough not to interrupt work, and write the chosen setting in the office procedures. If staff are unsure who to ask about the delay setting or a lost device, [a one-page note naming the person responsible for office security](/guides/a-one-page-note-naming-the-person-responsible-for-office-security-a-backup-and-how-staff-reach-them-at-a-primary-care-practice) puts that name, a backup and a phone number on one sheet. Whoever sets the lock timer can also keep the computers updated on a set day, and [a note on keeping the computers updated and recording each check](/guides/a-one-page-note-on-who-keeps-the-office-computers-updated-and-how-the-office-knows-it-was-done-at-a-primary-care-practice) shows how the office knows it was done."
      ),
      h2("Teach it in one short huddle"),
      ol(
        "Stand on the patient side of the counter with the team.",
        "Take turns reading what can be seen on each screen.",
        "Adjust the angle or filter, then look again.",
        "Practice the lock shortcut together until everyone does it without thinking."
      ),
      p(
        "The same sort of short team session works after a website change, as the [guide on a staff huddle after a website change](/guides/five-minute-staff-huddle-after-a-website-change-so-the-front-desk-knows-what-patients-will-see) explains. Teams remember what they have practiced, not what they were told."
      ),
      h2("Pair it with the counter routine"),
      p(
        "A screen that cannot be read and a counter that is clear work together. The [clear-counter routine](/guides/a-clear-counter-routine-so-printed-schedules-and-sign-in-notes-are-not-visible-to-people-in-a-primary-care-reception-area) covers the paper side. A short monthly check, with a different person looking each time, keeps both from slipping. Paper that comes off the printer needs the same care as the screen, and [a paper disposal and printed schedule log for a counseling practice](/guides/a-one-page-paper-disposal-and-printed-schedule-log-so-a-counseling-practice-limits-incidental-disclosures) shows how to track it. In the three words of the rule, this routine protects confidentiality, as explained in [a plain-words meaning of confidentiality, integrity and availability for front desk staff](/guides/a-plain-words-meaning-of-confidentiality-integrity-and-availability-for-front-desk-staff-at-a-counseling-practice)."
      ),
      p(
        "Describe your approach honestly on the website if you mention it. State what you do, such as a screen that faces staff and locks when unattended, and avoid any promise of absolute privacy. The [guide to a no-health-details check-in note](/guides/a-privacy-note-for-the-check-in-tablet-or-kiosk-in-a-primary-care-waiting-room-that-mentions-no-health-details) shows careful wording. At the end of the day the same habits belong on a written list, as [a closing-time walk-through checklist](/guides/a-closing-time-walk-through-checklist-for-a-primary-care-front-desk-so-screens-papers-and-fax-trays-are-safeguarded-each-evening) lays out."
      ),
    ],
    faqs: [
      {
        q: "How should the front-desk monitor be positioned?",
        a: "Face it toward the staff member and away from the counter and waiting area. Check from the patient's standing height and from a seated height to be sure the schedule cannot be read.",
      },
      {
        q: "Is a privacy filter necessary?",
        a: "Only where angling does not solve the problem. A filter narrows the viewing angle so people to the side see a dark panel, but it can dim the screen, so test it first.",
      },
      {
        q: "What is the quickest way to lock a screen?",
        a: "On Windows, press the Windows key and L together. On a Mac, press Control, Command and Q together. Both lock the screen at once, and the user signs back in.",
      },
      {
        q: "Should the computer lock itself too?",
        a: "Yes, as a backup. Ask your IT person to set a short idle lock, and write the chosen setting in the office procedures so everyone knows it.",
      },
      {
        q: "Is this a legal requirement?",
        a: "The safeguards rule asks for reasonable administrative, technical and physical safeguards. It does not name a monitor angle, so ask your privacy officer how to apply it to your office.",
      },
    ],
    citations: [CFR_164_530],
    links: [
      { href: "/guides/a-clear-counter-routine-so-printed-schedules-and-sign-in-notes-are-not-visible-to-people-in-a-primary-care-reception-area", label: "A Clear-Counter Routine", description: "The paper side of privacy." },
      { href: "/guides/front-desk-and-care-team-page-for-a-medical-practice-who-patients-meet-first", label: "Front Desk And Care Team Page", description: "Who patients meet first." },
      { href: "/guides/new-patient-intake-phone-script-for-the-front-desk-of-a-primary-care-practice", label: "New Patient Intake Phone Script", description: "The call before the visit." },
      LOC,
    ],
  },
  // ---------------------------------------------------------------- 2384
  {
    slug: "a-language-preference-question-on-a-new-patient-form-that-asks-only-which-language-the-patient-prefers-for-visits-and-papers",
    keyword: "a language-preference question on a new patient form that asks only which language the patient prefers for visits and papers",
    category: "Checklist",
    title: "A Language-Preference Question for the New Patient Form",
    metaTitle: "Language-Preference Question for a New Patient Form",
    metaDescription:
      "One plain question that asks which language a patient prefers for visits and papers, and nothing more. Wording to adapt. Call (561) 291-2681.",
    answer:
      "Ask one question: which language do you prefer for your visits and for the papers we send you? Offer a short list, a write-in line and an option for a family member to help. Do not ask about origin or status. The answer tells the front desk whom to schedule and what to send, nothing else.",
    author: "Gio LaRoche",
    publishDate: "2026-12-08T20:10:00Z",
    dateModified: "2026-12-08",
    readMinutes: 6,
    sections: [
      h2("One question that saves a bad first visit"),
      p(
        "A new patient arrives, and only then does the office learn that the visit would have gone better in another language. The paperwork was in English, the portal invitation too, and the appointment needed an interpreter nobody booked. A single question on the new patient form moves that discovery to before the visit, when the office can still do something about it."
      ),
      h2("What the federal rule says"),
      p(
        "Section 92.201 of 45 CFR says a covered entity must take reasonable steps to provide meaningful access to each individual with limited English proficiency, including companions, who is eligible to be served or likely to be affected by its health programs. Language assistance must be free of charge, accurate and timely, and must protect the privacy and independent decision-making of the person."
      ),
      p(
        "It also says that when interpretation is required, the entity must offer a qualified interpreter, and that machine translation of critical material must be reviewed by a qualified human translator. A preference question is not a legal determination, and whether the rule covers your practice is a question for counsel. It is simply the easiest way to learn what a patient would find helpful. If a child offers to translate at the desk, the [front desk wording and log entry for never asking a minor child to interpret](/guides/never-asking-a-minor-child-to-interpret-at-a-primary-care-visit-the-front-desk-wording-and-the-log-entry) shows what to say instead."
      ),
      h2("Wording to adapt"),
      table(
        ["Part of the question", "Suggested wording"],
        ["The question", "Which language do you prefer for your visits and for the papers we send you?"],
        ["The choices", "English, Spanish, Haitian Creole, another language (please write it here)"],
        ["The helper line", "May a family member or friend help you at visits? Yes, No"],
        ["The reassurance", "Language help from us is free. This answer is only used to plan your visit."]
      ),
      p(
        "Adjust the list to the languages your community actually speaks, and keep the write-in line so nobody is forced into a box that does not fit. If you already list languages and interpreter access on your website, use the same names, as the [guide to listing languages spoken](/guides/how-to-list-languages-spoken-and-interpreter-access-on-a-medical-practice-website-and-profile) recommends."
      ),
      h2("What the question should not ask"),
      ul(
        "Country of birth, nationality or immigration status, none of which affects language planning.",
        "How well the patient speaks English, which invites guesses and discomfort.",
        "Anything that makes the answer sound like a test or a barrier to care."
      ),
      h3("Separate preference from need"),
      p(
        "Prefers Spanish for papers is not the same as needs an interpreter at every visit. Keep the form to preference, then let the front desk ask a follow-up in plain words during scheduling: would you like an interpreter at your visit? That keeps the form short and the conversation human."
      ),
      h2("What happens after the answer"),
      ol(
        "The front desk records the preference in the chart field the practice chose for it.",
        "Scheduling checks whether a staff member or interpreter service can support that language at the visit.",
        "Reminders and forms go out in the preferred language where the practice has approved versions.",
        "Anything critical that was machine-translated is reviewed by a qualified person before it is sent."
      ),
      p(
        "If the practice has no approved version in a language, say so honestly and offer an interpreter at the visit. The [Haitian Creole contact and interpreter page](/guides/haitian-creole-contact-and-interpreter-information-page-for-a-florida-primary-care-practice) shows how one practice can describe the help it offers. The staff side of that honesty is a [one-page record of qualified bilingual staff](/guides/a-one-page-record-of-which-staff-members-are-qualified-bilingual-staff-for-client-communication-at-a-primary-care-practice), which names who may give spoken help in each language. If the help is a phone interpreter line, the dial card and monthly test call in [a setup check for a phone interpreter line](/guides/a-setup-check-for-a-phone-interpreter-line-at-a-counseling-practice-so-audio-is-clear-and-staff-know-how-to-dial-it) make the offer dependable."
      ),
      h2("Keep the website and the form consistent"),
      p(
        "A patient who reads that interpreter help is available should find the same promise on the form, and the other way around. Review both together once a year. The guide on a [preferred name and pronoun field](/guides/preferred-name-and-pronoun-fields-on-intake-forms-for-a-counseling-practice) shows the same one-question approach for a different intake field, and the [declaring page language guide](/guides/declaring-the-language-of-a-counseling-practice-page-and-of-a-spanish-phrase-inside-an-english-page) covers the technical side of a bilingual page."
      ),
    ],
    faqs: [
      {
        q: "What should a language-preference question say?",
        a: "Ask which language the patient prefers for visits and for papers, offer common choices with a write-in line, and add that language help is free. Keep it to preference and nothing else.",
      },
      {
        q: "Does the form decide whether a patient needs an interpreter?",
        a: "No. A preference tells the office what to plan. Need is explored by the front desk in a friendly follow-up, such as asking whether the patient wants an interpreter at the visit.",
      },
      {
        q: "What does the federal rule say about language help?",
        a: "Section 92.201 asks covered entities to take reasonable steps to give meaningful access to people with limited English proficiency, with free, accurate and timely help and a qualified interpreter where interpretation is required.",
      },
      {
        q: "Can the practice ask about immigration status?",
        a: "There is no reason to for language planning. Leave out country of birth, nationality and status. The only question needed is which language the patient prefers for visits and papers.",
      },
      {
        q: "Who checks machine translations?",
        a: "The rule says machine translation of critical material must be reviewed by a qualified human translator. Have a qualified person check any translated form before patients receive it.",
      },
    ],
    citations: [CFR_92_201],
    links: [
      { href: "/guides/how-to-list-languages-spoken-and-interpreter-access-on-a-medical-practice-website-and-profile", label: "Listing Languages Spoken", description: "On the site and the profile." },
      { href: "/guides/haitian-creole-contact-and-interpreter-information-page-for-a-florida-primary-care-practice", label: "Haitian Creole Contact Page", description: "A worked example." },
      { href: "/guides/plain-language-and-reading-level-for-patient-facing-web-content", label: "Plain Language And Reading Level", description: "Words patients understand." },
      LOC,
    ],
  },
  // ---------------------------------------------------------------- 2385
  {
    slug: "a-message-that-confirms-the-preferred-phone-number-and-whether-voicemail-or-text-is-allowed-before-first-contact-with-a-counseling-practice",
    keyword: "a message that confirms the preferred phone number and whether voicemail or text is allowed before first contact with a counseling practice",
    category: "Checklist",
    title: "Confirming Phone, Voicemail and Text Before First Contact",
    metaTitle: "Confirm Phone, Voicemail and Text Before Contact",
    metaDescription:
      "Wording a counseling practice can use to confirm the best phone number and whether voicemail or text is allowed before first contact. Call (561) 291-2681.",
    answer:
      "Before a counseling practice leaves its first voicemail or text, it should confirm the best number and whether voicemail or text is allowed. Ask on the inquiry form, then repeat the choice back in one short message. The privacy rule says a provider must accommodate reasonable requests about how it contacts a person.",
    author: "Gio LaRoche",
    publishDate: "2026-12-08T20:40:00Z",
    dateModified: "2026-12-08",
    readMinutes: 6,
    sections: [
      h2("The first message is the riskiest one"),
      p(
        "A person fills in an inquiry form for counseling and gives a phone number. Two days later the office leaves a voicemail that names the practice. Whoever hears that voicemail now knows something the person may not have wanted to share. The number was right, and the contact was still unwelcome, because nobody asked how to reach them safely."
      ),
      h2("What the privacy rule says about contact choices"),
      p(
        "Under 45 CFR 164.522(b), a covered health care provider must permit individuals to request, and must accommodate reasonable requests, to receive communications of protected health information by alternative means or at alternative locations. The provider may require the request in writing, and may condition the accommodation on information about payment and on a specified alternative address or method of contact. It may not require an explanation of why the person is asking."
      ),
      p(
        "That last point shapes the wording: ask what is okay, never why. For how your own office applies this, check with your privacy officer."
      ),
      h2("Ask on the form first"),
      table(
        ["Question on the inquiry form", "Options"],
        ["Best phone number to reach you", "A free-text field"],
        ["May we leave a voicemail?", "Yes, with the practice name; Yes, without the practice name; No"],
        ["May we send a text message?", "Yes; No"],
        ["Best time to call", "Morning, afternoon, evening, no preference"],
        ["Another way to reach you if this number does not work", "Email, or none"]
      ),
      p(
        "The second row has three options on purpose. Some people accept a voicemail only if it does not name the practice, and a practice that offers that choice sounds considerate from the first contact."
      ),
      h2("A confirmation message to adapt"),
      p(
        "If the person agreed to texts: Hello, this is the front desk. We received your request and will call from this number about a time that suits you. Please reply YES if this is the best way to reach you, or call us with another preference."
      ),
      p(
        "If the person asked for calls only: use a short call script that confirms identity before saying anything about the practice, and leave a voicemail only if the person allowed one, saying nothing beyond a name and a call-back number."
      ),
      h3("What to leave out of any message"),
      ul(
        "The word counseling, or the name of the service, in a text or voicemail that the person did not approve.",
        "The clinician's name.",
        "Any detail from what the person wrote in the form."
      ),
      h2("Record the choice where everyone sees it"),
      ol(
        "Enter the preferences in one chart field, not in a note only one person reads.",
        "Check the field before every outreach, including reminders and balance messages.",
        "Update it whenever the person says something different, and note the date.",
        "Ask again at the next intake review, since circumstances change."
      ),
      p(
        "The [guide to contact detail updates for existing clients](/guides/contact-details-update-request-page-for-existing-patients-or-clients-who-changed-phone-address-or-name) covers changes after the first visit, while this page is about the very first message. The [text message opt-in wording guide](/guides/text-message-opt-in-wording-on-web-forms-for-a-primary-care-practice) shows how to word the text question on a web form."
      ),
      h2("Check the page patients see before they write to you"),
      p(
        "The inquiry page should say plainly what happens next: someone will contact you using the choices you give. A line such as we will only leave a message if you say it is okay helps a nervous person press send. The [callback request guide](/guides/callback-request-button-versus-a-full-contact-form-for-a-counseling-practice-website-and-who-answers-it-within-one-business-day) shows how to set expectations about who answers."
      ),
      p(
        "Test the form yourself with a dummy name before relying on it, and confirm the preferences reach the person who will make the call."
      ),
    ],
    faqs: [
      {
        q: "Why confirm voicemail and text before the first contact?",
        a: "Because the first message may be heard or read by someone other than the person. Confirming the choice first protects privacy and tells the person the practice respects how they want to be reached.",
      },
      {
        q: "What does the privacy rule say about contact preferences?",
        a: "A covered provider must accommodate reasonable requests to receive communications by alternative means or at alternative locations, and may not require an explanation for the request.",
      },
      {
        q: "Should the voicemail name the practice?",
        a: "Only if the person said it is fine. Offer a choice on the form between voicemail with the name, voicemail without it, and no voicemail at all.",
      },
      {
        q: "Where should the preferences be recorded?",
        a: "In one shared chart field that every staff member checks before any outreach, including reminders. A note only one person reads will be missed.",
      },
      {
        q: "May the practice ask why a person prefers calls only?",
        a: "The rule says a provider may not require an explanation for a confidential communication request. Ask what is okay, never why.",
      },
    ],
    citations: [CFR_164_522],
    links: [
      { href: "/guides/contact-details-update-request-page-for-existing-patients-or-clients-who-changed-phone-address-or-name", label: "Contact Details Update Page", description: "After the first visit." },
      { href: "/guides/voicemail-greeting-script-for-a-counseling-practice-that-protects-privacy", label: "Voicemail Greeting Script", description: "What callers hear." },
      { href: "/guides/second-attempt-follow-up-when-a-new-patient-inquiry-does-not-answer-the-callback-for-a-primary-care-practice", label: "Second-Attempt Follow-Up", description: "When no one answers." },
      LOC,
    ],
  },
];
