import type { Guide } from "@/lib/guides";

// Pricing + comparison guides. Note: Primara does not publish its own fee (see
// app/pricing/page.tsx — scope is quoted after the audit). These pages quote
// MARKET ranges for what agencies in Florida charge, clearly framed as such,
// and point to /pricing for our own stance. Do not put a Primara price here.

export const guidesPartOne: Guide[] = [
  // ───────────────────────────────────────────────────────────────────────
  {
    slug: "how-much-does-medical-seo-cost",
    keyword: "how much does medical SEO cost",
    category: "Pricing",
    title: "How Much Does Medical SEO Cost in Florida?",
    metaTitle: "How Much Does Medical SEO Cost in Florida? (2026)",
    metaDescription:
      "What drives the price of medical SEO in Florida, the published survey figures for SEO fees, and how to compare written quotes. Call (561) 291-2681.",
    answer:
      "We know of no published survey that prices medical SEO in Florida on its own. The closest figure is Ahrefs' survey of 439 SEO providers across all industries (updated August 2024): $501 to $1,000 a month was the most common retainer, and agency retainers averaged about $3,209. Your number depends on competition in your city, your number of locations, and whether content and review work are included.",
    author: "Gio LaRoche",
    publishDate: "2026-09-21T09:00:00Z",
    dateModified: "2026-12-26",
    readMinutes: 7,
    sections: [
      {
        type: "h2",
        text: "What the price actually covers",
      },
      {
        type: "p",
        text: "Medical SEO is not one product. When an agency quotes a monthly number, that number is paying for some combination of five distinct jobs, and the quotes you are comparing very likely do not include the same five. Before comparing prices, make each agency tell you which of these they are doing, how often, and who does it.",
      },
      {
        type: "ul",
        items: [
          "Google Business Profile management — categories, services, attributes, photos, posts, and question-and-answer monitoring. This is the single highest-leverage item for a practice that depends on map pack visibility.",
          "On-site content — service pages, location pages, and answer-style pages that give Google a reason to rank you for something other than your practice name.",
          "Technical and local signals — site speed, schema markup, citation consistency across directories, and making sure the name, address, and phone number match everywhere.",
          "Review generation and response — the part most practices skip, and the part that most reliably moves map pack position.",
          "Reporting — a rank grid, call and form tracking, and a monthly read of what changed and why.",
        ],
      },
      {
        type: "h2",
        text: "Published SEO fee figures, and what each level of work includes",
      },
      {
        type: "p",
        text: "[Ahrefs' SEO pricing survey](https://ahrefs.com/blog/seo-pricing/) of 439 providers (all industries, updated August 2024) reports $501 to $1,000 as the most common monthly retainer, an average agency retainer of about $3,209, an average hourly rate of $111, and $2,501 to $5,000 as the most common project fee. It is not specific to healthcare or Florida and it is not Primara's fee. Use it to sanity check a quote, then compare the scope underneath. If budget is tight, [local pack vs organic results vs Google Ads](/guides/local-pack-vs-organic-results-vs-google-ads-for-a-medical-practice) explains which channel to fund first. Before you commit to a monthly fee, compare it against [client case studies with dates and sources](/case-studies) so you can see what a practice actually received over a stated period.",
      },
      {
        type: "table",
        headers: ["Level of work", "What it usually includes"],
        rows: [
          [
            "Profile housekeeping",
            "Occasional posts, a citation cleanup and a report. Little to show in a crowded city.",
          ],
          [
            "Managed profile and content",
            "Managed Google Business Profile, two to four content pages a month, review requests, basic rank reporting. A common starting scope for a single-location practice.",
          ],
          [
            "Full program",
            "Everything above plus a real content program, technical work on the site, structured data, conversion tracking, and a rank grid across the service area. Suited to crowded metros such as Miami, Fort Lauderdale or Tampa.",
          ],
          [
            "One-time project",
            "A project build: new site or rebuild, full schema, location pages, GBP overhaul. Usually paired with a smaller ongoing retainer afterwards.",
          ],
          [
            "Consulting or audit only",
            "Advice and audits, where your team does the implementation.",
          ],
        ],
      },
      {
        type: "h2",
        text: "Why the same work costs more in Miami than in Port St. Lucie",
      },
      {
        type: "p",
        text: "Local search is a relative game. You are not trying to hit an absolute quality bar; you are trying to be better than the three practices currently holding the map pack in your ZIP code. In Port St. Lucie that might mean a claimed profile, forty reviews, and eight decent pages. In Brickell or Coral Gables the incumbents may have six hundred reviews, a hospital system behind them, and a decade of content. The work required to pass them is several times larger, so the price is too. [What local SEO for doctors involves](/blog/what-is-local-seo-for-doctors) is the plain-language starting point.",
      },
      {
        type: "p",
        text: "Multi-location practices scale the same way. Each location needs its own profile, its own page, its own review flow, and its own reporting. Three locations is not three times the work, but it is not the same work as one either, so ask each agency to price every added location separately.",
      },
      {
        type: "h2",
        text: "Retainer or project: which one fits",
      },
      {
        type: "p",
        text: "Take the project if your site is genuinely broken, you have in-house help to keep things moving afterwards, and your market is not crowded. Take the retainer if map pack position is where your patients come from, because rankings decay. Reviews age, competitors post, Google changes how it weighs categories. A build with nobody maintaining it slides back within a few quarters. For what to expect on timing, see [how long local SEO takes for medical practices](/blog/how-long-does-local-seo-take-for-medical-practices). Comparing this fee with ad spend is easier once you know [what happens to calls when the ads are paused](/guides/what-happens-to-calls-when-you-pause-google-ads).",
      },
      {
        type: "h2",
        text: "How to judge whether the price is worth it",
      },
      {
        type: "p",
        text: "Work the math backwards from one patient. Take your average new-patient value over the first twelve months, multiply by your close rate on inbound calls, and ask how many additional new patients per month the engagement has to produce to pay for itself. Run that with your own numbers for each quote. If an agency cannot tell you what number they are aiming at, that is the problem, not the price. Statewide pricing varies with the number of locations and how competitive the market is, and our page on [medical SEO for Florida practices](/locations/medical-seo-florida) explains how an engagement is sequenced and what each month includes.",
      },
      {
        type: "callout",
        text: "The number we hold ourselves to: one new private-pay patient per month should cover the entire engagement. If the math does not work for your market, we say so before you commit.",
      },
      {
        type: "h2",
        text: "Red flags in a medical SEO quote",
      },
      {
        type: "ul",
        items: [
          "A guaranteed number-one ranking. Google's own guidance is explicit that no one can guarantee ranking, and a promise like that usually means paid placement or nothing at all.",
          "A long contract with no exit. A three-month runway is fair because that is how long profile and review changes take to register. A twelve-month lock is not.",
          "No access to your own assets. You should own the Google Business Profile, the domain, the analytics property, and the ad accounts. Always.",
          "Reporting that shows traffic but never calls, forms, or booked appointments.",
          "Review gating — asking happy patients for a review and routing unhappy ones to a private form. The Federal Trade Commission's rule on consumer reviews treats that as a deceptive practice.",
        ],
      },
      {
        type: "h2",
        text: "What we do instead of publishing a flat rate",
      },
      {
        type: "p",
        text: "Primara quotes after an audit, because scope is the price. The audit shows the competitor set in your actual ZIP code, the review gap, the profile configuration, and what has to be true for you to enter the top three. Then there is a number. You can see how we think about that on our pricing page, and the audit itself is free. Whatever the price, read the written proposal using [how to read a marketing proposal and spot guaranteed ranking promises](/guides/how-to-read-a-marketing-proposal-for-a-medical-practice-and-spot-guaranteed-ranking-promises) so you know exactly what you are buying and how you can leave.",
      },
    ],
    faqs: [
      {
        q: "How much does medical SEO cost per month in Florida?",
        a: "There is no published Florida healthcare benchmark we can point to. Ahrefs surveyed 439 SEO providers across all industries (updated August 2024) and found $501 to $1,000 a month was the most common retainer, with agency retainers averaging about $3,209. Ask each agency to write down the deliverables, then compare the price for the same list.",
      },
      {
        q: "How long before medical SEO pays for itself?",
        a: "Google Business Profile changes and review velocity typically show movement in thirty to sixty days. Content and authority work takes four to six months. Plan on three months before the first meaningful rank report and six to nine months before the engagement is clearly paying for itself in booked patients.",
      },
      {
        q: "Is medical SEO cheaper than Google Ads?",
        a: "Over a year, usually yes. Ads stop producing the day you stop paying, and what a click costs depends on your specialty and city, so check the estimates in Google Keyword Planner for your own search terms. SEO costs more up front relative to results but the asset persists. Most practices we work with run both, with ads carrying demand while the organic work matures.",
      },
      {
        q: "Should I hire an in-house marketer instead?",
        a: "The U.S. Bureau of Labor Statistics reports a national median wage of $78,760 a year (May 2025) for market research analysts and marketing specialists, before benefits, tools and training. One hire also brings generalist skills and not necessarily healthcare local search. Compare that figure with written agency quotes for the same list of tasks.",
      },
      {
        q: "What should never be included in the price?",
        a: "Buying reviews, gating reviews, creating duplicate Google Business Profiles, or any promise of guaranteed rankings. All three review practices can get a profile suspended, and the FTC's consumer review rule treats paid and gated reviews as deceptive. Walk away from any quote that includes them.",
      },
    ],
    citations: [
      {
        publisher: "Google",
        label: "Improve your local ranking on Google",
        href: "https://support.google.com/business/answer/7091",
      },
      {
        publisher: "Google Search Central",
        label: "How to choose an SEO",
        href: "https://developers.google.com/search/docs/fundamentals/do-i-need-seo",
      },
      {
        publisher: "Federal Trade Commission",
        label: "Rule on the Use of Consumer Reviews and Testimonials",
        href: "https://www.ftc.gov/legal-library/browse/rules/rulemaking-use-consumer-reviews-testimonials",
      },
      { publisher: "Ahrefs", label: "SEO pricing survey of 439 providers", href: "https://ahrefs.com/blog/seo-pricing/" },
      { publisher: "U.S. Bureau of Labor Statistics", label: "Market research analysts and marketing specialists", href: "https://www.bls.gov/ooh/business-and-financial/market-research-analysts.htm" },
    ],
    links: [
      { href: "/guides/how-long-does-local-seo-take-for-a-medical-practice", label: "How Long Does Local SEO Take for a Medical Practice?", description: "The timeline question that usually comes right after the cost question." },
      { href: "/guides/keyword-research-for-a-medical-practice-seo-campaign", label: "Keyword Research for a Medical Practice SEO Campaign", description: "What a quoted SEO budget is actually spent building toward." },
      { href: "/guides/how-to-pick-a-healthcare-marketing-agency", label: "How to Pick a Healthcare Marketing Agency", description: "Once cost is on the table, the questions that separate a good agency from a bad one." },
      {
        href: "/services/local-seo-for-medical-practices",
        label: "Local SEO for Medical Practices",
        description: "The service this page is describing — what we actually do each month.",
      },
      {
        href: "/locations/medical-seo-west-palm-beach",
        label: "Medical SEO in West Palm Beach",
        description: "Competitor set, review benchmarks, and map pack reality for Palm Beach County.",
      },
      {
        href: "/locations/medical-seo-florida",
        label: "Medical SEO in Florida",
        description: "Statewide view — how pricing shifts between metro and secondary markets.",
      },
      {
        href: "/guides/therapist-marketing-pricing",
        label: "Therapist Marketing Pricing",
        description: "The same cost question for a solo or group mental health practice.",
      },
      {
        href: "/guides/medical-practice-website-cost",
        label: "What a Medical Practice Website Costs",
        description: "One-time build pricing and what actually drives it.",
      },
          {
        href: "/guides/get-a-medical-practice-into-ai-search-answers",
        label: "How to get a medical practice into AI search answers",
        description:
          "What makes ChatGPT, Perplexity and AI Overviews name a practice — entities, schema and citations.",
      },
      {
        href: "/guides/google-ads-cost-for-a-medical-practice",
        label: "Google Ads Cost for a Medical Practice",
        description: "The paid-media side of this same budgeting question.",
      },
      {
        href: "/guides/multi-location-medical-practice-seo-playbook",
        label: "Multi-Location Medical Practice SEO Playbook",
        description: "How this cost and effort scales once a practice has more than one office.",
      },
      {
        href: "/guides/local-citation-building-checklist-for-a-medical-practice",
        label: "Local Citation Building Checklist",
        description: "One of the specific line items this budget usually covers.",
      },
      {
        href: "/guides/how-to-run-a-local-seo-audit-for-a-medical-practice",
        label: "How to Run a Local SEO Audit for a Medical Practice",
        description: "What should be checked before any of this budget gets spent.",
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────
  {
    slug: "therapist-marketing-pricing",
    keyword: "therapist marketing pricing",
    category: "Pricing",
    title: "Therapist Marketing Pricing: How to Set Your Budget",
    metaTitle: "Therapist Marketing Pricing and Budget Guide | Primara",
    metaDescription:
      "How solo therapists and group practices can set a marketing budget from their own numbers: directories, local SEO, ads and a website. (561) 291-2681.",
    answer:
      "We know of no reliable published figure for what Florida therapists spend on marketing, so set the budget from your own numbers: what one client is worth to you, how many new clients you need each month, and what each channel costs per inquiry. One fixed reference point is Psychology Today, whose sign-up page listed $29.95 a month on December 26, 2026. Local SEO and a Google Business Profile take more work and build something you keep.",
    author: "Liam Costello",
    publishDate: "2026-09-21T09:00:00Z",
    dateModified: "2026-12-26",
    readMinutes: 7,
    sections: [
      {
        type: "h2",
        text: "The four things therapists spend on",
      },
      {
        type: "table",
        headers: ["Channel", "How it is priced and what you get"],
        rows: [
          [
            "Directory listing",
            "A monthly fee per clinician; Psychology Today listed $29.95 on December 26, 2026. Steady but shrinking referral volume, zero ownership, and you are listed next to every competitor in your ZIP code. Fine as a floor, poor as a strategy.",
          ],
          [
            "Google Business Profile + local SEO",
            "A monthly fee set by the scope of work, usually higher for a group. Builds an asset you own. This is where 'therapist near me' searches land.",
          ],
          [
            "Google Ads",
            "Ad spend paid to Google, plus management. Check Keyword Planner for click estimates on your own terms. Immediate, but it stops the day the card stops.",
          ],
          [
            "Website build",
            "A one-time fee for a real site with service pages, scheduling, and schema. A template site from a practice-management vendor is cheaper and ranks accordingly.",
          ],
        ],
      },
      {
        type: "h2",
        text: "Why a directory is not a marketing plan",
      },
      {
        type: "p",
        text: "Directory listings work the way a phone book worked. You pay for placement in a list you do not control, next to everyone you compete with, and the moment you stop paying you disappear. They are worth keeping as a source of matched-insurance referrals. They are not worth being your only channel, because the practices that grow past full caseload are the ones that own the search result instead of renting a spot inside someone else's. For a side-by-side look, see [Psychology Today versus Google SEO for therapists](/blog/psychology-today-vs-google-seo-for-therapists). To compare a listing with your own website in numbers, [work out the cost of one new inquiry from each](/guides/working-out-the-cost-of-one-new-inquiry-from-the-website-compared-with-a-directory-listing-for-a-counseling-practice) over the same three months.",
      },
      {
        type: "p",
        text: "The alternative is not more expensive than people assume. A claimed, correctly categorized Google Business Profile with a steady trickle of reviews will out-produce a directory listing in most Florida cities within a year, and it costs nothing but the work. [Google Business Profile for mental health therapists](/blog/google-business-profile-for-mental-health-therapists) explains the setup. Fee differences between licensed and pre-licensed clinicians should be explained openly, using the layout in our [associate and pre-licensed clinician disclosure page guide](/guides/associate-and-pre-licensed-clinician-disclosure-page-for-a-counseling-practice).",
      },
      {
        type: "h2",
        text: "Solo practice versus group practice",
      },
      {
        type: "p",
        text: "A solo therapist has one problem: fill a caseload of roughly twenty to twenty-five clients and keep it filled. That is a small number, which means a small, cheap, well-aimed effort is usually enough. Claim the profile, publish six honest pages about the modalities you actually practice, collect reviews from clients who volunteer, and answer the phone. Before paying for managed work, decide the most you would pay to gain one new client, and hold every quote against that number. Budget a little time as well for a plain fees page, because our guide to the [therapy practice fees page](/guides/therapy-practice-fees-page-sliding-scale-out-of-network-and-superbills-explained) explains how to state rates, out-of-network payment and a sliding scale without confusing a first-time client. If your caseload is already full, spend less on new demand and publish a [waitlist page that explains timing honestly](/guides/waitlist-page-for-a-therapy-practice-with-a-full-caseload) while you decide what to do next. For clients paying out of pocket, the practice should also publish the notice described in [a plain-language good faith estimate page for self-pay clients](/guides/good-faith-estimate-and-no-surprises-act-notice-page-for-a-therapy-practice), reviewed by its adviser.",
      },
      {
        type: "p",
        text: "A group practice has a different problem: every new clinician needs a pipeline from day one or they leave. That means per-clinician pages, per-modality pages, intake capacity that can absorb the volume, and usually paid search to smooth the gaps. The number that matters is cost per booked intake, not cost per click. Part of any therapy marketing budget goes to writing [specialty pages without clinical claims](/guides/specialty-pages-for-a-therapy-practice-anxiety-trauma-couples-without-clinical-claims), and each one needs its own substance rather than a reworded copy. Many therapists offer an introductory call before the first session, and our guide to the [free consultation call page](/guides/free-consultation-call-page-for-a-therapy-practice-what-to-say-and-what-to-avoid) explains what to say and what to avoid.",
      },
      {
        type: "h2",
        text: "What the money should buy in month one",
      },
      {
        type: "ol",
        items: [
          "A claimed and verified Google Business Profile with the correct primary category — usually Psychotherapist, Psychologist, Mental Health Clinic, or Counselor depending on license — and every applicable secondary category filled.",
          "Service pages for the modalities you genuinely practice, written in plain language. One page per modality, not one page listing twelve.",
          "A review request flow that asks every client who finishes, with no filtering by how happy they seem.",
          "Call and form tracking so you can tell which channel produced which intake.",
          "A page that answers insurance, sliding scale, telehealth, and waitlist questions, because those are the questions that decide whether someone calls.",
        ],
      },
      {
        type: "h2",
        text: "What to spend nothing on",
      },
      {
        type: "ul",
        items: [
          "Buying reviews or offering anything of value in exchange for one. The FTC's consumer review rule makes this a legal problem, not just a policy one.",
          "Screening clients before asking for a review. Review gating violates Google's policy and the same FTC rule.",
          "Naming or describing an identifiable client in marketing copy, even anonymized in a way a reader could reconstruct. HIPAA applies to your website the same way it applies to your files.",
          "Social media posting as a primary acquisition channel. It supports trust; it rarely fills a caseload.",
          "Outcome claims. 'Evidence-based treatment for anxiety' is fine. 'We cure anxiety' is not.",
        ],
      },
      {
        type: "h2",
        text: "A realistic first-year budget",
      },
      {
        type: "p",
        text: "Work it out in four lines. Write down what one client is worth to you across a typical course of care. Write down how many new clients you need in a year. Get written quotes for the website, the profile and content work, and any directory listing. Then check that the year's total is well below what those clients are worth. To decide how to divide whatever you can afford each month, read [splitting a small monthly marketing budget for a counseling practice](/guides/splitting-a-small-monthly-marketing-budget-for-a-counseling-practice) before you sign a contract. A paid directory listing should earn its fee in calls and booked consults, and the checklist in [therapist directory profiles for a counseling practice](/guides/psychology-today-and-therapist-directory-profiles-for-a-counseling-practice) shows how to match the profile to your website and check it twice a year.",
      },
    ],
    faqs: [
      {
        q: "How much should a solo therapist spend on marketing per month?",
        a: "Set it from your own numbers: what one client is worth to you, and how many you need. A solo caseload is small enough that a claimed Google Business Profile, six honest service pages and a steady review habit may fill it without paid media.",
      },
      {
        q: "Is Psychology Today worth it for a Florida therapist?",
        a: "As a floor, yes — it is inexpensive and produces matched referrals. As your only channel, no. You are renting placement in a list of competitors and own nothing at the end. Keep it, and build a profile and site alongside it.",
      },
      {
        q: "What does therapist SEO cost for a group practice?",
        a: "It depends on the scope, so ask for a written quote. A group needs per-clinician and per-modality pages, multi-location profile management if you have more than one office, and enough content to keep new hires busy. Price those items separately so quotes can be compared.",
      },
      {
        q: "Can I ask clients for Google reviews as a therapist?",
        a: "You can ask, as long as you ask everyone, offer nothing in exchange, and never disclose who is a client. Do not screen for sentiment first. Many therapists prefer to add the request to discharge paperwork rather than raise it in session.",
      },
      {
        q: "How long until marketing fills a caseload?",
        a: "Profile and review work typically shows in thirty to sixty days. Content-driven ranking takes four to six months. Ads produce calls in days but stop when the budget stops. Most solo practices we see reach a full caseload within two to three quarters of consistent work.",
      },
    ],
    citations: [
      {
        publisher: "Google",
        label: "Prohibited and restricted content for Business Profiles",
        href: "https://support.google.com/contributionpolicy/answer/7400114",
      },
      {
        publisher: "Federal Trade Commission",
        label: "Rule on the Use of Consumer Reviews and Testimonials",
        href: "https://www.ftc.gov/legal-library/browse/rules/rulemaking-use-consumer-reviews-testimonials",
      },
      {
        publisher: "U.S. Dept. of Health & Human Services",
        label: "HIPAA Privacy Rule — marketing and uses of PHI",
        href: "https://www.hhs.gov/hipaa/for-professionals/privacy/index.html",
      },
    ],
    links: [
      { href: "/guides/in-house-marketer-vs-agency-for-a-medical-practice", label: "In-House Marketer vs Agency", description: "Whether that budget is better spent on a hire or an agency." },
      {
        href: "/mental-health",
        label: "Mental Health Practice Marketing",
        description: "What we build for therapists, psychologists, and group practices.",
      },
      {
        href: "/locations/west-palm-beach-therapist-marketing",
        label: "Therapist Marketing in West Palm Beach",
        description: "Local competitor and review benchmarks for Palm Beach County.",
      },
      {
        href: "/locations/miami-therapist-marketing",
        label: "Therapist Marketing in Miami",
        description: "What it takes to rank for therapy searches in a crowded metro.",
      },
      {
        href: "/guides/seo-vs-google-ads-for-a-therapy-practice",
        label: "SEO vs Google Ads for a Therapy Practice",
        description: "Which channel to fund first when the budget only covers one.",
      },
      {
        href: "/guides/how-much-does-medical-seo-cost",
        label: "How Much Does Medical SEO Cost",
        description: "The same pricing question across all medical verticals.",
      },
          {
        href: "/guides/how-to-respond-to-a-negative-patient-review",
        label: "How to respond to a negative patient review",
        description:
          "A reply template that never confirms anyone was a patient, plus when a review can be removed.",
      },
      {
        href: "/guides/therapy-group-practice-marketing-playbook",
        label: "Therapy Group Practice Marketing Playbook",
        description: "How this pricing question changes once a practice has more than one clinician.",
      },
      {
        href: "/guides/patient-testimonial-compliance-checklist",
        label: "Patient Testimonial Compliance Checklist",
        description: "What's required before featuring a client's story on the website.",
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────
  {
    slug: "seo-vs-google-ads-for-a-therapy-practice",
    keyword: "SEO vs Google Ads for a therapy practice",
    category: "Comparison",
    title: "Google Ads vs SEO for Therapy Practices",
    metaTitle: "Google Ads vs SEO for Therapy Practices | Primara",
    metaDescription:
      "Google Ads vs SEO for therapy practices: which to start with, how to compare cost per intake, and ad limits for mental health. (561) 291-2681",
    answer:
      "Google Ads vs SEO for therapy practices comes down to open hours and time: ads can bring inquiries sooner, while local SEO takes longer and keeps working without a charge per click. If you need clients now and someone can answer the phone, test a small ad campaign. If you can wait, start with your Google Business Profile and pages, then compare cost per intake from your own records.",
    author: "Gio LaRoche",
    publishDate: "2026-09-21T09:00:00Z",
    dateModified: "2026-12-25",
    readMinutes: 6,
    sections: [
      {"type": "h2", "text": "Google Ads vs SEO for therapy practices, by situation"},
      {"type": "p", "text": "The answer depends less on the channel than on what your calendar looks like right now. Find the row that sounds like you."},
      {"type": "table", "headers": ["Your situation", "Where to start"], "rows": [["Just opened, many open hours", "Set up the Google profile and core pages, and add a small ad campaign for the first months"], ["A few open slots in one service", "A narrow campaign for that service while its page is written"], ["Waitlist in most services", "No ads; keep the profile and pages accurate"], ["Phone rings but people do not book", "Neither yet; fix how calls are answered and followed up"], ["No way to count calls by source", "Set up call and form tracking before spending on either"]]},
      {
        type: "h2",
        text: "The comparison in one table",
      },
      {
        type: "table",
        headers: ["Factor", "How the two compare"],
        rows: [
          ["Time to first client", "Ads: soon after a campaign is approved. SEO: months, with no fixed date."],
          ["What you pay for", "Ads: each click, plus any management fee. SEO: the work on the profile and pages."],
          ["Cost per intake", "Ads: spend from your ad reports divided by intakes from ads. SEO: fees and staff time divided by intakes from unpaid search and the profile."],
          ["What happens when you stop", "Ads: calls stop the same day. SEO: pages and the profile stay up, though rankings can slip if neglected."],
          ["Who it reaches", "Ads: people searching right now. SEO: the same people, plus everyone comparing later."],
          ["Control", "Ads: precise — budget, geography, hours, keyword. SEO: indirect, you influence rather than set."],
        ],
      },
      {
        type: "h2",
        text: "Why ads are harder for therapy than for other services",
      },
      {
        type: "p",
        text: "Mental health falls under Google's personalized advertising restrictions, which limit how you may target people based on inferred health status. In practice this means you cannot build an audience of people Google thinks are depressed, and you cannot use remarketing that implies you know something about a visitor's condition. You can still bid on what people type — 'anxiety therapist near me' — you just cannot profile them. Whichever channel brings the inquiry, a clear page that states session fees, insurance status and any sliding scale keeps the first call short, and our guide to the [therapy practice fees page](/guides/therapy-practice-fees-page-sliding-scale-out-of-network-and-superbills-explained) shows what to include. A grief page needs a different voice from a booking page, which [a grief counseling page written gently and without clinical claims](/guides/grief-counseling-page-for-a-counseling-practice-without-clinical-claims) shows with examples of what to say and avoid. A practice that supports parents after a birth can use [a perinatal and postpartum counseling page without clinical claims](/guides/perinatal-and-postpartum-counseling-page-for-a-counseling-practice-without-clinical-claims) to state its scope honestly and place crisis lines near the top.",
      },
      {
        type: "p",
        text: "The second complication is tracking. Sending an ad platform data that ties a specific person to a specific health interest is exactly the kind of disclosure that health privacy rules exist to prevent. That shapes how conversion tracking has to be built, which is a real cost line and the thing most agencies get wrong. The map pack is a third option beside these two; see [local pack vs organic vs Google Ads](/guides/local-pack-vs-organic-results-vs-google-ads-for-a-medical-practice) for how a limited budget should be ordered. A third paid option, Google's [Local Services Ads](/guides/local-services-ads-for-a-medical-practice-eligibility-and-what-to-expect), is offered only for certain categories, so confirm whether counseling is available in your area before planning around it.",
      },
      {
        type: "h2",
        text: "Why SEO is unusually effective for therapy practices",
      },
      {
        type: "p",
        text: "Therapy searches are specific. People do not search for 'therapy.' They search for 'EMDR therapist Fort Lauderdale,' 'couples counseling that takes Aetna,' 'postpartum anxiety therapist near me.' Each of those is a page you can write honestly and rank for, because most practices have not written it. The competitive field is thin in a way that it is not for, say, cosmetic dentistry. Pause paid clicks when a practice has no openings and give visitors a [waitlist page](/guides/waitlist-page-for-a-therapy-practice-with-a-full-caseload) that explains how the list works and where to turn in the meantime. Directory listings sit between the two channels, and the guide on [Psychology Today and therapist directory profiles](/guides/psychology-today-and-therapist-directory-profiles-for-a-counseling-practice) explains how to judge whether a paid listing is worth renewing.",
      },
      {
        type: "p",
        text: "The Google Business Profile compounds this. For any search with local intent, Google shows a three-result map pack above everything else. Getting into it is largely a function of correct categories, proximity, and review velocity — all three of which are work, not spend. Setup specifics for therapists are in [Google Business Profile for mental health therapists](/blog/google-business-profile-for-mental-health-therapists). Search traffic for a focus such as anxiety usually lands on a dedicated [anxiety, trauma or couples page](/guides/specialty-pages-for-a-therapy-practice-anxiety-trauma-couples-without-clinical-claims), which is why each specialty deserves its own honest page. If words like impression or ranking come up in either option, a [plain glossary of website and Google terms](/guides/plain-glossary-of-website-and-google-terms-for-a-practice-owner-meeting-a-marketing-vendor-for-the-first-time) defines each in one sentence. Owners weighing a pause can also see [what stops and what stays when Google Ads are paused](/guides/what-happens-to-calls-when-you-pause-google-ads).",
      },
      {
        type: "h2",
        text: "How to decide, in three questions",
      },
      {
        type: "ol",
        items: [
          "Do you need clients in the next few weeks? If yes, test ads, because unpaid work rarely moves that fast.",
          "Can you keep a budget running long enough to judge it? Set the amount you can afford to lose while learning, and check your ad reports and intake count every week.",
          "Will you still be in this practice in two years? If yes, fund SEO regardless of what you do about ads, because it is the only one of the two that accrues.",
        ],
      },
      {
        type: "h2",
        text: "The sequence we actually recommend",
      },
      {
        type: "p",
        text: "Most therapy practices should not choose. The workable order is: fix the Google Business Profile first because it is free and it is the highest-leverage hour you will spend; publish the six to ten pages that describe what you really treat; then, if the caseload still has gaps, run a tightly geo-fenced ad campaign on your highest-intent terms while the organic work matures. Once unpaid calls cover the openings, the ads become optional. Visitors who click an ad or a search result are often not ready to book, so offer a low-pressure [free consultation call page](/guides/free-consultation-call-page-for-a-therapy-practice-what-to-say-and-what-to-avoid) that explains exactly what the call is. Whichever channel brings couples to the website, they land best on a page like our [couples counseling page for a counseling practice](/guides/couples-counseling-page-for-a-counseling-practice-without-clinical-claims), which describes the format instead of the outcome. Practices that want both channels can see how they fit together in our [Visibility Package for Google Ads management](/packages/visibility), where ads begin once the profile and pages are ready. If the budget is small, the order of spending matters more than the split, which is the point of our guide to [splitting a small monthly marketing budget for a counseling practice](/guides/splitting-a-small-monthly-marketing-budget-for-a-counseling-practice). When the schedule is full, the paid half is the first part to pause, and [what to pause in marketing when a counseling practice has a waitlist](/guides/what-to-pause-in-marketing-when-a-counseling-practice-has-a-full-caseload-and-a-waitlist) explains what to keep running. When ads are live and the phone is silent, use [this check for Google Ads clicks without calls](/guides/google-ads-clicks-but-no-calls-medical-practice).",
      },
      {
        type: "callout",
        text: "If your budget only covers one channel and you can survive a slow quarter, choose the Google Business Profile and local SEO. It is the only spend that is still working for you next year. If a directory listing is part of the plan, [Psychology Today versus Google SEO for therapists](/blog/psychology-today-vs-google-seo-for-therapists) shows how it compares.",
      },
      {
        type: "h2",
        text: "What both channels need to work at all",
      },
      {
        type: "ul",
        items: [
          "Somebody who answers the phone during business hours. Both channels fail at the same place, and it is the phone.",
          "A booking path that takes under a minute — online scheduling, or a form with four fields.",
          "Call and form tracking that distinguishes ads from organic, without shipping health information to an ad platform.",
          "Pages that answer insurance, fee, telehealth, and availability before the visitor has to ask.",
        ],
      },
    ],
    faqs: [
      {"q": "Is Google Ads or SEO better for a therapy practice?", "a": "Neither is better in general. Ads suit a practice with open hours that need filling soon and someone to answer the phone. SEO suits one that wants steady calls over months. Most owners fix the profile and pages first, then add ads only where the calendar is still empty."},
      {
        q: "Which is cheaper for a therapy practice, SEO or Google Ads?",
        a: "It depends on your market, so measure both the same way. Divide ad spend and any management fee by the intakes that came from ads. Divide SEO fees and staff time by the intakes from unpaid search and your profile. Compare over the same months, using your intake log.",
      },
      {
        q: "Can therapists run Google Ads legally?",
        a: "Yes. You may bid on what people search. What you may not do is target or remarket to people based on inferred mental health status — Google's personalized advertising policy restricts that — and you should not send anything that links an individual to a health interest into an ad platform.",
      },
      { q: "How much should a therapy practice budget for Google Ads?", a: "Start with an amount you can afford to spend while learning, not a figure borrowed from someone else. Keep the area and the searches narrow, then read cost per intake from your own ad reports and intake log after several weeks before raising or stopping it." },
      { q: "How long does SEO take for a therapy practice?", a: "There is no date anyone can honestly promise. Watch profile calls, search terms and intakes month by month to see whether the work is moving." },
      {
        q: "Can I run both at once on a small budget?",
        a: "Yes, and it is usually right. Put the free and cheap work first — profile, categories, reviews, core pages — then add a narrow ad campaign on two or three highest-intent terms inside a ten-mile radius. Narrow beats broad at small budgets every time.",
      },
    ],
    citations: [
      {
        publisher: "Google Ads",
        label: "Personalized advertising policy — health in personalized advertising",
        href: "https://support.google.com/adspolicy/answer/143465",
      },
      {
        publisher: "Google",
        label: "Improve your local ranking on Google",
        href: "https://support.google.com/business/answer/7091",
      },
      { publisher: "Google Business Profile Help", label: "Add or claim your Business Profile", href: "https://support.google.com/business/answer/2911778" },
      {
        publisher: "U.S. Dept. of Health & Human Services, OCR",
        label: "Use of online tracking technologies by HIPAA covered entities",
        href: "https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/hipaa-online-tracking/index.html",
      },
    ],
    links: [
      { href: "/guides/google-ads-negative-keywords-checklist-for-a-medical-practice", label: "Google Ads Negative Keywords Checklist", description: "If paid search is the answer, this is the first setup step to not skip." },
      {
        href: "/services/google-ads",
        label: "Google Ads for Medical Practices",
        description: "How we structure and track healthcare search campaigns.",
      },
      {
        href: "/locations/miami-therapist-marketing",
        label: "Therapist Marketing in Miami",
        description: "Where paid usually has to carry the first quarter.",
      },
      {
        href: "/locations/tampa-therapist-marketing",
        label: "Therapist Marketing in Tampa",
        description: "A market where organic still gets there without heavy media.",
      },
      {
        href: "/guides/hipaa-safe-tracking-for-a-medical-website",
        label: "HIPAA-Safe Tracking for a Medical Website",
        description: "How to measure both channels without leaking health data.",
      },
      {
        href: "/guides/therapist-marketing-pricing",
        label: "Therapist Marketing Pricing",
        description: "What each channel actually costs a Florida practice.",
      },
          {
        href: "/guides/get-a-medical-practice-into-ai-search-answers",
        label: "How to get a medical practice into AI search answers",
        description:
          "What makes ChatGPT, Perplexity and AI Overviews name a practice — entities, schema and citations.",
      },
      {
        href: "/guides/how-to-respond-to-a-negative-patient-review",
        label: "How to respond to a negative patient review",
        description:
          "A reply template that never confirms anyone was a patient, plus when a review can be removed.",
      },
      {
        href: "/guides/google-ads-cost-for-a-medical-practice",
        label: "Google Ads Cost for a Medical Practice",
        description: "A closer look at the paid-media cost side of this same decision.",
      },
      {
        href: "/guides/therapy-group-practice-marketing-playbook",
        label: "Therapy Group Practice Marketing Playbook",
        description: "How this same channel decision applies once a practice has more than one therapist.",
      },
      {
        href: "/guides/how-to-run-a-local-seo-audit-for-a-medical-practice",
        label: "How to Run a Local SEO Audit for a Medical Practice",
        description: "What to check before deciding which channel actually needs the budget.",
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────
  {
    slug: "medical-practice-website-cost",
    keyword: "how much does a medical practice website cost",
    category: "Pricing",
    title: "How Much Does a Medical Practice Website Cost?",
    metaTitle: "How Much Does a Medical Practice Website Cost? | Primara",
    metaDescription:
      "What drives the cost of a medical practice website, from templates to custom and multi-location builds, and what to ask before you sign. (561) 291-2681",
    answer:
      "We know of no published benchmark for medical practice websites that we trust enough to quote. The price is driven by page count, integrations such as online scheduling, accessibility and privacy work, and who writes the content. Get three written quotes for the same page list, with hosting and maintenance priced separately.",
    author: "Gio LaRoche",
    publishDate: "2026-09-21T09:00:00Z",
    dateModified: "2026-12-26",
    readMinutes: 6,
    sections: [
      {
        type: "h2",
        text: "What each tier buys",
      },
      {
        type: "table",
        headers: ["Build type", "How it is priced and what you get"],
        rows: [
          [
            "Practice-management template",
            "Often bundled into your PM or EHR vendor fee. Fast, and you own nothing. Shared code, shared templates, and usually no ability to add schema or real service pages.",
          ],
          [
            "Template build",
            "A theme configured for you. Ten to fifteen pages, a contact form, mobile-responsive. Fine for a new solo practice that needs to exist online this month.",
          ],
          [
            "Custom build",
            "Built around your services and your search targets: one page per service, location pages, structured data, fast load, accessible markup, tracking wired end to end.",
          ],
          [
            "Multi-location or multi-provider",
            "Provider directory, per-location pages and profiles, scheduling integration, and a content system your staff can actually use.",
          ],
          [
            "Ongoing care",
            "Hosting, SSL, platform and plugin updates, backups, accessibility fixes, and content changes.",
          ],
        ],
      },
      {
        type: "h2",
        text: "The four things that actually move the price",
      },
      {
        type: "ol",
        items: [
          "Page count. A twelve-page site and a sixty-page site are different projects. Every service you want to rank for is a page somebody has to write, and writing is the largest line item on most healthcare builds.",
          "Integrations. Online scheduling, patient portal links, insurance verification, and an EHR handoff each add real hours and real testing.",
          "Compliance work. Accessibility remediation, a privacy policy that matches what your site actually collects, cookie consent if you use anything beyond first-party analytics, and tracking configured so it does not send health information anywhere it should not go.",
          "Content. Whether you are supplying copy or paying for it. Ask for a price per written service page, so you can compare quotes.",
        ],
      },
      {
        type: "h2",
        text: "Where practices waste money",
      },
      {
        type: "p",
        text: "The most common waste is a beautiful site with eight pages. Design does not rank. A site cannot appear for 'hormone therapy Boca Raton' if there is no page about hormone therapy, no matter how good the homepage looks. The second most common is a vendor-locked template that cannot accept structured data or custom page templates, which caps what any future SEO work can achieve and usually forces a rebuild within two years. The platform you choose changes the long-term cost, and our guide on [WordPress, Squarespace, Wix and Webflow for a medical practice](/guides/wordpress-vs-squarespace-vs-wix-vs-webflow-for-a-medical-practice) compares the four common options.",
      },
      {
        type: "p",
        text: "The third is paying for a redesign when the problem is content. If your site loads fast, works on a phone, and converts the visitors it gets, a redesign will not increase patient volume. More pages and better local signals will. Insist that any quote includes a responsive build, since [mobile-first indexing](/guides/mobile-first-indexing-explained-for-a-medical-practice-website) means Google reads the phone version of your pages. For Florida practices, the way we scope a build is described on our pages for [medical website design in West Palm Beach](/locations/medical-website-design-west-palm-beach) and [medical website design across Florida](/locations/medical-website-design-florida).",
      },
      {
        type: "h2",
        text: "What a medical site has to do that a normal site does not",
      },
      {
        type: "ul",
        items: [
          "Carry accurate, consistent name, address, and phone details that match the Google Business Profile exactly — a mismatch suppresses local ranking.",
          "Use MedicalBusiness or the applicable schema type, plus per-service and FAQ markup, so search engines and AI assistants can read what you treat.",
          "Meet accessibility expectations. The Department of Justice has been explicit that ADA obligations extend to the web, and healthcare sites are a frequent target of demand letters.",
          "Handle tracking carefully. Analytics and ad pixels on pages about specific conditions can disclose health information — OCR has published guidance on exactly this.",
          "Load fast on a phone on cellular. Most patient searches in Florida happen on mobile, and load time correlates directly with call volume.",
        ],
      },
      {
        type: "h2",
        text: "How to scope a build so it does not need redoing",
      },
      {
        type: "p",
        text: "Start from the searches you want to win, not from a sitemap template. List the twelve to twenty things patients type that you can honestly serve, and make each one a page. Then add the location pages for the cities you actually draw from. Then design. Scoped that way, the site does not need to be redone when you add a service line. Ask whether the price includes accessibility work, and see [what the ADA requires of a practice website](/guides/ada-web-accessibility-for-a-medical-practice-website) for what to expect. Small edits after launch are best handled with the [questions to ask a freelancer before a small website fix](/guides/questions-to-ask-a-freelance-web-developer-before-a-small-fix-on-a-medical-practice-website).",
      },
      {
        type: "callout",
        text: "One rule that saves more money than any other: own the domain, the hosting account, the analytics property, and the source files. If a vendor will not hand those over, the price is not what they quoted.",
      },
      {
        "type": "p",
        "text": "Cost depends on what the site must do, and the stages and deliverables of a build are listed under [medical practice website design](/services/medical-practice-website-design)."
      }
    ],
    faqs: [
      {
        q: "Is a free website from my EHR vendor good enough?",
        a: "For existing patients looking up your hours, yes. For attracting new ones, rarely. Bundled templates usually share code across hundreds of practices, cannot accept custom service pages or structured data, and cannot be moved if you switch vendors. Treat it as a placeholder, not a strategy.",
      },
      {
        q: "How long does a medical practice website take to build?",
        a: "A template build takes two to four weeks. A custom single-location site takes six to ten weeks, most of which is content. Multi-location builds run three to five months. Content is almost always the critical path, so drafting it early is the single best way to shorten the project.",
      },
      {
        q: "Do I need to pay monthly for a website?",
        a: "You need hosting, SSL, and updates, usually billed monthly or yearly; ask for that figure in writing. You do not need a monthly fee that bundles the site itself — that is a lease, and at the end of five years you own nothing.",
      },
      { q: "Will a new website improve my Google ranking?", a: "Only if it adds pages, speed, and structure the old one lacked. A visual redesign on the same twelve pages typically changes nothing. Ranking follows content depth and local signals far more than it follows design. We're happy to go deeper on this for your specific market during a free audit." },
      {
        q: "What does accessibility remediation cost?",
        a: "Building accessibly from the start adds little. Fixing an existing site depends on its size and how it was built, so ask for a written list of the failures and a price to fix each.",
      },
    ],
    citations: [
      {
        publisher: "Google Search Central",
        label: "Structured data general guidelines",
        href: "https://developers.google.com/search/docs/appearance/structured-data/sd-policies",
      },
      {
        publisher: "U.S. Department of Justice",
        label: "Guidance on web accessibility and the ADA",
        href: "https://www.ada.gov/resources/web-guidance/",
      },
      {
        publisher: "U.S. Dept. of Health & Human Services, OCR",
        label: "Use of online tracking technologies by HIPAA covered entities",
        href: "https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/hipaa-online-tracking/index.html",
      },
    ],
    links: [
      { href: "/guides/core-web-vitals-checklist-for-a-medical-practice-website", label: "Core Web Vitals Checklist for a Medical Practice Website", description: "What a well-built site needs to pass, beyond just existing." },
      { href: "/guides/medical-website-launch-seo-checklist", label: "Medical Website Launch SEO Checklist", description: "The pre-launch checklist to run once this build is ready to go live." },
      { href: "/guides/what-to-put-on-a-medical-practice-contact-page", label: "What to Put on a Contact Page for Local SEO", description: "The contact-page details this website cost should already include." },
      { href: "/guides/medical-practice-rebrand-seo-checklist", label: "Medical Practice Rebrand SEO Checklist", description: "What changes if this build is part of a rename rather than a fresh site." },
      { href: "/guides/google-business-profile-vs-website-for-patient-acquisition", label: "GBP vs Website for Patient Acquisition", description: "How this website spend compares to Google Business Profile investment." },
      { href: "/guides/how-to-write-a-doctor-bio-page-that-ranks", label: "How to Write a Doctor Bio Page That Ranks", description: "The provider-page structure a new site build should follow." },
      {
        href: "/services/medical-practice-website-design",
        label: "Medical Practice Website Design",
        description: "How we scope and build practice sites around search intent.",
      },
      {
        href: "/locations/medical-website-design-west-palm-beach",
        label: "Medical Website Design in West Palm Beach",
        description: "Local builds, local competitor context.",
      },
      {
        href: "/locations/medical-website-design-florida",
        label: "Medical Website Design in Florida",
        description: "Statewide view of what practice sites need to compete.",
      },
      {
        href: "/guides/hipaa-safe-tracking-for-a-medical-website",
        label: "HIPAA-Safe Tracking for a Medical Website",
        description: "The compliance work every build has to include.",
      },
      {
        href: "/guides/how-much-does-medical-seo-cost",
        label: "How Much Does Medical SEO Cost",
        description: "What the ongoing work costs after the site ships.",
      },
          {
        href: "/guides/fix-a-suspended-google-business-profile",
        label: "How to fix a suspended Google Business Profile",
        description:
          "If the listing is gone from Maps, this is the reinstatement process step by step.",
      },
      {
        href: "/guides/multi-location-medical-practice-seo-playbook",
        label: "Multi-Location Medical Practice SEO Playbook",
        description: "How a website build like this needs to change across more than one office.",
      },
      {
        href: "/guides/np-pa-bio-page-that-ranks",
        label: "How to Write a Nurse Practitioner or PA Bio Page That Ranks",
        description: "The provider-page structure for NP and PA staff specifically.",
      },
    ],
  },
];
