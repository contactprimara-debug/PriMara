// -- Guides batch 61 - 2026-12-01 --
// Guides from the Command Center queue (rows 2280, 2281, 2285, 2287, 2288, 2289, 2290, 2291, 2292), built by the page
// factory to ~/Primara-Clients/PAGE-STANDARD.md. Primary care and counseling practice owner audience only. Sources
// fetched and read before writing: Medicare.gov (Telehealth; Home health services), Google Search Central (title
// links), Google Analytics Help (User engagement; Enhanced measurement events), Search Console Help (Verify your site
// ownership), 45 CFR 164.522 (Cornell LII), Society for the Advancement of Psychotherapy (termination and
// abandonment), 988 Lifeline, PMC article on video visit set-up. Plain practical guidance, no legal advice, no
// clinical claims, no outcome promises, no patient details, no prices.

import type { Guide, GuideSection } from "@/lib/guides";

const h2 = (text: string): GuideSection => ({ type: "h2", text });
const h3 = (text: string): GuideSection => ({ type: "h3", text });
const p = (text: string): GuideSection => ({ type: "p", text });
const ul = (...items: string[]): GuideSection => ({ type: "ul", items });
const table = (headers: [string, string], ...rows: [string, string][]): GuideSection => ({ type: "table", headers, rows });

const MEDICARE_TELE = {
  publisher: "Medicare.gov",
  label: "Telehealth",
  href: "https://www.medicare.gov/coverage/telehealth",
};
const MEDICARE_HOME = {
  publisher: "Medicare.gov",
  label: "Home health services",
  href: "https://www.medicare.gov/coverage/home-health-services",
};
const GOOGLE_TITLE_LINKS = {
  publisher: "Google Search Central",
  label: "Influence your title links in search results",
  href: "https://developers.google.com/search/docs/appearance/title-link",
};
const GA_ENGAGEMENT = {
  publisher: "Google Analytics Help",
  label: "User engagement",
  href: "https://support.google.com/analytics/answer/11109416",
};
const GA_ENHANCED = {
  publisher: "Google Analytics Help",
  label: "Enhanced measurement events",
  href: "https://support.google.com/analytics/answer/9216061",
};
const GSC_VERIFY = {
  publisher: "Google Search Central",
  label: "Verify your site ownership - Search Console Help",
  href: "https://support.google.com/webmasters/answer/9008080",
};
const CFR_164_522 = {
  publisher: "Cornell Legal Information Institute",
  label: "45 CFR 164.522 - Rights to request privacy protection for protected health information",
  href: "https://www.law.cornell.edu/cfr/text/45/164.522",
};
const SAP_INTERRUPT = {
  publisher: "Society for the Advancement of Psychotherapy",
  label: "Termination and abandonment: a proactive approach to ethical practice",
  href: "https://www.societyforpsychotherapy.org/termination-and-abandonment-a-proactive-approach-to-ethical-practice/",
};
const LIFELINE_988 = {
  publisher: "988 Suicide and Crisis Lifeline",
  label: "988 Lifeline",
  href: "https://988lifeline.org/",
};
const PMC_VIDEO = {
  publisher: "National Library of Medicine (PubMed Central)",
  label: "Setting up a video visit: patient-side tips",
  href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7724018",
};

const LOC = { href: "/locations/medical-seo-west-palm-beach", label: "Medical SEO In West Palm Beach", description: "How we help practices get found." };

export const guidesPartForty24: Guide[] = [
  // ---------------------------------------------------------------- 2280
  {
    slug: "audio-only-phone-visit-explainer-page-for-a-primary-care-practice-without-coverage-promises",
    keyword: "an audio-only phone visit explainer page for a primary care practice without coverage promises",
    category: "Playbook",
    title: "Audio-Only Phone Visit Page for a Primary Care Practice",
    metaTitle: "Audio-Only Phone Visit Page, Primary Care Practice",
    metaDescription:
      "What a primary care practice can say on a phone-visit page: who calls whom, what to have ready, and coverage wording with no promises. Call (561) 291-2681.",
    answer:
      "An audio-only visit page tells a patient that the visit happens by phone, who places the call, what number to expect and what to have nearby. It sends coverage questions to the plan. It never promises that a plan will pay, because Medicare itself says audio-only coverage applies only in some cases.",
    author: "Gio LaRoche",
    publishDate: "2026-12-01T14:00:00Z",
    dateModified: "2026-12-01",
    readMinutes: 6,
    sections: [
      h2("Why a phone visit needs its own page"),
      p(
        "Most practice websites describe a video visit and stop there. A patient with an older phone, a weak internet connection or no camera reads that page and assumes the practice cannot see them. A short page that says plainly how a phone visit works removes that doubt before the call to the front desk."
      ),
      p(
        "Medicare's telehealth page describes telehealth as services you get from a provider in another location using audio and video communication, or audio-only communication in some cases, through a phone or a computer. The words in some cases matter for your wording. They are the reason a practice should explain the format and leave the coverage decision to the plan."
      ),
      h3("Link it to the video page"),
      p(
        "If your practice already has a page for video, link the two pages to each other. Our guide to a [virtual visits page that says what can and cannot be done by video](/guides/virtual-visits-page-for-a-primary-care-practice-what-can-and-cannot-be-done-by-video) covers that side, and the phone page then answers the question a patient asks next: what if I cannot do video."
      ),
      h2("What the page should say"),
      p(
        "Write for a patient who is reading on a phone, possibly while waiting for the office to open. Short sentences, one idea each, and the practice phone number as a tap-to-call link near the top."
      ),
      ul(
        "What the visit is: a scheduled conversation with a clinician by phone, with no video.",
        "Who calls whom: say whether the office calls the patient or the patient calls a number at the appointment time.",
        "Which number will show on the patient's phone, so a call from the office is not ignored as an unknown caller.",
        "How long the office will try before it rings again or moves the visit, stated as a rule the front desk really follows.",
        "What to have nearby: a pen and paper, a list of questions, the names of current medicines already on file and a charged phone.",
        "What happens if the call drops: the office calls back once, then leaves a message with the main number."
      ),
      h3("Keep the wording free of private details"),
      p(
        "A phone page is a public page. It should describe the process and never describe a condition or a person. If you give an example, make it a process example, such as a medicine list review or a follow-up conversation about a form."
      ),
      h2("Coverage wording that makes no promise"),
      p(
        "A patient will ask whether insurance pays for a phone visit. The page cannot answer that for every plan, and it should not try. Medicare says that through December 31, 2027, it covers telehealth services you can get from anywhere in the U.S., including your home, and that for most telehealth services you pay the same amount as for the same service in person. It also tells patients to check with their provider and plan about what is covered."
      ),
      p(
        "Use that structure on your page: state the general fact from the source, name the source, and tell the patient to confirm with their own plan before the visit. Avoid words such as covered, free or no cost. Those words are promises, and the plan makes the final call."
      ),
      table(
        ["Wording to avoid", "Wording to use instead"],
        ["Phone visits are covered by insurance.", "Some plans cover phone-only visits. Call your plan or our office to check before your visit."],
        ["No charge for a phone visit.", "We will confirm with you how your plan handles a phone visit when you schedule."],
        ["Same as an office visit.", "Ask your plan how it treats a phone visit compared with an office visit."]
      ),
      h2("Safety and privacy lines every phone page needs"),
      p(
        "Say in one sentence that a phone visit is not for an emergency and that anyone with an emergency should call 911. Add the practice's after-hours number if there is one. Our guide to [front-door and window sign wording with a 911 notice](/guides/front-door-and-window-sign-wording-for-a-medical-or-counseling-practice-with-phone-hours-website-and-a-911-notice) gives wording that matches."
      ),
      p(
        "Ask the patient to take the call somewhere others cannot overhear, and say that the clinician will confirm who is on the line before the visit begins. Do not promise a feature the practice has not built, such as call recording or a recorded summary."
      ),
      h3("Say when the format may change"),
      p(
        "A clinician may decide that a visit needs video or an in-person appointment. Say so without naming reasons: the clinician will tell the patient if a different format is needed, and the office will help book it. That one sentence keeps the page honest and makes no clinical claim."
      ),
      h2("Where the page lives and how to measure it"),
      p(
        "Link the page from the telehealth section, the appointment page and the footer. Put the tap-to-call link above the fold. The practice number should be the same on every page, as our guide on [phone number format and click-to-call links](/guides/phone-number-format-and-click-to-call-links-on-every-page-of-a-medical-practice-website) explains."
      ),
      p(
        "To know whether the page earns its place, count phone taps from that page each month in your analytics. If you have not set up the event, follow the steps in [setting up GA4 key events for phone calls and form requests](/guides/setting-up-ga4-key-events-for-phone-calls-and-form-requests-on-a-counseling-practice-website) first, then read the number on the first of the month and write it in your notes."
      ),
      ul(
        "Confirm the page loads and the phone link works on one iPhone and one Android phone.",
        "Ask the front desk to read the page aloud once and mark anything they would say differently.",
        "Re-read the coverage lines whenever Medicare or a major plan changes its telehealth rules."
      ),
    ],
    faqs: [
      {
        q: "Can a practice promise that insurance pays for a phone visit?",
        a: "No. Medicare says audio-only telehealth applies in some cases, and each plan decides for itself. Tell patients to confirm coverage with their plan.",
      },
      {
        q: "Should the page name the number the office will call from?",
        a: "Yes, if the practice can. A patient who knows which number to expect is more likely to pick up. If the number varies, say the call will come from a number with the practice name or a local area code.",
      },
      {
        q: "Does a phone visit page need a 911 line?",
        a: "Yes. State plainly that phone visits are not for emergencies and that anyone in an emergency should call 911.",
      },
      {
        q: "How do I count whether patients use the page?",
        a: "Count taps on the phone link from that page in Google Analytics each month, and add the number to a short monthly note.",
      },
      {
        q: "Can the clinician switch a phone visit to video?",
        a: "The page can say the clinician will tell the patient if another format is needed. It should not give reasons or imply a medical judgment.",
      },
    ],
    citations: [MEDICARE_TELE],
    links: [
      { href: "/guides/virtual-visits-page-for-a-primary-care-practice-what-can-and-cannot-be-done-by-video", label: "Virtual Visits Page", description: "What can be done by video." },
      { href: "/guides/telehealth-visit-instructions-page-for-a-primary-care-practice", label: "Telehealth Visit Instructions", description: "Before the visit." },
      { href: "/guides/phone-number-format-and-click-to-call-links-on-every-page-of-a-medical-practice-website", label: "Click-To-Call Links", description: "One number everywhere." },
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2281
  {
    slug: "private-space-checklist-page-for-a-client-joining-counseling-by-video-from-home-or-work-without-clinical-claims",
    keyword: "a private-space checklist page for a client joining counseling by video from home or work without clinical claims",
    category: "Checklist",
    title: "Private-Space Checklist for a Counseling Video Session",
    metaTitle: "Private-Space Checklist for Video Counseling Sessions",
    metaDescription:
      "A short page a counseling practice can post so a client picks a private spot for a video session at home or work, with no clinical claims. Call (561) 291-2681.",
    answer:
      "A private-space checklist page tells a client what to arrange before a video session: a closed door, headphones, a charged device, steady light and a fallback plan. It describes the setting only. It makes no clinical claim and asks the client for nothing beyond a quiet, private spot.",
    author: "Gio LaRoche",
    publishDate: "2026-12-01T14:30:00Z",
    dateModified: "2026-12-01",
    readMinutes: 6,
    sections: [
      h2("What the page is for"),
      p(
        "A counseling session by video takes place in the client's space, not the practice's. The practice cannot see the room, so the website is the one place to explain what a good setting looks like. A short checklist saves the first ten minutes of a session that would otherwise go to finding a quiet room."
      ),
      p(
        "This page is different from the consent and technology page. Our guide to a [telehealth consent and technology check page](/guides/telehealth-consent-and-technology-check-page-for-a-counseling-practice) covers the software and the agreement. The private-space page covers the room, the people nearby and the backup plan, and it should stay short enough to read on a phone in two minutes."
      ),
      h2("The checklist itself"),
      p(
        "Write each item as a plain action. A client reading on a phone should be able to tick them off one by one, so use a list rather than paragraphs."
      ),
      ul(
        "Choose a room with a door that closes, or the quietest place you can reach.",
        "Use headphones if you have them, so others in the home do not hear the clinician's voice.",
        "Charge the device or plug it in, and close other apps that make noise.",
        "Set the camera at about eye level on something steady, with the main light in front of you and not behind you.",
        "Tell the people you live or work with that you need the time uninterrupted.",
        "Keep a glass of water, tissues and paper nearby so you do not leave the screen."
      ),
      p(
        "A published article on setting up a video visit gives practical advice of the same kind: sit on a stable chair in a well-lit room, keep no light source behind you, and place the camera near eye level. These are set-up tips, not clinical advice, which makes them safe wording for a practice page."
      ),
      h2("Work, car and shared-home options"),
      p(
        "Many clients cannot get a closed door at home. A page that admits this earns trust, because the client stops hiding the problem and starts solving it. Offer ordinary options and let the client choose."
      ),
      table(
        ["Setting", "What to suggest on the page"],
        ["A shared home", "A bedroom or bathroom with the door closed, headphones in, and a sound machine or fan outside the door."],
        ["A workplace", "A free office or meeting room booked for the hour, with the door closed and the calendar showing busy."],
        ["A parked car", "A parked car with the engine off, the phone propped steady and headphones in, in a place with good signal."],
        ["A friend's home", "A room the friend agrees to keep clear, with the client choosing where the device sits."]
      ),
      h3("What the practice should not ask"),
      p(
        "Do not ask clients to describe who is in the home or why they lack privacy. The page can say that if a private space is hard to find, the client may call the office to talk about phone sessions, a different time or an in-person visit. That wording invites a conversation and collects no private detail."
      ),
      h2("A fallback plan the page states in advance"),
      p(
        "Tell the client what happens if someone walks in, the connection drops or the client needs to stop. A client who knows the rule in advance does not have to improvise during a hard moment. Our guide to a [dropped video connection policy page](/guides/dropped-video-connection-and-technical-problems-policy-page-for-a-counseling-practice) gives the technical side of the same plan."
      ),
      ul(
        "If someone enters the room, the client can say the word the practice and client agreed on, or simply mute and say they need a moment.",
        "If the video drops, the clinician calls the number on file once, then leaves a message with the office line.",
        "If the client needs to stop for any reason, they may end the session, and the office will help book the next one."
      ),
      p(
        "Another page worth linking is the [client location confirmation at the start of a telehealth session](/guides/client-location-confirmation-at-the-start-of-a-telehealth-session-page-for-a-counseling-practice), because the clinician will ask where the client is, and the private-space page prepares the answer."
      ),
      h2("Crisis wording and what stays off the page"),
      p(
        "A counseling page must give the way to get help right away. The 988 Suicide and Crisis Lifeline says it is available 24/7, that conversations are free and confidential, and that people can call, text or chat. Name it on the page along with 911 for an emergency, and state that a video session is not an emergency service."
      ),
      p(
        "Leave out anything that suggests an outcome, such as claims about how a quiet room improves a session. The page's only promise is that the practice will help the client find a workable way to attend. Check the finished page against our guide on [telehealth marketing](/guides/telehealth-marketing-playbook) so the language matches the rest of the site."
      ),
      h2("Keep it current"),
      p(
        "Review the checklist twice a year, and any time the practice changes its video platform. Ask the front desk which question clients ask most often about the room, and add the answer to the page in one line. A page that grows from real questions stays short and useful."
      ),
    ],
    faqs: [
      {
        q: "Does a private-space page need to be long?",
        a: "No. A list of six items, one table for common settings and a short fallback plan is enough. A client should finish reading in about two minutes.",
      },
      {
        q: "What if a client has no private room at home?",
        a: "Offer ordinary options such as a parked car, a booked workplace room or a different time, and invite the client to call about phone or in-person sessions.",
      },
      {
        q: "Should the page say why privacy matters clinically?",
        a: "No. Describe the setting and the steps only. Clinical claims about outcomes do not belong on a practice website.",
      },
      {
        q: "Which crisis lines should the page name?",
        a: "Name 911 for emergencies and the 988 Suicide and Crisis Lifeline, which states it is available 24/7 and free and confidential.",
      },
      {
        q: "Who should review the page?",
        a: "The clinicians who run video sessions should read it once a year and whenever the practice changes video software.",
      },
    ],
    citations: [LIFELINE_988, PMC_VIDEO],
    links: [
      { href: "/guides/telehealth-consent-and-technology-check-page-for-a-counseling-practice", label: "Telehealth Consent And Technology Check", description: "Software and agreement." },
      { href: "/guides/dropped-video-connection-and-technical-problems-policy-page-for-a-counseling-practice", label: "Dropped Video Connection Policy", description: "If the call fails." },
      { href: "/guides/choosing-between-in-person-and-telehealth-sessions-page-for-a-counseling-practice", label: "In-Person Or Telehealth", description: "Choosing a format." },
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2285
  {
    slug: "home-health-referral-wording-page-for-a-primary-care-practice-that-explains-who-arranges-the-agency",
    keyword: "a home health referral wording page for a primary care practice that explains who arranges the agency",
    category: "Playbook",
    title: "Home Health Referral Wording Page for Primary Care",
    metaTitle: "Home Health Referral Wording, Primary Care Practice",
    metaDescription:
      "How a primary care practice explains who orders home health and who arranges the agency, in Medicare's own terms. Call (561) 291-2681.",
    answer:
      "A home health referral page explains that the clinician decides whether to order home health, that a Medicare-certified agency provides it, and that the office and the agency each handle their own steps. The page states the process in order and leaves eligibility to Medicare's published rules.",
    author: "Gio LaRoche",
    publishDate: "2026-12-01T15:00:00Z",
    dateModified: "2026-12-01",
    readMinutes: 6,
    sections: [
      h2("The question patients and families ask"),
      p(
        "When a family member is told that home health may help, the next question is who does what. Does the doctor's office find the agency, does the family, or does the hospital? Patients call the front desk to ask, and the answer is the same every time. A page that states it once saves those calls."
      ),
      p(
        "The aim of the page is to describe the sequence of steps and the roles. It does not describe who qualifies, what care a person needs or what results to expect. Those belong to the clinician and to Medicare's published rules."
      ),
      h2("What Medicare says the steps are"),
      p(
        "Medicare's home health page lists the provider requirements in plain terms. Before a person can get home health services, a doctor or other health care provider such as a nurse practitioner must see the person in person and confirm that home health care is needed. They must also order the care, and a Medicare-certified home health agency must provide it."
      ),
      p(
        "That gives the page its skeleton. Three roles appear in the sentence: the clinician who sees the patient and orders, the agency that provides the care, and the patient or family who chooses among agencies. Write one short paragraph for each role."
      ),
      table(
        ["Who", "What they do"],
        ["The practice clinician", "Sees the patient in person, decides whether to order home health and signs the order."],
        ["The practice office", "Sends the order and the needed paperwork to the agency the patient chooses, once the patient agrees."],
        ["The home health agency", "Contacts the patient, schedules visits and provides the services the order lists."],
        ["The patient or family", "Chooses an agency, shares contact details and tells the office which number to use."]
      ),
      h2("What the page should leave to Medicare"),
      p(
        "Medicare's page explains who is eligible, including the idea of being homebound, and which services it covers and does not cover. A practice page that repeats those rules in its own words risks drifting out of date. Link to the Medicare page and say that Medicare decides coverage."
      ),
      ul(
        "Do not say that a patient qualifies. Say the clinician decides whether to order home health.",
        "Do not list covered services in full. Link to the Medicare page for the current list.",
        "Do not promise a start date. Say the agency contacts the patient to schedule.",
        "Do not describe care in clinical terms. Describe the process."
      ),
      h3("One fact worth stating"),
      p(
        "Medicare's page notes that it does not pay for 24-hour-a-day care at home, home meal delivery, or homemaker services unrelated to the care plan. If your page mentions what home health is not, quote that fact and link to the source. It prevents a family from assuming the practice is arranging something it is not."
      ),
      h2("Who arranges the agency"),
      p(
        "This is the sentence the page exists to give. In most practices the patient or family chooses the agency, and the office sends the order to that agency. If the practice keeps a list of agencies it works with, say that the list is a convenience and the patient may choose any Medicare-certified agency. If the hospital arranged the agency before discharge, say the office will coordinate with that agency instead."
      ),
      p(
        "Our guide to a [post-hospital follow-up visit page](/guides/post-hospital-follow-up-visit-page-for-a-primary-care-practice-without-clinical-claims) covers the visit that usually comes first, and the [specialist referral request page](/guides/specialist-referral-request-page-for-patients-of-a-primary-care-practice) shows how to word a referral in the same plain style."
      ),
      h3("What the office will ask the family"),
      ul(
        "The name and phone number the agency should use to reach the patient.",
        "A second contact, if the patient wants a family member told about visits.",
        "The best days and times for the agency to call.",
        "Whether the patient prefers a text, a call or a letter from the office about the order."
      ),
      h2("Timing and follow-up without promises"),
      p(
        "The practice controls the day it sends the order. It does not control how fast an agency answers. State the first and be careful with the second. A line such as the office sends the order within a stated number of business days is a promise the front desk must keep, so choose a number the team can meet every time."
      ),
      p(
        "Add one sentence telling families what to do if the agency has not called: contact the agency first, then the office. Our guide to [prior authorization and referral timelines](/guides/prior-authorization-and-referral-timelines-explained-on-a-primary-care-practice-website) explains how to word timing without making a guarantee."
      ),
      h2("Placing and checking the page"),
      p(
        "Link the page from the referrals section, the after-visit page and the contact page. Put the practice phone number as a tap-to-call link near the top. Caregivers often read on a phone, so keep paragraphs short and use the table above."
      ),
      p(
        "Each quarter, open Medicare's home health page and compare its provider-requirements paragraph with your wording. If Medicare changes the sentence, change yours the same day and update the date at the bottom of the page."
      ),
    ],
    faqs: [
      {
        q: "Who orders home health care?",
        a: "Medicare says a doctor or other health care provider, such as a nurse practitioner, must see the patient in person, confirm the need and order the care. A Medicare-certified agency provides it.",
      },
      {
        q: "Does the practice choose the agency?",
        a: "Usually the patient or family chooses, and the office sends the order to that agency. The page should say the patient may choose any Medicare-certified agency.",
      },
      {
        q: "Should the page say who qualifies?",
        a: "No. Say the clinician decides whether to order home health and link to Medicare's page for the eligibility rules.",
      },
      {
        q: "Can the page promise a start date?",
        a: "No. The agency schedules visits. The page can say the agency will contact the patient and what to do if no call comes.",
      },
      {
        q: "How often should the wording be checked?",
        a: "Quarterly, by comparing it with Medicare's home health page, and any time Medicare changes its published requirements.",
      },
    ],
    citations: [MEDICARE_HOME],
    links: [
      { href: "/guides/post-hospital-follow-up-visit-page-for-a-primary-care-practice-without-clinical-claims", label: "Post-Hospital Follow-Up Page", description: "The visit that comes first." },
      { href: "/guides/specialist-referral-request-page-for-patients-of-a-primary-care-practice", label: "Specialist Referral Request", description: "Referral wording." },
      { href: "/guides/prior-authorization-and-referral-timelines-explained-on-a-primary-care-practice-website", label: "Referral Timelines", description: "Timing without guarantees." },
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2287
  {
    slug: "clinician-on-leave-coverage-notice-page-for-a-counseling-practice-with-return-date-and-consent-based-coverage",
    keyword: "a clinician-on-leave coverage notice page for a counseling practice that explains return date and consent-based coverage without clinical claims",
    category: "Playbook",
    title: "Clinician-On-Leave Coverage Notice for a Counseling Practice",
    metaTitle: "Clinician-On-Leave Coverage Notice, Counseling Practice",
    metaDescription:
      "How a counseling practice words a clinician-on-leave notice: return date, who covers and consent first, no clinical claims. Call (561) 291-2681.",
    answer:
      "A clinician-on-leave notice states the clinician's return date if it is known, names who answers calls and schedules in the meantime, and says that no colleague sees a client's record or contacts the client without the client's consent. It gives crisis numbers and makes no promise about care.",
    author: "Gio LaRoche",
    publishDate: "2026-12-01T15:30:00Z",
    dateModified: "2026-12-01",
    readMinutes: 6,
    sections: [
      h2("Why a leave notice needs more than a closed sign"),
      p(
        "A client who learns that a counselor is away usually wants three things: when the counselor returns, who to call and whether anyone else will see their information. A short banner that says the clinician is out answers none of them. A page that does gives the client a plan instead of a worry."
      ),
      p(
        "Professional guidance supports planning ahead. The Society for the Advancement of Psychotherapy describes the therapist's duty to anticipate events that could limit their ability to work, such as illness or leave, and to arrange coverage in advance and tell clients about those arrangements beforehand. It also says informed consent should cover expected and unexpected leaves from the start."
      ),
      h3("What the page is and is not"),
      p(
        "That is guidance about how a clinician plans. This page is the website side of that plan, and the clinician or the practice's legal adviser should approve the final wording. The page only reports what the clinician has already arranged."
      ),
      h2("What the notice must contain"),
      ul(
        "The clinician's name and title, and the date the notice was posted.",
        "The expected return date, or a plain line that the date is not yet known and the office will contact clients when it is.",
        "The office phone number as a tap-to-call link, with its answered hours.",
        "Who handles scheduling and billing questions while the clinician is out.",
        "The line about consent, stated clearly and early.",
        "Crisis lines: 911 for an emergency and the 988 Suicide and Crisis Lifeline."
      ),
      h3("The consent line"),
      p(
        "Write it so a client can read it in one breath: no other clinician at the practice will review your record, contact you or take over your sessions unless you agree first. This is a statement of practice policy, so confirm with the clinician that it matches how the office works. If the practice's consent form already covers coverage, say that and link to it."
      ),
      h2("Wording for the return date"),
      p(
        "A return date is a promise. If the clinician may return later than planned, write a range or write that the date is expected and the office will confirm. Avoid giving the reason for the leave. A client does not need the reason, and a reason posted publicly can reveal health information about the clinician."
      ),
      table(
        ["Situation", "Wording that works"],
        ["Date known", "Your counselor is away until January 12. The office is open as usual and will schedule sessions starting that week."],
        ["Date not known", "Your counselor is away from the practice. We will contact each client directly when the return date is set."],
        ["Short absence", "Your counselor is out of the office through Friday. Messages left at the main number are answered on the next business day."]
      ),
      h2("Coverage that depends on the client's say"),
      p(
        "Some practices arrange for a colleague to see clients during a leave. The page can describe that as an option, never a default. Say that the office will offer it, that the client may accept, wait or ask for a referral to another practice, and that nothing happens without the client's agreement."
      ),
      p(
        "Explain how the client gives agreement: a call to the office, a reply to a message the office sent or a signed form. Say what the office will share with a covering colleague, and say it only if the practice's consent form already allows it. Our guide to [vacation and out-of-office coverage notices for a therapy practice](/guides/vacation-and-out-of-office-coverage-notices-for-a-therapy-practice) handles short planned absences, and this page is built for an extended leave where return timing and consent need more room."
      ),
      h3("If the client prefers another practice"),
      p(
        "Offer a plain path to leave. The office will help with a referral and will send records only on a signed request from the client. Our guide to a [client transfer notice when a therapist leaves a counseling practice](/guides/client-transfer-notice-when-a-therapist-leaves-a-counseling-practice) covers the permanent version of the same situation."
      ),
      h2("Crisis and contact lines"),
      p(
        "The 988 Suicide and Crisis Lifeline states that it is available 24/7, that conversations are free and confidential and that a person can call, text or chat. Put it on the page next to 911. Add the sentence that the practice's usual after-hours instructions apply if the practice has any."
      ),
      p(
        "Keep the phone number above the fold and use the same number the Google profile shows. If the clinician's name is on the home page, add a short line there linking to this page so clients do not have to search. Remove the line the day the clinician returns."
      ),
      h2("Posting, updating and taking it down"),
      ul(
        "Post the page the day the practice decides the leave is happening, not the day it begins.",
        "Update the page whenever the return date changes, and show the date of the last update.",
        "Make the Google Business Profile hours and the phone greeting say the same thing as the page.",
        "Take the page down or mark it ended on the return date, and keep a record of when it ran."
      ),
      p(
        "Give one person at the office the job of owning the notice, with a named backup. Our guide to a [named backup person when the office manager is out for a week](/guides/named-backup-person-for-the-website-google-profile-and-phone-system-when-the-office-manager-is-out-for-a-week) explains how to assign it so the notice does not go stale."
      ),
    ],
    faqs: [
      {
        q: "Should the notice say why the clinician is on leave?",
        a: "No. The reason is private. Give the return date or say the date is not yet known, and say who answers the phone in the meantime.",
      },
      {
        q: "Can the office assign a covering clinician without asking?",
        a: "The page should say that no colleague sees a client's record or contacts the client without the client's agreement, assuming that is the practice's policy and consent form.",
      },
      {
        q: "Who should approve the wording?",
        a: "The clinician on leave and the practice's own legal adviser. This guide is a drafting aid and not legal advice.",
      },
      {
        q: "What crisis lines belong on the page?",
        a: "911 for emergencies and the 988 Suicide and Crisis Lifeline, which says it is available 24/7 and free and confidential.",
      },
      {
        q: "When should the page come down?",
        a: "On the clinician's return date. Update the Google profile, the phone greeting and the home page line the same day.",
      },
    ],
    citations: [SAP_INTERRUPT, LIFELINE_988],
    links: [
      { href: "/guides/vacation-and-out-of-office-coverage-notices-for-a-therapy-practice", label: "Out-Of-Office Coverage Notices", description: "Short absences." },
      { href: "/guides/client-transfer-notice-when-a-therapist-leaves-a-counseling-practice", label: "Client Transfer Notice", description: "When a therapist leaves." },
      { href: "/guides/provider-on-leave-notice-for-a-primary-care-practice-without-clinical-claims", label: "Provider On Leave Notice", description: "The primary care version." },
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2288
  {
    slug: "finding-pages-with-a-missing-or-duplicate-page-title-using-search-console-and-a-free-crawl-at-a-medical-practice-website",
    keyword: "finding pages with a missing or duplicate page title using Search Console and a free crawl at a medical practice website",
    category: "How-to",
    title: "Find Missing or Duplicate Page Titles on a Practice Site",
    metaTitle: "Find Missing or Duplicate Page Titles, Medical Practice",
    metaDescription:
      "How a medical practice owner finds pages with a missing or repeated page title using Search Console and a simple crawl, then fixes them. Call (561) 291-2681.",
    answer:
      "Export your page list from Search Console, crawl the site with a free crawler or read the live pages, and sort by title. Any page with an empty title, or the same title as another page, needs a new one. Google says every page should have a distinct, descriptive title.",
    author: "Gio LaRoche",
    publishDate: "2026-12-01T16:00:00Z",
    dateModified: "2026-12-09",
    readMinutes: 7,
    sections: [
      h2("Why titles are worth an hour"),
      p(
        "The page title is the clickable headline a person sees in Google results and in the browser tab. Google's documentation on title links says to make sure every page has a title specified in the title element, and to avoid repeated or boilerplate text. It calls for distinct text that describes the content of each page."
      ),
      p(
        "A practice site with forty pages that all begin with the practice name and a city is a common example. When the first thirty characters are identical, a person scanning results cannot tell the pages apart, and Google has less to work with when it picks the page to show. Finding those pages takes an hour and no software purchase."
      ),
      h2("Step one: list the pages that matter"),
      p(
        "Open the Performance report in Search Console, switch to the Pages tab and export the table for the last three months. That list contains every page Google has shown to a searcher, which is the group worth fixing first. Pages that have never shown can wait. Before sorting that exported sheet, read [why dashes and tildes turn into zeros in a Search Console download](/guides/why-dashes-and-tildes-in-a-search-console-report-turn-into-zeros-in-the-exported-spreadsheet-for-a-primary-care-practice) so empty rows are not mistaken for real ones."
      ),
      p(
        "Be clear about what the report does not do. Search Console's reports show queries, clicks and impressions. They do not give you a ready list of missing or duplicate titles, so the next step supplies the titles."
      ),
      h3("Step two: collect the titles"),
      ul(
        "Use a free crawler such as a desktop SEO spider's free tier, which lists the title of each page it finds. Read the tool's own limits on how many pages it crawls for free.",
        "Or open each page in a browser and read the text on the tab. For a site under thirty pages, this takes less than an hour.",
        "Or ask the web host or developer for an export of page addresses and titles. A one-page spreadsheet is enough.",
        "Paste the result next to the Search Console export so each address has its title and its clicks."
      ),
      h2("Step three: sort and flag"),
      p(
        "Sort the sheet by title, a to z. Identical titles sit next to each other, and empty titles come first or last depending on the tool. Add a column called problem and write one of the labels below on each flagged row."
      ),
      table(
        ["Flag", "What it looks like"],
        ["Missing", "The title is empty, or the browser tab shows only the address."],
        ["Duplicate", "Two or more pages share the exact title."],
        ["Boilerplate", "Titles that differ only by a city or a service word, with the rest identical."],
        ["Vague", "A title such as Home or Services that does not describe the page."]
      ),
      p(
        "Google's documentation says to avoid vague descriptors like Home for a home page, and to avoid unnecessarily long titles. It also notes that long titles that vary by only a single piece of information are poor. Use those two lines as your test. Once a title is rewritten, the analytics report can show the old and new wording as separate rows, and [the guide to the page path and page title columns](/guides/reading-the-page-path-and-page-title-columns-in-the-google-analytics-pages-and-screens-report-when-titles-differ-from-what-visitors-see-on-a-counseling-practice-website) explains how to keep them together."
      ),
      h2("Step four: write the new titles"),
      p(
        "Start with the flagged pages that have the most impressions. Describe what the page is for, put the most specific words first and end with the practice name only if there is room. Keep each title to one line of plain words."
      ),
      ul(
        "Describe the page, not the keyword. A new patient page is New Patient Visits, not Best Doctor Near Me.",
        "Put what is different first. Pages in a series should differ in their first words.",
        "Avoid repeating a word several times, which Google's guidance calls keyword stuffing.",
        "Do not promise outcomes or use superlatives."
      ),
      p(
        "Title changes are small edits, but they change what searchers see, so write the old and new title in the sheet. After about a month, compare each page's clicks with the earlier export. Our guide to [comparing Search Console performance before and after a page title change](/guides/comparing-search-console-performance-before-and-after-a-page-title-change-at-a-medical-practice-website) shows how to read that comparison fairly. When two pages cover similar ground, [comparing two pages side by side in the Performance report](/guides/comparing-two-pages-side-by-side-in-the-search-console-performance-report-with-compare-and-the-difference-column-at-a-primary-care-practice) shows which one earns more clicks before you decide which title to rewrite."
      ),
      h2("Step five: check the fix and ask Google to notice"),
      p(
        "Reload each edited page and read the tab. For a few pages, use the URL Inspection tool described in our guide to [checking a newly published page with the Search Console URL Inspection tool](/guides/checking-a-newly-published-page-with-the-search-console-url-inspection-tool-at-a-medical-practice). Google may still show an older title for a while, and it may rewrite a title it finds unhelpful, so a change is a suggestion and not a command."
      ),
      p(
        "Once a quarter, repeat the crawl. New pages added by staff often arrive with the default title the website builder supplies, which is how duplicates return. If you use a template, add a rule that every new page needs a title written by a person before it goes live."
      ),
      h3("Keep the rule in the launch checklist"),
      p(
        "Add one line to the checklist used for new pages: title is unique, describes the page and fits on one line. Pair it with the checks in our [ninety-day review of a new practice website](/guides/ninety-day-review-of-a-new-practice-website-five-counts-a-counseling-practice-owner-can-read-without-technical-skills) so the habit continues after the vendor's first project ends."
      ),
    ],
    faqs: [
      {
        q: "Does Search Console list duplicate titles for me?",
        a: "Its reports focus on queries, clicks, impressions and indexing. Use a crawl or a manual read of each page to collect the titles, then match them to the Search Console export.",
      },
      {
        q: "What does Google say about repeated titles?",
        a: "Google's title link documentation says to avoid repeated or boilerplate text and to give each page distinct text that describes its content.",
      },
      {
        q: "Will Google always show the title I write?",
        a: "No. Google may rewrite a title it finds vague or stuffed. A clear, specific title gives it the least reason to change it.",
      },
      {
        q: "Which pages should I fix first?",
        a: "Pages with the most impressions in the last three months, then pages where the first words match many other pages.",
      },
      {
        q: "How often should I repeat the check?",
        a: "Quarterly, and after any batch of new pages is published.",
      },
    ],
    citations: [GOOGLE_TITLE_LINKS],
    links: [
      { href: "/guides/comparing-search-console-performance-before-and-after-a-page-title-change-at-a-medical-practice-website", label: "Before And After A Title Change", description: "Reading the result." },
      { href: "/guides/how-to-read-google-search-console-for-a-medical-practice-website", label: "Reading Search Console", description: "A monthly routine." },
      { href: "/guides/checking-a-newly-published-page-with-the-search-console-url-inspection-tool-at-a-medical-practice", label: "URL Inspection Tool", description: "Checking a new page." },
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2289
  {
    slug: "reading-engagement-time-and-scrolling-on-a-service-page-in-google-analytics-to-see-whether-visitors-read-it-at-a-counseling-practice",
    keyword: "reading engagement time and scrolling on a service page in Google Analytics to see whether visitors read it at a counseling practice",
    category: "How-to",
    title: "Read Engagement Time and Scrolling in Google Analytics",
    metaTitle: "Read Engagement Time and Scrolling in GA4, Counseling",
    metaDescription:
      "How a counseling practice owner reads average engagement time and the scroll event in GA4 to judge whether visitors read a service page. Call (561) 291-2681.",
    answer:
      "In Google Analytics, open the Pages and screens report and read average engagement time for the page. Then check the scroll event, which fires when a visitor first reaches 90 percent of the page. Together they show whether visitors stay with a page and reach its bottom.",
    author: "Gio LaRoche",
    publishDate: "2026-12-01T16:30:00Z",
    dateModified: "2026-12-09",
    readMinutes: 7,
    sections: [
      h2("The question behind the numbers"),
      p(
        "A counseling practice owner usually asks one thing about a service page: do people read it? Page views say they arrived. They do not say anyone stayed. Two numbers in Google Analytics 4 get closer to the answer, and both are already collected on most sites without extra setup."
      ),
      p(
        "The first is engagement time. The second is the scroll event. Neither proves that a visitor understood the page, and neither measures a person's reaction. They are small signals that tell you which pages deserve a second look."
      ),
      h2("What engagement time measures"),
      p(
        "Google's help page on user engagement defines it as the amount of time someone spends with your web page in focus or your app screen in the foreground. Analytics starts recording time when a session begins. It sends the time when the visitor moves the screen to the background, focuses away from the page or navigates away, and it adds the amount to the next event it collects as engagement_time_msec."
      ),
      p(
        "That definition has a practical meaning. A visitor who opens the page, switches to another tab for ten minutes and returns does not add those ten minutes. Time on the page only counts while the page is in focus, so the number is smaller and more honest than older web statistics."
      ),
      h3("Where to find it"),
      ul(
        "Open Reports, then Engagement, then Pages and screens.",
        "Set the date range to the last 28 days.",
        "Find the service page by its address and read the column average engagement time.",
        "Note the number of views next to it. A time based on five views means little."
      ),
      h2("What the scroll event measures"),
      p(
        "Google's page on enhanced measurement events says the scroll event fires the first time a user reaches the bottom of each page, when a 90 percent vertical depth becomes visible. It is one event per visitor per page, not a running tally of how far people went. The same page lists the other enhanced measurement options, and [reviewing which of them a practice site should keep on](/guides/which-enhanced-measurement-events-google-analytics-collects-by-default-and-which-a-counseling-practice-website-should-review) is a sensible yearly check."
      ),
      p(
        "Read it as a yes or no. Of the people who arrived, how many reached the end? A page that is mostly a long list can show a low number simply because the bottom is far away, so compare pages of similar length."
      ),
      table(
        ["Signal", "What it can and cannot tell you"],
        ["Average engagement time", "Tells you whether the page held attention while in focus. It cannot tell you whether the visitor read the words or left the tab open."],
        ["Scroll event", "Tells you whether the visitor reached the lower part of the page. It cannot tell you how long they stayed or what they read."],
        ["Phone tap or form event", "Tells you whether the visitor took the next step. It cannot tell you why they did not, if they did not."]
      ),
      h2("A simple monthly read"),
      p(
        "Pick the three service pages that matter most to the practice. Write down, for the last 28 days, the views, the average engagement time and the count of scroll events. Do this on the first of each month so the numbers line up. Our guide to [reading the landing pages report](/guides/reading-the-google-analytics-landing-pages-report-to-see-which-pages-new-visitors-enter-on-at-a-counseling-practice) shows which pages new visitors enter on, which tells you where the first impression happens."
      ),
      p(
        "Then compare the three pages with each other. If one page has the same views as the others but half the engagement time, read it as a visitor would. Look for a long block of text before the first heading, a phone number that is hard to find or an opening that does not say what the page is about."
      ),
      h3("Make one change at a time"),
      p(
        "When you edit a page, change one thing, note the date and wait a month before judging it. A rewrite of the opening paragraph can be compared with the month before. Five edits at once cannot be compared with anything."
      ),
      h2("Mistakes to avoid"),
      ul(
        "Do not compare a short page with a long page. Scroll depth depends on length.",
        "Do not read a small count as a trend. Ten views cannot be compared across months.",
        "Do not count staff visits. Our guide to [excluding staff and internal traffic from GA4](/guides/excluding-staff-and-internal-traffic-from-google-analytics-4-on-a-medical-practice-website) explains how to remove them.",
        "Do not treat low engagement as a failure of the practice. A visitor who found the phone number in five seconds and called did well."
      ),
      p(
        "That last point matters most for a counseling practice. A person who lands, finds the number and taps it has done what the page was built for. Pair the engagement numbers with your phone-tap and form events from [setting up GA4 key events for phone calls and form requests](/guides/setting-up-ga4-key-events-for-phone-calls-and-form-requests-on-a-counseling-practice-website). The pair tells you whether a quiet page still produced contact."
      ),
      p(
        "Write the three numbers in a short note, add one sentence about what you will change or leave alone, and file it. Over a year, twelve notes will show you which pages are carrying the site. If engagement looks healthy but requests stay low, [a funnel exploration from landing page to form request for a primary care practice website](/guides/google-analytics-funnel-exploration-from-landing-page-to-form-request-for-a-primary-care-practice-website) shows which step loses the visitors."
      ),
    ],
    faqs: [
      {
        q: "What is average engagement time in GA4?",
        a: "It is the average time a page was in focus on the visitor's screen. Google says time is recorded only while the page is in focus and is sent when the visitor leaves or switches away.",
      },
      {
        q: "When does the scroll event fire?",
        a: "Google's documentation says it fires the first time a user reaches the bottom of a page, when a 90 percent vertical depth becomes visible.",
      },
      {
        q: "Does a low scroll number mean the page is bad?",
        a: "Not by itself. A long page shows lower numbers, and a visitor may call the practice before scrolling. Compare similar pages and check phone taps.",
      },
      {
        q: "Where do I find these numbers?",
        a: "In Reports, under Engagement, then Pages and screens. Scroll counts appear in the events report.",
      },
      {
        q: "How often should I look?",
        a: "Once a month, on the same day, for the same three pages, and write the numbers down.",
      },
    ],
    citations: [GA_ENGAGEMENT, GA_ENHANCED],
    links: [
      { href: "/guides/setting-up-ga4-key-events-for-phone-calls-and-form-requests-on-a-counseling-practice-website", label: "GA4 Key Events", description: "Phone and form events." },
      { href: "/guides/how-to-set-up-google-analytics-4-for-a-medical-practice", label: "Set Up GA4", description: "The starting point." },
      { href: "/guides/reading-the-google-analytics-landing-pages-report-to-see-which-pages-new-visitors-enter-on-at-a-counseling-practice", label: "Landing Pages Report", description: "Where visitors enter." },
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2290
  {
    slug: "message-return-window-page-for-a-primary-care-practice-that-says-when-the-office-returns-calls-and-portal-messages",
    keyword: "a message return window page for a primary care practice that says when the office returns calls and portal messages without promises",
    category: "Playbook",
    title: "Message Return Window Page for a Primary Care Practice",
    metaTitle: "Message Return Window Page, Primary Care Practice",
    metaDescription:
      "How a primary care practice words when it returns phone and portal messages without promises, and what to say about urgent needs. Call (561) 291-2681.",
    answer:
      "A message return window page tells patients when the office reads messages, which business day a reply usually arrives and what to do when something cannot wait. State it as the office's working rule, not a guarantee, and repeat that urgent needs go to the phone or to 911.",
    author: "Gio LaRoche",
    publishDate: "2026-12-01T17:00:00Z",
    dateModified: "2026-12-01",
    readMinutes: 6,
    sections: [
      h2("The gap the page closes"),
      p(
        "A patient sends a portal message at 6 p.m. and expects an answer by morning. The office reads messages in two batches a day and replies within two business days. Neither side is wrong, and neither knows what the other expects. The patient calls, the line is busy and the day goes badly for everyone."
      ),
      p(
        "A page that states the window removes the surprise. It does not speed up the replies, but it changes what patients expect, which changes how many of them call to ask whether anyone has read their message."
      ),
      h2("Start with the office's real rule"),
      p(
        "Ask the front desk and the nurses how messages are handled today. Who reads the portal inbox, how often and by what time? Who returns voicemail, and in what order? Write the answers down before drafting anything. A published window must match what the team can do on its worst day, not its best."
      ),
      ul(
        "Phone messages: read at set times, returned the same business day or the next, as the team can keep.",
        "Portal messages: read on business days at set times, with a reply window stated in business days.",
        "Refill and form requests: whether they follow the same window or a separate one.",
        "After hours, weekends and holidays: when nobody is reading, and what that means for the reply."
      ),
      h3("Choose wording that the team can keep"),
      p(
        "A reply window stated as usually within two business days is easier to keep than within 24 hours. If the office has never measured its replies, count them for two weeks first. A number taken from real days is safer than a hopeful one."
      ),
      h2("What the page says about urgent needs"),
      p(
        "This section matters most. The page must say that messages are not read around the clock and are not for urgent needs. Tell patients to call the office for a same-day need and to call 911 for an emergency. Our guide to [front-door and window sign wording with a 911 notice](/guides/front-door-and-window-sign-wording-for-a-medical-or-counseling-practice-with-phone-hours-website-and-a-911-notice) has wording that matches."
      ),
      p(
        "Give the patient a way to tell which to use without asking them to judge medical urgency. Phrase it as a rule about timing: if you need an answer today, call. If you can wait a few business days, send a message. That removes the need for any clinical language."
      ),
      table(
        ["Need", "Where it goes"],
        ["An emergency", "Call 911."],
        ["Something that needs an answer today", "Call the office at the main number during phone hours."],
        ["A question that can wait a few business days", "Send a portal message."],
        ["A form, a record request or a billing question", "Use the portal or call, and see the window for that request type."]
      ),
      h2("Phone hours and answered hours"),
      p(
        "Patients confuse office hours with phone hours. If the phones are answered for fewer hours than the doors are open, say so on the page. Our guide to [phone answered hours versus office hours](/guides/phone-answered-hours-versus-office-hours-on-a-medical-practice-website-and-google-profile) covers how to keep the page and the Google profile consistent."
      ),
      p(
        "If the office has a voicemail greeting, read it aloud next to the page and make sure the two say the same thing about the window. A greeting that promises a callback within the hour and a page that says two days will each lose the patient's trust."
      ),
      h3("What happens if the window passes"),
      p(
        "Tell patients what to do if they have not heard back. A good rule is to wait until the window has passed, then call the office and mention the date of the message. Do not ask for private details on the page or in the voicemail script. The date and the patient's name are enough for the front desk to find it."
      ),
      h2("Where to place the page and how to keep it honest"),
      p(
        "Link the page from the portal sign-in page, the contact page and the footer. A line under the portal login that says replies usually come within two business days, linked to this page, sets the expectation at the moment of sending. Our guide to [portal login and messaging expectations for a counseling practice](/guides/portal-login-and-messaging-expectations-page-for-a-counseling-practice) shows the same idea for a different kind of practice."
      ),
      p(
        "Review the numbers each quarter. Ask the office manager to sample twenty messages and note the day each was sent and answered. If most were answered inside the window, leave the wording alone. If many were not, either fix the process or change the page to match what is true."
      ),
      ul(
        "Update the page the day the office changes its hours or staffing.",
        "Add a holiday notice before each holiday and remove it after.",
        "Keep one owner and one backup for the page."
      ),
    ],
    faqs: [
      {
        q: "Should a message window be stated as a guarantee?",
        a: "No. State it as the office's usual practice, such as usually within two business days, and tell patients what to do if they have not heard back.",
      },
      {
        q: "What belongs next to the window?",
        a: "A line that messages are not for urgent needs, that patients should call the office for a same-day need and call 911 for an emergency.",
      },
      {
        q: "How do I pick a number of days?",
        a: "Sample twenty real messages over two weeks and use the window the office met on its slower days.",
      },
      {
        q: "Should the page ask what the message is about?",
        a: "No. Ask only for the patient's name and the date the message was sent when they call to follow up.",
      },
      {
        q: "Where should the page be linked?",
        a: "From the portal sign-in page, the contact page and the footer, with a short line at the point where patients send a message.",
      },
    ],
    citations: [LIFELINE_988],
    links: [
      { href: "/guides/portal-login-and-messaging-expectations-page-for-a-counseling-practice", label: "Portal Login And Messaging Expectations", description: "The counseling version." },
      { href: "/guides/phone-answered-hours-versus-office-hours-on-a-medical-practice-website-and-google-profile", label: "Phone Hours Versus Office Hours", description: "Keep them consistent." },
      { href: "/guides/who-answers-which-call-list-for-billing-referrals-records-and-scheduling-on-the-contact-page-of-a-primary-care-practice", label: "Who Answers Which Call", description: "Contact page list." },
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2291
  {
    slug: "which-search-console-verification-method-keeps-access-working-when-a-web-developer-or-staff-member-leaves-a-medical-practice",
    keyword: "checking which verification method keeps Search Console access working when a web developer or staff member leaves a medical practice",
    category: "Checklist",
    title: "Keep Search Console Access When a Developer Leaves",
    metaTitle: "Search Console Verification That Survives a Developer",
    metaDescription:
      "Which Search Console verification methods keep working when a developer or staff member leaves a practice, and how to check yours. Call (561) 291-2681.",
    answer:
      "Search Console access lasts only while its verification token is present and valid. A token tied to a departed developer's file or tag can disappear. Add a second method, ideally a domain-name-provider record owned by the practice, and list at least two verified owners on the property.",
    author: "Gio LaRoche",
    publishDate: "2026-12-01T17:30:00Z",
    dateModified: "2026-12-01",
    readMinutes: 7,
    sections: [
      h2("Why this fails quietly"),
      p(
        "A web developer sets up Search Console in the first week of a project and verifies the practice's site using a method that is fast for them. A year later the developer is gone, the site is rebuilt on a new template and nobody at the practice can open the property. Nobody noticed because nothing broke on the website."
      ),
      p(
        "Google's help page on site ownership says that verification lasts as long as Search Console can confirm the presence and validity of the verification token, and that it checks periodically. If it can no longer confirm, it notifies you. If the issue is not fixed, permissions expire after a grace period, and if all verified owners lose access, all users lose access to the property."
      ),
      h2("The methods and how each one fails"),
      table(
        ["Method", "How it can stop working"],
        ["HTML file upload", "The file is deleted in a site rebuild or a hosting move."],
        ["HTML tag", "A new template or theme leaves out the tag in the home page code."],
        ["Google Analytics tracking code", "The Analytics code is removed or replaced, as Google's page itself warns."],
        ["Google Tag Manager", "The container snippet is removed from the page."],
        ["Domain name provider", "The domain record is deleted, or the domain account changes hands without notice."]
      ),
      p(
        "Google's own page names two of these risks. It says you may want more than one method in case one fails, such as when a template change omits the Analytics tag. It also says the domain name provider method is more complex but is the only way to verify a Domain property, which covers every protocol and subdomain variation."
      ),
      h2("Check your property in ten minutes"),
      ul(
        "Open Search Console with the practice's owner account and choose the property.",
        "Go to Settings, then Users and permissions. Count the verified owners and write down each name.",
        "Open Ownership verification. Read which methods are listed and whether each shows as verified.",
        "Ask who controls the domain name account and whether the practice owner's name is on it.",
        "Check the home page source or ask your web host whether the tag or file still exists."
      ),
      h3("What a good result looks like"),
      p(
        "At least two verified owners, one of them the practice owner on an email address the practice controls. At least two verification methods, one of them something the practice can keep without the developer. A written note of where each lives."
      ),
      h2("What to do if the developer already left"),
      p(
        "If you still have access, add a second verification method now, before anything breaks. If you have lost access, Google's page says that if the only verified owner leaves, you should verify ownership to maintain or regain access. Start a new verification using a method you can control, and then remove the former owner by removing their token, for example by taking out the HTML tag they placed."
      ),
      p(
        "Be careful not to remove a token that belongs to a current owner. Google's page warns that when several people use the same method, you must not overwrite the other owners' tokens. Make a list of every token on the site, and ask before deleting any of them."
      ),
      h3("Adding the domain record method"),
      ul(
        "Sign in to the domain name provider with an account in the practice's name.",
        "In Search Console, add a Domain property and copy the record it asks for.",
        "Add the record at the provider, then press verify. Records can take time to appear.",
        "Leave the record in place. Removing it removes the verification."
      ),
      h2("Make it a handover rule"),
      p(
        "Any time a vendor or staff member who touches the website leaves, run the ten-minute check the same week. Our guide to [removing a former employee's access to Google, website and email accounts](/guides/removing-a-former-employees-access-to-google-website-and-email-accounts-at-a-medical-practice) lists the wider accounts, and this check is the Search Console line on that list."
      ),
      p(
        "Add the owner names and methods to the sheet described in our [vendor contact sheet for the website host, domain, phone carrier and Google profile](/guides/one-page-vendor-contact-sheet-for-a-medical-practice-website-host-domain-phone-carrier-and-google-profile). If you hand someone limited access, choose the level with the help of our guide to [which access level to give a vendor or staff member](/guides/which-access-level-to-give-a-vendor-or-staff-member-on-google-business-profile-search-console-and-google-analytics)."
      ),
      p(
        "Finally, put a reminder on the calendar twice a year to open Ownership verification and read the list. A method that shows verified in June can fail after a redesign in October, and the reminder is the cheapest way to catch it."
      ),
    ],
    faqs: [
      {
        q: "How long does Search Console verification last?",
        a: "Google says it lasts as long as Search Console can confirm the verification token is present and valid, and it checks periodically.",
      },
      {
        q: "Why use more than one verification method?",
        a: "If one method fails, for example because a template change drops a tag, another keeps the access. Google's help page suggests adding more than one.",
      },
      {
        q: "Which method is the most durable?",
        a: "The domain name provider record is the only way to verify a Domain property and does not depend on page code. It still needs the practice to control the domain account.",
      },
      {
        q: "What if the only verified owner is gone?",
        a: "Verify ownership again with a method you control, then remove the former owner's token as Google's page describes.",
      },
      {
        q: "How often should we check?",
        a: "Twice a year, and the same week any vendor or staff member with website access leaves.",
      },
    ],
    citations: [GSC_VERIFY],
    links: [
      { href: "/guides/which-access-level-to-give-a-vendor-or-staff-member-on-google-business-profile-search-console-and-google-analytics", label: "Which Access Level To Give", description: "Owner, full or restricted." },
      { href: "/guides/removing-a-former-employees-access-to-google-website-and-email-accounts-at-a-medical-practice", label: "Removing A Former Employee's Access", description: "The wider list." },
      { href: "/guides/one-page-vendor-contact-sheet-for-a-medical-practice-website-host-domain-phone-carrier-and-google-profile", label: "Vendor Contact Sheet", description: "One page of who holds what." },
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2292
  {
    slug: "returning-client-scheduling-page-for-a-counseling-practice-that-explains-how-to-book-a-follow-up-session-without-sharing-details",
    keyword: "a returning-client scheduling page for a counseling practice that explains how to book a follow-up session without sharing details",
    category: "Playbook",
    title: "Returning-Client Scheduling Page for a Counseling Practice",
    metaTitle: "Returning-Client Scheduling Page, Counseling Practice",
    metaDescription:
      "How a counseling practice explains how a current client books a follow-up session, with private contact choices and no details shared. Call (561) 291-2681.",
    answer:
      "A returning-client scheduling page tells a current client how to book the next session by phone, portal or text, asks for a name and a preferred time and nothing more, and explains how to ask for a private way to be contacted. The page collects no reason for the visit.",
    author: "Gio LaRoche",
    publishDate: "2026-12-01T18:00:00Z",
    dateModified: "2026-12-01",
    readMinutes: 6,
    sections: [
      h2("A different visitor from the new client"),
      p(
        "Most counseling websites are built for a person searching for a new counselor. The returning client has a different need. They already know the clinician, and they want the quickest way to book the next session without explaining themselves again. A page for them should be short, calm and nearly empty of questions."
      ),
      p(
        "Our guide to [returning to counseling after a long break](/guides/returning-client-after-a-long-break-page-for-a-counseling-practice-without-clinical-claims) covers a client coming back after time away. This page is for the client in regular care who needs the next appointment, and it works as the single link a clinician can give out at the end of a session."
      ),
      h2("The booking options in plain order"),
      p(
        "List the ways to book, in the order the practice prefers, with one line for each. Tell the client what each way needs and how soon a reply comes. Do not make the client read a paragraph to find the phone number."
      ),
      ul(
        "Call the office: tap-to-call number, the hours it is answered and a note that a message can be left.",
        "Use the portal: a link to the sign-in page and a line on how to request a time.",
        "Reply to a reminder: only if the practice uses two-way text and says so plainly.",
        "Book at the end of a session: ask the clinician or front desk before leaving."
      ),
      p(
        "If the practice has an online scheduler, link to it and say who it is for. Our guide to [end-of-session rebooking and payment steps](/guides/end-of-session-rebooking-and-payment-steps-page-for-a-counseling-practice-without-amounts) explains what happens at the end of a visit, and this page covers the times when a client books from home."
      ),
      h2("What to ask for and what to leave out"),
      p(
        "The form or message needs three things: the client's name, a phone number or portal contact and a preferred day and time. It does not need a reason. The page should say so in one sentence so clients know they will not be asked to explain."
      ),
      table(
        ["Ask for", "Leave out"],
        ["Name as it appears in the practice's records", "The reason for the session"],
        ["Preferred days and times", "Symptoms, concerns or history"],
        ["The best way to reach the client", "Details about other people in the client's life"],
        ["Which clinician, if the client sees more than one", "Anything the clinician already knows"]
      ),
      h3("A form note that reduces risk"),
      p(
        "Under any online form, add a line that the message is not for urgent needs and not for clinical details. Tell clients to call the office for same-day needs and to call 911 or reach the 988 Suicide and Crisis Lifeline in a crisis. The Lifeline states that it is available 24/7 and that conversations are free and confidential."
      ),
      h2("Private ways to be contacted"),
      p(
        "Some clients cannot take a call at home or do not want a voicemail left. Under the federal privacy rule, a covered health care provider must permit individuals to request, and must accommodate reasonable requests, to receive communications by alternative means or at alternative locations. The rule also says the provider may not require an explanation for the request as a condition of providing confidential communications."
      ),
      p(
        "Your page can carry that idea in plain words, without quoting the rule: you may ask us to contact you in a particular way, such as a different phone number, text only or no voicemail, and you do not need to tell us why. Say how to make the request, and note that the practice may ask for it in writing and may ask how payment will be handled, as the rule allows."
      ),
      ul(
        "State the contact choices you offer: a different number, text only, portal only, no voicemail.",
        "State how to ask: by phone, by portal message or on a form at the front desk.",
        "State that the choice stays on file until the client changes it.",
        "Have the clinician or the practice's privacy officer confirm the wording."
      ),
      h2("Measure and maintain the page"),
      p(
        "Count how many returning clients book through each route for one month. If most call, put the number at the top. If most use the portal, move the sign-in link up. Our guide to [rescheduling an appointment online](/guides/rescheduling-an-appointment-online-page-for-a-primary-care-practice) shows how another kind of practice presents the same choices."
      ),
      p(
        "Review the page each quarter with the front desk. Ask which question returning clients ask most often and add that answer in one line. Keep the page under four hundred words of body text and the buttons large enough to tap with a thumb. A page that stays brief is the one a client finds again next month."
      ),
    ],
    faqs: [
      {
        q: "Should a returning-client page ask why the client wants a session?",
        a: "No. Ask for a name, a way to reach the client and preferred times only, and say on the page that no reason is needed.",
      },
      {
        q: "Can a client ask not to be called at home?",
        a: "Under the federal privacy rule a covered provider must accommodate reasonable requests for communications by alternative means or at alternative locations, and may not require an explanation. Have your privacy officer confirm your wording.",
      },
      {
        q: "May the practice ask for the request in writing?",
        a: "The rule says a covered entity may require a written request. Say how the client can make it, including at the front desk.",
      },
      {
        q: "What crisis lines belong on the page?",
        a: "911 for emergencies and the 988 Suicide and Crisis Lifeline, which says it is available 24/7 and is free and confidential.",
      },
      {
        q: "Where should the page be linked?",
        a: "From the portal sign-in page, the clinician's session summary and the footer, and given as a link by the front desk.",
      },
    ],
    citations: [CFR_164_522, LIFELINE_988],
    links: [
      { href: "/guides/returning-client-after-a-long-break-page-for-a-counseling-practice-without-clinical-claims", label: "Returning After A Long Break", description: "A client coming back." },
      { href: "/guides/end-of-session-rebooking-and-payment-steps-page-for-a-counseling-practice-without-amounts", label: "End-Of-Session Rebooking", description: "At the front desk." },
      { href: "/guides/rescheduling-an-appointment-online-page-for-a-primary-care-practice", label: "Rescheduling Online", description: "Changing a time." },
      LOC,
    ],
  },
];
