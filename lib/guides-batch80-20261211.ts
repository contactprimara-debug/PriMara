// -- Guides batch 80 - 2026-12-11 PM (page factory) --
// Five guides planned and built 2026-12-11 for a counseling or primary care practice owner. Sources fetched and
// read on 2026-12-11: Google Search Central "Qualify your outbound links to Google", "Sitelinks" and "SEO link best
// practices for Google" (crawlable links); 45 CFR 164.508 (authorizations) and 164.530 (administrative
// requirements), Cornell LII. Plain practical guidance, no legal advice, no clinical claims, no outcome promises,
// no patient details, no prices.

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
const CFR_508 = cfr("164.508", "Uses and disclosures for which an authorization is required");
const CFR_530 = cfr("164.530", "Administrative requirements");

const SC_QUALIFY = {
  publisher: "Google Search Central",
  label: "Qualify your outbound links to Google",
  href: "https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links",
};
const SC_SITELINKS = {
  publisher: "Google Search Central",
  label: "Sitelinks",
  href: "https://developers.google.com/search/docs/appearance/sitelinks",
};
const SC_LINKS = {
  publisher: "Google Search Central",
  label: "SEO link best practices for Google",
  href: "https://developers.google.com/search/docs/crawling-indexing/links-crawlable",
};

const LOC = { href: "/locations/medical-seo-west-palm-beach", label: "Medical SEO In West Palm Beach", description: "How we help practices get found." };
const g = (slug: string, label: string, description: string) => ({ href: `/guides/${slug}`, label, description });

export const guidesPartForty43: Guide[] = [
  // ---------------------------------------------------------------- 2511 rel sponsored ugc nofollow
  {
    slug: "choosing-rel-sponsored-ugc-or-nofollow-on-an-outbound-link-from-a-medical-practice-website",
    keyword: "qualifying outbound links with rel sponsored, ugc or nofollow on a medical practice website",
    category: "How-to",
    title: "Rel Sponsored, UGC Or Nofollow On Outbound Links For A Practice Website",
    metaTitle: "Rel Sponsored, UGC Or Nofollow: Outbound Links",
    metaDescription:
      "When a medical practice website should mark an outbound link sponsored, ugc or nofollow, and when a plain link is right. Call (561) 291-2681.",
    answer:
      "Most outbound links on a practice website need no rel value. Google asks site owners to mark paid or advertising links as sponsored, links inside user-submitted content as ugc, and links the practice does not want to vouch for as nofollow. Values can be combined, and a plain link is right for sources the practice trusts.",
    author: "Gio LaRoche",
    publishDate: "2026-12-11T17:00:00Z",
    dateModified: "2026-12-11",
    readMinutes: 6,
    sections: [
      h2("A small attribute that says who vouches for a link"),
      p(
        "Every link from a practice page to another website tells Google something about how the practice relates to that site. Most of the time the answer is simple: the practice read the page, trusts it and is pointing a reader to it. Those links need nothing extra."
      ),
      p(
        "A few links are different. A paid listing, a comment left by a stranger or a link the practice would rather not endorse each call for a short label in the link code. That label is the rel attribute. This page explains the three values Google describes and how a counseling or primary care practice can decide, in a few minutes, which one a link needs. It is general website guidance, not legal advice."
      ),
      h2("The three values Google describes"),
      table(
        ["Value", "Use it for"],
        ["sponsored", "Advertisements, paid placements and other links the practice was paid or given something to publish."],
        ["ugc", "Links inside user-generated content, such as a comment or a forum post, that someone other than the practice wrote."],
        ["nofollow", "Any other link the practice does not want Google to associate with its site or follow from the page."]
      ),
      p(
        "Google's page on qualifying outbound links says that nofollow used to be the recommended mark for paid links and is still acceptable, but sponsored is now the preferred value. It also says values can be combined, either separated by a space or by a comma, so a link in a comment that was also paid for could carry more than one."
      ),
      h2("What the label does and does not do"),
      p(
        "Google says links marked this way will generally not be followed. It also notes that a linked page can still be found through other routes, such as a sitemap or a link from a third site, so a label is not a way to hide a page. The attributes apply to links in the page code that Google can crawl."
      ),
      p(
        "Google's page does not make a claim about rankings from adding these labels, and this guide does not either. Treat the label as honest bookkeeping. It tells Google which links the practice stands behind."
      ),
      h2("Which of the practice's links need a label"),
      ul(
        "A link to a source the practice read and trusts, such as a federal agency or a professional board: no label.",
        "A link to a local business, charity or event the practice sponsors in return for a listing: sponsored.",
        "A link in a reply, review reply or comment box where a visitor can type a web address: ugc.",
        "A link to a page the practice mentions only to warn readers about it: nofollow.",
        "A link to the practice's own page it does not want crawled: do not use a label, use robots.txt instead, as Google advises."
      ),
      h3("Paid and swapped links"),
      p(
        "If a practice exchanged a link for a donation, a free service or a reciprocal link, it counts as sponsored in the way Google describes it. A practice that is unsure can ask whether anything of value changed hands. If so, use the label."
      ),
      h2("Where a practice site usually needs this"),
      p(
        "Most practice sites have very few places where this matters. Check the blog or news section if comments are open, the links page or community partners list, any sponsor thank-you note and any directory the practice paid to join. If the site has none of these, the honest answer is that there is nothing to label."
      ),
      p(
        "A page that lists outside links also benefits from clear wording beside each link, covered in our guide on [external link and new-tab wording on a medical practice website](/guides/external-link-and-new-tab-wording-on-a-medical-practice-website)."
      ),
      h2("Check it in five minutes"),
      ol(
        "Open the page and use the browser's inspect tool or view source on one outbound link.",
        "Look for rel= inside the link code and read its value.",
        "Compare the value with the table above for that link's relationship.",
        "If a link is paid and has no label, ask the web editor to add sponsored.",
        "Write the date and the pages checked in the marketing change log."
      ),
      h2("Keep it free of health details"),
      p(
        "The label belongs on the link, never on a page that names a client or a condition. Do not link out to anything that reveals who visited the practice, and keep any partner list to business names only."
      ),
    ],
    faqs: [
      {
        q: "Does a practice need rel on every outside link?",
        a: "No. Google describes the values for paid, user-submitted and non-endorsed links. A link to a source the practice trusts can be a plain link.",
      },
      {
        q: "Is sponsored better than nofollow for a paid link?",
        a: "Google says sponsored is preferred for ads and paid placements, and that nofollow remains acceptable for them.",
      },
      {
        q: "Can two values be used on one link?",
        a: "Yes. Google says values can be combined in a space-separated or comma-separated list.",
      },
      {
        q: "Does the label stop Google from finding the page?",
        a: "Not necessarily. Google notes the page can still be found through a sitemap or links from other sites.",
      },
      {
        q: "How do I keep Google from crawling a page on my own site?",
        a: "Google recommends a robots.txt disallow rule for your own pages, rather than a rel value on your links.",
      },
    ],
    citations: [SC_QUALIFY, SC_LINKS],
    links: [
      g("backlinks-for-a-medical-practice-safe-vs-penalized", "Backlinks For A Medical Practice", "Safe links versus risky ones."),
      g("descriptive-link-text-instead-of-click-here-on-a-primary-care-practice-website-checked-in-five-minutes", "Descriptive Link Text", "Link words that say where they go."),
      g("external-link-and-new-tab-wording-on-a-medical-practice-website", "External Link Wording", "Telling readers a link leaves the site."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2512 sitelinks
  {
    slug: "what-google-sitelinks-are-and-how-the-structure-of-a-counseling-practice-website-influences-them",
    keyword: "what Google sitelinks are and how the structure of a counseling practice website influences them",
    category: "How-to",
    title: "Google Sitelinks And Counseling Practice Website Structure",
    metaTitle: "Google Sitelinks: How Site Structure Helps",
    metaDescription:
      "What Google sitelinks are and how titles, headings and internal links on a counseling practice website can help. Call (561) 291-2681.",
    answer:
      "Sitelinks are extra links from the same site that Google may show under a main search result. They are automatic, and a practice cannot request them. Google says clear page titles, a logical structure, important pages linked from other relevant pages and short anchor text can improve their quality.",
    author: "Liam Costello",
    publishDate: "2026-12-11T17:10:00Z",
    dateModified: "2026-12-11",
    readMinutes: 6,
    sections: [
      h2("The extra links under a practice's search result"),
      p(
        "When someone searches for a counseling practice by name, the top result sometimes carries a small group of links beneath it, such as the contact page or the new-client page. Those are sitelinks. They help a searcher skip the home page and go straight to the page they came for."
      ),
      p(
        "Practice owners often ask how to get them. The honest answer from Google is that a practice cannot ask for them. What a practice can do is make its site easy to understand, which is the same work that helps visitors."
      ),
      h2("What Google says about sitelinks"),
      p(
        "Google's sitelinks page says they are links from the same domain that appear under a main result, and that Google's systems analyze a site's link structure to find shortcuts that help a user reach the information they want. They appear only when Google expects them to be useful, so a site whose structure offers no good options may not get any."
      ),
      p(
        "The page also says sitelinks are automated and that site owners cannot request them, though Google may use owner input in the future. There is no switch to turn them on."
      ),
      h2("What a practice can influence"),
      p(
        "Google's own suggestions are short and practical. They apply to a small practice site as much as to a large one."
      ),
      table(
        ["Google suggests", "What it looks like on a practice site"],
        ["Informative, relevant, concise page titles and headings", "A contact page titled Contact, not Welcome to our website."],
        ["A logical structure that is easy to navigate", "Services, new clients, contact and about in the main menu, in the same order on every page."],
        ["Important pages linked from other relevant pages", "The new-client page linked from the home page, the services pages and the footer."],
        ["Short, relevant anchor text for internal links", "A link reading Request an appointment, not click here for more information about us."],
        ["Avoiding repetitive content", "One page for each topic rather than five near-copies."]
      ),
      h2("A five-step check of the site's structure"),
      ol(
        "List the five pages a new visitor most needs: services, who you see, how to start, contact and location.",
        "Search the practice name and note which pages Google already shows beneath the home page, if any.",
        "Open each of the five pages and read its title and top heading aloud. Each should say what the page is.",
        "Count the internal links that point to each page. A page linked from nowhere has no route for Google or visitors.",
        "Fix the weakest page first, then recheck the search in a few weeks without expecting a specific result."
      ),
      p(
        "Repeat the check once a quarter. Record each title you changed and the date, so a change in the search result can be matched to the work that came before it."
      ),
      h3("Menu names that help"),
      p(
        "A menu item called Resources or More tells neither a visitor nor Google much. A menu item called Request an appointment or Insurance and payment names the page. Our guide to the [navigation menu and footer for a medical practice website](/guides/navigation-menu-and-footer-for-a-medical-practice-website) covers the labels in detail."
      ),
      h2("Removing a sitelink you do not want"),
      p(
        "Google's page does not describe a direct way to demote a single sitelink. To stop a page from being used, the options it names are removing the page from the site or adding a noindex directive. A practice should think before doing that to a page clients rely on, because the same change takes the page out of search results."
      ),
      h2("What not to promise"),
      p(
        "No agency can guarantee sitelinks, and a practice should be wary of anyone who does. A fair report says which titles, headings and links were improved and what the search result looked like before and after, with the date."
      ),
      p(
        "Keep every title and heading free of health details. A page named for a service is fine. A page named for a person's condition or visit is not."
      ),
    ],
    faqs: [
      {
        q: "Can a counseling practice ask Google for sitelinks?",
        a: "No. Google's page says sitelinks are automated and site owners cannot request them.",
      },
      {
        q: "Why does a practice have no sitelinks?",
        a: "Google says it shows them only when it expects them to be useful, and not when a site's structure does not yield good options.",
      },
      {
        q: "What helps most?",
        a: "Google lists informative page titles and headings, a logical structure, important pages linked from other relevant pages, short anchor text and no repetitive content.",
      },
      {
        q: "Can one sitelink be removed?",
        a: "Google's page names removing the page or applying noindex, both of which remove the page from results.",
      },
      {
        q: "How long before a change shows?",
        a: "Google does not give a timeline, so record the date of the change and check again later.",
      },
    ],
    citations: [SC_SITELINKS],
    links: [
      g("internal-linking-for-a-medical-practice-website", "Internal Linking For A Medical Practice Website", "Linking the pages that matter."),
      g("breadcrumb-trails-on-a-medical-practice-website-wording-structure-and-checking-they-match-page-titles", "Breadcrumb Trails", "Wording and structure."),
      g("same-menu-order-on-every-page-of-a-counseling-practice-website-so-a-returning-visitor-finds-the-contact-link", "Same Menu Order On Every Page", "A steady menu."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2518 crawlable book buttons
  {
    slug: "making-book-and-request-an-appointment-buttons-real-links-so-google-can-crawl-them-on-a-counseling-practice-website",
    keyword: "making book and request-an-appointment buttons real links so Google can crawl them on a counseling practice website",
    category: "Checklist",
    title: "Book Buttons As Real Links Google Can Crawl",
    metaTitle: "Book Buttons As Real Crawlable Links",
    metaDescription:
      "How a counseling practice checks that its book and request-an-appointment buttons are real links Google can follow. Call (561) 291-2681.",
    answer:
      "Google generally follows a link only when it is an anchor element with an href attribute. A book button built from a span, an onclick script or an anchor with no href may work for a visitor and still give Google nothing to follow. A practice can check this in a few minutes and ask the web editor to fix it.",
    author: "Gio LaRoche",
    publishDate: "2026-12-11T17:20:00Z",
    dateModified: "2026-12-11",
    readMinutes: 6,
    sections: [
      h2("A button that works for people and not for Google"),
      p(
        "A visitor taps Request an appointment and the form opens. Everything looks fine. Behind the scenes, though, some buttons are built so that a script does the work, and no real link exists in the page for a search engine to read."
      ),
      p(
        "That matters when the booking or request page is meant to be found and counted as an important page of the site. This guide shows how a counseling practice owner can tell the difference without writing code, and what to ask a web editor to change."
      ),
      h2("What Google says makes a link crawlable"),
      p(
        "Google's page on link best practices says it generally follows a link only if it is an anchor element with an href attribute that holds a relative or absolute address. Extra attributes such as a class or an onclick handler do not stop a link from working, so a real link can still have a script attached."
      ),
      p(
        "The same page discourages a few patterns. A span with an href, a link that depends on an onclick event alone, a framework-specific attribute in place of an href, an anchor with no href and a javascript: address that does not resolve to a real web address may not be reliable for Google."
      ),
      table(
        ["Pattern", "Reliable for Google?"],
        ["Anchor with a real href to the booking page", "Yes, this is the form Google describes."],
        ["Anchor with an href and an onclick script", "Yes, the script does not stop the link working."],
        ["Anchor with no href", "Not reliable, it may not yield a web address."],
        ["Span or button that only runs a script", "Not reliable, there is no link to follow."],
        ["Anchor with a javascript: address", "Discouraged, it is not a real web address."]
      ),
      h2("How to check a button in five steps"),
      ol(
        "Open the page where the button appears and right-click the button, then choose Inspect.",
        "Look at the highlighted code. If it starts with a, check that href= is followed by a web address.",
        "If it starts with button, span or div, note that there may be no link at all.",
        "Open the page in Search Console's URL Inspection tool and view the rendered page to see what Google sees.",
        "Write down each button, its code type and the date in the marketing change log."
      ),
      h3("A booking tool on another domain"),
      p(
        "If the button opens a scheduling tool hosted elsewhere, the same rule applies to the link that leads there. The tool's own pages are not part of the practice site, so see our guide to [online appointment scheduling on a medical practice website and SEO](/guides/online-appointment-scheduling-on-a-medical-practice-website-and-seo) for how to keep a plain link to a booking page on the practice's own domain."
      ),
      h2("What to ask the web editor"),
      ul(
        "Make every Book and Request an appointment button an anchor element with an href to a real page address.",
        "Keep any tracking script, but attach it to that link rather than replacing it.",
        "Use short link words that name the action, which Google's page also recommends for anchor text.",
        "Keep the form and the thank-you page on the practice's own domain where possible.",
        "Tell the practice when the change is live so it can recheck."
      ),
      h2("Anchor text and images"),
      p(
        "Google says the anchor text should sit inside the link and be concise and specific. If the button is an image, the alt text is what Google uses, so give it the action words, such as Request an appointment."
      ),
      p(
        "Never put a person's reason for a visit in a link, a button label or a web address. The label names the action and nothing about the client."
      ),
      h2("Recheck after the change"),
      p(
        "After the editor fixes a button, inspect it again, then run URL Inspection on the page. Record the before and after code type. Test the button on a phone as well, because a fix that works on desktop can break the tap."
      ),
    ],
    faqs: [
      {
        q: "Is a button the same as a link?",
        a: "Not always. Google generally follows an anchor element with an href. A button or span that only runs a script may not give it a link to follow.",
      },
      {
        q: "Will an onclick script break a link?",
        a: "No. Google says extra attributes such as onclick do not stop a link with a real href from working.",
      },
      {
        q: "How can a practice owner check without code?",
        a: "Right-click the button, choose Inspect, and look for an anchor with an href. Search Console's URL Inspection also shows the rendered page.",
      },
      {
        q: "What about a button that is an image?",
        a: "Google says it uses the image's alt text as the anchor text, so write the action words there.",
      },
      {
        q: "Does this change what the visitor sees?",
        a: "It should not. The button can look the same while the code underneath becomes a real link.",
      },
    ],
    citations: [SC_LINKS],
    links: [
      g("call-to-action-button-wording-on-a-counseling-practice-website-book-request-or-contact", "Call To Action Button Wording", "Book, request or contact."),
      g("the-same-button-words-for-the-same-action-on-every-page-of-a-practice-website-such-as-request-a-visit", "The Same Button Words On Every Page", "One name for one action."),
      g("descriptive-link-text-instead-of-click-here-on-a-primary-care-practice-website-checked-in-five-minutes", "Descriptive Link Text", "Link words that say where they go."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2515 revocation log
  {
    slug: "logging-a-clients-written-revocation-of-a-signed-release-form-at-a-counseling-practice",
    keyword: "logging a client's written revocation of a signed release form at a counseling practice",
    category: "Checklist",
    title: "Logging A Written Revocation Of A Signed Release Form",
    metaTitle: "Logging A Written Revocation Of A Release",
    metaDescription:
      "A front desk routine for logging a client's written revocation of a signed release form at a counseling practice. Call (561) 291-2681.",
    answer:
      "Under 45 CFR 164.508(b)(5), a person can revoke an authorization at any time by doing so in writing, except where the practice has already acted on it. A counseling practice can log the date received, attach the written note to the signed release, tell staff who send records, and keep both papers.",
    author: "Gio LaRoche",
    publishDate: "2026-12-11T17:30:00Z",
    dateModified: "2026-12-11",
    readMinutes: 6,
    sections: [
      h2("When a client changes their mind about a release"),
      p(
        "A client signs a release so the practice can share information with a named person or office. Later the client decides they no longer want that. The practice needs one clear routine so the change reaches everyone who sends records, on the same day. Staff who hand over a record at the counter should check identity and authority first, as [what the front desk checks when a person comes in person to pick up a record](/guides/what-the-front-desk-checks-when-a-person-comes-in-person-to-pick-up-a-record-or-letter-at-a-counseling-practice) describes. Entering a revocation against the wrong record is the kind of slip a change history can catch, and [a one-page note on how the office notices and fixes an entry in the record that was changed by mistake](/guides/a-one-page-note-on-how-the-office-notices-and-fixes-an-entry-in-the-record-that-was-changed-by-mistake-at-a-primary-care-practice) explains who looks and how it is corrected."
      ),
      p(
        "This guide describes a front desk log for that moment. It is general operations guidance for the people at the desk, not legal advice, and the practice's privacy lead or counsel should confirm the final wording. It contains no client details, and the log it describes should not either."
      ),
      h2("What the rule says in plain words"),
      p(
        "Section 164.508(b)(5) of the privacy rule says an individual may revoke an authorization at any time, and that the revocation must be in writing. It names two exceptions: where the practice has already taken action relying on the authorization, and certain cases tied to insurance coverage. Section 164.508(b)(6) says the practice must document and keep the signed authorization under the rule's retention provisions."
      ),
      p(
        "The retention provision, section 164.530(j), sets six years, counted from the date the document was created or last in effect, whichever is later. A revocation is part of that paper trail, so it is kept with the release it ends. A single calendar that lists each log and document with its first discard date is laid out in [a retention calendar for privacy documents](/guides/a-one-page-retention-calendar-for-privacy-documents-and-logs-at-a-counseling-practice-so-nothing-is-discarded-before-six-years)."
      ),
      h2("The log, step by step"),
      ol(
        "Date-stamp the written revocation the day it arrives, whether it came in person, by mail, by fax or through the portal.",
        "Find the signed release it ends and attach the revocation to it. Do not remove or alter the original.",
        "Enter one line in the revocation log: date received, release number, who the release named by role or code, and the staff initials.",
        "Tell the staff who send records, the same day, by the practice's usual internal route and without health details.",
        "Place a note on the release so no one sends anything under it after the date received.",
        "File both papers together under the practice's retention rule."
      ),
      h3("What the log should never hold"),
      p(
        "Keep the log to dates, numbers and initials. Leave out names, reasons, diagnoses and what was in the records. If the privacy lead needs more, they open the paper file."
      ),
      h2("A small table the desk can copy"),
      table(
        ["Column", "What goes in it"],
        ["Date received", "The day the written revocation reached the practice."],
        ["Release number", "The practice's own reference for the signed release."],
        ["Received by", "Staff initials."],
        ["Staff told", "The date the records staff were told."],
        ["Filed with release", "Yes or no, and the date."]
      ),
      h2("When the client says it out loud"),
      p(
        "Some clients say they want to cancel a release but do not put it in writing. The rule describes a written revocation, so the desk can offer a simple one-line form and help the client complete it. Do not send anything new under the release while the practice waits, and ask the privacy lead how to handle the gap."
      ),
      p(
        "Our guide to [a one-page written request form for confidential communications at a counseling practice](/guides/one-page-written-request-form-for-confidential-communications-at-a-counseling-practice-that-asks-for-no-reason) shows how a short request form can ask for no reason."
      ),
      h2("What to tell the client"),
      p(
        "Once the revocation is logged, tell the client in plain words that the practice has recorded it and will not send information under that release from the date received. Do not explain the exceptions at the desk. If the client asks about records that were already sent, refer the question to the privacy lead. Offer the client a dated copy of the revocation for their own file."
      ),
      p(
        "If the revocation arrives through the portal or by email, follow the practice's own rule for secure messages. Print it or save it with the release rather than leaving it in an inbox where it can be missed."
      ),
      h2("Review the log each month"),
      p(
        "Once a month the privacy lead looks over the log and checks that each revocation has a matching note on its release and a date the records staff were told. A line with an empty cell gets fixed that week."
      ),
    ],
    faqs: [
      {
        q: "Must a revocation be in writing?",
        a: "Section 164.508(b)(5) says the revocation must be in writing, with exceptions where the practice has already acted in reliance on the authorization.",
      },
      {
        q: "Should the original release be removed?",
        a: "No. Attach the revocation to it and keep both, since the signed authorization is documented and retained.",
      },
      {
        q: "How long are the papers kept?",
        a: "Section 164.530(j) sets six years from the date created or last in effect, whichever is later.",
      },
      {
        q: "What does the log record?",
        a: "Dates, a release number and staff initials. It leaves out names, reasons and health details.",
      },
      {
        q: "Who reviews the log?",
        a: "The practice's privacy lead, monthly, with counsel consulted for questions about the exceptions.",
      },
    ],
    citations: [CFR_508, CFR_530],
    links: [
      g("a-written-request-form-to-restrict-disclosure-to-a-health-plan-when-a-client-pays-in-full-at-a-counseling-practice", "A Written Request To Restrict Disclosure", "Another written request form."),
      g("asking-on-a-records-request-form-for-an-electronic-copy-and-for-a-copy-to-be-sent-to-a-person-the-client-names-at-a-counseling-practice", "A Records Request Form", "Electronic copy and named recipient."),
      g("a-simple-log-with-the-received-date-for-a-records-request-so-the-30-day-response-clock-is-visible-at-a-counseling-practice", "A Records Request Log", "A dated log."),
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2510 sanctions note
  {
    slug: "a-one-page-sanctions-note-so-staff-know-what-follows-a-privacy-policy-lapse-at-a-primary-care-practice",
    keyword: "a one-page sanctions note so staff know what follows a privacy policy lapse at a primary care practice",
    category: "Checklist",
    title: "One-Page Sanctions Note For A Privacy Policy Lapse",
    metaTitle: "One-Page Privacy Sanctions Note For Staff",
    metaDescription:
      "How a primary care practice writes a one-page sanctions note so staff know what follows a privacy policy lapse. Call (561) 291-2681.",
    answer:
      "Section 164.530(e) of the privacy rule says a covered practice must have and apply sanctions against staff who do not follow its privacy policies, and must record any sanction applied. A one-page note tells staff in plain words what steps follow a lapse, who decides, and what is written down.",
    author: "Liam Costello",
    publishDate: "2026-12-11T17:40:00Z",
    dateModified: "2026-12-18",
    readMinutes: 6,
    sections: [
      h2("Staff should know what follows before it happens"),
      p(
        "Most privacy lapses at a front desk are small: a screen left open, a name said too loudly, a message sent to the wrong number. Staff handle them better when they already know what happens next and that the first step is to tell the privacy lead quickly."
      ),
      p(
        "This guide describes a one-page note a primary care practice can give to every staff member. It is general operations guidance, not legal or employment advice, and the practice's counsel should review the wording before it is used. It names no one and holds no patient details."
      ),
      h2("What the rule requires"),
      p(
        "Section 164.530(e)(1) says a covered entity must have and apply appropriate sanctions against members of its workforce who fail to comply with its privacy policies and procedures or with the privacy rule. Section 164.530(e)(2) says the practice must document the sanctions it applies, if any, as part of its required documentation. Someone has to apply those consequences consistently, and [a plain-words job description for the privacy official](/guides/a-one-page-plain-words-job-description-for-the-privacy-official-at-a-primary-care-practice) lists that duty alongside the others the role carries. The person who applies those consequences will often work with the security official, whose name and backup belong on [a one-page note naming the person responsible for office security](/guides/a-one-page-note-naming-the-person-responsible-for-office-security-a-backup-and-how-staff-reach-them-at-a-primary-care-practice)."
      ),
      p(
        "Under section 164.530(j), that documentation is kept for six years from the date it was created or last in effect, whichever is later. The rule leaves the form of the sanctions to the practice, so the note is where the practice says its own approach."
      ),
      h2("What the one page says"),
      ol(
        "Why the note exists: to protect clients and to be fair to staff.",
        "What to do first: report a lapse to the privacy lead the same day, even if it seems minor.",
        "Who decides: the practice owner and the privacy lead, using the same steps for every staff member.",
        "What steps can follow: a reminder, retraining, a written warning, or further action, chosen by the seriousness and whether it was repeated.",
        "What is written down: the date, the policy involved and the step taken, with no patient details.",
        "How long the record is kept: under the practice's retention rule."
      ),
      h3("Honest reporting is protected"),
      p(
        "A practice that wants lapses reported quickly should say that reporting promptly is looked on well. A staff member who hides a lapse creates a bigger problem than one who reports it. The same calm tone applies when a client says they will complain, as [wording that reminds staff a complaining client is never treated worse](/guides/front-desk-wording-that-reminds-staff-a-client-who-says-they-will-complain-is-never-treated-worse-at-a-counseling-practice) explains."
      ),
      h2("A small table for the record"),
      table(
        ["Column", "What goes in it"],
        ["Date", "The date the lapse was reported."],
        ["Policy", "The policy or training topic involved, named in general terms."],
        ["Step taken", "Reminder, retraining, warning or other."],
        ["Decided by", "Roles, such as owner and privacy lead."],
        ["Training updated", "Yes or no, and the date."]
      ),
      h2("What the note leaves out"),
      p(
        "The note does not list penalties for each type of lapse, because the right step depends on the facts. It does not promise any outcome. It does not mention a client, a visit or a condition. Our guide to [a one-page privacy training log for new front desk staff at a primary care practice](/guides/a-one-page-privacy-training-log-for-new-front-desk-staff-at-a-primary-care-practice) shows where the training side of this is recorded."
      ),
      h2("Fair and consistent"),
      p(
        "Apply the same steps to every staff member in the same situation, and write down why a step was chosen. A note applied unevenly gives staff little reason to trust it, and a pattern of uneven steps is easy to see in the record. The privacy lead should read the whole log once a year and ask whether similar lapses led to similar steps."
      ),
      p(
        "A lapse is often a sign of a process problem, such as a desk layout that shows screens, a form that is hard to follow or a training topic that was never covered. Fixing the process is part of the response, and it belongs in the Training updated column of the record. A laptop that left the office with no line written anywhere is a process gap of exactly this kind, and [a sign-out record for laptops and tablets taken out of the office](/guides/a-one-page-record-of-who-takes-a-laptop-or-tablet-out-of-the-office-when-and-when-it-comes-back-at-a-counseling-practice) closes it with one sheet."
      ),
      h2("Put it in front of staff"),
      p(
        "Give the note to each new staff member at orientation and to current staff once a year, and ask for a signed acknowledgment kept in the personnel file. Review the wording with counsel when the privacy policy changes, and date each version. When a routine changes, [a short re-training note after the office changes a privacy routine](/guides/a-short-re-training-note-after-the-office-changes-a-privacy-routine-with-the-date-and-who-was-told-at-a-primary-care-practice) records who was told and when. Regular reminders also help, and [a one-page security reminder note to staff](/guides/a-one-page-security-reminder-note-the-privacy-official-sends-to-all-staff-with-the-date-and-who-received-it-at-a-primary-care-practice) shows how to record who received each one."
      ),
      p(
        "After a lapse, the useful question is what to change so it does not repeat: a clearer routine, a different desk layout or a short refresher. When the answer is a changed routine, record the approval and date with [a one-page change slip for a written security page](/guides/a-one-page-note-on-how-a-change-to-a-written-security-page-is-approved-and-dated-before-staff-follow-it-at-a-counseling-practice) so staff follow the new version."
      ),
    ],
    faqs: [
      {
        q: "Does the privacy rule require sanctions?",
        a: "Section 164.530(e)(1) says a covered entity must have and apply appropriate sanctions against workforce members who fail to comply with its privacy policies.",
      },
      {
        q: "Must sanctions be written down?",
        a: "Section 164.530(e)(2) says the practice must document the sanctions it applies, if any.",
      },
      {
        q: "How long are the records kept?",
        a: "Section 164.530(j) sets six years from the date created or last in effect, whichever is later.",
      },
      {
        q: "Should the note list a penalty for each mistake?",
        a: "No. The right step depends on the facts, so the note describes the steps and who decides.",
      },
      {
        q: "Who should review the wording?",
        a: "The practice's counsel or privacy lead, because this is general guidance and not legal or employment advice.",
      },
    ],
    citations: [CFR_530],
    links: [
      g("a-one-page-privacy-training-log-for-new-front-desk-staff-at-a-primary-care-practice", "A Privacy Training Log", "A sibling internal log."),
      g("how-the-front-desk-routes-a-client-request-for-an-accounting-of-disclosures-at-a-primary-care-practice-without-health-details", "Routing An Accounting Of Disclosures Request", "A desk routine."),
      g("a-simple-log-with-the-received-date-for-a-records-request-so-the-30-day-response-clock-is-visible-at-a-counseling-practice", "A Records Request Log", "A dated log."),
      LOC,
    ],
  },
];
