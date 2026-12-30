// -- Guides batch 93 - 2026-12-22 (page factory) --
// Guides for a primary care or counseling practice owner. Sources fetched and read on 2026-12-22:
// Google Business Profile Help (owners and managers, ownership requests, third-party policies, guidelines,
// editing a profile, special hours), Google Search Central (do you need an SEO, site moves),
// Search Console Help, Google Analytics Help (key events), Google Ads Help (phone call conversions).

import type { Guide, GuideSection } from "@/lib/guides";

const h2 = (text: string): GuideSection => ({ type: "h2", text });
const h3 = (text: string): GuideSection => ({ type: "h3", text });
const p = (text: string): GuideSection => ({ type: "p", text });
const ul = (...items: string[]): GuideSection => ({ type: "ul", items });
const ol = (...items: string[]): GuideSection => ({ type: "ol", items });
const table = (headers: [string, string], ...rows: [string, string][]): GuideSection => ({ type: "table", headers, rows });

const g = (slug: string, label: string, description: string) => ({ href: `/guides/${slug}`, label, description });
const AGENCY = { href: "/medical-marketing-agency-florida", label: "Medical Marketing Agency In Florida", description: "The whole service for a Florida practice." };

const AUTHOR = "Gio LaRoche" as const;
const PUB = "2026-12-22T15:00:00Z";
const MOD = "2026-12-22";

const gbp = (id: string, label: string) => ({ publisher: "Google Business Profile Help", label, href: `https://support.google.com/business/answer/${id}` });
const OWNERS = gbp("3403100", "Manage your Business Profile owners and managers");
const REQUEST = gbp("4566671", "Request ownership of a Business Profile");
const THIRD = gbp("7353941", "Business Profile third-party policies");
const GUIDELINES = gbp("3038177", "Guidelines for representing your business on Google");
const EDIT = gbp("3039617", "Edit your Business Profile");
const SPECIAL = gbp("6303076", "How to set special hours");
const HIRE = { publisher: "Google Search Central", label: "Do you need an SEO?", href: "https://developers.google.com/search/docs/fundamentals/do-i-need-seo" };
const MOVE = { publisher: "Google Search Central", label: "Site moves and migrations", href: "https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes" };
const PERF = { publisher: "Search Console Help", label: "Performance report: overview", href: "https://support.google.com/webmasters/answer/7576553" };
const SCUSERS = { publisher: "Search Console Help", label: "Managing owners, users and permissions", href: "https://support.google.com/webmasters/answer/7687615" };
const KEYEV = { publisher: "Google Analytics Help", label: "About key events", href: "https://support.google.com/analytics/answer/9267568" };
const CALLS = { publisher: "Google Ads Help", label: "About phone call conversion tracking", href: "https://support.google.com/google-ads/answer/6100664" };

const S_STOP = "marketing-agency-stopped-answering-practice-owner-steps";
const S_LEADS = "check-marketing-agency-lead-numbers-are-real";
const S_HOURS = "website-hours-differ-from-google-profile-hours";
const S_REBUILD = "rebuild-or-fix-a-medical-practice-website";
const S_SECOND = "second-office-one-google-profile-or-two";
const S_SEND = "what-to-send-a-marketing-agency-before-the-first-call";

export const guidesPartForty56: Guide[] = [
  {
    slug: S_STOP,
    keyword: "when a marketing agency stops answering a medical practice owner what to do",
    category: "How-to",
    title: "Your Marketing Agency Stopped Answering: What A Practice Owner Does",
    metaTitle: "Marketing Agency Stopped Answering? Do This First",
    metaDescription: "Your practice's agency went quiet. Check what you still control, ask in writing, take back your Google profile and protect calls. (561) 291-2681",
    answer: "Do not cancel anything in anger. First list which accounts you can sign into yourself, then send one written request with a date. If there is no reply, add yourself back through each platform's own recovery or ownership process, starting with the domain and the Google Business Profile, and record every step.",
    author: AUTHOR, publishDate: PUB, dateModified: "2026-12-30", readMinutes: 6,
    sections: [
      h2("Find out what you still hold"),
      p("Silence feels like a single problem but it is several. Some accounts may sit under your own email, others under the agency's. Spend twenty minutes signing in to each one and write down the result before you send a single angry message."),
      table(["Account", "Why it matters"],
        ["Domain registrar", "Whoever controls the domain controls the website address and usually the email"],
        ["Website login and hosting", "Needed to change a phone number or take down an old offer"],
        ["Google Business Profile", "Where many patients see your hours and tap to call"],
        ["Analytics and Search Console", "Your history of visits and searches"],
        ["Google Ads or Meta account", "Money can keep being spent with nobody watching"],
        ["Call tracking numbers", "A number on your website may forward through the agency"]),
      h3("Check the phones today"),
      p("Call the number shown on your website and on your profile from an outside phone. If either is a tracking number owned by the agency and the bill goes unpaid, it could stop forwarding. Note which numbers are yours and put your own number back where you have access."),
      h2("Send one clear written request"),
      p("Email the person you dealt with and anyone else named on your agreement. Keep it factual and short, and set a date a week or so out. Ask for these things:"),
      ul("Owner access for your own Google account on the Business Profile.", "Logins or an invitation for the website, the domain, analytics and ads.", "Confirmation of any running ad spend and how to pause it.", "A list of tracking phone numbers and where they forward."),
      h2("Take back the Google Business Profile"),
      p("If you are already an owner, open the people and access settings and check who else is listed. Google describes owners as able to add and remove users, and managers as not able to. If you only have manager access, you cannot remove the agency yourself, so ask for ownership."),
      p("Google's third-party policy says a business must keep ownership or co-ownership of its profile at all times. It also says that within seven business days of your notice, the outside company has to give you the ability to remove its access and regain exclusive control. Quote that in your written request."),
      p("If nobody responds and you have no access at all, Google has a request process: find the business at business.google.com/add, choose it, and select the request access option. The current owner is emailed and has three days to answer. If there is no answer, you may be offered the option to claim the profile, though Google says that is not always available."),
      h3("Keep a record"),
      p("Save every email, take dated screenshots of each settings page and note the time of each call. If you later report a policy problem to Google or speak with an attorney about the contract, this log is what you will need."),
      h2("Stop the spending you can stop"),
      p("In your own ad account you can pause campaigns. If the ads run in an account the agency owns but your card pays, speak to your card issuer about the charge and ask the agency in writing to pause. Read your agreement for the notice period before you stop a retainer. Our guide on [who owns the Google Ads account when an agency runs it](/guides/who-owns-the-google-ads-account-when-an-agency-runs-it) lists what to ask for in writing."),
      h2("Only then decide what comes next"),
      p("Once access is yours, the practice is safe and you can choose slowly. Our guide on [handing over accounts when a vendor relationship ends](/guides/handing-over-website-google-and-ads-accounts-when-a-marketing-vendor-relationship-ends) covers a planned exit, which is the calmer version of this one."),
    ],
    faqs: [
      { q: "How long should I wait before acting?", a: "Set a date in your written request, about a week. Act sooner on anything that is losing calls or spending money right now, such as a dead phone number or an ad that is still running." },
      { q: "Can the agency keep my Google Business Profile?", a: "Google's third-party policy says the business must keep ownership or co-ownership at all times, and that the outside company must let you regain control within seven business days of notice." },
      { q: "What if the agency registered our domain?", a: "Ask for a transfer in writing and contact the registrar. Each registrar has its own rules about who can move a name, so gather proof that the business paid for it and uses it." },
      { q: "Should I build a second Google profile for the practice?", a: "No. Google asks for one profile per business location. A duplicate splits reviews and can cause problems with how your information appears. Request access to the existing one." },
      { q: "Do I need to tell patients?", a: "Usually not. Patients care that the phone works, the hours are right and the website loads. Fix those first." },
    ],
    citations: [THIRD, OWNERS, REQUEST],
    links: [
      g("handing-over-website-google-and-ads-accounts-when-a-marketing-vendor-relationship-ends", "Handing Over Accounts When A Vendor Ends", "The planned version of this."),
      g("which-access-level-to-give-a-vendor-or-staff-member-on-google-business-profile-search-console-and-google-analytics", "Which Access Level To Give A Vendor", "So it does not happen again."),
      AGENCY,
    ],
  },
  {
    slug: S_LEADS,
    keyword: "how to check a marketing agency's lead numbers are real for a primary care practice",
    category: "Checklist",
    title: "Are The Agency's Lead Numbers Real? A Primary Care Check",
    metaTitle: "Are Your Agency's Lead Numbers Real? How To Check",
    metaDescription: "Test an agency's lead count against your own front desk: what counts as a lead, call length settings, spam, duplicates and owner access. (561) 291-2681",
    answer: "Ask what exactly counts as a lead, then check one month against your own records. Get owner or viewer access to the tracking accounts, remove spam, repeat callers, existing patients and test entries, and compare what remains with the new patient inquiries your front desk actually logged that month.",
    author: AUTHOR, publishDate: PUB, dateModified: MOD, readMinutes: 6,
    sections: [
      h2("Start with the definition"),
      p("A lead count means nothing until you know what was counted. One report counts every tap on a phone number. Another counts only calls that lasted a minute. A third adds newsletter signups. Ask for the definition in one paragraph, in writing, before you argue about any number."),
      table(["What gets counted", "What to ask"],
        ["Clicks on the phone number", "Did a call actually connect, or was it only a tap?"],
        ["Calls from ads", "What minimum length makes a call count?"],
        ["Form submissions", "Are test entries and spam removed?"],
        ["Analytics key events", "Which events were marked as important, and by whom?"]),
      h2("Know the settings that move the number"),
      p("Google Ads counts a call from an ad as a conversion only when it lasts at least the minimum length set in the account. Google says the default is sixty seconds and that it can be changed. A shorter threshold raises the count without one extra patient, so ask when it was last edited."),
      p("In Google Analytics, any event can be marked as a key event. That is useful, and it also means a page view or a button hover can be promoted to look like a result. Ask for the list of key events and read their names."),
      h3("Get your own window into the data"),
      p("Ask for viewer access to Analytics, access to Search Console and read access to the ad account. A screenshot in a slide deck can be trimmed to a flattering date range. Your own login cannot."),
      h2("Test one month against the front desk"),
      p("Pick the last full month. Have the front desk list new patient calls and requests from its own log, using dates and times only. Then line them up with the agency's list."),
      ol("Remove spam, sales calls and wrong numbers.", "Remove your own staff testing the form or phone.", "Combine repeat contacts from the same person into one.", "Separate existing patients calling about appointments or bills.", "Count what is left and compare it with the reported figure."),
      p("Keep patient names and reasons for visit out of anything you send back. A date, a time and the source are enough to match a call, and the agency does not need more."),
      h2("Read the gap calmly"),
      p("Some difference is normal. Calls arrive from a saved contact, a referral or a sign and never touch the tracked path, and some people call twice. What should not happen is a report many times larger than anything your desk can find, or a number that cannot be traced to any call, form or date."),
      p("Cross check search claims too. The Search Console Performance report shows clicks and impressions for your own site straight from Google. If the agency reports a large rise in visits and Search Console clicks are flat, ask where the visits came from."),
      h3("Questions to send"),
      ul("Which events and calls make up this total?", "What was the call length threshold this month and last month?", "How many entries were removed as spam or duplicates?", "Can we see the raw list with dates and sources?"),
      p("A sound partner answers these without fuss. For a simple way to keep your side of the record, use the [monthly lead count sheet for a primary care practice](/guides/monthly-lead-count-sheet-for-a-primary-care-practice)."),
    ],
    faqs: [
      { q: "Is a phone tap a lead?", a: "Not by itself. A tap shows someone meant to call, but it does not show the call connected or who it was. Report taps separately from answered calls." },
      { q: "Should the agency's number match ours exactly?", a: "Rarely. Some calls arrive through untracked paths. Look for a gap you can explain, and investigate one that is large or that changes suddenly." },
      { q: "What if the agency will not give us access?", a: "Ask why, in writing. These accounts describe your own business. A refusal is worth weighing when the agreement comes up for renewal." },
      { q: "Can we match calls without sharing patient information?", a: "Yes. Dates, times and the general source are usually enough. Keep names, symptoms and visit reasons out of the comparison." },
      { q: "How often should we check?", a: "One careful check each quarter catches most problems, plus another whenever the number jumps or falls for no clear reason." },
    ],
    citations: [CALLS, KEYEV, PERF],
    links: [
      g("monthly-lead-count-sheet-for-a-primary-care-practice", "Monthly Lead Count Sheet", "Your side of the record."),
      g("reading-a-monthly-call-report-from-a-tracking-number-for-a-medical-practice-without-recordings-or-caller-names", "Reading A Monthly Call Report", "Without recordings or names."),
      AGENCY,
    ],
  },
  {
    slug: S_HOURS,
    keyword: "website hours differ from google business profile hours how to find and fix",
    category: "How-to",
    title: "Website Hours And Google Hours Do Not Match: Find And Fix It",
    metaTitle: "Website Hours Differ From Google Hours? Fix It",
    metaDescription: "Find every place your practice hours appear, pick one true version, fix the Google profile and website, and stop the mismatch returning. (561) 291-2681",
    answer: "Write down the hours your front desk actually works, day by day, and treat that sheet as the truth. Then correct your Google Business Profile, every website page and footer, the phone greeting and your directory listings to match it, set special hours for holidays, and check again a week later.",
    author: AUTHOR, publishDate: PUB, dateModified: MOD, readMinutes: 6,
    sections: [
      h2("Agree on the truth first"),
      p("Before editing anything, ask the person who unlocks the door. Write each day with an opening time, a closing time and any midday break. Note whether the desk answers the phone when the door is open. Every later fix copies this one sheet."),
      p("Google asks businesses to provide their regular customer-facing hours of operation. That means the hours a patient can reach you, not the hours staff are in the building doing paperwork."),
      h2("Find every place the hours appear"),
      table(["Where to look", "What tends to be stale"],
        ["Google Business Profile", "Holiday hours never removed, or a change Google or a user suggested"],
        ["Website header and footer", "Old hours typed once and forgotten"],
        ["Contact and location pages", "A different version from the footer"],
        ["Structured data in the page code", "Hours set by a theme or plugin that nobody sees"],
        ["Voicemail and phone menu", "Last year's schedule"],
        ["Health directories and social pages", "Copies made when the practice opened"]),
      h3("Search like a patient"),
      p("Search the practice name in a private browser window on a phone. Read what Google shows, then tap through to the website and compare. Do the same for each location you have. Screenshots with the date make the next check quick."),
      h2("Fix the Google profile"),
      p("Sign in with the account linked to the profile, open it on Google Search or Maps, choose to edit the profile and save the correct hours. For a holiday or an unusual day, use special hours so your regular hours stay untouched. Google says special hours can cover a temporary change or closure of up to six days in a row."),
      p("Look for changes you did not make. Google may collect details about your business and use them to update the profile. Open the profile's edit screen now and then and confirm what is shown."),
      h2("Fix the website"),
      ol("Edit the hours in one shared place if your site has one, so header, footer and contact page read from it.", "Search the site for the old opening and closing times and replace each one.", "Ask whoever maintains the site to check hours in the structured data.", "Load the pages on a phone and confirm the change is visible."),
      h2("Stop it happening again"),
      p("Name one person who owns hours. When a provider changes a day or the office adds an evening, that person updates the sheet first and then each place on the list. A short check before each holiday season catches most of the rest."),
      p("If phone hours differ from door hours on purpose, say so plainly on the website. Our guide on [phone-answered hours versus office hours](/guides/phone-answered-hours-versus-office-hours-on-a-medical-practice-website-and-google-profile) has wording for that case, and [split hours and lunch closures](/guides/split-hours-and-lunch-closures-on-google-business-profile-for-a-primary-care-practice) covers a midday break."),
      p("If providers keep very different schedules, avoid squeezing them into the practice hours. Google notes that some businesses with varied hours should not provide hours at all. A practice with one reception desk normally has a clear set, so use that and list provider days on their own pages."),
    ],
    faqs: [
      { q: "Which one should be correct first, the website or Google?", a: "Neither. Confirm the real hours with the front desk, then change both on the same day so patients never see a mix." },
      { q: "Why did Google change our hours?", a: "Profiles can receive updates from users and from information Google collects. Review the profile regularly and correct anything that does not match your sheet." },
      { q: "Do holiday hours need a separate step?", a: "Yes. Use special hours on the profile for holidays and unusual days, and add a short notice on the website. Remove the website notice afterwards." },
      { q: "Do different hours hurt ranking?", a: "Google does not publish a penalty for this. The clear cost is a patient who arrives or calls when you are closed, so fix it for that reason." },
      { q: "How often should we check?", a: "Monthly is enough for most practices, plus before holidays and after any schedule change." },
    ],
    citations: [GUIDELINES, EDIT, SPECIAL],
    links: [
      g("evening-and-weekend-hours-for-a-primary-care-practice-publishing-extended-hours-and-keeping-google-accurate", "Publishing Extended Hours", "Evenings and weekends."),
      g("by-appointment-only-hours-wording-for-a-counseling-practice-website-and-google-profile", "By Appointment Only Wording", "For counseling practices."),
      AGENCY,
    ],
  },
  {
    slug: S_REBUILD,
    keyword: "should a medical practice rebuild its website or fix the one it has",
    category: "Comparison",
    title: "Rebuild The Practice Website Or Fix The One You Have?",
    metaTitle: "Rebuild Or Fix Your Medical Practice Website?",
    metaDescription: "How a practice owner decides between repairing a website and rebuilding it: the signs for each, the risks to search traffic and what to ask. (561) 291-2681",
    answer: "Fix the site if you can edit it, it works on a phone, and the problems are content, speed or a few broken parts. Rebuild if you cannot change basic facts, the structure hides your services, or every repair breaks something else. A rebuild that changes page addresses needs a redirect plan first.",
    author: AUTHOR, publishDate: PUB, dateModified: MOD, readMinutes: 6,
    sections: [
      h2("Start with what is broken, not how it looks"),
      p("A dated design is a weak reason on its own. Patients mostly want to know that you take them, where you are and how to reach you. List the actual failures first, in plain words, and test each one on a phone."),
      table(["Problem you can see", "Usual answer"],
        ["Wrong hours, old staff, missing services", "Fix: this is content"],
        ["Phone number cannot be tapped", "Fix: a small code change"],
        ["Form does not arrive", "Fix first, today"],
        ["Slow pages", "Often fix: large images and extra plugins are common causes"],
        ["Nobody can log in or edit", "Lean to rebuild"],
        ["One long page holds every service", "Restructure, which may mean rebuild"],
        ["Each update breaks another part", "Lean to rebuild"]),
      h2("When repairing is the better choice"),
      p("Repair when the foundation is sound. You keep the same page addresses, so search engines and saved links keep working, and you can see results page by page. It also lets you learn what patients do before you spend on a new design."),
      h3("A short repair list to try first"),
      ul("Make the phone number and the request button visible on the first phone screen.", "Give each main service its own page.", "Remove plugins and pop-ups nobody uses.", "Test the form and confirm who receives it."),
      h2("When rebuilding is the better choice"),
      p("Rebuild when the platform itself is the obstacle: no access, no updates, security warnings, or a builder that cannot produce separate service pages. Also consider it after a merger or a new specialty, when the old structure describes a practice that no longer exists."),
      h2("The risk that owners underestimate"),
      p("Changing page addresses without redirects can lose traffic you already have. Google's guidance for site moves is to map each old address to its new one and use permanent redirects such as 301 or 308. It advises against chains of redirects and suggests keeping them for at least a year."),
      p("Google also says to change one thing at a time where you can, and to expect some ranking movement while pages are recrawled. Avoid launching a new domain, a new platform and a new design on the same day if you have a choice."),
      h3("Ask before you sign for a rebuild"),
      ol("Which pages bring visits now, and what happens to each one?", "Who owns the domain, the content and the login afterwards?", "How will calls and forms be counted before and after?", "What can my staff edit without calling you?"),
      p("Put the answers in the agreement. The guide on [questions to ask a web designer before redesigning](/guides/questions-to-ask-a-web-designer-before-redesigning-a-medical-practice-website-so-rankings-are-not-lost) goes further, and the [website launch checklist](/guides/medical-website-launch-seo-checklist) covers launch day."),
      h2("Measure before you decide"),
      p("Look at a few months of Search Console data and your call log. If pages already bring patients, protect them. If the site brings almost nothing and cannot be edited, you have less to lose from starting again."),
    ],
    faqs: [
      { q: "Is a site more than three years old automatically due for a rebuild?", a: "No. Age alone is not the test. If it loads well on a phone, can be edited and shows accurate facts, repair and improve it." },
      { q: "Will a rebuild hurt our Google visibility?", a: "It can if page addresses change without redirects or content is dropped. With a redirect map and the same useful content, the aim is a short period of movement." },
      { q: "Can we fix it in stages and rebuild later?", a: "Yes. Fixing forms, phone links and service pages now is rarely wasted, because the same content can move to a new site." },
      { q: "Who should keep the old site files?", a: "The practice. Ask for a copy of the site and a list of every old page address before anything changes." },
      { q: "Does a new design bring more patients by itself?", a: "Not reliably. A new look helps only if it makes the right page easier to find and contact easier." },
    ],
    citations: [MOVE, HIRE, PERF],
    links: [
      g("questions-to-ask-a-web-designer-before-redesigning-a-medical-practice-website-so-rankings-are-not-lost", "Questions To Ask A Web Designer", "Before a redesign."),
      g("medical-website-launch-seo-checklist", "Website Launch SEO Checklist", "Launch day, step by step."),
      { href: "/services/medical-practice-website-design", label: "Medical Practice Website Design", description: "What we build and hand over." },
    ],
  },
  {
    slug: S_SECOND,
    keyword: "one Google Business Profile or two for a practice with a second office",
    category: "How-to",
    title: "Second Office: One Google Business Profile Or Two?",
    metaTitle: "Second Office: One Google Profile Or Two?",
    metaDescription: "A second practice office gets its own Google profile only if it is a real, staffed location. Tests for part-time rooms and shared space. (561) 291-2681",
    answer: "Usually two, if the second office is a real place where your practice receives patients and is staffed by your team during the hours you publish. Keep one profile if it is only a mailbox, a virtual address, a room you borrow without signage or staff, or a place patients cannot visit.",
    author: AUTHOR, publishDate: PUB, dateModified: MOD, readMinutes: 6,
    sections: [
      h2("The test is the place, not the lease"),
      p("Google's guidelines ask for a profile that reflects an actual, real-world location. A business that shows its address should keep permanent fixed signage of its name there, and should be staffed and able to receive people during its stated hours. Run the second office through those three checks."),
      table(["Your situation", "Likely answer"],
        ["Second suite or building with your sign, your staff and set hours", "A second profile"],
        ["Room rented one day a week with no sign", "Do not create a profile for it"],
        ["Co-working office for video sessions", "Only if signed, visited and staffed by you in business hours"],
        ["Mailbox or virtual office", "No profile"],
        ["Two suites in one building for the same practice", "One profile"],
        ["Providers only travel to patients", "One profile with a service area"]),
      h2("Part-time and shared space is where owners slip"),
      p("Counseling practices often add a day in another clinician's suite. Google says a co-working office cannot be listed unless it has clear signage, receives customers during business hours and is staffed then by your own staff. A borrowed room with a paper note on the door does not meet that."),
      h3("What patients should see instead"),
      p("You can still tell people about the extra day. Describe it on your website, with the day, the area and how to book. A website page can say things a map listing is not allowed to claim."),
      h2("If the second office qualifies, set it up cleanly"),
      ol("Use the same real business name as the first office, without adding the town.", "Enter the exact address with its suite number.", "Set that office's own hours and a phone number that reaches it.", "Link the profile to a page about that office.", "Complete Google's verification for the new location."),
      p("Create only one profile for that location. Google says not to make more than one for the same place, whether in one account or several. If a listing for the address already exists, for example from a previous tenant or an old entry of yours, request access or ask for a correction rather than adding another."),
      h2("Providers are a separate question"),
      p("Google allows individual practitioners to have their own profiles in some cases. That is different from a second office. Read about [practitioner listings and practice listings](/guides/practitioner-listing-vs-practice-listing-on-google-for-a-multi-provider-practice) before adding one for each clinician."),
      h2("Plan for the ongoing work"),
      p("Two profiles mean two sets of hours, photos and reviews, and two places where errors can appear. Decide who looks after each one. If nobody will, fix that before opening the second profile. For pages and site structure across offices, use the [multi-location practice playbook](/guides/multi-location-medical-practice-seo-playbook)."),
      h3("When the situation changes"),
      p("If the second office closes, mark it closed or move the profile if the whole office has moved, instead of leaving stale hours online. If the part-time day becomes a signed, staffed office, that is the moment to add it."),
    ],
    faqs: [
      { q: "Can one profile list both addresses?", a: "No. A profile describes one location. A practice with two qualifying offices manages two profiles, which can sit in the same account." },
      { q: "Can a telehealth-only second state get a profile?", a: "A profile needs a real location or a service area where you meet patients in person. An address used only on paper does not qualify." },
      { q: "Do reviews carry over to the new office?", a: "Plan on the new profile starting on its own. Reviews belong to the location where the visit happened." },
      { q: "Should both profiles use one phone number?", a: "Give each office a number that reaches it if you can, so patients and your own tracking can tell them apart." },
      { q: "Does a second profile double our visibility?", a: "No promise can be made. It gives the second location a chance to appear for searches near it, which depends on relevance, distance and prominence." },
    ],
    citations: [GUIDELINES, EDIT, gbp("7091", "Tips to improve your local ranking on Google")],
    links: [
      g("multi-location-medical-practice-seo-playbook", "Multi-Location Practice Playbook", "Pages and structure."),
      g("fix-duplicate-google-business-profile-listings", "Fix Duplicate Listings", "If two already exist."),
      AGENCY,
    ],
  },
  {
    slug: S_SEND,
    keyword: "what to send a marketing agency before the first call a practice owner checklist",
    category: "Checklist",
    title: "What To Send A Marketing Agency Before The First Call",
    metaTitle: "What To Send An Agency Before The First Call",
    metaDescription: "A short checklist for a practice owner: the facts, goals, numbers and access to send before a first agency call, and what to hold back. (561) 291-2681",
    answer: "Send a one-page summary: your website and Google profile links, locations, providers, services you want more of, open appointment capacity, how calls are answered, past vendors and one goal. Hold back passwords and anything about patients. Offer read-only access later if the agency proposes an audit.",
    author: AUTHOR, publishDate: PUB, dateModified: MOD, readMinutes: 5,
    sections: [
      h2("Why bother before a first call"),
      p("Without facts, a first call goes to general advice and a slide about the agency. With them, the person on the other end can look at your listing beforehand and talk about your practice. It also lets you compare two agencies fairly, because both start from the same page."),
      h2("The one-page summary"),
      ul("Practice name, website address and the link to your Google Business Profile.", "Each location with its town and hours.", "Providers, and which of them are taking new patients.", "The services you want more of, and the ones you do not want to promote.", "Insurance or self-pay, stated the way your front desk says it.", "Who answers the phone, when, and what happens after hours.", "Marketing you pay for today and what you stopped."),
      h2("Say what success would look like"),
      p("Pick one result you can count, such as new patient calls per week. Add the capacity behind it. A practice with two open slots a week needs a different plan from one that just hired a provider."),
      h3("Numbers that help, if you have them"),
      p("A rough count of new patients per month and where they said they heard about you is enough. If Search Console is set up, a screenshot of its Performance report for the last three months shows clicks and impressions. Say which figures are estimates."),
      h2("What to hold back"),
      table(["Do not send", "Why"],
        ["Passwords by email or text", "Invite users with their own login instead"],
        ["Patient names, charts or call recordings", "An agency does not need them to plan marketing"],
        ["Owner access on day one", "A first review only needs to look"]),
      p("Google advises that if a company offers an SEO audit, you grant only read access to Search Console at that stage. In Search Console that means adding a restricted user, not an owner. You can widen access after you hire, and remove it if you do not."),
      h2("Questions to send with it"),
      ol("Who will do the work, and who will I speak with?", "What will you need from my staff each month?", "Which accounts will be in my name?", "How will you count calls and forms?", "What would make you say you are not a fit?"),
      p("Ask for a reply in plain language. Google's own advice on hiring search help says to be careful when a company will not clearly explain what it intends to do."),
      h2("After the call"),
      p("Write down what was promised and compare it with the written proposal. If something was said aloud and is missing from the document, ask for it to be added. Our guide on [how to pick a healthcare marketing agency](/guides/how-to-pick-a-healthcare-marketing-agency) helps you weigh the answers."),
    ],
    faqs: [
      { q: "Is it safe to send our numbers before signing anything?", a: "General counts of calls and new patients are usually low risk. Do not send patient information, and mark anything you consider confidential." },
      { q: "Should we give access before the first call?", a: "Not needed. The agency can review your public website and Google profile. Read-only access can follow if you both want a deeper look." },
      { q: "What if we do not have any numbers?", a: "Say so. That is useful information, and setting up counting may be the first job." },
      { q: "Should we tell them our budget?", a: "A range saves time on both sides. It should cover ad spend separately from fees." },
      { q: "How long should the summary be?", a: "One page. If it takes more than half an hour to write, send what you have and fill gaps on the call." },
    ],
    citations: [HIRE, SCUSERS, PERF],
    links: [
      g("how-to-pick-a-healthcare-marketing-agency", "How To Pick A Healthcare Marketing Agency", "Questions before you sign."),
      g("plain-glossary-of-website-and-google-terms-for-a-practice-owner-meeting-a-marketing-vendor-for-the-first-time", "Plain Glossary Of Vendor Terms", "Words you may hear."),
      AGENCY,
    ],
  },
];
