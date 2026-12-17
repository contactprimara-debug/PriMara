// -- Guides batch 68 - 2026-12-07 (page factory) --
// Guides from the Command Center queue (rows 2313, 2356, 2357, 2358, 2359), built by the page factory to
// ~/Primara-Clients/PAGE-STANDARD.md. Primary care and counseling practice owner audience only. Sources fetched and
// read before writing (2026-12-07): 45 CFR 164.522 and 164.530 and 92.201 (Cornell LII), W3C Understanding Success
// Criterion 1.2.2 Captions (Prerecorded). Plain practical guidance, no legal advice, no clinical claims, no outcome
// promises, no patient details, no prices, no fee amounts.

import type { Guide, GuideSection } from "@/lib/guides";

const h2 = (text: string): GuideSection => ({ type: "h2", text });
const h3 = (text: string): GuideSection => ({ type: "h3", text });
const p = (text: string): GuideSection => ({ type: "p", text });
const ul = (...items: string[]): GuideSection => ({ type: "ul", items });
const ol = (...items: string[]): GuideSection => ({ type: "ol", items });
const table = (headers: [string, string], ...rows: [string, string][]): GuideSection => ({ type: "table", headers, rows });

const CFR_164_522 = {
  publisher: "Cornell Legal Information Institute",
  label: "45 CFR 164.522 - Rights to request privacy protection for protected health information",
  href: "https://www.law.cornell.edu/cfr/text/45/164.522",
};
const CFR_164_530 = {
  publisher: "Cornell Legal Information Institute",
  label: "45 CFR 164.530 - Administrative requirements",
  href: "https://www.law.cornell.edu/cfr/text/45/164.530",
};
const CFR_92_201 = {
  publisher: "Cornell Legal Information Institute",
  label: "45 CFR 92.201 - Meaningful access for individuals with limited English proficiency",
  href: "https://www.law.cornell.edu/cfr/text/45/92.201",
};
const WCAG_122 = {
  publisher: "W3C",
  label: "Understanding Success Criterion 1.2.2: Captions (Prerecorded)",
  href: "https://www.w3.org/WAI/WCAG22/Understanding/captions-prerecorded.html",
};

const LOC = { href: "/locations/medical-seo-west-palm-beach", label: "Medical SEO In West Palm Beach", description: "How we help practices get found." };

export const guidesPartForty31: Guide[] = [
  // ---------------------------------------------------------------- 2356
  {
    slug: "a-late-cancellation-notice-wording-page-for-a-counseling-practice-that-mentions-no-health-details",
    keyword: "a late-cancellation notice wording page for a counseling practice that mentions no health details",
    category: "Checklist",
    title: "Late-Cancellation Notice Wording for a Counseling Practice",
    metaTitle: "Late-Cancellation Notice Wording for Counseling",
    metaDescription:
      "Plain wording for the message a counseling practice sends after a late cancellation, with no health details and no amounts. Call (561) 291-2681.",
    answer:
      "A late-cancellation notice should say that the cancellation arrived inside the window, point to the signed agreement for what that means, offer one way to rebook and mention nothing about why the visit was needed. A counseling practice can keep it to four short sentences with no amounts and no health details.",
    author: "Gio LaRoche",
    publishDate: "2026-12-07T16:40:00Z",
    dateModified: "2026-12-07",
    readMinutes: 6,
    sections: [
      h2("The message nobody enjoys writing"),
      p(
        "A client cancels the evening before a session. The schedule has a gap, the clinician has an empty hour, and somebody at the front desk has to send a note. Written in a hurry, that note can sound like a scolding, or it can reveal more than it should about why the client was coming. A prepared notice solves both problems and takes the emotion out of the moment."
      ),
      h2("What the notice must do"),
      ul(
        "Confirm that the cancellation was received and when.",
        "State, in neutral words, that it arrived inside the cancellation window the practice shares with every client.",
        "Point to the signed agreement for what that means, without repeating any amount in the message.",
        "Offer one clear way to rebook, such as a phone number or a scheduling link.",
        "Say nothing about the reason for the visit or the type of service."
      ),
      h2("Wording to adapt"),
      p(
        "Hello, this is the front desk at the practice. We received your cancellation for tomorrow's visit at the time shown on our system. It arrived inside the cancellation window described in the agreement you signed, so please see that document for what applies. If you would like to book another time, call us or use the link below. Take care."
      ),
      p(
        "The sentence about the agreement does the heavy lifting. It tells the client the practice is following something they already read and agreed to, which feels fair, and it keeps the message from becoming a debate about a specific figure by text."
      ),
      h3("What to leave out"),
      ul(
        "The name of the clinician or the service, which can hint at the reason for the visit.",
        "Any amount of money, since the agreement already holds it.",
        "Words such as missed, failed or refused, which sound like blame.",
        "Anything about how many times it has happened before."
      ),
      h2("Where the message goes"),
      p(
        "The practice should send the notice the way the client asked to be contacted. Federal rules on confidential communications, at 45 CFR 164.522, say a covered provider must accommodate reasonable requests to receive communications by alternative means or at alternative locations. In practice, that means checking the client's preference in the file before sending, and using a text or a voicemail only if it is safe for that person."
      ),
      table(
        ["Contact preference", "What to send"],
        ["Text allowed", "The notice above, with no names beyond the practice name"],
        ["Voicemail allowed", "A shorter spoken version asking for a call back, no reason given"],
        ["Email only", "The notice with a neutral subject line, such as a message from the front desk"]
      ),
      h2("Keep the page and the message consistent"),
      p(
        "The notice only works if the policy it points to is easy to find. The [late-arrival and missed appointment page for a primary care practice](/guides/late-arrival-and-missed-appointment-policy-page-for-a-primary-care-practice) shows how a policy page reads in plain words, and the gentler [no-show follow-up message](/guides/no-show-follow-up-message-for-a-counseling-practice-that-is-kind-and-mentions-no-health-details) covers the case where the client never called at all. Review the notice with the clinicians once a year, so the practice sounds the same everywhere."
      ),
      h2("Prepare the front desk"),
      p(
        "Hold a ten-minute practice session where two staff members read the notice aloud and answer the two most likely replies. Agree who may make an exception and how that is recorded, without discussing any amounts in the message thread."
      ),
      p(
        "Keep one approved copy of the wording where everyone can find it, and replace it everywhere when it changes. Consistency matters more than the exact phrasing, because clients compare what they were told."
      ),
    ],
    faqs: [
      {
        q: "What should a late-cancellation notice say?",
        a: "That the cancellation arrived inside the window, where to read what that means, and one way to rebook. Nothing about the reason for the visit.",
      },
      {
        q: "Should the message include an amount?",
        a: "No. Point to the signed agreement instead, so the message stays short and does not turn into a debate by text.",
      },
      {
        q: "How should the notice be sent?",
        a: "By the method the client chose. Federal rules on confidential communications ask providers to accommodate reasonable requests for alternative means.",
      },
      {
        q: "Should the clinician's name appear?",
        a: "No. The name or service can hint at why the client attends. Use the practice name only.",
      },
      {
        q: "How often should the wording be reviewed?",
        a: "Once a year, with the clinicians, or whenever the cancellation window in the agreement changes.",
      },
    ],
    citations: [CFR_164_522],
    links: [
      { href: "/guides/late-arrival-and-missed-appointment-policy-page-for-a-primary-care-practice", label: "Late-Arrival And Missed Appointment Policy", description: "A plain policy page." },
      { href: "/guides/no-show-follow-up-message-for-a-counseling-practice-that-is-kind-and-mentions-no-health-details", label: "No-Show Follow-Up Message", description: "Kind wording after a missed visit." },
      { href: "/guides/appointment-reminder-wording-for-a-counseling-practice-that-protects-client-privacy", label: "Appointment Reminder Wording", description: "Before the visit." },
      LOC,
    ],
  },
  // ---------------------------------------------------------------- 2357
  {
    slug: "a-message-that-offers-an-earlier-appointment-from-the-waitlist-for-a-primary-care-practice-without-health-details",
    keyword: "a message that offers an earlier appointment from the waitlist for a primary care practice without health details",
    category: "Checklist",
    title: "Earlier-Appointment Offer Message From the Waitlist",
    metaTitle: "Earlier Appointment Offer From a Waitlist",
    metaDescription:
      "Plain wording for a text or call that offers a waitlisted patient an earlier appointment, with no health details in it. Call (561) 291-2681.",
    answer:
      "When a slot opens, the offer should say the time, give a short deadline to reply, explain what happens to the original appointment and mention no health details. A primary care practice can send it by text or voicemail in three sentences, then offer the slot to the next person if no reply comes.",
    author: "Gio LaRoche",
    publishDate: "2026-12-07T16:50:00Z",
    dateModified: "2026-12-07",
    readMinutes: 6,
    sections: [
      h2("A good surprise that still needs care"),
      p(
        "Someone cancels, and a patient who has been waiting for an earlier visit could take the slot. It is good news, and it expires quickly. The front desk needs a message that makes the offer clear in one read, gives the patient time to answer and does not say anything a family member glancing at a phone should not see."
      ),
      h2("Four things the offer must contain"),
      ol(
        "Who is writing, using the practice name only.",
        "The earlier date and time, written out in full.",
        "How long the patient has to answer, in clock time, such as by two o'clock today.",
        "What happens to the existing appointment if the patient accepts, so nobody is left with two bookings."
      ),
      h2("Wording to adapt"),
      p(
        "Hello, this is the practice front desk. An earlier appointment has opened tomorrow at ten in the morning. If you would like it, reply YES or call us by two o'clock today and we will move your visit and release your later time. If we do not hear from you, we will keep your original appointment as it is."
      ),
      p(
        "The last sentence matters. It tells the patient that silence costs them nothing, which removes pressure, and it gives the desk permission to move on to the next person once the deadline passes."
      ),
      h3("What to leave out"),
      ul(
        "The reason for the visit or the name of the clinician's specialty.",
        "Any mention of why the slot opened, since that belongs to another patient.",
        "Urgent language. This is a convenience, not an alert."
      ),
      h2("A simple order for working the list"),
      table(
        ["Step", "What the desk does"],
        ["1", "Offer the slot to the first person on the list who fits the time"],
        ["2", "Wait for the stated deadline, no longer"],
        ["3", "If there is no reply, offer it to the next person"],
        ["4", "Note the outcome in the schedule, not in a message thread"]
      ),
      h2("Protecting privacy in the process"),
      p(
        "Use the contact method the patient chose, and keep the message to the practice name and a time. Federal rules at 45 CFR 164.522 say a covered provider must accommodate reasonable requests to receive communications by alternative means or at alternative locations, which is why the desk should check the preference before sending anything. If the preference says no texts, call and leave only a call-back request."
      ),
      p(
        "The setup behind this message is explained in [the guide on a cancellation list and same-day openings](/guides/cancellation-list-and-same-day-openings-for-a-primary-care-practice), which covers how a practice builds the list in the first place. If a patient asks to be moved to a regular future date instead, the [rescheduling page guide](/guides/rescheduling-an-appointment-online-page-for-a-primary-care-practice) shows the self-serve path."
      ),
      p(
        "Review the wording after a month of use. If patients keep replying with questions, add the missing piece, such as the arrival time or the check-in steps from the [waiting room and check-in page](/guides/waiting-room-and-check-in-expectations-page-for-a-primary-care-practice)."
      ),
      h2("Keep the list fair and the record clean"),
      p(
        "Work the list in the order people joined it unless the earlier time cannot suit the first person, and note the reason in the schedule when you skip someone. A simple rule applied the same way each time prevents hard feelings."
      ),
      p(
        "After each offer, record whether it was accepted, declined or unanswered. A month of those notes shows whether the reply deadline is too short or the message is unclear."
      ),
    ],
    faqs: [
      {
        q: "What should an earlier-appointment offer include?",
        a: "The practice name, the earlier date and time, a reply deadline and what happens to the existing appointment.",
      },
      {
        q: "How long should the patient have to reply?",
        a: "A short, stated time the same day, such as a few hours. The slot is only useful while it is still open.",
      },
      {
        q: "What if the patient does not reply?",
        a: "State in the message that the original appointment stays as it is, then offer the slot to the next person on the list.",
      },
      {
        q: "Should the message say why the slot opened?",
        a: "No. That relates to another patient. Say only that an earlier time has opened.",
      },
      {
        q: "Can the offer go by text?",
        a: "Yes, if the patient has agreed to texts. Otherwise call and leave only a call-back request.",
      },
    ],
    citations: [CFR_164_522],
    links: [
      { href: "/guides/cancellation-list-and-same-day-openings-for-a-primary-care-practice", label: "Cancellation List And Same-Day Openings", description: "Build the list first." },
      { href: "/guides/rescheduling-an-appointment-online-page-for-a-primary-care-practice", label: "Rescheduling Page", description: "A self-serve path." },
      { href: "/guides/appointment-reminder-text-and-email-wording-for-a-primary-care-practice-without-health-details", label: "Appointment Reminder Wording", description: "Before the visit." },
      LOC,
    ],
  },
  // ---------------------------------------------------------------- 2358
  {
    slug: "a-privacy-note-for-the-check-in-tablet-or-kiosk-in-a-primary-care-waiting-room-that-mentions-no-health-details",
    keyword: "a privacy note for the check-in tablet or kiosk in a primary care waiting room that mentions no health details",
    category: "Checklist",
    title: "Privacy Note for a Check-In Tablet or Kiosk",
    metaTitle: "Privacy Note for a Check-In Tablet or Kiosk",
    metaDescription:
      "Wording and setup tips for a check-in tablet or kiosk in a primary care waiting room that protect privacy and show no health details. Call (561) 291-2681.",
    answer:
      "A check-in tablet should show a short note saying what it asks for, that the screen clears itself and that the front desk can help in private instead. A primary care practice can add a first-name-only greeting and a timeout, so nothing a patient typed stays visible to the next person.",
    author: "Gio LaRoche",
    publishDate: "2026-12-07T17:00:00Z",
    dateModified: "2026-12-07",
    readMinutes: 6,
    sections: [
      h2("A screen in a shared room"),
      p(
        "A check-in tablet sits where everybody can see it. People lean over it, read it and sometimes walk away from it half finished. The practice cannot control who looks, but it can control what the screen shows, how long it shows it and what the patient is told. A short privacy note, placed where it is read before the first tap, does much of that work."
      ),
      h2("What the note should say"),
      ol(
        "What the tablet asks for, such as your name and date of birth to find your appointment.",
        "That the screen clears itself after a short pause or after you finish.",
        "That you can check in at the front desk instead, and the staff will help.",
        "That nothing on this screen asks why you are here."
      ),
      h2("Wording to adapt"),
      p(
        "Welcome. This tablet asks only for your name and date of birth so we can find your appointment. It clears itself when you finish or step away. If you would rather check in at the desk, please ask and we will help you privately."
      ),
      p(
        "The note is deliberately short. Patients read three sentences at a kiosk; they skip a paragraph. Print the same words in large type on a card beside the device, so people who do not touch the screen see them too."
      ),
      h2("Screen settings that matter more than the wording"),
      table(
        ["Setting", "Why it helps"],
        ["Short inactivity timeout", "Clears a half-finished entry before the next person arrives"],
        ["First name only in the greeting", "A name on screen is visible to anyone nearby; keep it to the minimum"],
        ["No reason-for-visit field", "Nothing sensitive is typed or displayed on a shared device"],
        ["Screen angle or privacy filter", "Makes it harder to read from the side"],
        ["Return to the start screen after check-in", "The next patient never sees the previous one's confirmation"]
      ),
      h3("Where to put the device"),
      p(
        "Place the tablet so the screen faces away from the seating area, and keep the line for it from forming right behind the person using it. A small floor marker a step back gives the person typing some space."
      ),
      h2("The rule behind it"),
      p(
        "Federal rules at 45 CFR 164.530(c) ask a covered entity to keep administrative, technical and physical safeguards for protected health information, to reasonably guard against uses or disclosures that break the rules and to reasonably limit incidental ones. A screen timeout, a facing direction and a plain note are small examples of exactly those three kinds of safeguard. The same reasonable-safeguards idea reaches the front door, so [a one-page record of who holds keys, door codes and badges](/guides/a-one-page-record-of-who-holds-keys-door-codes-and-badges-at-a-counseling-practice-so-physical-safeguards-stay-current) is a useful companion for the physical side. The tablet is for clients, while vendors and other visitors sign a paper sheet that [a one-page visitor sign-in sheet record](/guides/a-one-page-record-of-when-the-visitor-sign-in-sheet-was-replaced-and-where-old-sheets-are-kept-at-a-primary-care-practice) keeps track of. The tablet belongs on the same list as every other office computer, with its room and its barrier, in [a one-page record of where each office computer sits and who may use it](/guides/a-one-page-record-of-where-each-office-computer-sits-who-may-use-it-and-what-keeps-others-away-at-a-counseling-practice)."
      ),
      p(
        "Your overall check-in routine should read the same on the website and at the desk, so link the two. The [waiting room and check-in expectations page](/guides/waiting-room-and-check-in-expectations-page-for-a-primary-care-practice) and the [curbside check-in wording](/guides/curbside-or-parking-lot-check-in-by-text-or-phone-wording-page-for-a-primary-care-practice-without-health-details) cover the other doors a patient might use. Test the tablet with a staff member once a month, looking only at what an onlooker could see."
      ),
      h2("Plan for a tablet that is down"),
      p(
        "Keep a paper alternative ready, but design it so nobody can read the previous entries. A single card to fill in and hand to the desk is safer than a sign-in sheet that lists everyone who arrived before. Whatever paper is used for that fallback should be closed out each evening, as [a paper disposal and printed schedule log](/guides/a-one-page-paper-disposal-and-printed-schedule-log-so-a-counseling-practice-limits-incidental-disclosures) describes."
      ),
      p(
        "Agree who restarts the tablet, who checks the timeout setting after an update and where the printed note is kept. Add the tablet to the same monthly check as the front door sign and the phone greeting."
      ),
    ],
    faqs: [
      {
        q: "What should a kiosk privacy note say?",
        a: "What the screen asks for, that it clears itself, that the patient can check in at the desk instead and that it never asks why they are visiting.",
      },
      {
        q: "Should the greeting use the patient's full name?",
        a: "Use the first name only, or none. Anything on screen can be seen by people nearby.",
      },
      {
        q: "Which setting helps most?",
        a: "A short inactivity timeout that clears the screen, plus returning to the start screen after each check-in.",
      },
      {
        q: "Does a federal rule apply to the tablet?",
        a: "Federal rules on safeguards, at 45 CFR 164.530(c), ask covered entities for reasonable administrative, technical and physical protections.",
      },
      {
        q: "How often should the setup be tested?",
        a: "Monthly, by a staff member who stands where a visitor would and notes anything readable.",
      },
    ],
    citations: [CFR_164_530],
    links: [
      { href: "/guides/waiting-room-and-check-in-expectations-page-for-a-primary-care-practice", label: "Waiting Room And Check-In Expectations", description: "What patients should expect." },
      { href: "/guides/curbside-or-parking-lot-check-in-by-text-or-phone-wording-page-for-a-primary-care-practice-without-health-details", label: "Curbside Check-In Wording", description: "Another way to arrive." },
      { href: "/guides/new-patient-intake-phone-script-for-the-front-desk-of-a-primary-care-practice", label: "Front Desk Intake Phone Script", description: "Before the visit." },
      LOC,
    ],
  },
  // ---------------------------------------------------------------- 2359
  {
    slug: "a-bilingual-voicemail-greeting-wording-page-for-a-primary-care-practice-without-clinical-claims",
    keyword: "a bilingual voicemail greeting wording page for a primary care practice without clinical claims",
    category: "Checklist",
    title: "Bilingual Voicemail Greeting Wording",
    metaTitle: "Bilingual Voicemail Greeting Wording",
    metaDescription:
      "Plain English and Spanish wording for a primary care practice voicemail greeting, with notes on review by a qualified translator. Call (561) 291-2681.",
    answer:
      "A bilingual voicemail greeting says the practice name, the hours, what to leave and when to expect a call back, first in English and then in Spanish, in the same order. A primary care practice should have a qualified translator review the Spanish and make no clinical claims in either language.",
    author: "Gio LaRoche",
    publishDate: "2026-12-07T17:10:00Z",
    dateModified: "2026-12-07",
    readMinutes: 6,
    sections: [
      h2("One greeting, two languages"),
      p(
        "Many Florida practices hear from callers who are more comfortable in Spanish. A voicemail that only works in English asks those callers to hang up or guess. A bilingual greeting keeps them on the line, and it costs only about twenty extra seconds of recording. The goal is the same message in both languages, in the same order, so a caller can follow whichever half they need."
      ),
      h2("The order that works"),
      ol(
        "The practice name.",
        "The hours or the fact that the office is closed.",
        "What to leave: first name, phone number and best time to call back.",
        "When the practice returns messages.",
        "A line for urgent situations that points to 911 and nothing else clinical."
      ),
      h2("Sample wording"),
      table(
        ["English", "Spanish"],
        ["Thank you for calling the practice.", "Gracias por llamar al consultorio."],
        ["Please leave your first name, phone number and best time to call.", "Por favor deje su nombre, su número de teléfono y la mejor hora para llamarle."],
        ["We return messages the next business day.", "Devolvemos las llamadas el siguiente día hábil."],
        ["If this is an emergency, hang up and call 911.", "Si es una emergencia, cuelgue y llame al 911."]
      ),
      p(
        "Treat these lines as a starting draft, not a final script. Spanish varies by region, and a native speaker on your team or a professional translator should adjust the wording to how your patients actually speak."
      ),
      h2("Why review by a qualified person matters"),
      p(
        "Federal rules on meaningful access for people with limited English proficiency, at 45 CFR 92.201, say language assistance must be free, accurate and timely, and that machine translation must be reviewed by a qualified human translator when accuracy is essential. The rule applies to covered entities, so a practice should confirm with its own advisers whether it is covered. Either way, an unreviewed machine translation of a greeting is a poor choice, because a wrong word cannot be fixed by the caller. Before the greeting promises Spanish help, check the [one-page record of which staff members are qualified bilingual staff](/guides/a-one-page-record-of-which-staff-members-are-qualified-bilingual-staff-for-client-communication-at-a-primary-care-practice) so the promise matches who is designated. Offices that rely on an outside service for some languages can use [questions to ask an interpreter service before signing](/guides/questions-to-ask-an-interpreter-service-before-a-primary-care-practice-signs-based-on-what-makes-an-interpreter-qualified) to check what makes an interpreter qualified."
      ),
      h3("What to avoid"),
      ul(
        "Clinical claims or promises of results in either language.",
        "Asking callers to leave the reason for the visit or any health details on a recording.",
        "Switching the order of information between the two halves.",
        "Reading the phone number too fast; slow down and say it in groups."
      ),
      h2("Recording tips"),
      p(
        "Record both halves in the same sitting at the same speed, with a short pause between them. Have a second person call the line and listen on a phone speaker, because a recording that sounds fine on a headset can be hard to follow in a noisy kitchen. Say the number twice, using the approach in the [guide on saying the phone number and address aloud](/guides/how-to-say-the-practice-phone-number-address-and-website-aloud-in-a-voicemail-or-recorded-message-so-patients-can-write-them-down)."
      ),
      p(
        "The wider privacy habits for recorded messages are in the [voicemail greeting script for a counseling practice](/guides/voicemail-greeting-script-for-a-counseling-practice-that-protects-privacy), and the same care applies on a primary care line. Where a website page tells Spanish speakers how to reach the office, mirror the greeting and match the language tag as the [language declaration guide](/guides/declaring-the-language-of-a-counseling-practice-page-and-of-a-spanish-phrase-inside-an-english-page) describes."
      ),
      h2("Keep the greeting current"),
      p(
        "Re-record the greeting whenever hours, holiday closures or the call-back promise change, and change both languages in the same sitting. A greeting that is correct in English and out of date in Spanish sends the wrong message to exactly the callers you meant to help."
      ),
      p(
        "Call the line once a month from a different phone and listen to the full recording. Note the date in a small log, along with who checked it, so the check does not depend on one person's memory."
      ),
    ],
    faqs: [
      {
        q: "What order should a bilingual greeting follow?",
        a: "Practice name, hours, what to leave, when messages are returned and an emergency line, the same in both languages.",
      },
      {
        q: "Who should check the Spanish?",
        a: "A qualified translator or native speaker. Federal language access rules ask that machine translation be reviewed by a qualified human where accuracy is essential.",
      },
      {
        q: "Should callers be asked why they are calling?",
        a: "No. Ask for a first name, a phone number and a best time to call. Leave health details out.",
      },
      {
        q: "How long should the greeting be?",
        a: "Short enough that each language takes about half a minute. Callers hang up on long recordings.",
      },
      {
        q: "Does the greeting need clinical wording?",
        a: "No. It should state practice details and the 911 line only, with no claims about care or results.",
      },
    ],
    citations: [CFR_92_201],
    links: [
      { href: "/guides/voicemail-greeting-script-for-a-counseling-practice-that-protects-privacy", label: "Voicemail Greeting Script", description: "Protect privacy on recordings." },
      { href: "/guides/haitian-creole-contact-and-interpreter-information-page-for-a-florida-primary-care-practice", label: "Haitian Creole Contact Page", description: "Another language, same care." },
      { href: "/guides/bilingual-spanish-english-counseling-page-for-a-counseling-practice-without-clinical-claims", label: "Bilingual Counseling Page", description: "The website side." },
      LOC,
    ],
  },
  // ---------------------------------------------------------------- 2313
  {
    slug: "captions-and-a-transcript-for-a-welcome-video-on-a-primary-care-or-counseling-practice-page-without-health-details",
    keyword: "captions and a transcript for a welcome video on a primary care or counseling practice page without health details",
    category: "Checklist",
    title: "Captions and a Transcript for a Welcome Video",
    metaTitle: "Captions and Transcript for a Welcome Video",
    metaDescription:
      "How a practice adds captions and a text transcript to a welcome video on its website, with no health details in either. Call (561) 291-2681.",
    answer:
      "Prerecorded video with sound needs captions under the web accessibility guidelines at Level A, covering speech and meaningful sounds. A practice welcome video should carry synchronized captions and a text transcript below it, both free of health details, so deaf and hard-of-hearing visitors get the same welcome.",
    author: "Gio LaRoche",
    publishDate: "2026-12-07T17:20:00Z",
    dateModified: "2026-12-07",
    readMinutes: 6,
    sections: [
      h2("A welcome nobody can hear"),
      p(
        "A short video of a clinician saying hello is a good way to make a new visitor feel at ease. It is also a barrier for anyone who cannot hear it: a person who is deaf or hard of hearing, someone on a phone with the sound off in a waiting room, or a visitor whose first language is not English. Captions and a transcript fix all three situations at once."
      ),
      h2("What the standard asks"),
      p(
        "The Web Content Accessibility Guidelines include Success Criterion 1.2.2, Captions (Prerecorded), at Level A. W3C's explanation says prerecorded audio in synchronized media needs captions. Captions carry the spoken dialogue, identify speakers and describe non-speech audio that is needed to understand the content. The stated beneficiaries include people who are deaf or hard of hearing."
      ),
      p(
        "A transcript is a separate, text-only version of the same content. W3C's page for this criterion does not describe transcripts in detail, but a transcript beneath the video is a widely used companion, and it also helps people who prefer to read."
      ),
      h2("Captions and transcript compared"),
      table(
        ["Item", "What it is and who it helps"],
        ["Captions", "Timed text shown in the video player, for viewers who cannot hear or who watch with the sound off"],
        ["Transcript", "All the words on the page as plain text, for screen reader users and anyone who prefers to read"]
      ),

      h2("Steps to add both"),
      ol(
        "Write the script before recording, and keep it free of health details and clinical claims.",
        "After recording, create a captions file and read every line against the audio; automatic captions need a human check.",
        "Upload the captions to the video player so they can be switched on and off.",
        "Paste the full script under the video as a transcript, with the speaker's name and role at the start.",
        "Turn the captions on and watch the whole video once with the sound off."
      ),
      h3("What to say in the video"),
      ul(
        "The practice name, the town it serves and the kind of care it offers in plain words.",
        "How to reach the front desk and what a first visit generally involves.",
        "No promises of results and no talk about any patient."
      ),
      h2("Placement and behavior"),
      p(
        "Put the transcript directly under the video rather than behind a link, so the words are in the page text that search engines and screen readers read. Do not let the video play automatically with sound, a point the [guide on pausing carousels and autoplay video](/guides/pausing-carousels-sliders-and-autoplay-video-on-the-home-page-of-a-counseling-practice-website) explains. If the clip includes quick flashing effects, check them against the [three flashes rule](/guides/flashing-or-strobing-effects-in-a-welcome-video-or-animated-banner-on-a-practice-page-and-the-three-flashes-rule)."
      ),
      p(
        "A caption check belongs in the routine accessibility review the [website accessibility statement guide](/guides/website-accessibility-statement-and-how-to-report-a-barrier-for-a-medical-practice) describes, so a visitor who finds a missing caption has a clear way to report it. If a patient is shown on video, get written permission first, as the [photo and video release wording guide](/guides/patient-photo-and-video-release-wording-for-images-on-a-medical-practice-website) explains."
      ),
      h2("Check the result on a phone"),
      p(
        "Open the page on a phone, turn the sound off and play the whole video. Confirm that the captions stay inside the screen, that the text is large enough to read at arm's length and that it contrasts with the picture behind it."
      ),
      p(
        "Then read the transcript on the same phone to be sure it wraps without sideways scrolling. If a caption line is cut off or the transcript runs wide, fix the layout before you announce the video to patients."
      ),
    ],
    faqs: [
      {
        q: "Does a welcome video need captions?",
        a: "Under WCAG Success Criterion 1.2.2 at Level A, prerecorded audio in synchronized media needs captions.",
      },
      {
        q: "What do captions include?",
        a: "Spoken dialogue, speaker identification and non-speech audio needed to understand the content, according to W3C.",
      },
      {
        q: "Are automatic captions enough?",
        a: "Use them as a starting draft, then read every line against the audio and correct it.",
      },
      {
        q: "Where should the transcript go?",
        a: "Directly under the video as page text, so screen readers and search engines can read it.",
      },
      {
        q: "What should the video avoid saying?",
        a: "Health details, clinical claims, promises of results and anything about a patient.",
      },
    ],
    citations: [WCAG_122],
    links: [
      { href: "/guides/pausing-carousels-sliders-and-autoplay-video-on-the-home-page-of-a-counseling-practice-website", label: "Pausing Autoplay Video", description: "Let visitors stay in control." },
      { href: "/guides/website-accessibility-statement-and-how-to-report-a-barrier-for-a-medical-practice", label: "Accessibility Statement", description: "How to report a barrier." },
      { href: "/guides/ada-web-accessibility-for-a-medical-practice-website", label: "ADA Web Accessibility", description: "The wider picture." },
      LOC,
    ],
  },
];
