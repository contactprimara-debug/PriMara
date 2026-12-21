// -- Guides batch 59 - 2026-11-30 --
// Ten guides from the Command Center queue (rows 2234-2243), built by the page factory to
// ~/Primara-Clients/PAGE-STANDARD.md. Primary care and counseling practice owner audience only. Sources fetched and
// read before writing: Society for the Advancement of Psychotherapy article on informed consent (quotes APA standard
// 10.01), Google Search Console Help (URL Inspection tool, Removals tool), NICHD prenatal care, CMS No Surprises
// medical bill rights, NIA long-distance caregiving, Google Analytics Help key events, NIMH autism spectrum disorder,
// ADA.gov Title III primer, 45 CFR 92.201 (Cornell LII), W3C Understanding SC 3.1.2, Google Search Central multilingual
// sites, Medicare.gov health plan options, 45 CFR 164.524 (Cornell LII). Plain practical guidance, no legal advice, no
// clinical claims, no outcome promises, no patient details, no prices.

import type { Guide, GuideSection } from "@/lib/guides";

const h2 = (text: string): GuideSection => ({ type: "h2", text });
const h3 = (text: string): GuideSection => ({ type: "h3", text });
const p = (text: string): GuideSection => ({ type: "p", text });
const ul = (...items: string[]): GuideSection => ({ type: "ul", items });
const table = (headers: [string, string], ...rows: [string, string][]): GuideSection => ({ type: "table", headers, rows });

const SAP_CONSENT = {
  publisher: "Society for the Advancement of Psychotherapy (APA Division 29)",
  label: "Being Informed About Informed Consent",
  href: "https://societyforpsychotherapy.org/being-informed-about-informed-consent/",
};
const GSC_INSPECT = {
  publisher: "Google Search Central",
  label: "URL Inspection tool - Search Console Help",
  href: "https://support.google.com/webmasters/answer/9012289",
};
const GSC_REMOVALS = {
  publisher: "Google Search Central",
  label: "Removals and SafeSearch reports tool - Search Console Help",
  href: "https://support.google.com/webmasters/answer/9689846",
};
const NICHD_PRENATAL = {
  publisher: "Eunice Kennedy Shriver National Institute of Child Health and Human Development",
  label: "What is prenatal care and why is it important?",
  href: "https://www.nichd.nih.gov/health/topics/pregnancy/conditioninfo/prenatal-care",
};
const CMS_BILL_RIGHTS = {
  publisher: "Centers for Medicare & Medicaid Services",
  label: "Medical bill rights - No Surprises Act",
  href: "https://www.cms.gov/nosurprises/consumers/understanding-costs-in-advance",
};
const NIA_LDC = {
  publisher: "National Institute on Aging",
  label: "What Is Long-Distance Caregiving?",
  href: "https://www.nia.nih.gov/health/long-distance-caregiving/what-long-distance-caregiving",
};
const GA_KEY_EVENTS = {
  publisher: "Google Analytics Help",
  label: "About key events",
  href: "https://support.google.com/analytics/answer/9267568",
};
const NIMH_ASD = {
  publisher: "National Institute of Mental Health",
  label: "Autism Spectrum Disorder",
  href: "https://www.nimh.nih.gov/health/publications/autism-spectrum-disorder",
};
const ADA_TITLE3 = {
  publisher: "ADA.gov (U.S. Department of Justice)",
  label: "Title III Primer: ADA Business Requirements",
  href: "https://www.ada.gov/resources/title-iii-primer/",
};
const CFR_92_201 = {
  publisher: "Legal Information Institute, Cornell Law School",
  label: "45 CFR 92.201 - Meaningful access for individuals with limited English proficiency",
  href: "https://www.law.cornell.edu/cfr/text/45/92.201",
};
const WCAG_312 = {
  publisher: "W3C Web Accessibility Initiative",
  label: "Understanding SC 3.1.2: Language of Parts",
  href: "https://www.w3.org/WAI/WCAG22/Understanding/language-of-parts.html",
};
const GOOGLE_MULTI = {
  publisher: "Google Search Central",
  label: "Managing multi-regional and multilingual sites",
  href: "https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites",
};
const MEDICARE_PLANS = {
  publisher: "Medicare.gov",
  label: "Your health plan options",
  href: "https://www.medicare.gov/health-drug-plans/health-plans/your-health-plan-options",
};
const CFR_164_524 = {
  publisher: "Legal Information Institute, Cornell Law School",
  label: "45 CFR 164.524 - Access of individuals to protected health information",
  href: "https://www.law.cornell.edu/cfr/text/45/164.524",
};

const LOC = { href: "/locations/medical-seo-west-palm-beach", label: "Medical SEO In West Palm Beach", description: "How we help practices get found." };

export const guidesPartForty22: Guide[] = [
  // ---------------------------------------------------------------- 2234
  {
    slug: "informed-consent-summary-page-in-plain-language-for-a-counseling-practice-without-legal-advice",
    keyword: "a plain-language summary page of the informed consent form for a counseling practice",
    category: "Checklist",
    title: "Plain-Language Informed Consent Summary Page for a Counseling Practice",
    metaTitle: "Informed Consent Summary Page for a Counseling Practice",
    metaDescription:
      "How a counseling practice can publish a short plain-language summary of its informed consent form before session one, without legal advice. (561) 291-2681.",
    answer:
      "An informed consent summary page tells a new client, in plain words, what the signed form covers: how sessions work, fees, who else may be involved, and where confidentiality has limits. It never replaces the form or the conversation with the clinician. Its job is to remove surprises before the first session.",
    author: "Liam Costello",
    publishDate: "2026-11-30T15:00:00Z",
    dateModified: "2026-12-10",
    readMinutes: 5,
    sections: [
      h2("Why a summary page helps before the first session"),
      p(
        "Most counseling practices hand over the consent form on the first day, often on a tablet in the waiting room. The client is nervous, the form is long, and the person signs without reading much of it. A short page on the website, sent with the confirmation message, lets them read the main points at home and arrive with questions."
      ),
      p(
        "The page is a summary and says so in its first line. The signed form stays the document that counts. Your attorney or professional association decides what the form must contain; this guide only covers how to explain it clearly to a visitor. Sharing records with another provider for treatment follows a separate route, described in [what the front desk still checks before records go out](/guides/when-a-primary-care-practice-may-share-records-with-another-provider-for-treatment-and-what-the-front-desk-still-checks). The form itself should never ask a client to give up privacy rights in order to receive care, and [why an intake form never asks a client to waive privacy rights](/guides/why-an-intake-form-never-asks-a-client-to-waive-privacy-rights-as-a-condition-of-care-and-a-quick-check-for-the-wording-at-a-counseling-practice) offers a quick wording check."
      ),
      h2("What a professional article says the conversation should cover"),
      p(
        "An article by Jeffrey Barnett, published by the Society for the Advancement of Psychotherapy, quotes the American Psychological Association ethics code standard 10.01. That standard asks the clinician to explain consent as early as is feasible in the therapeutic relationship, and says the information shared should include the nature and anticipated course of therapy, fees, involvement of third parties and limits of confidentiality, with the client given the chance to have questions answered."
      ),
      p(
        "The same article quotes the Belmont Report on a point that matters for web writing: the manner and context in which information is conveyed is as important as the information itself. A page that is written clearly serves that idea better than a form in small print."
      ),
      h2("A table for the four topics"),
      table(
        ["Topic from the standard", "What the plain-language line can say"],
        ["Nature and course of therapy", "Sessions are conversations with a licensed clinician. How long and how often is decided together and can change."],
        ["Fees", "Point to your fee and payment page by name. Do not repeat figures on this page."],
        ["Other people involved", "Say who may see your information, such as a billing service or a supervisor, only if that is true for your practice."],
        ["Limits of confidentiality", "Name the exceptions your own form lists, and link to your confidentiality page for the full wording."]
      ),
      h3("Keep each line short"),
      p(
        "Aim for one sentence per row and a reading level that a tired adult can follow in a waiting room. Our guide to [plain language and reading level for patient-facing web content](/guides/plain-language-and-reading-level-for-patient-facing-web-content) shows a quick way to check this. Read the page aloud once; any sentence that makes you stumble will make a client stumble too. Once a client has read the summary and wants a detail in their own record corrected, [a plain one-page form for asking to amend a record entry](/guides/a-one-page-request-form-for-amending-an-entry-in-a-client-record-at-a-counseling-practice-written-in-plain-words) keeps that request in writing instead of in a hallway comment."
      ),
      h2("What the page must not do"),
      ul(
        "Do not tell the client that reading the page is the same as giving consent.",
        "Do not paraphrase the legal exceptions to confidentiality in your own words. Link to the full list on your [confidentiality and its limits page](/guides/confidentiality-and-its-limits-page-for-a-counseling-practice-without-legal-advice).",
        "Do not promise outcomes or describe what therapy will accomplish.",
        "Do not collect any health details in a form on the same page."
      ),
      h2("Where to place it and what to link"),
      p(
        "Link the summary from the booking confirmation, from the first-time contact page and from any telehealth instructions. If you offer video sessions, add a line pointing to your [telehealth consent and technology check page](/guides/telehealth-consent-and-technology-check-page-for-a-counseling-practice) so the two documents agree. End the page with the office phone number as a tappable link and an invitation to ask anything before signing."
      ),
      p(
        "Review the summary whenever the form changes. A summary that says one thing while the form says another is worse than no summary, so put the form's revision date in your internal checklist and match it."
      ),
    ],
    faqs: [
      {
        q: "Is a summary page the same as the consent form?",
        a: "No. The signed form is the document your practice relies on. The page only helps a client understand the main points ahead of time, and it should say that near the top.",
      },
      {
        q: "Should the page list the fee amounts?",
        a: "Link to your fee and payment page by name and keep figures in one place only. Two places means two chances for the numbers to drift apart.",
      },
      {
        q: "Who should approve the wording?",
        a: "The clinician who owns the practice's forms, and your attorney or professional association if you use one. This page is a plain-words companion, not legal advice.",
      },
      {
        q: "Can the client sign on the page?",
        a: "Keep signing on your secure form or portal. The public page should be readable by anyone and collect nothing.",
      },
      {
        q: "How long should it be?",
        a: "One phone screen of text plus the table. If it needs more, the extra detail belongs on your fee, confidentiality or telehealth pages that it links to.",
      },
    ],
    citations: [SAP_CONSENT],
    links: [
      { href: "/guides/confidentiality-and-its-limits-page-for-a-counseling-practice-without-legal-advice", label: "Confidentiality And Its Limits Page", description: "Name the exceptions plainly." },
      { href: "/guides/first-time-client-contact-form-for-a-counseling-practice-fields-privacy-notice-and-response-time", label: "First-Time Client Contact Form", description: "Fields, privacy notice and response time." },
      { href: "/guides/telehealth-consent-and-technology-check-page-for-a-counseling-practice", label: "Telehealth Consent And Technology Check", description: "Keep video consent consistent." },
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2235
  {
    slug: "checking-a-newly-published-page-with-the-search-console-url-inspection-tool-at-a-medical-practice",
    keyword: "using the Search Console URL Inspection tool to check a newly published page of a practice website",
    category: "How-to",
    title: "Check a New Page With the Search Console URL Inspection Tool",
    metaTitle: "URL Inspection Tool: Check a New Page of a Practice Website",
    metaDescription:
      "How a practice owner checks a newly published page in Search Console with the URL Inspection tool, and how to read the result. Call (561) 291-2681.",
    answer:
      "Paste the new page address into the URL Inspection tool in Search Console. It shows whether Google has indexed that page and which canonical Google picked. The live test checks whether Google can reach the page right now. Neither result promises the page will appear in search results.",
    author: "Gio LaRoche",
    publishDate: "2026-11-30T15:05:00Z",
    dateModified: "2026-12-08",
    readMinutes: 5,
    sections: [
      h2("When this check is useful"),
      p(
        "You published a new service page or a new team page and want to know whether Google can see it. Waiting and searching for the page by name tells you very little. The URL Inspection tool answers a narrower and more useful question: what does Google currently know about this exact address?"
      ),
      p(
        "Open the property for your site in Search Console, paste the full page address into the box at the top and press Enter. You need to be a verified user of that property. If you are not set up yet, start with our guide to [verifying Search Console for a medical practice website](/guides/how-to-set-up-and-verify-google-search-console-for-a-medical-practice-website)."
      ),
      h2("Two different answers on one screen"),
      p(
        "Google's help page explains that the first report is not a live test. It shows the most recently indexed version of the page, so a page published an hour ago may say it is not on Google even though nothing is wrong. The live test fetches the address in real time and can differ from the indexed version."
      ),
      table(
        ["What you see", "What it means for your page"],
        ["URL is on Google", "Google has the page. Google also warns that this does not guarantee it will appear in results."],
        ["URL is on Google, but has issues", "The page is indexed but a feature such as structured data has a problem. Read the issue list."],
        ["URL is not on Google", "Check the reason shown: blocked, noindex, not found, or simply not crawled yet."],
        ["URL is an alternate version", "Google treats this address as a copy of another page and indexes that one instead."]
      ),
      h3("Read the canonical line"),
      p(
        "The page indexing section shows the canonical Google selected. For a new page this should be its own address. If Google chose a different page, your two pages look too alike or a tag points the wrong way. Fix the content or the canonical tag, then inspect again. To see why Search Console credits clicks to that address and not to its variants, read [why Search Console credits clicks to one canonical URL](/guides/why-search-console-credits-clicks-to-one-canonical-url-when-a-counseling-practice-page-can-be-reached-at-several-addresses)."
      ),
      h2("What the live test can and cannot tell you"),
      ul(
        "It confirms that Google's inspection crawler can access the page for indexing.",
        "It does not check your sitemap or the pages that link to it.",
        "It does not check manual actions or quality guidelines.",
        "A pass is not a promise of indexing. Google says the test only confirms access.",
        "Each property has a daily limit on live inspections."
      ),
      h2("A request for indexing is optional and limited"),
      p(
        "After a live test passes, Search Console may offer a request to have the page crawled. Google states that submitting does not guarantee inclusion, that indexing usually takes about a day but can take much longer, and that a daily limit applies. For many pages the help page recommends a sitemap instead. Use the request button for one or two important pages, not for every edit."
      ),
      h2("A five-minute routine after you publish"),
      ul(
        "Open the new page in a private window and confirm it loads and shows the right title.",
        "Inspect the address and note whether it says on Google or not.",
        "Run the live test and read the canonical line.",
        "Confirm the page appears in your sitemap and that a page already on Google links to it.",
        "Write the date and the result in your change log, and look again in a week."
      ),
      p(
        "If a page stays out of the index for weeks, our guide to the [page indexing report](/guides/page-indexing-report-in-google-search-console-explained-for-a-medical-practice-website) helps you read the reasons across the whole site rather than one page at a time."
      ),
    ],
    faqs: [
      {
        q: "Why does a page I published today say it is not on Google?",
        a: "The first report shows the last indexed version, not the live page. A new page usually needs time to be crawled, so inspect again in a few days.",
      },
      {
        q: "Does a passing live test mean the page will rank?",
        a: "No. It means Google's inspection crawler can reach the page for indexing. Ranking depends on much more, including content and links.",
      },
      {
        q: "Should I request indexing for every new page?",
        a: "Reserve it for a few important pages. Google applies a daily limit and says a sitemap is the better route when you have many pages.",
      },
      {
        q: "What if Google picked a different canonical?",
        a: "Compare the two pages. If they are close copies, make the new one clearly different or merge them. If a tag points elsewhere by mistake, correct it.",
      },
      {
        q: "Who needs access to do this?",
        a: "Someone with a verified user role on the Search Console property. Give a vendor the lowest level that lets them inspect pages.",
      },
    ],
    citations: [GSC_INSPECT],
    links: [
      { href: "/guides/how-to-read-google-search-console-for-a-medical-practice-website", label: "How to Read Google Search Console", description: "The main reports in plain words." },
      { href: "/guides/page-indexing-report-in-google-search-console-explained-for-a-medical-practice-website", label: "Page Indexing Report Explained", description: "Why pages are not indexed." },
      { href: "/guides/search-console-email-alerts-and-who-should-receive-them-at-a-medical-practice", label: "Search Console Email Alerts", description: "Who should receive them." },
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2236
  {
    slug: "search-console-removals-tool-for-an-outdated-page-on-a-medical-practice-website",
    keyword: "using the Search Console removals tool for an outdated page of a medical practice website",
    category: "How-to",
    title: "Search Console Removals Tool for an Outdated Practice Page",
    metaTitle: "Search Console Removals Tool for an Outdated Practice Page",
    metaDescription:
      "What the Search Console Removals tool does for an outdated page on a medical practice site, how long it lasts, and the permanent fix. (561) 291-2681.",
    answer:
      "The Removals tool in Search Console hides a page from Google results for about six months. It does not delete the page or stop Google crawling it. For a permanent fix, remove the page and return a not found or gone status, or redirect it, then use the tool only to speed up the hiding.",
    author: "Liam Costello",
    publishDate: "2026-11-30T15:10:00Z",
    dateModified: "2026-11-30",
    readMinutes: 5,
    sections: [
      h2("The situation this guide covers"),
      p(
        "A provider left, a service was discontinued or an old price sheet was posted by mistake, and the page still shows in Google. A patient clicks it and finds wrong information. You want it gone quickly. The Removals tool exists for this, but it works differently from what most owners expect."
      ),
      h2("What Google says the tool does"),
      p(
        "Google's help page describes Temporary Removals as hiding a URL from Search results for properties you own in Search Console. A successful request lasts only about six months. The page states that blocking a URL this way does not prevent Google from crawling it, only from showing it in Search results."
      ),
      p(
        "So the tool is a first aid step. If the page itself is still live and unchanged, it can return to results when the six months end. The tool also affects Google Search only; other search engines are not told anything."
      ),
      h3("Two tools with similar names"),
      table(
        ["Tool", "Who uses it and for what"],
        ["Temporary Removals", "A verified site owner hides a page or folder on their own property for about six months."],
        ["Refresh Outdated Content", "Anyone, owner or not, can ask Google to update a result for a page that has changed or no longer exists."],
        ["SafeSearch reports", "Anyone can report a URL as adult content so Google can review it. This is not for outdated practice pages."]
      ),
      h2("The permanent fix comes first"),
      p(
        "Google's guidance for making a removal permanent is to do one of the following after you remove or update the content: return a 404 or 410 status, block access by requiring a password, or add a noindex meta tag, which Google notes is less secure than the other methods. Google says not to use robots.txt as a blocking mechanism."
      ),
      p(
        "For a practice site the cleanest options are usually these two. If another page replaces the old one, redirect to it, as our guide on [redirects when removing a service or provider page](/guides/redirects-when-removing-a-service-or-provider-page-on-a-medical-practice-website) explains. If nothing replaces it, let the address return not found."
      ),
      h2("A safe order of steps"),
      ul(
        "Decide whether the content should be updated, merged into another page or removed.",
        "Make the permanent change on the website first and confirm it in a private window.",
        "If the old page is causing harm today, file a temporary removal for that exact address in Search Console.",
        "Note the date. Six months later, confirm the address now returns not found or redirects.",
        "Check that no internal link, sitemap entry or directory listing still points at the old address."
      ),
      h3("Do not hide a page you still need"),
      p(
        "A temporary removal applies to the address you submit, and a prefix option can cover a whole folder. Double check the address before you send it. Hiding the main service page by accident is a bigger problem than the outdated page you wanted to remove."
      ),
      h2("Files and documents count too"),
      p(
        "Old PDFs, such as a retired intake form, appear in results just like pages do. The same logic applies, and our guide to [retiring old PDF forms and outdated documents](/guides/retiring-old-pdf-forms-and-outdated-documents-still-indexed-on-a-medical-practice-website) covers the steps for a practice. Whenever a patient could act on outdated instructions, treat it as a same-day fix."
      ),
    ],
    faqs: [
      {
        q: "Does the Removals tool delete my page?",
        a: "No. It hides the address from Google Search for about six months. The page stays on your site until you change or remove it yourself.",
      },
      {
        q: "What happens after six months?",
        a: "If the page is still live and indexable, it can return to results. That is why the permanent change on your website matters more than the tool.",
      },
      {
        q: "Can I remove a page that I do not own?",
        a: "Not with the owner tool. Google offers a separate Refresh Outdated Content tool for pages that have changed or no longer exist, and you do not need to own the site to use it.",
      },
      {
        q: "Should I block the old page in robots.txt?",
        a: "Google advises against using robots.txt as a blocking mechanism. Return not found, gone or a redirect instead.",
      },
      {
        q: "Is noindex enough?",
        a: "It can work, but Google calls it less secure than a not found status or a password. Use it only when you need the page to stay live for people with the link.",
      },
    ],
    citations: [GSC_REMOVALS],
    links: [
      { href: "/guides/redirects-when-removing-a-service-or-provider-page-on-a-medical-practice-website", label: "Redirects When Removing A Page", description: "Send visitors to the right place." },
      { href: "/guides/retiring-old-pdf-forms-and-outdated-documents-still-indexed-on-a-medical-practice-website", label: "Retiring Old PDF Forms", description: "Clean up old documents." },
      { href: "/guides/deciding-whether-to-keep-update-merge-or-remove-an-old-blog-post-on-a-medical-practice-website", label: "Keep, Update, Merge Or Remove A Post", description: "A decision guide for old content." },
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2237
  {
    slug: "prenatal-care-referral-wording-page-for-a-family-medicine-practice-without-clinical-claims",
    keyword: "a prenatal care referral wording page for a family medicine practice that points to the patient's own obstetric clinician",
    category: "Checklist",
    title: "Prenatal Care Referral Wording Page for a Family Medicine Practice",
    metaTitle: "Prenatal Care Referral Page for a Family Medicine Practice",
    metaDescription:
      "How a family medicine practice can word a page for patients who think they are pregnant and need to reach their own obstetric clinician. (561) 291-2681.",
    answer:
      "A prenatal referral page for a family medicine practice should say what the office does at the first call, who the patient contacts for ongoing pregnancy care, and how records move between offices. It states the practice's own role in plain words and points to the patient's chosen obstetric clinician without clinical advice.",
    author: "Gio LaRoche",
    publishDate: "2026-11-30T15:15:00Z",
    dateModified: "2026-11-30",
    readMinutes: 5,
    sections: [
      h2("The question this page answers"),
      p(
        "A patient who thinks she may be pregnant often calls her family doctor first because that is the office she already knows. The front desk then has to explain who sees her next. Without a page, the answer changes by the person who picks up the phone. With a page, every caller hears the same steps."
      ),
      p(
        "Your practice may or may not provide pregnancy care. Write only what is true for your office. This guide covers wording, not medicine, and nothing here is clinical advice."
      ),
      h2("What a public source says about starting care"),
      p(
        "The National Institute of Child Health and Human Development explains on its prenatal care page that women who suspect they may be pregnant should schedule a visit with their health care provider to begin prenatal care. It also says prenatal visits usually include a physical exam, weight checks and a urine sample, and that blood tests or imaging may follow depending on the stage."
      ),
      p(
        "Your page does not need to repeat those details. It can link to the NICHD page for patients who want background and keep its own text about logistics: who to call, who to see and what to bring."
      ),
      h2("Choose one of three honest paths"),
      table(
        ["If your practice does this", "Say this on the page"],
        ["Refers all pregnancy care to an obstetric office", "We help you reach your own obstetric clinician. We can send the records that office asks for."],
        ["Shares care with an obstetric office", "Your obstetric clinician leads pregnancy care. We stay your primary care office for your other health needs."],
        ["Provides some early visits", "Describe exactly which visit types you offer and which you send elsewhere. Do not imply more than the office provides."]
      ),
      h3("Say what the first call will do"),
      p(
        "Tell the patient what the front desk will ask: her name, date of birth, phone number and preferred obstetric clinician if she has one. Say what the office will not do over the phone, such as give medical advice. If a patient needs urgent help, the page should point to emergency services, not to a form."
      ),
      h2("Records and referrals"),
      p(
        "Patients often assume their family doctor and obstetric office share files automatically. Say how it really works at your practice. If the obstetric office sends a request, name who handles it, using the language in your [medical records request page](/guides/medical-records-request-page-for-a-practice-how-patients-ask-for-their-records). If the patient needs a formal referral, link to your [specialist referral request page](/guides/specialist-referral-request-page-for-patients-of-a-primary-care-practice)."
      ),
      ul(
        "Name the office hours for referral questions.",
        "State the usual time the office needs to send records, only if you track it.",
        "Say whether a portal message or a phone call is the better channel.",
        "Do not mention weeks, tests, vitamins or any medical guidance."
      ),
      h2("Keep it kind and brief"),
      p(
        "A short, warm opening line works better than a policy tone. Add a tappable phone number and the office address, and link the page from your women's health and new patient pages. If you already have a [women's health visit page](/guides/womens-health-visit-page-for-a-primary-care-practice-without-clinical-claims), make sure the two pages describe the same services."
      ),
    ],
    faqs: [
      {
        q: "Should the page say the practice provides prenatal care?",
        a: "Only if it does, and then name the exact visits. If your office refers pregnancy care elsewhere, say that plainly and describe how you help.",
      },
      {
        q: "Can the page list what happens at a first prenatal visit?",
        a: "Link to a public source such as the NICHD page instead. Your page covers your own logistics so it never contradicts a clinician's advice.",
      },
      {
        q: "What about patients who do not have an obstetric clinician yet?",
        a: "Say how the front desk helps, for example by sharing the patient's chosen office or by pointing to the plan's directory, without recommending one over another.",
      },
      {
        q: "Do we need to mention emergencies?",
        a: "Yes. One line telling patients to call emergency services for urgent symptoms, rather than use the web form, is a sensible safeguard.",
      },
      {
        q: "Who should read the finished page?",
        a: "The practice's clinical lead and the front desk lead, so the words match what actually happens on a call.",
      },
    ],
    citations: [NICHD_PRENATAL],
    links: [
      { href: "/guides/womens-health-visit-page-for-a-primary-care-practice-without-clinical-claims", label: "Women's Health Visit Page", description: "Describe visits without clinical claims." },
      { href: "/guides/specialist-referral-request-page-for-patients-of-a-primary-care-practice", label: "Specialist Referral Request Page", description: "How patients ask for a referral." },
      { href: "/guides/medical-records-request-page-for-a-practice-how-patients-ask-for-their-records", label: "Medical Records Request Page", description: "How patients ask for records." },
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2238
  {
    slug: "end-of-session-rebooking-and-payment-steps-page-for-a-counseling-practice-without-amounts",
    keyword: "an end-of-session rebooking and payment steps page for a counseling practice without amounts",
    category: "Checklist",
    title: "End-of-Session Rebooking and Payment Steps Page for Counseling",
    metaTitle: "End-of-Session Rebooking and Payment Steps Page, Counseling",
    metaDescription:
      "How a counseling practice can explain the end of a session, rebooking and paying, in plain steps and without publishing any amounts. (561) 291-2681.",
    answer:
      "An end-of-session page walks a client through what happens in the last five minutes: choosing the next appointment, how payment is taken, and how a receipt arrives. It lists steps, not amounts. Fees live on one page only. The goal is a calm close to every session instead of a rushed one at the desk.",
    author: "Liam Costello",
    publishDate: "2026-11-30T15:20:00Z",
    dateModified: "2026-11-30",
    readMinutes: 5,
    sections: [
      h2("Why the end of the session needs its own page"),
      p(
        "The last minutes of a session carry two jobs that have nothing to do with counseling: finding the next time and settling the bill. When they are not explained in advance, clients feel rushed, clinicians run over and the front desk answers the same questions every day."
      ),
      p(
        "A short page gives the client a picture before the first visit. It also gives staff something to point to. This guide covers the wording only. Your fee page keeps the figures, as our guides on [payment methods and card on file](/guides/payment-methods-and-card-on-file-policy-page-for-a-counseling-practice) and [payment plan wording](/guides/payment-plan-wording-page-for-a-counseling-practice-without-amounts) describe."
      ),
      h2("Lay the steps out in order"),
      table(
        ["Step", "Plain wording for the page"],
        ["1. Next appointment", "Before you leave, your clinician or the front desk offers the next time. You can also book later from the portal or by phone."],
        ["2. Payment", "Say how payment happens: card on file, card at the desk, or an invoice. Name only the methods you really use."],
        ["3. Receipt", "Tell clients how a receipt or superbill is sent and where to ask for one."],
        ["4. Changes", "Link to your cancellation and reschedule page for anything that comes up before the next visit."]
      ),
      h3("Say which steps are optional"),
      p(
        "Some practices book the next session at the end of each visit. Others let clients choose later. Whichever you do, say it plainly so a client who wants time to check a calendar does not feel pushed. A line such as you may also book later from the portal removes the pressure. When a client books later from home instead, send them to a [returning-client scheduling page for a counseling practice](/guides/returning-client-scheduling-page-for-a-counseling-practice-that-explains-how-to-book-a-follow-up-session-without-sharing-details) that asks for a name and a time and nothing more."
      ),
      h2("What a federal source says about cost information"),
      p(
        "The Centers for Medicare and Medicaid Services explains on its medical bill rights page that providers usually must give a good faith estimate of expected costs to a person who does not use insurance, when that person schedules care at least three business days ahead or asks for one. The same page says a person may be able to dispute a bill that is far above the estimate and can submit a complaint if a provider is not following the rules."
      ),
      p(
        "That is the government's summary, not advice for your practice. Ask your attorney or billing advisor how it applies to you. For the web page, the safe move is to say who can answer cost questions and by which channel, and to link to the CMS page for clients who want to know their rights."
      ),
      h2("Wording that keeps the tone calm"),
      ul(
        "Use we and you, and short sentences.",
        "Avoid words such as owed, overdue or collections on this page. Those belong on a separate billing notice.",
        "Never mention a client's balance, diagnosis or session notes.",
        "End with a tappable phone number for billing questions."
      ),
      h2("Link it where clients will look"),
      p(
        "Add the page to the confirmation email for a new client, the fees page and the portal help page. If clients see statements through an insurance plan, point them to the [insurance statements and billing privacy page](/guides/insurance-statements-and-billing-privacy-page-for-a-counseling-practice-what-the-policyholder-may-see) so they know what a policyholder may see. Then check the page against what staff actually say on the desk once a quarter."
      ),
    ],
    faqs: [
      {
        q: "Should the page show the session fee?",
        a: "No. Keep the figures on your fee page only and link to it. Two places mean two things to update and a chance that they disagree.",
      },
      {
        q: "Do we have to book the next session at the end?",
        a: "That is your practice's choice. Whatever you choose, state it so clients know whether they will be asked before they leave.",
      },
      {
        q: "How do we describe payment for clients without insurance?",
        a: "Describe the method and timing, and tell them who to ask about estimates. Link to the CMS page for the federal summary and let your advisor decide the rest.",
      },
      {
        q: "Where do late fees go?",
        a: "In your cancellation and billing policies, not here. This page should stay calm and procedural.",
      },
      {
        q: "How often should it be reviewed?",
        a: "Whenever payment methods or booking tools change, and at least every quarter alongside the fee page.",
      },
    ],
    citations: [CMS_BILL_RIGHTS],
    links: [
      { href: "/guides/payment-methods-and-card-on-file-policy-page-for-a-counseling-practice", label: "Payment Methods And Card On File", description: "State methods you really use." },
      { href: "/guides/cancellation-and-no-show-policy-page-for-a-therapy-practice", label: "Cancellation And No-Show Policy", description: "Clear rules for changes." },
      { href: "/guides/hsa-and-fsa-card-payments-page-for-a-counseling-practice", label: "HSA And FSA Card Payments", description: "Wording for card questions." },
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2239
  {
    slug: "long-distance-family-caregiver-page-for-a-primary-care-practice-coordinating-a-parents-visits",
    keyword: "a long-distance caregiver coordinating a parent's primary care visits page",
    category: "Checklist",
    title: "Long-Distance Family Caregiver Page for a Primary Care Practice",
    metaTitle: "Long-Distance Caregiver Page for a Primary Care Practice",
    metaDescription:
      "How a primary care practice can help an out-of-town son or daughter coordinate a parent's visits, with permission, in plain words. (561) 291-2681.",
    answer:
      "A long-distance caregiver page tells an out-of-town family member how to help a parent with primary care visits: how the patient gives permission, how to join a visit by phone or video, and who at the office to call. It never promises that staff will share records without the patient's consent.",
    author: "Gio LaRoche",
    publishDate: "2026-11-30T15:25:00Z",
    dateModified: "2026-11-30",
    readMinutes: 5,
    sections: [
      h2("Who is searching for this"),
      p(
        "A daughter in another state types her mother's practice name into a phone and wonders how to help with the next appointment. She cannot drive her mother, and she does not know who to call. She is not the patient, and the office cannot tell her anything until the patient says so."
      ),
      p(
        "A page written for that daughter saves the front desk a stream of confusing calls. It also protects the patient, because it sets out the permission steps before anyone asks for information."
      ),
      h2("What a federal source calls long-distance caregiving"),
      p(
        "The National Institute on Aging says a person who lives an hour or more away from someone who needs care is a long-distance caregiver. Its article lists tasks such as helping with insurance claims, serving as an information coordinator, and finding, organizing and updating important paperwork and records."
      ),
      p(
        "The article also suggests keeping a shared list of important phone numbers, setting up a shared online calendar, and, with permission, attending the person's telehealth visits. Those three ideas fit a practice page well, because each one is something the office can support."
      ),
      h2("What the page should offer, step by step"),
      table(
        ["Need", "What the page says"],
        ["Permission", "The patient tells the office who may receive information. Explain how the patient does this at your practice and link to your authorization form."],
        ["Joining a visit", "With the patient's permission the family member may join by phone or video. Say how to ask for this ahead of time."],
        ["Reminders", "Explain whether a second contact may receive appointment reminders, and what the reminder contains."],
        ["Questions", "Give one phone number and one portal option for caregiver questions, and say which is faster."]
      ),
      h3("Keep the patient in charge"),
      p(
        "The first line of the page should say that the patient decides who is involved. Our guide to a [caregiver and family member communication policy page](/guides/caregiver-and-family-member-communication-policy-page-for-a-medical-practice) explains how to word that respectfully. Avoid saying the office will talk to any relative who calls."
      ),
      h2("Make a remote visit practical"),
      p(
        "If your practice offers video visits, link to your [telehealth visit instructions for primary care](/guides/telehealth-visit-instructions-page-for-a-primary-care-practice) and explain that a family member may need a separate link or a phone bridge. Describe who starts the call and what happens if the connection drops. A page that says call the front desk if the video fails is more useful than a long technical explanation."
      ),
      ul(
        "Ask the patient to tell the office before the visit, not during it.",
        "Suggest the caregiver write a short list of questions to share with the patient.",
        "Remind the family member to have the patient's phone number ready in case of a dropped call.",
        "Offer a phone-only option for a patient who cannot use video."
      ),
      h2("Design details for older readers"),
      p(
        "Many readers will be older adults or their children reading on a phone. Use large text, a tappable phone number at the top, and short sentences. Our guide on [senior-friendly website layout with large text and caregiver access](/guides/senior-friendly-website-layout-for-a-primary-care-practice-with-large-text-and-caregiver-access) covers the layout points. Place a link to the page from your new patient page, your portal help page and your contact page."
      ),
    ],
    faqs: [
      {
        q: "Can the office talk to a family member without the patient's permission?",
        a: "The page should not promise that. Say the patient decides, and explain how the patient gives permission. Your compliance advisor can confirm the details for your practice.",
      },
      {
        q: "Can a family member join a visit by phone?",
        a: "Only if your practice allows it and the patient agrees. State your rule plainly and say how to request it before the visit.",
      },
      {
        q: "Should we list paperwork the caregiver can help with?",
        a: "A short list is fine. Insurance forms, medication lists and appointment calendars are common examples, as the NIA article notes for caregivers in general.",
      },
      {
        q: "What if the patient has a legal representative?",
        a: "Say the office will ask for the representative's documents and link to your contact page. Do not interpret the documents on the web page.",
      },
      {
        q: "Where should this page be linked?",
        a: "From the new patient page, the contact page, and any page about older adults or telehealth visits.",
      },
    ],
    citations: [NIA_LDC],
    links: [
      { href: "/guides/caregiver-and-family-member-communication-policy-page-for-a-medical-practice", label: "Caregiver Communication Policy Page", description: "Word permission respectfully." },
      { href: "/guides/telehealth-visit-instructions-page-for-a-primary-care-practice", label: "Telehealth Visit Instructions", description: "Help patients join a video visit." },
      { href: "/guides/senior-friendly-website-layout-for-a-primary-care-practice-with-large-text-and-caregiver-access", label: "Senior-Friendly Website Layout", description: "Large text and caregiver access." },
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2240
  {
    slug: "setting-up-ga4-key-events-for-phone-calls-and-form-requests-on-a-counseling-practice-website",
    keyword: "setting up GA4 key events for phone calls and form requests on a counseling practice website",
    category: "How-to",
    title: "Set Up GA4 Key Events for Calls and Forms on a Counseling Site",
    metaTitle: "GA4 Key Events for Calls and Forms, Counseling Website",
    metaDescription:
      "How a counseling practice marks phone taps and contact form requests as GA4 key events, without sending names or health details. Call (561) 291-2681.",
    answer:
      "In Google Analytics 4, a key event is any event you mark as important to your business. A counseling practice usually marks two: a tap on the phone number and a completed contact form request. Create each event first, send no names or health details with it, then mark it as a key event.",
    author: "Liam Costello",
    publishDate: "2026-11-30T15:30:00Z",
    dateModified: "2026-12-11",
    readMinutes: 5,
    sections: [
      h2("What a key event is"),
      p(
        "Google Analytics Help defines a key event as an event that measures an action that is particularly important to the success of your business. Any event your site collects can become one. Once marked, it appears in reports as a key event count, so you can see which pages and sources lead to a call or a request."
      ),
      p(
        "For a counseling practice the actions that matter are not page views. They are a visitor tapping the phone number and a visitor sending the contact form. Everything else on the site exists to lead to those two."
      ),
      h2("Create the event before you mark it"),
      p(
        "Google's page describes an Event to Key Event flow: first an event must exist, then you mark it. If you have not set up the property at all, read our guide to [setting up Google Analytics 4 for a medical practice](/guides/how-to-set-up-google-analytics-4-for-a-medical-practice) first."
      ),
      table(
        ["Action to measure", "What to record"],
        ["Tap on the phone number", "An event fired when the tel link is tapped, with no caller details. See our guide to [tracking phone calls from a medical website](/guides/tracking-phone-calls-from-a-medical-website)."],
        ["Contact form request", "An event fired on the thank-you page that appears after a successful send, not when the button is clicked."],
        ["Online booking", "An event on the booking confirmation page, if you use a scheduling tool."]
      ),
      h3("Fire on the thank-you page"),
      p(
        "Count a form request only when the visitor lands on the confirmation page. A click on the submit button can happen even when the form fails, which inflates the number. A thank-you page that only appears after a real send gives you an honest count. If the confirmation page sits on a vendor's domain, [cross-domain measurement](/guides/setting-up-cross-domain-measurement-in-google-analytics-so-one-visit-is-not-counted-as-two-when-a-practice-sends-people-to-a-scheduling-domain) has to be set up first, or the event will not belong to the same visit."
      ),
      h2("Keep health details out of the event"),
      p(
        "Never put a name, phone number, email address, message text or reason for visit into an event. A counseling practice should send only the event name and the page. Our guide to [HIPAA-safe tracking for a medical website](/guides/hipaa-safe-tracking-for-a-medical-website) explains what to leave out. If your developer proposes capturing the form fields for convenience, say no. Before a form event is marked as a key event, it helps to know the name Google recommends, which [the generate_lead recommended event guide](/guides/the-generate-lead-recommended-event-for-a-form-request-in-google-analytics-on-a-counseling-practice-website) explains for a counseling practice form."
      ),
      h2("Mark the events as key events"),
      p(
        "Open Admin for the property and find the Events area. When your event has appeared in the list, switch on the option that marks it as a key event. The labels in Google's interface change from time to time, so follow the on-screen wording. An event can take a day or so to show up before it can be marked."
      ),
      ul(
        "Test with the live Realtime report: tap the number on your phone and watch the event appear.",
        "Submit a test request using an agreed test name, and remove it from your inbox afterward.",
        "Mark only the two or three events that equal a patient inquiry, not every click.",
        "Exclude staff traffic so internal tests do not count, as our guide on [excluding staff and internal traffic from GA4](/guides/excluding-staff-and-internal-traffic-from-google-analytics-4-on-a-medical-practice-website) shows."
      ),
      h2("Where the numbers show up"),
      p(
        "Google says reports such as Landing pages and User acquisition include a Key events column, and the Advertising section shows how credit spreads across touchpoints. If you run Google Ads, a key event can also become a Google Ads conversion. Review the counts monthly with the [GA4 monthly reports guide](/guides/how-to-read-google-analytics-4-reports-each-month-for-a-medical-practice) and compare them with the real number of calls and requests the office logged. To judge whether a quiet page still produced contact, read its engagement time and scroll event beside the key events, as shown in [reading engagement time and scrolling on a service page](/guides/reading-engagement-time-and-scrolling-on-a-service-page-in-google-analytics-to-see-whether-visitors-read-it-at-a-counseling-practice). Google also applies the property's retention period to key events data, which [the Google Analytics 4 data retention setting for a counseling practice website](/guides/google-analytics-4-data-retention-setting-explained-for-a-counseling-practice-website-and-what-changes-in-reports) explains in plain words before you rely on a long date range. Once the phone tap event is marked as a key event, you can group everyone who fired it into a reporting-only group, as [this guide to building a Google Analytics audience of phone tappers](/guides/building-a-google-analytics-audience-of-visitors-who-tapped-to-call-without-names-or-health-details-for-a-counseling-practice) describes. Which source receives credit for a key event also depends on the property attribution settings, which [this guide to attribution settings](/guides/google-analytics-attribution-settings-and-the-reporting-attribution-model-explained-for-a-counseling-practice-website) walks through for a counseling practice."
      ),
    ],
    faqs: [
      {
        q: "Is a key event the same as a conversion?",
        a: "In Google Analytics 4 a key event is the marked event. In Google Ads, a conversion is created from it. They are related but live in different tools.",
      },
      {
        q: "Why count the thank-you page instead of the button click?",
        a: "A click can happen even when the form fails. The thank-you page appears only after a send, so it is the more honest signal.",
      },
      {
        q: "Does a phone tap equal a call?",
        a: "No. It shows intent to call. The office call log or a call tracking number shows what connected.",
      },
      {
        q: "Can we send the reason for the visit as a parameter?",
        a: "No. Send no names, messages or health details. The event name and page are enough.",
      },
      {
        q: "How long before a key event appears in reports?",
        a: "Google's page does not state a time. Allow a day or two, test in Realtime first, and check the standard reports after that.",
      },
    ],
    citations: [GA_KEY_EVENTS],
    links: [
      { href: "/guides/how-to-set-up-google-analytics-4-for-a-medical-practice", label: "How To Set Up GA4", description: "Start with the property." },
      { href: "/guides/tracking-phone-calls-from-a-medical-website", label: "Tracking Phone Calls", description: "From tel link to report." },
      { href: "/guides/hipaa-safe-tracking-for-a-medical-website", label: "HIPAA-Safe Tracking", description: "What never to send to analytics." },
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2241
  {
    slug: "sensory-friendly-or-quiet-visit-request-page-for-a-primary-care-practice",
    keyword: "a sensory-friendly or quiet visit request page for a primary care practice",
    category: "Checklist",
    title: "Sensory-Friendly or Quiet Visit Request Page for Primary Care",
    metaTitle: "Sensory-Friendly or Quiet Visit Request Page, Primary Care",
    metaDescription:
      "How a primary care practice can describe quieter, lower-stimulation visits on its website without claims and let patients ask ahead. (561) 291-2681.",
    answer:
      "A sensory-friendly visit page tells patients which adjustments the office can offer, such as a quieter room, lower lights or waiting outside until called, and how to ask for them before the visit. It lists only what the practice really does, and it never labels or diagnoses a patient.",
    author: "Gio LaRoche",
    publishDate: "2026-11-30T15:35:00Z",
    dateModified: "2026-11-30",
    readMinutes: 5,
    sections: [
      h2("What the page is for"),
      p(
        "Some patients find a busy waiting room, bright lights, strong smells or sudden noises hard to bear. A parent may know this about a child, an adult may know it about themselves, and an older patient with a hearing aid may feel the same in a loud clinic. The patient wants to know before arriving whether the office can help."
      ),
      p(
        "This page lets any patient ask for a quieter visit without having to explain a reason. It is a request page, not a medical page, so it never asks for a diagnosis."
      ),
      h2("What public sources say"),
      p(
        "The National Institute of Mental Health describes sensory differences in autistic people, such as being more or less sensitive than others to light, sound, clothing or temperature. It also says that people on the spectrum can become upset by slight changes in routine and may find transitions hard. Your page can borrow that practical idea without mentioning a diagnosis: tell patients what will happen, in what order, and where changes are possible."
      ),
      p(
        "On the legal side, the ADA.gov Title III primer says businesses covered by the ADA are required to modify policies and procedures when necessary to serve customers with disabilities, and describes this as making reasonable modifications, most of which are minor adjustments. Ask your attorney how it applies to your office. The website should simply make the request easy."
      ),
      h2("Offer only what you can really deliver"),
      table(
        ["Adjustment", "How to word it"],
        ["Wait outside or in the car", "You may wait outside until we text or call you that a room is ready."],
        ["Quieter room", "Ask us for the quietest exam room. We will do our best, depending on the day."],
        ["Lights and sounds", "We can turn off overhead lights or the room music when the exam allows. Tell the nurse at check-in."],
        ["Explain steps first", "We will tell you each step before it happens, in the order it happens."],
        ["Bring comfort items", "You are welcome to bring headphones, a blanket or a favorite object."]
      ),
      h3("Do not overpromise"),
      p(
        "Words such as always, guaranteed or silent set up a promise the office cannot keep on a busy Monday. Prefer phrases like we will try, and tell patients what happens if the quietest room is taken."
      ),
      h2("Make asking easy"),
      ul(
        "Give a phone number and a short form with only a name, a preferred contact method and a free-text request box.",
        "State that no reason or diagnosis is needed.",
        "Say how far ahead patients should ask, such as the day before, and what happens if they ask at check-in.",
        "Mention that the request will be noted in the chart only if your practice does that."
      ),
      h2("Connect it to your other access pages"),
      p(
        "Patients searching for a quieter visit are also often looking at building access. Link to your [service animal and accessibility accommodation request page](/guides/service-animal-and-accessibility-accommodation-request-page-for-a-medical-practice) and your [wheelchair and mobility access details](/guides/wheelchair-and-mobility-access-details-page-for-a-primary-care-practice-building-and-exam-rooms), and describe the waiting room honestly using the checklist in our guide on [waiting room and check-in expectations](/guides/waiting-room-and-check-in-expectations-page-for-a-primary-care-practice)."
      ),
      p(
        "Train the front desk to use the same words as the page. When a patient calls to ask for a quiet room, the person on the phone should know the options and say them in the same order."
      ),
    ],
    faqs: [
      {
        q: "Do patients need to explain why they want a quiet visit?",
        a: "No. The page should say no reason is needed. Asking for a diagnosis turns a simple request into a medical interview.",
      },
      {
        q: "Should the page mention autism?",
        a: "You can mention that many patients benefit, but avoid labels that suggest who qualifies. Describe the adjustments and let patients decide.",
      },
      {
        q: "What if the office cannot offer a quiet room that day?",
        a: "Say so on the page, and describe the alternative, such as waiting outside until called or choosing a quieter time of day.",
      },
      {
        q: "Is this page a legal requirement?",
        a: "Not a specific page. The ADA's general rule on reasonable modifications is described by ADA.gov. Ask your attorney about your duties and use the page to make requests easy.",
      },
      {
        q: "Can the request form collect health details?",
        a: "Keep it to a name, contact method and a short request. Anything more belongs in the secure portal, not a public web form.",
      },
    ],
    citations: [NIMH_ASD, ADA_TITLE3],
    links: [
      { href: "/guides/service-animal-and-accessibility-accommodation-request-page-for-a-medical-practice", label: "Accessibility Accommodation Request Page", description: "Let patients ask in advance." },
      { href: "/guides/waiting-room-and-check-in-expectations-page-for-a-primary-care-practice", label: "Waiting Room And Check-In Expectations", description: "Describe the first ten minutes." },
      { href: "/guides/wheelchair-and-mobility-access-details-page-for-a-primary-care-practice-building-and-exam-rooms", label: "Wheelchair And Mobility Access Details", description: "Building and exam room access." },
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2242
  {
    slug: "haitian-creole-contact-and-interpreter-information-page-for-a-florida-primary-care-practice",
    keyword: "a Haitian Creole contact and interpreter information page for a Florida primary care practice",
    category: "Checklist",
    title: "Haitian Creole Contact and Interpreter Page for Primary Care",
    metaTitle: "Haitian Creole Contact and Interpreter Page, Primary Care",
    metaDescription:
      "How a Florida primary care practice can publish a Haitian Creole contact and interpreter page with a qualified human translator. (561) 291-2681.",
    answer:
      "A Haitian Creole contact page gives a patient the phone number, the way to ask for a free interpreter and the booking steps, written by a qualified translator and marked with the right language tag. It is a short page in Haitian Creole, not a machine translation of the whole website.",
    author: "Liam Costello",
    publishDate: "2026-11-30T15:40:00Z",
    dateModified: "2026-12-11",
    readMinutes: 5,
    sections: [
      h2("Why a separate page can help"),
      p(
        "Many Florida communities include residents who speak Haitian Creole at home and read English with difficulty. A parent or an older relative who cannot find the phone number, or who does not know that an interpreter can be requested, may simply not call. A single page in their language, linked from the contact page, can change that."
      ),
      p(
        "This guide covers how to plan and publish the page. The Haitian Creole text itself must come from a qualified translator. Nothing in this guide supplies translated sentences. The step of having a human review any machine draft before posting is laid out in [checking a machine-translated patient form with a qualified human](/guides/checking-a-machine-translated-patient-form-with-a-qualified-human-before-a-primary-care-practice-posts-it)."
      ),
      h2("What the federal rule says about interpreters and translators"),
      p(
        "The federal regulation on language access, 45 CFR 92.201, says a covered entity must take reasonable steps to provide meaningful access to individuals with limited English proficiency. It says language assistance must be free of charge, accurate and timely. It also says the entity must offer a qualified interpreter, use a qualified translator when translation is required, and have a human translator review machine translation in certain situations. Because the offer is free and the client may still decline it, [recording a declined interpreter offer in one dated line](/guides/recording-when-a-client-declines-the-offered-interpreter-at-a-primary-care-practice-in-one-dated-line-with-who-made-the-offer) shows the short note a front desk can keep."
      ),
      p(
        "The regulation also restricts relying on an accompanying adult or a minor child to interpret, with narrow exceptions. Whether the rule applies to your practice and how is a question for your compliance advisor. For the page, the takeaway is practical: say the interpreter is free and say how to ask. Asking at booking whether a companion also needs help is one way to avoid that, and [a short booking question for companions](/guides/asking-whether-a-companion-or-family-member-also-needs-language-help-when-booking-a-visit-at-a-primary-care-practice) shows the wording. The notice that language help and aids are free also belongs on the website in a conspicuous place, and [where the language assistance notice goes on a practice website](/guides/where-the-notice-of-availability-of-language-assistance-services-and-auxiliary-aids-goes-on-a-primary-care-practice-website) lists the places the rule names. The wording a desk can use with a family where a child has started translating is in [never asking a minor child to interpret at a primary care visit](/guides/never-asking-a-minor-child-to-interpret-at-a-primary-care-visit-the-front-desk-wording-and-the-log-entry)."
      ),
      h2("What the page should contain"),
      table(
        ["Block", "Content"],
        ["Heading and first line", "Who the page is for, and that an interpreter is available at no cost to the patient."],
        ["How to call", "The office phone number as a tappable link, hours, and how to say the language when calling."],
        ["How to book", "Two or three steps, with a link to the booking form if it is in the same language."],
        ["What to bring", "A short list that matches your English first-visit page."],
        ["Back link", "A clear link back to the English contact page."]
      ),
      h3("Keep the page short and honest"),
      p(
        "Cover only what the front desk can really deliver in Haitian Creole. If interpretation is by phone service and not in person, say so. If the form is in English only, say a staff member can help fill it in. Do not claim that every staff member speaks the language. A written record of who is designated, for which language, is described in [a one-page record of qualified bilingual staff](/guides/a-one-page-record-of-which-staff-members-are-qualified-bilingual-staff-for-client-communication-at-a-primary-care-practice)."
      ),
      h2("Technical details that make it work"),
      ul(
        "Set the language of the whole page to Haitian Creole in the page code, using the language code ht.",
        "If a few Creole words appear on an English page, mark just those words with the language code. The W3C notes that this lets screen readers pronounce each language correctly.",
        "Use one language on each page. Google says it uses the visible content, not the language attribute, to detect language, and advises avoiding side-by-side translations.",
        "Give the page its own address rather than switching languages by cookie, since Google recommends separate URLs for different language versions."
      ),
      p(
        "Our guide on [declaring the language of a page and of a phrase inside it](/guides/declaring-the-language-of-a-counseling-practice-page-and-of-a-spanish-phrase-inside-an-english-page) walks through the code, and [listing languages spoken and interpreter access](/guides/how-to-list-languages-spoken-and-interpreter-access-on-a-medical-practice-website-and-profile) covers the Google profile side."
      ),
      h2("Review and keep it current"),
      p(
        "Have a second qualified reader check the finished text, ideally someone from the community you serve. Test the page on a phone, test the tappable number, and note the review date on your internal checklist. If you also serve Spanish speakers, see our [Florida bilingual SEO guide](/guides/bilingual-spanish-english-seo-for-a-florida-medical-practice) for the pattern to reuse. Remember that the desk also needs a plain routine for a companion who offers to interpret, which [the private question a front desk asks first](/guides/when-an-adult-companion-may-help-interpret-and-the-private-question-a-front-desk-asks-first-at-a-primary-care-practice) covers in everyday words. Where interpretation is by phone, the line should be tested each month, as [a setup check for a phone interpreter line at a counseling practice](/guides/a-setup-check-for-a-phone-interpreter-line-at-a-counseling-practice-so-audio-is-clear-and-staff-know-how-to-dial-it) describes."
      ),
      p(
        "The same page-by-page approach applies statewide, and what a Florida engagement includes is described on [medical SEO services in Florida](/locations/medical-seo-florida)."
      ),
    ],
    faqs: [
      {
        q: "Can we use machine translation for the page?",
        a: "The regulation cited above says machine translation of critical material must be reviewed by a qualified human translator in certain cases. Use a qualified translator for the whole page.",
      },
      {
        q: "Is the interpreter free for the patient?",
        a: "The regulation says language assistance services must be provided free of charge by covered entities. Confirm how it applies to you with your advisor, then state your own policy.",
      },
      {
        q: "Should a family member interpret?",
        a: "The regulation limits reliance on accompanying adults and minor children. The page can say that the office provides an interpreter so the family does not have to.",
      },
      {
        q: "What language code do we use?",
        a: "The code ht marks Haitian Creole. Check it with your web developer and your translator.",
      },
      {
        q: "Does the page need its own phone number?",
        a: "No. Use the main office number and say when interpreter help is available. A separate number is only worth it if staff answer it in the language.",
      },
    ],
    citations: [CFR_92_201, WCAG_312, GOOGLE_MULTI],
    links: [
      { href: "/guides/how-to-list-languages-spoken-and-interpreter-access-on-a-medical-practice-website-and-profile", label: "Languages Spoken And Interpreter Access", description: "List what you really offer." },
      { href: "/guides/declaring-the-language-of-a-counseling-practice-page-and-of-a-spanish-phrase-inside-an-english-page", label: "Declaring The Language Of A Page", description: "Language tags in plain words." },
      { href: "/guides/bilingual-spanish-english-seo-for-a-florida-medical-practice", label: "Bilingual SEO For A Florida Practice", description: "The same pattern for Spanish." },
      LOC,
    ],
  },

  // ---------------------------------------------------------------- 2243
  {
    slug: "seasonal-resident-visit-and-records-transfer-page-for-a-florida-primary-care-practice",
    keyword: "a seasonal resident visit and records transfer page for a Florida primary care practice",
    category: "Checklist",
    title: "Seasonal Resident Visit and Records Transfer Page for Florida",
    metaTitle: "Seasonal Resident Visit and Records Page, Florida",
    metaDescription:
      "How a Florida primary care practice can explain visits and records for seasonal residents who split the year between two homes. Call (561) 291-2681.",
    answer:
      "A seasonal resident page tells part-year patients how to book while in Florida, how records move between their two doctors, and what to check about their insurance plan's service area. It describes the practice's own process, not medical advice, and it links to the records request steps.",
    author: "Gio LaRoche",
    publishDate: "2026-11-30T15:45:00Z",
    dateModified: "2026-12-10",
    readMinutes: 5,
    sections: [
      h2("The patient this page serves"),
      p(
        "Many Florida practices see patients for part of the year: people who arrive in the fall and leave in the spring, and sometimes keep a doctor in another state as well. They ask the same handful of questions. Can I book before I arrive? Who has my records? Will my plan work here?"
      ),
      p(
        "A page that answers those questions in one place reduces calls in the busy winter months and gives the patient a clear path from the first search to the first visit."
      ),
      h2("Insurance: say what a public source says, and no more"),
      p(
        "Medicare.gov explains that insurance companies decide whether a Medicare Advantage plan is available to everyone with Medicare in a state or only in certain counties. It also lists moving outside the plan's service area as one reason a plan can disenroll a member. Your page does not need to interpret plans. It can tell patients to confirm with their own plan whether care in Florida is covered, and to bring their card to the first visit."
      ),
      p(
        "State plainly which plans the practice accepts, using the wording from our guide on [Medicare and Medicaid acceptance wording](/guides/medicare-and-medicaid-acceptance-wording-on-a-medical-practice-website). Do not promise that any patient's plan will pay."
      ),
      h2("Records between two offices"),
      p(
        "The federal rule on access, 45 CFR 164.524, describes an individual's right of access to inspect and obtain a copy of protected health information in a designated record set, with listed exceptions. That is a summary, not a legal opinion. The practical page lines are simple: patients may ask their other doctor to send records here, and may ask this office to send records there. Seasonal patients often ask for records on short notice, so [a simple log with the received date for a records request](/guides/a-simple-log-with-the-received-date-for-a-records-request-so-the-30-day-response-clock-is-visible-at-a-counseling-practice) helps the office keep every request on its clock. For a patient who wants the copy sent straight to a new office in another state, [the records request form with format and recipient boxes](/guides/asking-on-a-records-request-form-for-an-electronic-copy-and-for-a-copy-to-be-sent-to-a-person-the-client-names-at-a-counseling-practice) records what the rule asks for in writing."
      ),
      table(
        ["Step", "What the page tells the patient"],
        ["Before arriving", "Ask your home doctor's office how to send records to us. Give our fax or secure address from the records page."],
        ["At the first visit", "Bring your insurance card, photo ID and your medicine list. We confirm which pharmacy you use while in Florida."],
        ["Before leaving in spring", "Ask us to send a copy of this season's visit summary to your home doctor. Use the records request form."],
        ["Between seasons", "Keep your portal login so you can send a message from either state."]
      ),
      h3("Link to the details"),
      p(
        "Point patients to your [medical records request page](/guides/medical-records-request-page-for-a-practice-how-patients-ask-for-their-records) for the form, and use the language in our guide on [patients who move out of the area](/guides/patients-who-move-out-of-the-area-records-transfer-and-referral-wording-for-a-primary-care-practice) for the leaving-in-spring part of the page."
      ),
      h2("Visits and telehealth"),
      ul(
        "Say how far ahead a new seasonal patient should call to book.",
        "State whether the practice offers telehealth visits and whether a patient can use one while in another state. Your licensure rules decide this, so ask your advisor.",
        "Name the portal as the place for non-urgent questions after the patient leaves Florida.",
        "Give the address and parking details once, and link to the full location page."
      ),
      h2("Where to link it from"),
      p(
        "Link the page from your new patient page, your contact page and the [new to the area page](/guides/new-to-the-area-page-for-a-primary-care-practice-for-relocating-families-students-and-seasonal-residents). Add the practice's patient portal link, using the guidance in the [portal login page guide](/guides/patient-portal-login-page-for-a-medical-practice-how-to-make-it-findable-and-safe), so returning patients find it in the fall without calling."
      ),
      p(
        "Seasonal swings in search are one reason a Florida practice compares month with month, as explained on [healthcare SEO in Florida](/locations/medical-seo-florida)."
      ),
    ],
    faqs: [
      {
        q: "Do we need a separate page for seasonal residents?",
        a: "If a noticeable share of your patients are part-year residents, yes. One page answers the same questions the front desk hears every winter.",
      },
      {
        q: "Can the page say that a plan will cover the visit?",
        a: "No. Say patients should confirm with their own plan, and note that plan availability can depend on the state or county, as Medicare.gov explains.",
      },
      {
        q: "How do records get here from another state?",
        a: "The patient asks the other office to send them, using your fax or secure address. The page should say who at your office confirms they arrived.",
      },
      {
        q: "Should the page mention a return date?",
        a: "Invite patients to tell you when they plan to leave so you can send a visit summary to their other doctor if they ask.",
      },
      {
        q: "Does this replace the new to the area page?",
        a: "No. That page covers moving here. This one covers patients who keep two homes and need records to follow them.",
      },
    ],
    citations: [MEDICARE_PLANS, CFR_164_524],
    links: [
      { href: "/guides/patients-who-move-out-of-the-area-records-transfer-and-referral-wording-for-a-primary-care-practice", label: "Patients Who Move Out Of The Area", description: "Records transfer wording." },
      { href: "/guides/new-to-the-area-page-for-a-primary-care-practice-for-relocating-families-students-and-seasonal-residents", label: "New To The Area Page", description: "For people who just arrived." },
      { href: "/guides/medical-records-request-page-for-a-practice-how-patients-ask-for-their-records", label: "Medical Records Request Page", description: "How patients ask for records." },
      LOC,
    ],
  },
];
