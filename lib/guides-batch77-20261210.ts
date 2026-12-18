// -- Guides batch 77 - 2026-12-10 (page factory, PM run) --
// Five guides for a counseling or primary care practice owner, rows 2464, 2465, 2467, 2471 and 2472 (planned
// 2026-12-10). Sources fetched and read on 2026-12-10 (Cornell LII): 45 CFR 164.502 (personal representatives),
// 164.514 (minimum necessary), 164.520 (notice revisions and documentation), 164.524 (access, form of copy and
// third-party direction) and 164.530 (complaints, retaliation, documentation). Plain practical guidance, no legal
// advice, no clinical claims, no outcome promises, no patient details, no prices.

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
const CFR_502 = cfr("164.502", "Uses and disclosures of protected health information: general rules");
const CFR_514 = cfr("164.514", "Other requirements relating to uses and disclosures of protected health information");
const CFR_520 = cfr("164.520", "Notice of privacy practices for protected health information");
const CFR_524 = cfr("164.524", "Access of individuals to protected health information");
const CFR_530 = cfr("164.530", "Administrative requirements");

const LOC = { href: "/locations/medical-seo-west-palm-beach", label: "Medical SEO In West Palm Beach", description: "How we help practices get found." };
const g = (slug: string, label: string, description: string) => ({ href: `/guides/${slug}`, label, description });

export const guidesPartForty40: Guide[] = [
  // ---------------------------------------------------------------- 2464 personal representative form
  {
    slug: "a-one-page-form-for-naming-a-personal-representative-who-may-act-for-an-adult-client-at-a-counseling-practice-without-legal-advice",
    keyword: "a one-page form for naming a personal representative who may act for an adult client at a counseling practice, without legal advice",
    category: "How-to",
    title: "Form for Naming a Personal Representative for an Adult Client",
    metaTitle: "Personal Representative Form for a Counseling Practice",
    metaDescription:
      "A one-page form that records who may act for an adult client, which paper proves it and who reviews it, with no legal advice. Call (561) 291-2681.",
    answer:
      "Under 45 CFR 164.502(g), if applicable law gives a person authority to act for an adult in health care decisions, the practice treats that person as the client for the information relevant to that role. A one-page form that records the name, the document shown and the date lets the front desk apply that consistently.",
    author: "Gio LaRoche",
    publishDate: "2026-12-10T16:00:00Z",
    dateModified: "2026-12-10",
    readMinutes: 7,
    sections: [
      h2("When someone else speaks for an adult client"),
      p(
        "Most adult clients speak for themselves. Now and then a daughter calls to move an appointment, a spouse asks for a copy of a form, or a person arrives with a court paper and says they handle everything. The desk has seconds to decide what to do, and the safest answer is a written process rather than a guess."
      ),
      p(
        "The federal privacy rule has a name for this person: a personal representative. Paragraph (g)(2) of 45 CFR 164.502 says that if, under applicable law, a person has authority to act for an adult in making decisions related to health care, the practice must treat that person as the individual, but only for the protected health information relevant to that role."
      ),
      h2("What the practice does not decide"),
      p(
        "The rule points to applicable law, which means the authority comes from somewhere outside the practice, such as a court order or a document the client signed. The front desk is not a judge of whether a document is valid in every circumstance. Its job is to see the paper, record what it was and send it to the person who reviews it."
      ),
      p(
        "That is also why this page offers no legal advice. If staff are unsure whether a document gives someone authority, the question goes to the practice's own attorney or the person who handles privacy questions, and the desk tells the caller that someone will follow up."
      ),
      h2("The fields on the form"),
      p(
        "Keep the form to one page so it can sit in the same folder as the release forms. Nothing on it needs a diagnosis, a reason for care or a note about why the arrangement exists."
      ),
      ul(
        "The client's name and the name of the person asking to act for them.",
        "How the person is related to the client, in one or two words, such as spouse or court-appointed guardian.",
        "The kind of document shown, for example a court order or a signed designation, and the date on it.",
        "Whether staff were given a copy to keep, and where in the record it was stored.",
        "Which kinds of information the person will handle, such as scheduling and billing, or the whole record.",
        "Who in the practice reviewed it, by job title, and the date the review was finished."
      ),
      h2("A table for the desk to keep beside the phone"),
      table(
        ["Situation at the desk", "What the desk does"],
        ["A caller says they act for an adult client", "Ask for the paper, log the date, and tell the caller the office will confirm after review."],
        ["The client already named the person on a release form", "Check the release on file and follow the privacy lead's instructions for what it allows."],
        ["The paper looks unclear or incomplete", "Do not argue its meaning. Note what was shown and send it to the reviewer."],
        ["The client is present and speaks for themselves", "Ask the client what they want. The client's own choices come first."]
      ),
      h2("Keeping the client in the conversation"),
      p(
        "A personal representative does not mean the client disappears from the conversation. When an adult client is available, staff can ask them directly what they would like shared. Writing that preference on the form, with the date, gives the next person at the desk something concrete to follow."
      ),
      p(
        "A second point is worth writing down in plain words on the form for the reviewer. The same paragraph of the rule lets a practice choose not to treat someone as the personal representative when it has a reasonable belief that the individual has been or may be subjected to domestic violence, abuse or neglect by that person, or that treating them as the representative could endanger the individual."
      ),
      p(
        "That is a judgment for a licensed professional inside the practice, never for the front desk. The form should have a line that says Referred to the clinician or privacy lead, with a date, so the desk has a clear place to hand off."
      ),
      h2("Where the form fits on the website and in intake"),
      p(
        "The blank form does not need its own big page. Put a short line in the new-client paperwork area that says clients may name a person who acts for them and that the office reviews any paper first. Offer the phone number for questions, and use a role name instead of a person's name for the reviewer."
      ),
      p(
        "Do not publish a filled form, an example with real details or any story about a particular family. An example with made-up names, labeled as a sample, is fine for staff training."
      ),
      h3("Review it once a year"),
      p(
        "Once a year, pull three completed forms with the names covered and ask someone who did not process them whether the file shows the document, the date, the scope and the reviewer. A missing field is a training point, not a blame point."
      ),
    ],
    faqs: [
      {
        q: "Who counts as a personal representative for an adult?",
        a: "Under 45 CFR 164.502(g)(2), a person who has authority under applicable law to act for an adult in making health care decisions. The practice relies on the paper that shows the authority.",
      },
      {
        q: "Does the personal representative see the whole record?",
        a: "Only the protected health information relevant to the representation. A person who handles scheduling and billing does not automatically see everything else.",
      },
      {
        q: "Can the front desk decide whether a document is valid?",
        a: "No. The desk records what was shown and sends it to the designated reviewer, who involves the practice's attorney when needed.",
      },
      {
        q: "Can a practice ever decline to treat someone as a representative?",
        a: "The rule allows it in narrow situations involving a reasonable belief of abuse, neglect or endangerment, decided by a professional. The desk should refer, not decide.",
      },
      {
        q: "Is this page legal advice?",
        a: "No. It describes the rule in everyday words so the practice can draft a form. Ask your own counsel about a particular document.",
      },
    ],
    citations: [CFR_502],
    links: [
      g("caregiver-and-family-member-communication-policy-page-for-a-medical-practice", "Caregiver And Family Communication Policy", "What a practice tells families."),
      g("bringing-a-family-member-or-friend-as-an-advocate-to-a-primary-care-visit-page", "Bringing A Family Member As An Advocate", "A related primary care page."),
      g("a-one-page-request-form-for-amending-an-entry-in-a-client-record-at-a-counseling-practice-written-in-plain-words", "A Record Amendment Request Form", "Another one-page client form."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2465 role-based access list
  {
    slug: "a-role-based-list-of-what-each-job-at-a-primary-care-front-desk-may-open-in-the-patient-record-so-access-stays-limited-to-what-the-job-needs",
    keyword: "a role-based list of what each job at a primary care front desk may open in the patient record so access stays limited to what the job needs",
    category: "Checklist",
    title: "Role-Based Record Access List for a Primary Care Front Desk",
    metaTitle: "Role-Based Record Access List for Front Desk Jobs",
    metaDescription:
      "A one-page list of which record areas each front desk job may open, written to meet the minimum necessary rule. Call (561) 291-2681 to talk it through.",
    answer:
      "Under 45 CFR 164.514(d)(2), a practice must identify the people or classes of people in its workforce who need access to patient information, the categories of information each needs, and any conditions, and then make reasonable efforts to limit access to match. A one-page role list is the simplest record of that decision.",
    author: "Liam Costello",
    publishDate: "2026-12-10T16:30:00Z",
    dateModified: "2026-12-18",
    readMinutes: 7,
    sections: [
      h2("Why a list by job beats a list by person"),
      p(
        "A front desk changes more often than a clinical team does. People are hired, move to billing, cover a vacation and leave. If access is set person by person, nobody can say later why a particular login could open a particular screen. This list says what each job may open, and [a record of who approved each person's access](/guides/a-one-page-record-of-who-approved-each-persons-access-to-the-records-system-and-the-date-it-changed-at-a-primary-care-practice) shows who agreed to each person's access and when it changed."
      ),
      p(
        "The minimum necessary standard in 45 CFR 164.514(d) takes a different approach. It asks the practice to identify classes of workforce members who need access to protected health information to carry out their duties, and for each class, the categories of information they need and any conditions on that access."
      ),
      h2("What the rule asks the practice to write down"),
      p(
        "Paragraph (d)(2)(i) has two parts. The first part is the persons or classes of persons who need access. The second part is the categories of information each one needs, along with conditions that are appropriate to that access. Paragraph (d)(2)(ii) then requires reasonable efforts to limit each class to what was identified."
      ),
      p(
        "Notice what the paragraph does not demand: a perfect system. The wording is reasonable efforts, so the list should match what the practice's software can actually do, and the practice can say what it chose and why."
      ),
      h2("A starter list for a primary care front desk"),
      p(
        "The table below is an example of the format, not a ruling on what any particular practice must allow. Your software, your staffing and your own counsel decide the real answers."
      ),
      table(
        ["Job", "Record areas the job may open"],
        ["Receptionist", "Name, phone, appointment times, insurance card images and the check-in form for patients on today's schedule."],
        ["Scheduler", "Appointment history and referral status, but not visit notes or results."],
        ["Billing and coding", "Claims, balances and the diagnosis and procedure codes needed to submit a claim."],
        ["Medical assistant", "The chart sections needed to prepare a visit, for patients scheduled with that care team."],
        ["Practice manager", "Audit reports and user lists, plus any area needed to resolve a complaint or records request."]
      ),
      h2("Conditions are part of the list"),
      p(
        "The rule uses the phrase any conditions appropriate to such access, and a condition can be as plain as a time or a purpose. Write the condition in a sentence beside the role instead of leaving it in someone's head."
      ),
      ul(
        "Open a chart only for a patient who is on the schedule that day or who has called with a request you are handling.",
        "Do not browse the record of a coworker, relative or neighbor; ask the privacy lead to handle any request that involves a person you know.",
        "Print only what the task needs, and shred it at the desk before the end of the shift.",
        "Ask the manager for a temporary change when covering another role, and have it removed the day the cover ends."
      ),
      h2("Joiners, movers and leavers"),
      p(
        "A role list only works if it is applied at three moments. When a person is hired, the manager assigns the role and records the date. When a person changes jobs, the old access is removed the same day the new one starts. When a person leaves, every login goes the same day."
      ),
      p(
        "The last step is easy to miss for accounts outside the record system. Our guide on removing a former employee's access to Google, website and email accounts covers the website side, and the record system belongs on the same checklist."
      ),
      h3("Ask the software what it can do"),
      p(
        "Before writing the list, ask your record vendor which access levels exist and whether they can be set by role. Write down the answer with the date. If the software cannot split a function the way the list wants, record that gap and the workaround the office will use. A role list also assumes one sign-in per person, so any shared front desk name belongs on [the shared sign-in list with a replacement date](/guides/a-one-page-list-of-shared-sign-ins-at-a-primary-care-front-desk-and-the-date-each-one-is-replaced-with-one-sign-in-per-person) until it is retired."
      ),
      h2("What to review each year"),
      p(
        "Once a year, ask the manager to print the user list and mark each line with a role from the table. Any login without a role, and any role with more areas than the table shows, goes on a short fix list with a date and an owner."
      ),
      p(
        "Keep the list and the yearly review in the same folder as the privacy training log. Nothing on the list needs a patient name, so it can be shared with the practice's auditor without exposing anyone. The index described in [a one-page index of office privacy policies](/guides/a-one-page-index-of-office-privacy-policies-with-the-owner-and-next-review-date-at-a-primary-care-practice) is a good place to record where that list lives and when it is next reviewed."
      ),
      h2("What to tell staff when they hit a closed door"),
      p(
        "Sooner or later a person will click a screen and see that it is blocked. Tell staff in advance that a blocked screen is the list working, not a software fault, and that the right move is to ask the manager for the specific task, not to borrow a coworker's login. A blocked screen answers what a person may open in the record, while [a one-page note on what each front desk computer may be used for and what it may not](/guides/a-one-page-note-naming-what-each-front-desk-computer-may-be-used-for-and-what-it-may-not-at-a-primary-care-practice) answers what the computer itself may be used for."
      ),
      p(
        "Give the manager a standing rule for these requests: decide whether the task belongs to the role, grant the narrowest change that finishes it, write the date, and set a reminder to remove it. Over a year, the requests also show which parts of the list were drawn too tightly."
      ),
    ],
    faqs: [
      {
        q: "Does a small practice need a written role list?",
        a: "The rule applies to covered entities of every size. Paragraph (d)(2) asks the practice to identify classes of workforce members and what each needs, so a one-page list is a sensible way to show it did.",
      },
      {
        q: "What does reasonable efforts mean for access limits?",
        a: "The rule does not demand a perfect system. It expects the practice to limit access to the identified categories as far as its tools reasonably allow and to note what it chose.",
      },
      {
        q: "Should the website show the role list?",
        a: "No. It is an internal document. A public page can say that access is limited by job and leave it there.",
      },
      {
        q: "Who should approve the list?",
        a: "The privacy lead or practice manager, with the clinician in charge. Record the approver by job title and the date.",
      },
      {
        q: "How often should the list change?",
        a: "Review it once a year and any time a job is added, merged or removed, or the record software changes how it sets access.",
      },
    ],
    citations: [CFR_514],
    links: [
      g("removing-a-former-employees-access-to-google-website-and-email-accounts-at-a-medical-practice", "Removing A Former Employee's Access", "The website and email side of leaving."),
      g("a-one-page-privacy-training-log-for-new-front-desk-staff-at-a-primary-care-practice", "A Privacy Training Log", "Record who was trained and when."),
      g("which-access-level-to-give-a-vendor-or-staff-member-on-google-business-profile-search-console-and-google-analytics", "Which Access Level To Give", "Roles on Google tools."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2467 NPP version log
  {
    slug: "a-dated-version-log-for-the-notice-of-privacy-practices-so-a-primary-care-practice-can-show-which-version-was-posted-and-when",
    keyword: "a dated version log for the notice of privacy practices so a primary care practice can show which version was posted and when",
    category: "Checklist",
    title: "Dated Version Log for a Notice of Privacy Practices",
    metaTitle: "Notice of Privacy Practices Version Log for a Practice",
    metaDescription:
      "A short dated log showing which notice of privacy practices version was posted and when, with its file location. Call (561) 291-2681.",
    answer:
      "A notice of privacy practices must carry its effective date, must be revised and distributed promptly after a material change, and copies of each notice issued must be kept as documentation. A dated version log, one line per version, lets a practice show which notice was in force on any given day.",
    author: "Gio LaRoche",
    publishDate: "2026-12-10T17:00:00Z",
    dateModified: "2026-12-18",
    readMinutes: 7,
    sections: [
      h2("The question the log answers"),
      p(
        "Sooner or later someone asks a simple question: which privacy notice was posted on this date? A client may ask, an auditor may ask, or a new manager may wonder why the website says something different from the paper copy at the desk."
      ),
      p(
        "Without a log, the answer is a search through old emails. With a log, the answer is one line. The notice rule in 45 CFR 164.520 already contains the pieces that make this easy: an effective date on every notice, a duty to revise after material changes, and a duty to keep copies."
      ),
      h2("What the rule says about dates and changes"),
      p(
        "Paragraph (b)(1)(viii) says the notice must contain the date on which it is first in effect, and that date may not be earlier than the date the notice is printed or otherwise published. Paragraph (b)(3) says the practice must promptly revise and distribute its notice whenever there is a material change to the uses or disclosures, the individual's rights, the practice's legal duties or other privacy practices stated in the notice."
      ),
      p(
        "The same paragraph adds that, except when required by law, a material change may not be put into practice before the effective date of the notice that reflects it. Paragraph (e) then requires the practice to retain copies of the notices it has issued, as documentation under 164.530(j). Someone also has to notice the change in law in the first place, and [a routine for noticing a change in the privacy rules](/guides/a-routine-for-noticing-a-change-in-the-privacy-rules-and-who-updates-the-office-policy-at-a-primary-care-practice) names who watches and who updates."
      ),
      h2("What one line of the log holds"),
      p(
        "A spreadsheet or a plain table in a shared document is enough. Give each version a row, and keep the old rows forever."
      ),
      table(
        ["Column", "What goes in it"],
        ["Version label", "A simple number, such as 3, never a nickname."],
        ["Effective date", "The date printed on the notice itself."],
        ["Date posted on the website", "The day the page started showing it, and the page address."],
        ["Date paper copies replaced", "The day the desk and the waiting room switched."],
        ["What changed", "One plain sentence, with no patient details."],
        ["Approved by", "A job title and a date, not a personal email address."],
        ["File location", "The folder or system that holds the saved copy."]
      ),
      h2("Keeping the copies"),
      p(
        "Save each version as a read-only file named with the effective date, for example notice-2026-12-10.pdf. Do not overwrite the file when the next version arrives, because the point of the log is the trail."
      ),
      p(
        "Section 164.530(j)(2) sets a retention period of six years from the date of creation or the date the document was last in effect, whichever is later. Put that period in the header of the log so the person cleaning out the folder next year does not delete a version too early."
      ),
      h3("Written acknowledgments go in the same folder"),
      p(
        "Paragraph (e) also mentions any written acknowledgments of receipt of the notice, or documentation of good faith efforts to obtain one. Keep a short pointer in the log to where those are filed, but do not copy any client details into it."
      ),
      h2("Using the log when something changes"),
      ol(
        "A staff member proposes a change and describes it in one sentence in the log, marked Draft.",
        "The privacy lead decides whether it is a material change. If it is, the new notice gets a new effective date that is not earlier than the date it is published.",
        "The website page and the paper copies are updated on the same day, and each date is typed into the log.",
        "The old file stays in the folder, and the Draft label becomes the version number."
      ),
      p(
        "Our guide to where the notice of privacy practices is posted on a practice website covers the public side of the same task, and the log is the private record that shows the posting was done on time."
      ),
      p(
        "If the practice has more than one location, add a column for the site and give each site its own row for each version. A notice that is current on the website but still old in a second waiting room is the gap this column catches."
      ),
      p(
        "Staff turnover is the other reason for the log. When the privacy lead changes, the new person can read the log from the first row and see what was issued, when, and why, without relying on anyone's memory. The log works best when everyone knows where it is filed, which [a one-page note on where written security pages are kept and who can open them](/guides/a-one-page-note-on-where-the-written-security-pages-are-kept-and-which-staff-can-open-them-at-a-counseling-practice) writes down."
      ),
      h2("A five-minute check each quarter"),
      p(
        "Once a quarter, open the live notice page and compare the effective date at the top with the newest row in the log. If they differ, find out why before the next patient does. Write the date of the check at the bottom of the log."
      ),
      h2("What the log does not replace"),
      p(
        "The log shows that a notice was issued on a date. It does not decide whether a change is material, and it does not draft the wording of a notice. Those steps belong to the privacy lead and the practice's attorney or association, and the log only records the result."
      ),
      p(
        "Keep one sentence at the top of the log saying who may add a row. A log that anyone can edit stops being evidence, so give edit rights to the privacy lead and one backup, and let everyone else read it. The version log can then be listed as one row in [an index of office privacy policies with the owner and next review date](/guides/a-one-page-index-of-office-privacy-policies-with-the-owner-and-next-review-date-at-a-primary-care-practice)."
      ),
    ],
    faqs: [
      {
        q: "Does the notice have to show an effective date?",
        a: "Yes. 45 CFR 164.520(b)(1)(viii) requires the date the notice is first in effect, and it may not be earlier than the date the notice is printed or published.",
      },
      {
        q: "When must a practice revise the notice?",
        a: "Promptly after a material change to the uses or disclosures, the individual's rights, the practice's legal duties or other privacy practices described in the notice.",
      },
      {
        q: "How long should old versions be kept?",
        a: "Section 164.530(j)(2) sets six years from creation or the date last in effect, whichever is later. When in doubt, keep every version.",
      },
      {
        q: "Should the version log be public?",
        a: "No. The public page shows the current notice and its effective date. The log is an internal record.",
      },
      {
        q: "Who should own the log?",
        a: "The privacy lead or practice manager, named by job title, with a backup for vacations.",
      },
    ],
    citations: [CFR_520, CFR_530],
    links: [
      g("where-the-notice-of-privacy-practices-is-posted-on-a-primary-care-practice-website-so-clients-can-find-it", "Where The Notice Of Privacy Practices Is Posted", "The public side of the notice."),
      g("a-one-page-privacy-training-log-for-new-front-desk-staff-at-a-primary-care-practice", "A Privacy Training Log", "A sibling internal log."),
      g("patient-rights-and-complaint-process-page-for-a-primary-care-practice", "Patient Rights And Complaint Process Page", "Rights and complaints in one place."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2471 electronic copy and named recipient
  {
    slug: "asking-on-a-records-request-form-for-an-electronic-copy-and-for-a-copy-to-be-sent-to-a-person-the-client-names-at-a-counseling-practice",
    keyword: "asking on a records request form for an electronic copy and for a copy to be sent to a person the client names at a counseling practice",
    category: "How-to",
    title: "Electronic Copy and Named Recipient on a Records Request Form",
    metaTitle: "Electronic Copy and Named Recipient Records Form",
    metaDescription:
      "How a counseling practice records format and recipient choices on a records request form, and what the access rule says about each. Call (561) 291-2681.",
    answer:
      "Under 45 CFR 164.524(c), if a client asks for an electronic copy of records kept electronically, the practice provides it in the form requested when readily producible, and if the client directs the copy to another person, the request must be in writing, signed and name the person and where to send it. Two short check boxes on the form capture both choices.",
    author: "Liam Costello",
    publishDate: "2026-12-10T17:30:00Z",
    dateModified: "2026-12-11",
    readMinutes: 7,
    sections: [
      h2("Two choices most request forms leave out"),
      p(
        "Many practices have a records request form that asks for a name, a date of birth and a signature. It rarely asks the two questions clients most often care about: in what form do they want the copy, and does it go to them or to somebody else? When the client collects the copy in person instead, [what the front desk checks at an in-person pickup](/guides/what-the-front-desk-checks-when-a-person-comes-in-person-to-pick-up-a-record-or-letter-at-a-counseling-practice) covers the counter routine."
      ),
      p(
        "Leaving those out means a follow-up call for every request, and a client who wanted a file on a phone ends up with an envelope. The access rule, 45 CFR 164.524, speaks to both choices, so the form can ask once and be done."
      ),
      h2("Choice one: the form and format of the copy"),
      p(
        "Paragraph (c)(2)(i) says the practice must provide access in the form and format the individual requests if it is readily producible that way, and if not, in a readable hard copy form or another form agreed with the individual."
      ),
      p(
        "Paragraph (c)(2)(ii) goes further for electronic records. If the information is kept electronically in one or more designated record sets and the individual asks for an electronic copy, the practice must provide access in the electronic form and format requested if readily producible, or otherwise in a readable electronic form and format agreed with the individual."
      ),
      p(
        "On the form, this becomes a short question with check boxes. Do not promise a specific file type that your record software cannot produce. Offer the ones it can, and add a line for something else that staff will discuss."
      ),
      ul(
        "Paper copy picked up at the office.",
        "Paper copy sent by mail to the address on the form.",
        "Electronic copy in a format the office offers, listed on the form.",
        "Something else, to be talked through with the privacy lead."
      ),
      h2("Choice two: sending the copy to another person"),
      p(
        "Paragraph (c)(3)(ii) covers a client who tells the practice to send the copy directly to someone else. The practice must provide the copy to that designated person, and the client's request must be in writing, signed by the client, and clearly identify the designated person and where to send the copy."
      ),
      p(
        "Those three conditions translate straight into form fields. A line for the recipient's name, a line for the address or electronic destination, and a signature and date line placed directly under the statement that the client wants the copy sent there."
      ),
      table(
        ["What the rule asks for", "Field on the form"],
        ["In writing", "The form itself, on paper or in a secure upload that keeps the signed copy."],
        ["Signed by the client", "A signature and date line under the recipient section."],
        ["Names the designated person", "Recipient name, written by the client."],
        ["Says where to send it", "Address or destination, written by the client."]
      ),
      h2("What the desk checks on arrival"),
      p(
        "When a form arrives, the desk looks at four things before anything else: the received date, the signature, the recipient name and the destination. A missing signature on a third-party request is the most common gap, and it is solved by calling the client, not by guessing."
      ),
      p(
        "Our simple log with the received date for a records request shows how to keep the 30-day clock visible, and the new boxes slot in as two more columns: format chosen, and recipient named."
      ),
      h3("Check the destination before sending"),
      p(
        "Before an electronic file leaves the office, a second person confirms the destination matches what the client wrote. A single typo in an address is the kind of error nobody can take back. If the destination is a person the client names, do not add anything to the message that describes the contents."
      ),
      h2("Fees, scope and wording"),
      p(
        "Paragraph (c)(4) allows a reasonable, cost-based fee limited to labor for copying, supplies for portable media, postage and the preparation of an agreed summary. This page does not discuss amounts. If the practice charges anything, put its policy in a single plain sentence on the form so the client knows before signing."
      ),
      p(
        "Keep the language on the form at a reading level anyone can follow, and offer the front desk phone number for questions. Review the form every year, and again whenever the record software changes what it can export. If the client later withdraws the signed release that named a recipient, [logging a written revocation of a signed release form](/guides/logging-a-clients-written-revocation-of-a-signed-release-form-at-a-counseling-practice) shows how the desk records it."
      ),
      h2("A short script for the desk"),
      p(
        "A client may ask by phone whether a copy can go to a relative or to another provider. The desk can say that the office has a form for that, that it needs the client's signature and the recipient's name and address, and that staff will mail or hand over the form today."
      ),
      p(
        "Staff do not need to explain the rule. A friendly sentence and a form in hand solve most of these calls, and the log entry gets the received date the moment the signed form comes back. Before a copy goes to another office on a signed release, [a checklist for a signed release form](/guides/a-checklist-the-front-desk-uses-to-confirm-a-signed-release-form-has-every-required-part-before-records-go-to-another-office-at-a-counseling-practice) shows what the desk confirms first."
      ),
    ],
    faqs: [
      {
        q: "Must a practice give an electronic copy if the client asks?",
        a: "If the records are kept electronically and the client asks for an electronic copy, 45 CFR 164.524(c)(2)(ii) requires it in the form requested if readily producible, or in another readable electronic form agreed with the client.",
      },
      {
        q: "What does a request to send records to someone else need?",
        a: "Paragraph (c)(3)(ii) says it must be in writing, signed by the individual, and clearly identify the designated person and where to send the copy.",
      },
      {
        q: "Can the front desk just accept a phone request for a third-party copy?",
        a: "Not for the third-party direction. The rule asks for a signed writing, so the desk invites the client to complete the form.",
      },
      {
        q: "Does the form need to list every file type?",
        a: "No. List the formats the practice can actually produce and add an other line for discussion.",
      },
      {
        q: "Is this legal advice?",
        a: "No. It describes the rule in everyday words. Ask your own counsel about a specific request or fee.",
      },
    ],
    citations: [CFR_524],
    links: [
      g("a-simple-log-with-the-received-date-for-a-records-request-so-the-30-day-response-clock-is-visible-at-a-counseling-practice", "A Records Request Log", "Keep the response clock visible."),
      g("medical-records-request-page-for-a-practice-how-patients-ask-for-their-records", "A Medical Records Request Page", "How clients ask for their records."),
      g("a-one-page-request-form-for-amending-an-entry-in-a-client-record-at-a-counseling-practice-written-in-plain-words", "A Record Amendment Request Form", "A sibling one-page form."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2472 privacy complaint log
  {
    slug: "a-one-line-log-for-every-privacy-complaint-a-counseling-practice-receives-with-the-date-and-how-it-was-resolved-and-no-health-details",
    keyword: "a one-line log for every privacy complaint a counseling practice receives with the date and how it was resolved and no health details",
    category: "Checklist",
    title: "One-Line Privacy Complaint Log for a Counseling Practice",
    metaTitle: "Privacy Complaint Log for a Counseling Practice",
    metaDescription:
      "A one-line-per-complaint log with the date and the outcome and no health details, built on what the privacy rule says to document. Call (561) 291-2681.",
    answer:
      "Under 45 CFR 164.530(d), a practice must give individuals a process to make complaints about its privacy policies and compliance, and must document every complaint received and its disposition. A one-line log with the date, the channel and the outcome, and no health details, meets the practical need.",
    author: "Gio LaRoche",
    publishDate: "2026-12-10T18:00:00Z",
    dateModified: "2026-12-10",
    readMinutes: 7,
    sections: [
      h2("Why even a small practice keeps a complaint log"),
      p(
        "A complaint about privacy does not always arrive with the word complaint on it. It may be a client asking why a reminder text named the practice, a parent upset about a waiting-room conversation, or a message through the website contact form."
      ),
      p(
        "Section 164.530(d) of the privacy rule says a practice must provide a process for individuals to make complaints about its privacy policies and procedures or its compliance with them. It also says the practice must document all complaints received, and their disposition, if any."
      ),
      h2("What the rule means by document"),
      p(
        "Paragraph (j) of the same section says that when an action or activity must be documented, the practice maintains a written or electronic record of it, and keeps that documentation for six years from the date of its creation or the date it was last in effect, whichever is later."
      ),
      p(
        "So the log is not optional paperwork and it is not a place to write a story. It is a short record, kept long enough, that shows each complaint was received and each one reached an outcome."
      ),
      h2("The columns, with no health details"),
      p(
        "The safest log has no clinical content at all. It names a category and a result, and the full file, if there is one, lives in the practice's secure system under the privacy lead's control."
      ),
      table(
        ["Column", "What goes in it"],
        ["Log number", "A running number, such as 2026-014."],
        ["Date received", "The day the practice first heard it."],
        ["Channel", "Phone, email, website form, in person or mail."],
        ["Received by", "A job title, not a name."],
        ["Category", "A short label such as notice, access, communication or website."],
        ["Outcome", "One plain sentence, such as policy explained or process changed."],
        ["Date closed", "The day the client was told the outcome."],
        ["Handled by", "The job title of the person who owned it."]
      ),
      h2("Intake: what the desk says and does"),
      p(
        "The person who hears the complaint should not argue it, explain it away or ask why the client did not say so sooner. They thank the client, write down the date and channel and hand it to the privacy lead the same day."
      ),
      ol(
        "Write the log number and the date received before doing anything else.",
        "Tell the client that the privacy lead will follow up and give a realistic day.",
        "Do not copy the client's description into the log; point to the secure file instead.",
        "Pass the complaint to the privacy lead and record the hand-off time."
      ),
      h3("Keep the client's identity out of the public view"),
      p(
        "The log is internal. Do not print it for display, and do not post complaint counts on the website. A public page should explain how to complain, which our guide on a patient rights and complaint process page covers, and nothing more."
      ),
      h2("Retaliation is its own line"),
      p(
        "Paragraph (g) says a practice may not intimidate, threaten, coerce, discriminate against or retaliate against any individual for exercising a right under the privacy rules, including filing a complaint. Add a short sentence to the staff handbook saying a client who complains is treated exactly as before, and add a line in the log for the privacy lead to confirm that nothing changed in how the client was scheduled or served."
      ),
      p(
        "The same section also lists sanctions and mitigation as separate duties, so some complaints will lead to a staff conversation or a process fix. The log does not hold those details. It holds the date, the category and the outcome."
      ),
      h3("Closing the loop with the client"),
      p(
        "A complaint is closed when the client has been told the outcome in plain words, by the channel they used if possible. Write the closing date in the log only after that conversation happens, not when the privacy lead decides internally."
      ),
      p(
        "If the client is not reachable after two tries, note both attempts and the dates in the outcome column and leave the entry open for a short, fixed time before closing it."
      ),
      h2("A monthly look at the log"),
      p(
        "Once a month, the privacy lead reads the log from top to bottom. Two complaints in the same category in a quarter is a prompt to look at the process rather than the people. Note any change in the outcome column so the log shows what the practice learned."
      ),
      p(
        "Keep the log in the same folder as the privacy training log and the notice version log so an auditor finds all three in one place. The same folder can also hold the page showing who held the privacy official and complaint contact roles on each date, set out in [a record naming the privacy official and the complaint contact person](/guides/a-one-page-record-naming-the-privacy-official-and-the-complaint-contact-person-with-dates-and-a-backup-at-a-primary-care-practice). The person who keeps that log usually holds the privacy role, and [a plain-words job description for the privacy official](/guides/a-one-page-plain-words-job-description-for-the-privacy-official-at-a-primary-care-practice) puts the duty in writing. A note on entries that were changed by mistake can live in that folder as well, following [a one-page note on how the office notices and fixes an entry in the record that was changed by mistake](/guides/a-one-page-note-on-how-the-office-notices-and-fixes-an-entry-in-the-record-that-was-changed-by-mistake-at-a-primary-care-practice)."
      ),
      h2("When the complaint is about the website"),
      p(
        "A complaint can also arrive through the contact form on the practice website, a review reply or a social message. Route all of them to the same shared role mailbox so one person sees every channel, and write the channel in the log."
      ),
      p(
        "Do not answer a complaint on a public review site with any detail, even to correct a record. A reply that says the practice takes privacy seriously and invites the client to call the office protects both sides, and the real conversation moves to the phone."
      ),
    ],
    faqs: [
      {
        q: "Must a practice document every privacy complaint?",
        a: "Yes. 45 CFR 164.530(d)(2) says a covered entity must document all complaints received and their disposition, if any.",
      },
      {
        q: "How long should the log be kept?",
        a: "Paragraph (j)(2) sets six years from the date of creation or the date last in effect, whichever is later.",
      },
      {
        q: "Should the log include what the client said?",
        a: "No. Keep it to a category and an outcome. Details, if any, belong in the secure file the privacy lead controls.",
      },
      {
        q: "Can a practice treat a client differently after a complaint?",
        a: "No. Paragraph (g) bars intimidation, threats, coercion, discrimination and retaliation for filing a complaint.",
      },
      {
        q: "Who should own the log?",
        a: "The privacy lead, named by job title, with a backup who has the same access.",
      },
    ],
    citations: [CFR_530],
    links: [
      g("patient-rights-and-complaint-process-page-for-a-primary-care-practice", "Patient Rights And Complaint Process Page", "How clients make a complaint."),
      g("patient-feedback-and-complaint-contact-page-for-a-medical-practice-without-health-details", "Feedback And Complaint Contact Page", "A public page with no health details."),
      g("a-one-page-privacy-training-log-for-new-front-desk-staff-at-a-primary-care-practice", "A Privacy Training Log", "A sibling internal log."),
      LOC,
    ],
  },
];
