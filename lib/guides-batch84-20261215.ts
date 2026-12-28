// -- Guides batch 84 - 2026-12-15 (page factory) --
// Five guides for a primary care or counseling practice owner. Sources fetched and read on 2026-12-15:
// Cornell LII 45 CFR 164.530(a), (d), (g), (i); 164.514(h); 164.520(b)(1)(vi)-(vii);
// Google Business Profile Help, Guidelines for representing your business on Google (answer 3038177).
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
const CFR_530 = cfr("164.530", "Administrative requirements");
const CFR_514 = cfr("164.514", "Other requirements relating to uses and disclosures of protected health information");
const CFR_520 = cfr("164.520", "Notice of privacy practices for protected health information");
const GBP_GUIDELINES = {
  publisher: "Google Business Profile Help",
  label: "Guidelines for representing your business on Google",
  href: "https://support.google.com/business/answer/3038177",
};

const LOC = { href: "/locations/medical-seo-west-palm-beach", label: "Medical SEO In West Palm Beach", description: "How we help practices get found." };
const g = (slug: string, label: string, description: string) => ({ href: `/guides/${slug}`, label, description });

const AUTHOR = "Gio LaRoche" as const;
const PUB = "2026-12-15T16:30:00Z";
const MOD = "2026-12-15";

export const guidesPartForty47: Guide[] = [
  // ---------------------------------------------------------------- 2596 noticing a change in the rules
  {
    slug: "a-routine-for-noticing-a-change-in-the-privacy-rules-and-who-updates-the-office-policy-at-a-primary-care-practice",
    keyword: "routine for noticing a change in the privacy rules at a primary care practice",
    category: "How-to",
    title: "A Routine For Noticing A Change In The Privacy Rules",
    metaTitle: "Noticing A Change In The Privacy Rules",
    metaDescription:
      "A routine for noticing a change in the privacy rules and naming who updates the office policy at a primary care practice. Free guide. Call (561) 291-2681.",
    answer:
      "Section 164.530(i)(2)(i) says a covered practice must change its privacy policies and procedures as necessary to comply with changes in the law, and paragraph (i)(3) says it must promptly document and implement the revised policy. The rule does not say how an office learns of a change, so the practice needs a named person and a standing routine.",
    author: AUTHOR,
    publishDate: PUB,
    dateModified: "2026-12-18",
    readMinutes: 7,
    sections: [
      h2("The duty that depends on someone noticing"),
      p(
        "An office policy can be well written and still go out of date. Nothing in the building announces that a rule has changed. If no one is assigned to watch, the first sign is often a question from an outside party that nobody can answer."
      ),
      p(
        "This guide is for the owner or office manager of a primary care practice who wants a simple, written routine for that watching. It is general office guidance, not legal advice, and the practice's own counsel decides how any change applies to a particular office."
      ),
      h2("What the rule says"),
      p(
        "Section 164.530(i)(2)(i) says a covered entity must change its policies and procedures as necessary and appropriate to comply with changes in the law, including the standards and requirements of the privacy and breach notification subparts. Paragraph (i)(3) adds that whenever a change in law necessitates a change to the policies or procedures, the practice must promptly document and implement the revised policy or procedure."
      ),
      p(
        "The same paragraph says that if the change in law materially affects the content of the notice of privacy practices, the practice must promptly revise the notice. It also states that nothing in the paragraph may be used to excuse a failure to comply with the law. A late update is not a defense."
      ),
      h3("What the rule does not say"),
      p(
        "The text sets no schedule for checking and names no source to watch. Those are the practice's choices, and the routine below is one way to make them."
      ),
      h2("The routine on one page"),
      table(
        ["Part", "What to write"],
        ["Watcher", "The job title of the person who looks for changes, and a named backup."],
        ["Sources", "The places the watcher reads, chosen with the practice's counsel or compliance adviser."],
        ["Check dates", "The calendar dates the watcher looks, picked by the owner."],
        ["Who decides", "The person who judges whether a change affects the office, usually with counsel."],
        ["Who updates", "The person who rewrites the policy, usually the privacy official."],
        ["Where it is recorded", "The folder and the dated version log."]
      ),
      h2("From a noticed change to a revised policy"),
      p(
        "Keep the steps few so the routine survives a busy month. Write them in the order they happen."
      ),
      ol(
        "The watcher records the date and the source of the change in one line.",
        "The decider, with counsel, writes whether the office policy is affected.",
        "If it is, the updater drafts the revised policy and dates it.",
        "The privacy official checks whether the notice of privacy practices also changes.",
        "Affected staff are told, and the training record is updated.",
        "The old version is kept with an end date, and the new one is filed."
      ),
      h2("Link the steps to records the office already keeps"),
      p(
        "A revised notice needs its own dated record. Our guide on [a dated version log for the notice of privacy practices](/guides/a-dated-version-log-for-the-notice-of-privacy-practices-so-a-primary-care-practice-can-show-which-version-was-posted-and-when) describes it. Where the website shows the notice, the guide on [where the notice of privacy practices is posted](/guides/where-the-notice-of-privacy-practices-is-posted-on-a-primary-care-practice-website-so-clients-can-find-it) helps you confirm the new version replaced the old one."
      ),
      p(
        "Staff who must change a routine can be told with the note described in our guide on [a short re-training note](/guides/a-short-re-training-note-after-the-office-changes-a-privacy-routine-with-the-date-and-who-was-told-at-a-primary-care-practice), so the date and the names are on file. Before staff follow a revised page, a change slip as in [a note on how a change to a written security page is approved and dated](/guides/a-one-page-note-on-how-a-change-to-a-written-security-page-is-approved-and-dated-before-staff-follow-it-at-a-counseling-practice) shows who approved it and when."
      ),
      h2("A calendar habit"),
      p(
        "Put the watcher's check dates in the same calendar the office already uses for payroll or licenses. A routine that lives only in a document gets forgotten. One that lives on a calendar shows up on its own."
      ),
      h2("What to do when nothing has changed"),
      p(
        "Most check dates will turn up nothing. Record that anyway, in one line: the date, who looked and that no change affected the office. An empty log looks the same as a skipped check, and the single line is what tells them apart."
      ),
      ul(
        "Write the date and the watcher's initials even when there is nothing to report.",
        "Keep the line in the same version log the updater uses.",
        "Let the owner see the log on the calendar date the owner chose.",
        "Replace the watcher in the log when the person changes."
      ),
      p(
        "When something does turn up, the six steps above take over, and the same log holds the whole story from notice to filed policy."
      ),
    ],
    faqs: [
      {
        q: "Does the rule say how often to check for changes?",
        a: "No. It requires the practice to change its policies as the law changes and to document and implement them promptly. The check dates are your own choice.",
      },
      {
        q: "Who should be the watcher?",
        a: "Often the privacy official, with a named backup. The rule does not assign the role, so write the name on the page.",
      },
      {
        q: "What if the notice of privacy practices has to change?",
        a: "Paragraph (i)(3) says the practice must promptly revise the notice when a change in law materially affects its content, in the manner section 164.520(b)(3) describes.",
      },
      {
        q: "Should old policy versions be thrown away?",
        a: "Keep them with an end date. The dated trail shows which version applied on a given day. Ask counsel how long the rule requires records to be retained.",
      },
      {
        q: "Can an outside adviser do the watching?",
        a: "Many offices rely on counsel or an adviser for it. Write who that is and who inside the office acts on what they report.",
      },
    ],
    citations: [CFR_530],
    links: [
      g("a-dated-version-log-for-the-notice-of-privacy-practices-so-a-primary-care-practice-can-show-which-version-was-posted-and-when", "A Dated Version Log For The Notice", "Which version was posted and when."),
      g("where-the-notice-of-privacy-practices-is-posted-on-a-primary-care-practice-website-so-clients-can-find-it", "Where The Notice Of Privacy Practices Is Posted", "Findable on the practice website."),
      g("a-short-re-training-note-after-the-office-changes-a-privacy-routine-with-the-date-and-who-was-told-at-a-primary-care-practice", "A Short Re-Training Note", "After a routine changes."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2597 practitioner vs practice profile
  {
    slug: "individual-practitioner-profile-versus-the-practice-profile-on-google-for-a-counseling-practice-with-several-clinicians",
    keyword: "individual practitioner profile versus the practice profile on Google for a counseling practice",
    category: "Comparison",
    title: "Practitioner Profile Versus Practice Profile On Google",
    metaTitle: "Practitioner Vs Practice Profile On Google",
    metaDescription:
      "Individual practitioner profile versus the practice profile on Google for a counseling practice with several clinicians. Free guide. Call (561) 291-2681.",
    answer:
      "Google's guidelines let a public-facing practitioner have a dedicated Business Profile, and where several practitioners share a location the organization creates its own profile, separate from theirs. Each practitioner's profile carries only that person's name. A practitioner should not hold multiple profiles to cover specialties, and support staff should not have their own.",
    author: AUTHOR,
    publishDate: PUB,
    dateModified: "2026-12-28",
    readMinutes: 8,
    sections: [
      h2("One office, several clinicians, one question"),
      p(
        "A group counseling practice has a front desk, a shared waiting room and several clinicians who each see clients. The owner then asks whether the practice should have one Google profile, or one for every clinician, or both. The wrong answer produces duplicates, suspensions or a profile that shows the wrong name."
      ),
      p(
        "This guide reads Google's published guidelines and turns them into decisions an owner can make. It describes policy as Google states it, which can change, so always check the current page before you create or edit a profile."
      ),
      h2("What Google's guidelines say"),
      p(
        "The guidelines define an individual practitioner as a public-facing professional, typically with their own customer base, and list doctors, dentists and lawyers among examples. They say a practitioner should create a dedicated Business Profile if the person operates in a public-facing role and can be contacted directly at the verified location during stated hours."
      ),
      p(
        "They also say support staff should not create their own Business Profiles, and a practitioner should not have multiple profiles to cover all of their specializations."
      ),
      h3("Several practitioners at one location"),
      p(
        "For a location with several public-facing practitioners, the guidelines say the organization should create a Business Profile for the location, separate from that of the practitioner. The practitioner's profile title should include only the practitioner's name and should not include the name of the organization."
      ),
      h3("A solo practitioner in a branded organization"),
      p(
        "If a practitioner is the only public-facing practitioner at a location and represents a branded organization, the guidelines say it is best to share one profile with the organization, named in the format brand or company, colon, practitioner name."
      ),
      h2("A decision table for a group practice"),
      table(
        ["Situation", "What the guidelines point to"],
        ["Several clinicians see clients at the address", "One profile for the practice, one profile per clinician who qualifies."],
        ["A clinician has several specialties", "Still one profile for that clinician, never one per specialty."],
        ["Front desk or billing staff", "No profile of their own."],
        ["Only one clinician at the address", "Share one profile with the organization in the brand and name format."],
        ["A clinician who is not reachable at the location", "Does not meet the stated condition for a dedicated profile."]
      ),
      h2("Keeping the profiles consistent"),
      p(
        "Each profile should carry the information that belongs to it. The practice profile holds the practice name, address, hours and main phone. A clinician's profile holds the clinician's name and credentials as they legitimately use them. For credential wording, see our guide on [business name on a Google Business Profile](/guides/business-name-on-a-google-business-profile-for-a-medical-practice-legal-name-credentials-and-keywords)."
      ),
      p(
        "The guidelines also say not to create more than one page for each location of a business, with individual practitioners and departments as the stated exceptions. Mark that exception in your own notes, so a staff member does not read it as permission for extra pages."
      ),
      ul(
        "Do not add the practice name to a clinician's profile title.",
        "Do not add specialty keywords to either title.",
        "Keep the clinician's hours consistent with the hours they actually keep at the address.",
        "Remove or update a clinician's profile when the person leaves the practice."
      ),
      h2("Before you create anything"),
      p(
        "Search Google Maps for each clinician's name and the practice name first. A profile may already exist, created by a directory or by the clinician years ago, and claiming it avoids a duplicate. Our guide on [introducing a new clinician to clients](/guides/introducing-a-new-clinician-to-clients-for-a-counseling-practice) covers what the practice says publicly when a clinician joins."
      ),
      p(
        "Keep one page listing every profile the practice manages, the owner of each login and the date it was last checked."
      ),
      h2("When a clinician joins the practice"),
      p(
        "Before the first client visit, check whether the new clinician already has a profile from an earlier office. Google's help on duplicate profiles says a business that moves should update its existing profile rather than create a new one, so do not open a second listing for a person who already has one. Ask who controls its login."
      ),
      p(
        "Then check the two conditions above: a public-facing role, and being reachable at this location during stated hours. If both are met, set the title to the clinician's name only and use the address and hours that are true for them here. Add the clinician to the practice website the same week."
      ),
      h2("When a clinician leaves the practice"),
      p(
        "A departure is where profiles go wrong. The clinician's profile may still show the old address and phone number, and clients who search the name may arrive at an office the person has left. Add the profile to the practice's departure checklist, next to returning keys and turning off system access."
      ),
      ul(
        "Decide with the clinician who keeps the profile if the person is moving to a new office.",
        "Update or remove the listing to match the new reality.",
        "Change the login on any profile the practice owns.",
        "Write the date and the outcome on the page that lists every profile."
      ),
      p(
        "The practice profile stays as it is, so the practice does not lose its own listing when one clinician moves on."
      ),
    ],
    faqs: [
      {
        q: "Can every clinician at a group practice have a Google profile?",
        a: "The guidelines let a public-facing practitioner reachable at the verified location during stated hours have a dedicated profile. The organization also creates its own separate profile for the location.",
      },
      {
        q: "Should the clinician's profile include the practice name?",
        a: "Not when several practitioners share the location. The guidelines say the practitioner's profile title should include only the practitioner's name.",
      },
      {
        q: "Can one clinician have a profile for each specialty?",
        a: "No. The guidelines say a practitioner should not have multiple profiles to cover all of their specializations.",
      },
      {
        q: "May a receptionist have a profile?",
        a: "No. The guidelines say support staff should not create their own Business Profiles.",
      },
      {
        q: "Where do I check the current wording?",
        a: "On Google's page titled Guidelines for representing your business on Google, linked under Sources below. Policies can change, so read it before each edit.",
      },
      { q: "A new clinician already has a profile at another office. What now?", a: "Find out who holds the login and whether the clinician still sees clients at that other address. If the move is complete, update the existing profile with the new details instead of creating a second one, and confirm the old office no longer appears." },
    ],
    citations: [GBP_GUIDELINES, { publisher: "Google Business Profile Help", label: "Resolve duplicate profiles and ownership issues", href: "https://support.google.com/business/answer/4669139" }],
    links: [
      g("business-name-on-a-google-business-profile-for-a-medical-practice-legal-name-credentials-and-keywords", "Business Name On A Google Business Profile", "Legal name, credentials and keywords."),
      g("introducing-a-new-clinician-to-clients-for-a-counseling-practice", "Introducing A New Clinician To Clients", "What the practice says publicly."),
      g("clinician-matching-page-for-a-group-counseling-practice-how-clients-choose-a-therapist", "Clinician Matching Page For A Group Practice", "How clients choose a therapist."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2598 redirecting phone / URL
  {
    slug: "why-a-redirecting-phone-number-or-landing-page-link-breaks-google-profile-phone-rules-and-what-a-medical-practice-uses-for-call-tracking-instead",
    keyword: "redirecting phone number or landing page link on a Google profile for a medical practice",
    category: "How-to",
    title: "Redirecting Numbers And Links On A Google Profile",
    metaTitle: "Redirecting Phone Numbers On Google Profile",
    metaDescription:
      "Why a redirecting phone number or landing page link breaks Google profile rules, and what a medical practice uses for call tracking instead. Call (561) 291-2681.",
    answer:
      "Google's guidelines say not to provide phone numbers or URLs on a Business Profile that redirect or refer users to landing pages or phone numbers other than those of the actual business. The number must be under the business's direct control. A practice that wants call counts can track calls on its website and leave the profile number alone.",
    author: AUTHOR,
    publishDate: PUB,
    dateModified: MOD,
    readMinutes: 8,
    sections: [
      h2("The setting that looks harmless"),
      p(
        "A marketing vendor offers a tracking number or a short link, and the offer sounds neat: every call counted, every click traced. If that number or link goes onto the Google profile in place of the practice's own, the profile may break a stated rule."
      ),
      p(
        "This guide is for the owner or office manager of a medical practice. It reads Google's published guidelines as written, and policies can change, so check the current page before any edit."
      ),
      h2("What Google's guidelines say"),
      p(
        "Under the heading for website and phone, the guidelines say to provide a phone number that connects to the individual business location, or a website that represents that location. They say to use a local phone number instead of a central call center helpline number whenever possible."
      ),
      p(
        "They then say not to provide phone numbers or URLs that redirect or refer users to landing pages or phone numbers other than those of the actual business, including pages created on social media sites. They add that the phone number must be under the direct control of the business, and that premium phone numbers are not acceptable regardless of the rate charged to the caller."
      ),
      h3("Where additional numbers are allowed"),
      p(
        "The same passage says additional phone numbers can be used on Google Business Profile websites and other local surfaces. That sentence is what makes a separate tracking setup possible, because the tracking happens off the profile."
      ),
      h2("What counts as a redirect"),
      table(
        ["Item", "Read against the guidelines"],
        ["The practice's own main line, answered by the practice", "Fits the stated rule."],
        ["A number the vendor owns that forwards calls to the practice", "Raises the control question, so confirm the practice controls it."],
        ["A shortened link that sends visitors through a tracker to a landing page", "Reads as a redirecting URL."],
        ["A page on a social media site used as the profile website", "Named in the guidelines as not acceptable."],
        ["The practice website's own contact page", "Represents the location."]
      ),
      h2("Count calls without touching the profile"),
      p(
        "The profile keeps the practice's own number and website address. The website, which the practice controls fully, is where call counting belongs. Our guide on [call tracking numbers on a counseling practice website](/guides/call-tracking-numbers-on-a-counseling-practice-website-without-changing-the-google-profile-phone-number) explains that split, and the guide on [reading a monthly call report from a tracking number](/guides/reading-a-monthly-call-report-from-a-tracking-number-for-a-medical-practice-without-recordings-or-caller-names) shows how to read the result without caller names or recordings."
      ),
      p(
        "A practice can also count taps on its phone link inside its own analytics. That count measures taps, not completed calls, so label it that way in any report."
      ),
      h2("A check the owner can run"),
      ol(
        "Open the practice's Google profile and note the phone number and the website link.",
        "Dial the number from a phone outside the office and confirm the practice answers.",
        "Open the website link and confirm it lands on the practice's own page.",
        "Ask the vendor in writing whether it changed either item, and get the answer on file.",
        "Write the date and the result in the page that lists every profile detail."
      ),
      p(
        "Put that written sign-off into practice, using the approach in our guide on [written sign-off before a marketing vendor changes a phone number](/guides/written-sign-off-before-a-marketing-vendor-changes-a-medical-practice-phone-number-hours-or-provider-list). A change nobody approved is the usual way a redirect ends up on a profile."
      ),
      h2("If a redirect is already there"),
      p(
        "Replace the number or link with the practice's own, confirm the profile shows the change and keep the tracking on the website. Do not delete the profile or start a new one, since a duplicate creates its own problems."
      ),
      h2("Why this matters to a practice owner"),
      p(
        "A profile phone number is often the first thing a new client tries. If it reaches a vendor's system, a wrong line or a number the practice cannot control, calls are lost, and the practice may not learn why. The guideline about direct control protects the practice's own access, not only Google's rules."
      ),
      ul(
        "Keep the account that owns the main phone line in the practice's name.",
        "Store the vendor's contract and the date of any change in the practice's own files.",
        "Test the profile number after every vendor visit.",
        "Ask the vendor to say in writing which numbers it manages for the practice."
      ),
      p(
        "These steps are about control. They do not prevent a practice from tracking calls on its own website, which is where tracking belongs."
      ),
    ],
    faqs: [
      {
        q: "Can a Google profile use a call tracking number?",
        a: "The guidelines say not to use phone numbers or URLs that redirect or refer users to numbers or pages other than the actual business's, and that the number must be under the business's direct control. Ask your vendor in writing how its number works before using it.",
      },
      {
        q: "Where can a tracking number go instead?",
        a: "The guidelines say additional phone numbers can be used on Google Business Profile websites and other local surfaces, so the practice's own website is the usual place.",
      },
      {
        q: "Is a social media page acceptable as the profile website?",
        a: "The guidelines name pages created on social media sites among the redirect examples they do not allow.",
      },
      {
        q: "Should a practice use a toll-free number on the profile?",
        a: "The guidelines prefer a local number to a central helpline number whenever possible, and they rule out premium numbers. Our guide on toll-free versus local numbers covers the choice.",
      },
      {
        q: "How do I know what the profile currently shows?",
        a: "Read the live profile as a visitor would, dial the number and open the link, then record the date and the result.",
      },
    ],
    citations: [GBP_GUIDELINES],
    links: [
      g("call-tracking-numbers-on-a-counseling-practice-website-without-changing-the-google-profile-phone-number", "Call Tracking Numbers Without Changing The Profile", "Track on the website, not the profile."),
      g("toll-free-versus-local-phone-number-on-a-medical-practice-website-and-google-profile", "Toll-Free Versus Local Phone Number", "Which one suits the profile."),
      g("written-sign-off-before-a-marketing-vendor-changes-a-medical-practice-phone-number-hours-or-provider-list", "Written Sign-Off Before A Vendor Changes Details", "Phone, hours or provider list."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2599 in-person pickup
  {
    slug: "what-the-front-desk-checks-when-a-person-comes-in-person-to-pick-up-a-record-or-letter-at-a-counseling-practice",
    keyword: "what the front desk checks when a person picks up a record or letter in person at a counseling practice",
    category: "Checklist",
    title: "What The Front Desk Checks At An In-Person Pickup",
    metaTitle: "Front Desk Checks For An In-Person Pickup",
    metaDescription:
      "What the front desk checks when a person comes in person to pick up a record or letter at a counseling practice. Free guide. Call (561) 291-2681.",
    answer:
      "Under 45 CFR 164.514(h)(1), before a permitted disclosure a covered practice verifies the identity of a person requesting protected health information and the person's authority to have it, if either is not known to the practice. It also obtains any documentation the rule makes a condition of the disclosure. A short written counter routine puts that into practice.",
    author: AUTHOR,
    publishDate: PUB,
    dateModified: MOD,
    readMinutes: 7,
    sections: [
      h2("The counter is a different place from the phone"),
      p(
        "Most offices have a routine for callers who ask for something by phone. A person standing at the counter feels more trustworthy because they are visible. That feeling is exactly why a written routine helps. A familiar face, a confident manner or a rushed morning can all push staff into handing over an envelope without a check."
      ),
      p(
        "This guide is for the owner or office manager of a counseling practice. It is general office guidance, not legal advice, and the practice's own counsel decides how the rule applies to a particular office."
      ),
      h2("What the rule says"),
      p(
        "Section 164.514(h)(1) says that prior to any disclosure permitted by the privacy subpart, a covered entity must verify the identity of a person requesting protected health information and the authority of that person to have access to it, if the identity or authority is not known to the entity. It must also obtain any documentation, statements or representations, oral or written, that the rule makes a condition of the disclosure."
      ),
      p(
        "The text excepts disclosures under section 164.510, which covers certain disclosures to people involved in an individual's care. The rule does not list which forms of identification to accept, so the practice decides and writes it down."
      ),
      h3("Identity and authority are two checks"),
      p(
        "Knowing who someone is does not tell you whether they may receive a particular record. A person can prove who they are and still not be the person the record may go to. The routine keeps those two questions apart."
      ),
      h2("The counter routine"),
      ol(
        "Greet the person and ask what they are here to collect, without naming the client.",
        "Ask who the item is for, and have the person say the name rather than the desk reading it aloud.",
        "Confirm identity in the way the office's written routine sets, such as a photo identification the person shows.",
        "Confirm authority: is the person the individual, or someone acting for them with documentation the office can match to the file?",
        "Check that any required documentation is in the file before the item leaves the desk.",
        "Hand over only the item that was requested, in a sealed envelope.",
        "Write the date, the staff initials and the type of check, with no health details."
      ),
      h2("Situations to decide in advance"),
      table(
        ["Situation", "Decide and write down"],
        ["The person is the individual and is known to staff", "Whether a recognized face still gets a quick identity check."],
        ["The person is not the individual", "What documentation the office needs to see on file before anything is released."],
        ["The person is a stranger to the office", "That identity and authority are both checked and recorded."],
        ["The item is a letter, not a record", "Whether the same routine applies, set by the privacy official."],
        ["The person cannot show documentation", "What staff say, and who they ask for help."]
      ),
      h2("Wording for a polite no"),
      p(
        "Staff need a sentence they can say without sounding accusatory. Something like: we check identification for everyone, and I cannot release this until I can match it to our file. Write the sentence on the routine page so the least experienced person at the desk uses the same words."
      ),
      ul(
        "Say the routine applies to everyone, to keep it impersonal.",
        "Offer another way, such as the person returning with documentation.",
        "Do not discuss why an item is being held in front of other visitors.",
        "Pass any doubt to the privacy official before the item goes."
      ),
      h2("Link it to the phone routine"),
      p(
        "The telephone version is in our guide on [verifying who is calling before the front desk shares anything](/guides/verifying-who-is-calling-before-the-front-desk-shares-anything-at-a-counseling-practice). When the person at the counter brings a signed form from someone else, the matching check is in our guide on [confirming a signed release form has every required part](/guides/a-checklist-the-front-desk-uses-to-confirm-a-signed-release-form-has-every-required-part-before-records-go-to-another-office-at-a-counseling-practice)."
      ),
      p(
        "Review the page when the office changes how it hands items over, and on a calendar date each year."
      ),
      h2("What goes in the item and what stays out"),
      p(
        "Check the item itself before the person arrives, not while they wait. Confirm the right file was pulled and that nothing else is in the envelope. A mix-up caught at the counter is awkward, and one caught after it leaves the building belongs in the mitigation log."
      ),
      ul(
        "Seal the envelope and mark it with a job title or the initials of the person who prepared it.",
        "Keep prepared items in a closed place that only authorized staff can reach.",
        "Do not leave items on the counter while the desk is unattended.",
        "Record the handover on the same page the office uses for other outgoing items."
      ),
      p(
        "When something goes to the wrong person, report it to the privacy official the same day, as the office's mitigation routine sets out."
      ),
    ],
    faqs: [
      {
        q: "Does the rule say which identification to accept?",
        a: "No. Section 164.514(h)(1) requires verifying identity and authority if not known, and leaves the method to the practice. Write your method down.",
      },
      {
        q: "Must staff check a client they recognize?",
        a: "The rule's check applies if identity or authority is not known to the practice. Decide in your routine how a familiar client is treated, and ask counsel.",
      },
      {
        q: "Can someone collect an item for another person?",
        a: "Only if the office can confirm the person's authority and any required documentation is on file. Set what that documentation looks like in your written routine.",
      },
      {
        q: "What should be written in the log?",
        a: "The date, the staff initials and the type of check done. Leave out names of clients, health details and the content of the item.",
      },
      {
        q: "What if the person becomes upset?",
        a: "Use the polite no wording, offer another way and bring in the privacy official. Do not release the item to end the conflict.",
      },
    ],
    citations: [CFR_514],
    links: [
      g("verifying-who-is-calling-before-the-front-desk-shares-anything-at-a-counseling-practice", "Verifying Who Is Calling", "What the front desk checks first."),
      g("a-checklist-the-front-desk-uses-to-confirm-a-signed-release-form-has-every-required-part-before-records-go-to-another-office-at-a-counseling-practice", "A Signed Release Form Checklist", "Required parts before records go out."),
      g("a-simple-log-with-the-received-date-for-a-records-request-so-the-30-day-response-clock-is-visible-at-a-counseling-practice", "A Records Request Log", "Received date and response clock."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2600 complaint card
  {
    slug: "a-printed-how-to-complain-card-for-the-waiting-room-of-a-primary-care-practice-that-points-to-the-privacy-contact",
    keyword: "printed how to complain card for the waiting room of a primary care practice",
    category: "How-to",
    title: "A Printed How-To-Complain Card For The Waiting Room",
    metaTitle: "Printed How-To-Complain Card",
    metaDescription:
      "A printed how-to-complain card for the waiting room of a primary care practice that points to the privacy contact. Free guide. Call (561) 291-2681.",
    answer:
      "Section 164.530(d)(1) requires a covered practice to provide a process for privacy complaints, and (a)(1)(ii) requires a designated contact person or office to receive them. A small printed card in the waiting room names that contact, says how to reach them and states that no one is penalized for complaining. The card format is the practice's choice.",
    author: AUTHOR,
    publishDate: PUB,
    dateModified: MOD,
    readMinutes: 7,
    sections: [
      h2("A process people can find"),
      p(
        "Most practices have a complaint process on paper, in a binder, and the website may describe it. The waiting room is where a person is standing when a worry occurs to them. If the only way to learn how to complain is to ask the desk, many people will simply not ask."
      ),
      p(
        "A printed card fixes the last step. This guide is for the owner or office manager of a primary care practice. It is general office guidance, not legal advice, and the practice's own counsel decides how the rule applies to a particular office. Our guide on [the patient rights and complaint process page](/guides/patient-rights-and-complaint-process-page-for-a-primary-care-practice) covers the web page version."
      ),
      h2("What the rules say"),
      p(
        "Section 164.530(d)(1) says a covered entity must provide a process for individuals to make complaints about its privacy policies and procedures or its compliance with them. Paragraph (d)(2) says it must document all complaints received and their disposition, if any. Paragraph (a)(1)(ii) says it must designate a contact person or office responsible for receiving complaints."
      ),
      p(
        "Section 164.520(b)(1)(vi) says the notice of privacy practices must state that individuals may complain to the practice and to the Secretary of Health and Human Services, include a brief description of how to file a complaint with the practice and state that the individual will not be retaliated against for filing one. Section 164.530(g) bars intimidation, threats, coercion, discrimination or other retaliation against anyone who files."
      ),
      p(
        "None of that text mandates a printed card. The card is a convenient, visible way for the practice to carry out what the notice already promises."
      ),
      h2("What goes on the card"),
      table(
        ["Line", "What to print"],
        ["Heading", "How to share a concern about your privacy."],
        ["Who to contact", "The job title or office that receives complaints, matching the notice of privacy practices."],
        ["How to reach them", "The office phone number and a mailbox address that staff read."],
        ["How it works", "One plain sentence on what happens after someone contacts the office."],
        ["Reassurance", "A sentence saying the person will not be retaliated against for filing."],
        ["Other route", "A line saying a person may also complain to the Secretary, as the notice states."],
        ["Edition date", "The month and year the card was last checked."]
      ),
      h2("Keep it short and kind"),
      p(
        "A card is read in a few seconds, standing or seated. Use big type, plain words and no legal terms. Keep any client detail out, including examples, since a card describes a process rather than a case."
      ),
      ul(
        "Name a job title, not only a person, so the card survives staff changes.",
        "Match the contact and the phone number to the notice exactly.",
        "Do not ask the person to describe their concern on the card itself.",
        "Do not promise an outcome or a response time the office has not set in writing."
      ),
      h3("Where to place it"),
      p(
        "Put it where a person can take one without asking: a rack by the check-in counter or beside the notice of privacy practices. Keep a small supply, and check the rack on the same day the closing walk-through happens."
      ),
      h2("What happens when someone uses it"),
      p(
        "A complaint that reaches the contact is logged, as paragraph (d)(2) requires. Our guide on [a one-line log for every privacy complaint](/guides/a-one-line-log-for-every-privacy-complaint-a-counseling-practice-receives-with-the-date-and-how-it-was-resolved-and-no-health-details) describes that record. The person named on the card should be the one in the record described in our guide on [naming the privacy official and the complaint contact person](/guides/a-one-page-record-naming-the-privacy-official-and-the-complaint-contact-person-with-dates-and-a-backup-at-a-primary-care-practice)."
      ),
      p(
        "When that record changes, reprint the card. An out-of-date card is worse than none."
      ),
      h2("Making sure staff know the card exists"),
      p(
        "A card nobody mentions gets ignored. Show it at the next staff meeting and tell the team what to say if a person picks one up and asks a question: that the privacy contact will help, and how to reach them. Staff should never discourage the person or ask what the concern is."
      ),
      ul(
        "Give the front desk one sentence to say when someone asks about the card.",
        "Tell staff to pass the person to the named contact, not to handle it themselves.",
        "Remind staff that retaliation of any kind is barred by the rule.",
        "Check the rack and the card text together on the same calendar date."
      ),
      p(
        "The card then matches what staff say, what the notice says and what the log records."
      ),
    ],
    faqs: [
      {
        q: "Is a printed complaint card required?",
        a: "No rule requires a card. Section 164.530(d)(1) requires a process, and the notice must describe how to complain. A card is one visible way to deliver that.",
      },
      {
        q: "Who should be named on the card?",
        a: "The contact person or office designated under paragraph (a)(1)(ii), shown by job title, matching the notice of privacy practices.",
      },
      {
        q: "Does the card need a retaliation sentence?",
        a: "The notice must say a person will not be retaliated against, and section 164.530(g) bars retaliation. Repeating it on the card is a practice choice that supports the notice.",
      },
      {
        q: "Should the card mention the federal government?",
        a: "The notice must state that individuals may also complain to the Secretary. A matching line on the card keeps the two consistent.",
      },
      {
        q: "How often should the card be reviewed?",
        a: "Whenever the contact, the phone number or the notice changes, and on a calendar date the owner picks. Put the edition date on the card.",
      },
    ],
    citations: [CFR_530, CFR_520],
    links: [
      g("patient-rights-and-complaint-process-page-for-a-primary-care-practice", "Patient Rights And Complaint Process Page", "The web version of the card."),
      g("a-one-line-log-for-every-privacy-complaint-a-counseling-practice-receives-with-the-date-and-how-it-was-resolved-and-no-health-details", "One-Line Complaint Log", "Date and resolution, no health details."),
      g("patient-feedback-and-complaint-contact-page-for-a-medical-practice-without-health-details", "Feedback And Complaint Contact Page", "A page with no health details."),
      LOC,
    ],
  },
];
