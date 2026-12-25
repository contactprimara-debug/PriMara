export interface BlogSection {
  type: "h2" | "h3" | "p" | "ul" | "blockquote";
  text?: string;
  items?: string[];
  cite?: string;
}

export interface RelatedLink {
  href: string;
  label: string;
  description: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  author: "Gio LaRoche" | "Liam Costello";
  publishDate: string;
  keyword: string;
  sections: BlogSection[];
  related?: RelatedLink[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "why-your-medical-practice-isnt-showing-up-on-google-maps",
    related: [
      { href: "/services/google-business-profile", label: "Google Business Profile", description: "Category selection, service menus, and posting cadence — the highest-leverage lever for local visibility." },
      { href: "/services/local-seo-for-medical-practices", label: "Local SEO for Medical Practices", description: "The core service behind ranking in the map pack for '[specialty] [city]' searches." },
      { href: "/services/online-reputation-management", label: "Online Reputation Management", description: "Review generation and response systems that outpace corporate competitors." },
    ],
    title: "Why Your Medical Practice Isn't Showing Up on Google Maps (And How to Fix It)",
    metaTitle: "Why Your Medical Practice Isn't Showing Up on Google Maps | Primara",
    metaDescription:
      "Unclaimed profiles, wrong categories, and no review velocity keep Florida practices off Google Maps. Here's exactly what's wrong and how to fix it.",
    excerpt:
      "Most independent practices in Florida aren't showing up on Google Maps not because of competition, but because of fixable configuration errors. Unclaimed profiles, incorrect categories, and a review flow that has stopped are three of the first things to check. Here's a breakdown of what's going wrong and what the fix actually looks like.",
    author: "Liam Costello",
    publishDate: "2026-06-02T09:00:00Z",
    keyword: "medical practice Google Maps ranking",
    sections: [
      {
        type: "p",
        text: "When a patient in West Palm Beach types \"primary care doctor near me\" into Google, they see a map pack — three listings with star ratings, hours, and a phone number. If your practice isn't in that map pack, that patient is calling someone else. After auditing dozens of Florida practices, the same four problems appear every time. None of them require a big budget to fix. They require attention.",
      },
      {"type": "h2", "text": "First, Find Out Which Kind of Missing It Is"},
      {"type": "p", "text": "\"Not showing up\" can mean three different things, and each has a different fix. Search your exact practice name and city, then search a general phrase such as primary care near me from a few streets away."},
      {"type": "ul", "items": ["The name search finds nothing: the profile may not exist, may be unverified or may be suspended. Sign in and read any notice before creating anything.", "The profile is new or recently verified: Google says it can take up to 30 days to show up consistently in search results.", "The name search finds you but general searches do not: the profile is visible, and the question is relevance, distance and prominence, which the problems below address."]},
      {"type": "h3", "text": "If the profile was suspended"},
      {"type": "p", "text": "Do not open a second one. Google asks you to appeal the existing profile and lists registration documents and utility bills as helpful evidence. Our guide to [fixing a suspended Google Business Profile](/guides/fix-a-suspended-google-business-profile) lists what to gather."},
      {
        type: "h2",
        text: "Problem 1: Your Google Business Profile Is Unclaimed or Unverified",
      },
      {
        type: "p",
        text: "Google auto-generates Business Profiles for any business it finds evidence of — a mention in a directory, a Healthgrades listing, a yelp page. That means there is probably already a Google Business Profile for your practice, and you may not own it. An unclaimed profile can't be optimized, can't respond to reviews, and often contains wrong information scraped from outdated sources.",
      },
      {
        type: "p",
        text: "The fix is straightforward: go to business.google.com, search your practice name, and claim the existing listing before creating a new one. Creating a duplicate is a common mistake that results in a split review count and suppressed medical practice Google Maps ranking. Verification happens via postcard or video call with a Google representative. Once verified, you control the profile.",
      },
      {
        type: "h2",
        text: "Problem 2: You Have the Wrong GBP Categories Selected",
      },
      {
        type: "p",
        text: "Categories tell Google what the practice is, which decides the searches it can match. Many practices pick one broad category, such as Doctor, when a more specific one describes them better.",
      },
      {
        type: "p",
        text: "Google's guidelines ask you to choose the fewest categories that describe your core business, as specific as possible. Pick the primary one for what the practice mainly is, add a secondary one only where it describes a real part of the work, and compare with [choosing Google Business Profile categories for a medical practice](/guides/choosing-google-business-profile-categories-for-a-medical-practice).",
      },
      {
        type: "h2",
        text: "Problem 3: No Review Velocity",
      },
      {
        type: "p",
        text: "Google says more reviews and positive ratings can help local ranking. A profile whose newest review is old also looks neglected to a patient, so watch the pace at which new ones arrive as well as the total. This is often called review velocity.",
      },
      {
        type: "p",
        text: "Most independent practices in Florida have no system for generating reviews. They rely on patients to volunteer reviews spontaneously, which produces a trickle. The practices that dominate their local map packs have a repeatable system: NFC tap cards at checkout, QR codes in exam rooms and the waiting area, and HIPAA-compliant email follow-ups sent within 24 hours of a visit. Primara installs all three as part of our Google Business Profile optimization service.",
      },
      {
        type: "h2",
        text: "Problem 4: NAP Inconsistency Across Directories",
      },
      {
        type: "p",
        text: "NAP stands for Name, Address, and Phone number. Google cross-references your GBP data against dozens of third-party directories — Healthgrades, Zocdoc, WebMD, Yelp, Vitals, US News, and local chamber listings. If your practice name appears as \"Dr. Sarah Chen MD\" in one place and \"Chen Family Medicine\" in another, or if your address uses \"Suite\" in some listings and \"Ste.\" in others, Google's confidence in your location data drops. That uncertainty suppresses your medical practice Google Maps ranking.",
      },
      {
        type: "p",
        text: "Fixing NAP inconsistency means auditing every directory where your practice appears and standardizing the exact name, address format, and phone number. This is tedious work but it has measurable impact on map pack position.",
      },
      {
        type: "h2",
        text: "Problem 5: Your Website Isn't Sending Local Signals",
      },
      {
        type: "p",
        text: "Your Google Business Profile and your website are connected in Google's algorithm. A website with no local content — no city-specific service pages, no schema markup, no mention of the neighborhoods and cities you serve — provides weak supporting signals to your GBP. The local SEO for doctors framework treats the website and the GBP as a single system, not two separate assets.",
      },
      {
        type: "p",
        text: "Service pages that target specific city and condition combinations — \"family doctor Wellington FL,\" \"Medicare primary care West Palm Beach,\" \"same-day sick visit Boynton Beach\" — reinforce the local authority of your GBP and help Google confirm that your practice genuinely serves those areas. A one-page website or a generic brochure site doesn't send those signals.",
      },
      {
        type: "h2",
        text: "How Primara Fixes Each of These Problems",
      },
      {
        type: "ul",
        items: [
          "GBP claim and verification in week one — we handle the process end to end",
          "Category review: the most specific primary category, and only the secondary ones that fit",
          "Review generation system installed: NFC cards, QR codes, and a HIPAA-compliant email sequence",
          "Local service pages built into your website targeting city and condition combinations",
          "Monthly Local Falcon rank tracking with before/after screenshots",
        ],
      },
      {
        type: "p",
        text: "If your practice isn't showing up in the Google Maps pack for your primary search terms, start with a free audit of your online presence. We'll show you exactly where the gaps are before you spend a dollar.",
      },
    ],
  },

  {
    slug: "gbp-categories-for-primary-care-doctors",
    related: [
      { href: "/specialties/family-medicine", label: "Family Medicine", description: "Broad-scope primary care marketing for family physicians." },
      { href: "/services/google-business-profile", label: "Google Business Profile", description: "The full service behind everything in this post." },
      { href: "/primary-care", label: "Primary Care Marketing", description: "How Primara works with independent primary care physicians nationwide." },
    ],
    title: "The Right Google Business Profile Categories for Primary Care Doctors in Florida",
    metaTitle: "GBP Categories for Primary Care Doctors in Florida | Primara",
    metaDescription:
      "How a primary care practice picks Google Business Profile categories: the most specific primary one, only the extras that fit, per Google's own rules.",
    excerpt:
      "Google asks for the fewest categories that describe what a practice is. Here is how to choose the primary one, when a second is justified and what belongs in services instead.",
    author: "Gio LaRoche",
    publishDate: "2026-06-04T09:00:00Z",
    keyword: "GBP categories primary care",
    sections: [
  {
    "type": "p",
    "text": "Categories tell Google what a practice is, and that affects which local searches it can match. The useful question is not how many you can fill. It is which few describe the business truthfully. Google's [guidelines for representing a business](https://support.google.com/business/answer/3038177) say to choose the fewest categories it takes to describe the overall core business, and to make them as specific as possible."
  },
  {
    "type": "h2",
    "text": "What Google Allows and What It Asks For"
  },
  {
    "type": "p",
    "text": "Google's page on [editing a Business Profile](https://support.google.com/business/answer/3039617) says you can select a primary category and up to nine more. That is a ceiling, not a target. The guidelines add three limits that matter for a medical office:"
  },
  {
    "type": "ul",
    "items": [
      "Do not use a category only as a keyword or to describe a feature of the business.",
      "Do not use a category that belongs to another business nearby or inside yours.",
      "Pick categories that finish the sentence \"this business is a\", not \"this business has a\"."
    ]
  },
  {
    "type": "h2",
    "text": "Choose the Primary Category First"
  },
  {
    "type": "p",
    "text": "The primary category should name what the practice mainly is. Type your specialty into the category field and read the choices Google offers you, since the list changes over time. A family medicine office and an internal medicine office will usually lead with different ones. Choose the most specific option that is true for most of your visits."
  },
  {
    "type": "p",
    "text": "Google says that when you pick a specific category, it can treat more general ones as included, and that you can skip a category that seems redundant beside a more specific one. Adding several near-identical physician labels therefore adds clutter without describing anything new."
  },
  {
    "type": "h3",
    "text": "When a second category is worth adding"
  },
  {
    "type": "p",
    "text": "Add one only where it describes a real, regular part of the practice that the primary category does not cover. A short test helps:"
  },
  {
    "type": "ul",
    "items": [
      "Would a patient recognize it as something you are, not only something you sometimes do?",
      "Does your website have a page that says the same thing?",
      "Is it offered every week, by someone on staff today?",
      "Would it still be true if a regulator or a competitor looked at it?"
    ]
  },
  {
    "type": "h2",
    "text": "Providers, Departments and Mixed Practices"
  },
  {
    "type": "p",
    "text": "If a practice has more than one public-facing provider, Google's guidelines describe how a practitioner may have a separate profile from the organization. Keep each profile's categories to what that listing is. A practice with mental health staff should not copy every counseling category onto a primary care profile; see [Google Business Profile for therapists](/blog/google-business-profile-for-mental-health-therapists) for that side."
  },
  {
    "type": "h3",
    "text": "Services belong in services"
  },
  {
    "type": "p",
    "text": "Visit types, screenings and programs usually belong in the services list and on your website, not in the category field. That keeps the categories clean and still tells a patient what you offer. Our guide to [choosing Google Business Profile categories for a medical practice](/guides/choosing-google-business-profile-categories-for-a-medical-practice) walks through the same choice step by step."
  },
  {
    "type": "h2",
    "text": "How to Change Your Categories"
  },
  {
    "type": "ul",
    "items": [
      "Sign in to the Google account that manages the profile and open Edit profile.",
      "Open the business category field and check what is set now; screenshot it before you touch it.",
      "Set the primary category, then add or remove additional ones.",
      "Save, then look at the live profile again after Google has reviewed the edit."
    ]
  },
  {
    "type": "p",
    "text": "Change one thing, write down the date and compare profile calls and search terms over the following weeks. If you remove categories that never described the practice, record that too, so nobody adds them back. Our [Google Business Profile service](/services/google-business-profile) includes this review."
  }
],
  },

  {
    slug: "how-many-google-reviews-does-a-medical-practice-need",
    related: [
      { href: "/services/online-reputation-management", label: "Online Reputation Management", description: "Review generation and response systems built for medical practices." },
      { href: "/blog/hipaa-compliant-google-review-responses", label: "HIPAA-Compliant Review Responses", description: "How to respond to reviews — including negative ones — without violating HIPAA." },
      { href: "/services/google-business-profile", label: "Google Business Profile", description: "Where your review count and rating actually show up to patients." },
    ],
    title: "How Many Google Reviews Does a Medical Practice Need to Rank in Florida?",
    metaTitle: "How Many Google Reviews Does a Medical Practice Need to Rank? | Primara",
    metaDescription:
      "Google publishes no minimum review count. How a Florida medical practice sets its own target from the profiles shown beside it, and asks within the rules.",
    excerpt:
      "The answer isn't a single number — it depends on your market, your competitors, and how recently your reviews arrived. The practices that show up beside yours set the comparison, so this is how to measure your own market and build a steady, HIPAA-conscious way of asking.",
    author: "Liam Costello",
    publishDate: "2026-06-06T09:00:00Z",
    keyword: "Google reviews medical practice Florida",
    sections: [
      {
        type: "p",
        text: "\"How many Google reviews do I need?\" is the wrong question. The more useful questions are how your total compares with the practices shown beside you on Maps, how recent their reviews are, and whether your own keep arriving.",
      },
      {"type": "h2", "text": "The Short Answer for a Primary Care Practice"},
      {"type": "p", "text": "Google publishes no minimum number of reviews for ranking or for trust. It says local results come mainly from relevance, distance and popularity, and that more reviews and positive ratings can help. So your target is relative to the practices that show up for your searches, not a fixed figure. If one of them advertises a reward for reviews, [report the gift card offer to Google](/guides/report-a-competitor-offering-rewards-for-reviews) instead of matching it."},
      {"type": "ul", "items": ["Search your main phrase from where patients live and write down the three profiles in the map results.", "Note each one's total, rating and how recent the last few reviews are.", "Compare your own pace over the last three months with theirs.", "Set a pace your front desk can keep, asking every patient the same way with no reward."]},
      {
        type: "h2",
        text: "Review Velocity vs. Total Count",
      },
      {
        type: "p",
        text: "Patients read the date on a review as well as the stars. A profile whose newest review is old looks less current than one with a smaller total that keeps receiving them. Google says more reviews and positive ratings can help local ranking, but it does not publish how it weighs age, so judge both your total and your recent pace.",
      },
      {
        type: "p",
        text: "Your own pace is easy to measure. Open your reviews, sort them by newest and count how many arrived in each of the last three months. That monthly figure, not a number borrowed from another town, is the one to improve.",
      },
      {
        type: "h2",
        text: "How to Measure the Benchmark in Your Own Market",
      },
      {
        type: "p",
        text: "Markets differ by town and specialty, so build the comparison yourself. It takes a phone, a sheet of paper and the searches your patients use:",
      },
      {
        type: "ul",
        items: [
          "Search your main phrase from the neighborhoods patients come from, and list the practices in the map results.",
          "Open each profile and write down its total reviews, star rating and the dates of the newest ones.",
          "Count how many of those reviews arrived in the last three months, then count yours the same way.",
          "Repeat once a quarter from the same places, so you compare like with like.",
        ],
      },
      {
        type: "h2",
        text: "HIPAA-Compliant Review Generation Methods",
      },
      {
        type: "p",
        text: "The most common reason Florida practices don't have enough Google reviews is that they ask patients verbally at checkout — once, inconsistently, with no follow-up mechanism. A written link or code gives them something to act on after they leave, and a simple count of requests sent against reviews received shows which one your patients use. Here are the three methods Primara installs for every client.",
      },
      {
        type: "h3",
        text: "Method 1: NFC Tap Cards",
      },
      {
        type: "p",
        text: "NFC (Near Field Communication) cards look like business cards but contain a chip. When a patient taps the card with their phone, it opens directly to your Google review page — no searching, no typing. These are placed at the checkout counter, at the nurses' station, and on the exam room counter. There is very little for the patient to do. HIPAA compliance is maintained because the card contains no patient information — it simply links to your public review page.",
      },
      {
        type: "h3",
        text: "Method 2: QR Codes in the Waiting Room and Exam Rooms",
      },
      {
        type: "p",
        text: "Printed QR codes displayed on table tent cards, wall frames, and the checkout counter give patients a second touchpoint. Patients waiting for a provider or sitting in the exam room waiting for results have idle time — a QR code that opens directly to Google reviews captures that moment. Again, no patient data is transmitted. The QR code is a link to a public page.",
      },
      {
        type: "h3",
        text: "Method 3: HIPAA-Compliant Email Follow-Up",
      },
      {
        type: "p",
        text: "Post-visit emails are the highest-volume method when executed correctly. The key HIPAA constraint: the email cannot reference the patient's medical condition, appointment reason, or any PHI. A compliant follow-up email says something like: \"Thank you for visiting [Practice Name]. If you have a moment, we'd appreciate a Google review — it helps other patients find our practice.\" It includes a direct link to your Google review page. That's it. No details about the visit, no mention of diagnoses, no personally tailored copy that could imply treatment. Send it soon after the visit, then count the reviews that follow in your own profile to see what this method produces for your practice.",
      },
      {
        type: "h2",
        text: "What Not to Do",
      },
      {
        type: "ul",
        items: [
          "Don't offer incentives for reviews — Google prohibits this and it violates FTC guidelines",
          "Don't ask only patients you know are happy — review gating violates Google's policies",
          "Don't respond to reviews with PHI — even a \"glad your appointment went well\" can be a HIPAA violation",
          "Don't use kiosk tablets to collect reviews inside your practice — Google may detect IP clustering and remove bulk reviews",
          "Don't post fake or staff reviews — Google is increasingly effective at detecting and removing them",
        ],
      },
      {
        type: "h2",
        text: "How Long to Reach the Benchmark",
      },
      {
        type: "p",
        text: "If the profiles beside yours have far larger totals, expect the gap to take a long time to close, and do not try to close it with a burst. Judge progress by your own monthly count and by where you appear for the same searches from the same places. The algorithm responds to momentum, not just totals. If a rival with a smaller total already sits above you, read [why fewer reviews can still rank higher](/guides/why-a-practice-with-fewer-reviews-outranks-yours) before chasing numbers.",
      },
      {
        type: "p",
        text: "Primara's Google Business Profile optimization service includes the full review generation system — NFC cards, QR codes, and the email sequence — as a week-one deliverable. If you want to see what your current review position looks like relative to your top three competitors, our free online presence audit maps it out.",
      },
    ],
  },

  {
    slug: "psychology-today-vs-google-seo-for-therapists",
    related: [
      { href: "/mental-health", label: "Mental Health Marketing", description: "How Primara helps independent therapists and mental health practices nationwide." },
      { href: "/services/seo", label: "SEO", description: "The full SEO service behind owned, compounding Google visibility." },
      { href: "/services/local-seo-for-medical-practices", label: "Local SEO", description: "Ranking for '[specialty] therapist [city]' searches on Google." },
    ],
    title: "Psychology Today vs. Google SEO: Which Actually Grows a Private Practice in Florida?",
    metaTitle: "Psychology Today vs. Google SEO for Therapists in Florida | Primara",
    metaDescription:
      "Psychology Today costs $30/month and sends you referrals you can't own. Google SEO is slower but builds an asset you control. Here's the honest comparison.",
    excerpt:
      "Psychology Today is where most therapists start their private practice marketing. It's familiar, it's relatively affordable, and it sends referral traffic. But it also puts you in direct competition with every other therapist in your ZIP code, limits your ability to attract private-pay clients, and builds an asset you'll never own. Google SEO works differently.",
    author: "Gio LaRoche",
    publishDate: "2026-06-08T09:00:00Z",
    keyword: "Psychology Today vs Google SEO therapist",
    sections: [
      {
        type: "p",
        text: "Most private practice therapists in Florida are listed on Psychology Today. It's become something close to an industry default — a rite of passage when opening a practice. But after working with mental health practices across South Florida, we've found that therapists who rely primarily on Psychology Today are capping their growth in ways they may not realize until they try to attract private-pay clients at premium rates.",
      },
      {
        type: "h2",
        text: "What Psychology Today Actually Costs You",
      },
      {
        type: "p",
        text: "Psychology Today's [sign-up page](https://join.psychologytoday.com/us/signup) lists a fixed fee of $29.95 per month, about $360 per year, checked on December 24, 2026. That's not a prohibitive cost on its own. The real cost is structural: every dollar you invest in your Psychology Today profile builds equity in Psychology Today's domain authority, not yours. You're renting a slot in someone else's database. When you stop paying, you disappear. There's no compounding return, no organic traffic that builds month over month, and no Google ranking for your own website.",
      },
      {
        type: "p",
        text: "Psychology Today listings also put you in a price-comparison context by default. Prospective clients see your photo, a brief bio, and your fee range alongside a dozen or more other therapists in the same specialty and ZIP code. The platform is optimized to help clients compare options — which is valuable for clients but commoditizing for therapists. Private-pay clients selecting at a premium rate are harder to acquire in that environment.",
      },
      {
        type: "h2",
        text: "The Insurance-Panel Dependency Problem",
      },
      {
        type: "p",
        text: "Psychology Today's search filters are heavily used by clients looking for therapists who accept their specific insurance plan. This isn't inherently bad, but it creates an incentive structure that ties your caseload to panel membership. If you're trying to build a private-pay practice — accepting cash-pay and out-of-network clients at your full rate — the Psychology Today directory's algorithm works against you. Insurance-accepting therapists appear in more filtered searches, get more profile views, and receive more inquiries through the platform.",
      },
      {
        type: "blockquote",
        text: "Therapists who build their own Google presence attract clients who search for their specialty and location — not clients who are filtering by insurance code. That's a fundamentally different clientele.",
        cite: "Gio LaRoche, Primara",
      },
      {
        type: "h2",
        text: "What Google SEO for Therapists Looks Like",
      },
      {
        type: "p",
        text: "Google SEO for therapists operates on two tracks simultaneously: Google Business Profile for local map pack ranking, and organic search for service and condition-specific pages on your website. A therapist in Boca Raton who optimizes their GBP correctly and builds five to ten pages targeting searches like \"anxiety therapist Boca Raton,\" \"EMDR therapy Delray Beach,\" \"couples counseling Boca Raton private pay\" is building a durable ranking asset that can't be turned off by canceling a subscription.",
      },
      {
        type: "p",
        text: "The Psychology Today vs Google SEO therapist comparison changes significantly as time passes. A directory listing can produce views as soon as it is live, while your own pages and profile take longer and come with no guaranteed date. The way to compare them is to ask every new inquiry how they found you and count the answers by source each month.",
      },
      {
        type: "h2",
        text: "Real Cost Comparison Over 3 Years",
      },
      {
        type: "ul",
        items: [
          "Psychology Today: $360/year x 3 years = $1,080 spent. Zero website authority built. Zero compounding SEO equity. Traffic stops the day you stop paying.",
          "Google SEO (GBP + website + content): Upfront investment in setup and content, then maintenance. A visit from an unpaid result carries no per-click charge, though the work to earn and keep it is not free.",
          "The difference over time: Google SEO produces a business asset you own. Psychology Today produces a rental history.",
        ],
      },
      {"type": "h2", "text": "How Therapists Get Clients Without Relying on Psychology Today"},
      {"type": "p", "text": "Leaving a directory is safer when something else is already producing inquiries. Build these first, then decide whether the listing still earns its fee."},
      {"type": "ul", "items": ["A verified Google Business Profile with your real practice name, correct categories, hours and a phone number that is answered or returned the same day.", "One page for each service you offer, saying who it is for, whether it is in person or by telehealth, and how fees or insurance work.", "Referral relationships with physicians, schools and other therapists whose clients need something you do, with a short note of what you take and when you have openings.", "Former colleagues, professional associations and community talks, which bring people who already heard your name.", "A contact form and a way to book a consultation that ask for no clinical details."]},
      {"type": "h3", "text": "Test before you cancel"},
      {"type": "p", "text": "Ask each new inquiry how they found you and keep the tally for two or three months. If the directory produces few of them, pause it and watch the same count. If it produces many, keep it while the other sources grow."},
      {
        type: "h2",
        text: "Which Should You Use?",
      },
      {
        type: "p",
        text: "This isn't an either/or question in the short term. Psychology Today can fill your calendar while Google SEO builds. But it becomes either/or in how you allocate your marketing attention and budget over time. Practices that use Psychology Today as a bridge while investing in their own Google presence end up with a stronger, more independent patient acquisition system than practices that rely on Psychology Today indefinitely.",
      },
      {
        type: "p",
        text: "To decide with your own numbers, put two counts side by side each month: inquiries that came through the directory and inquiries that came through your profile and website. If you want to see how your current online presence compares to the top-ranking therapists in your market, our free audit maps the gap in concrete terms.",
      },
      {
        type: "h2",
        text: "What Google SEO for Therapists Requires",
      },
      {
        type: "ul",
        items: [
          "A verified, fully configured Google Business Profile with the correct categories for your specialty",
          "A website with individual service pages for each modality and population you serve (anxiety, depression, EMDR, couples, adolescents, etc.)",
          "Location-specific pages targeting the cities and neighborhoods where your clients are searching",
          "A HIPAA-compliant review generation system to build review velocity",
          "Monthly Google Posts to keep your GBP active and signal freshness to the algorithm",
          "Schema markup on your website so Google can accurately categorize your services",
        ],
      },
      {
        type: "p",
        text: "Primara's mental health practice marketing service covers all of these. We've built the same system for both private-pay and insurance-accepting practices, with the Psychology Today vs Google SEO therapist tradeoffs calibrated to each practice's intake goals.",
      },
    ],
  },

  {
    slug: "what-is-local-seo-for-doctors",
    related: [
      { href: "/services/local-seo-for-medical-practices", label: "Local SEO for Medical Practices", description: "The core service explained in this post." },
      { href: "/services/seo", label: "SEO", description: "The full SEO service — technical, on-page, and content." },
      { href: "/primary-care", label: "Primary Care Marketing", description: "How Primara works with independent primary care physicians nationwide." },
    ],
    title: "What Is Local SEO for Doctors? A Plain-English Guide for Florida Physicians",
    metaTitle: "What Is Local SEO for Doctors? A Guide for Florida Physicians | Primara",
    metaDescription:
      "Local SEO for doctors in Florida means ranking in Google Maps and organic search for the searches your patients are actually making. Here's how it works.",
    excerpt:
      "Local SEO for doctors is not the same as general SEO, and it's not the same as running Google ads. It's the system that determines whether your practice appears when a patient in your city searches for a doctor on Google. Here's a plain-English explanation of what it is, how it works, and what results look like at 30, 60, and 90 days.",
    author: "Liam Costello",
    publishDate: "2026-06-10T09:00:00Z",
    keyword: "local SEO for doctors Florida",
    sections: [
      {
        type: "p",
        text: "When a patient in Fort Lauderdale types \"family doctor near me\" into Google, they see two types of results: a map pack (three listings with photos, ratings, and hours) and organic results below it (website links). Local SEO for doctors in Florida is the practice of optimizing your digital presence to appear in both. It is fundamentally different from national SEO, which is about ranking for terms without geographic intent, and from Google Ads, which is paid traffic that stops the moment you stop paying.",
      },
      {
        type: "h2",
        text: "The Map Pack vs. Organic Results",
      },
      {
        type: "p",
        text: "The Google Maps pack — sometimes called the local three-pack — is the cluster of three business listings that appears above the organic website results for local searches. It includes your business name, star rating, number of reviews, address, hours, and a click-to-call button. Studies consistently show that 44 to 56 percent of clicks on local searches go to map pack results. If your practice isn't in the three-pack for searches like \"primary care West Palm Beach\" or \"internist Boca Raton,\" you're effectively invisible to the majority of patients who are searching for you.",
      },
      {
        type: "p",
        text: "Organic results appear below the map pack and are driven by your website's authority, content relevance, and technical quality. Both channels matter, and a well-executed local SEO for doctors Florida strategy addresses both simultaneously — the Google Business Profile drives map pack ranking, and the website drives organic ranking.",
      },
      {
        type: "h2",
        text: "The Role of Your Google Business Profile",
      },
      {
        type: "p",
        text: "Your Google Business Profile is the most important asset in local SEO. It is the direct input into the map pack algorithm. Google ranks GBP listings based on three factors: relevance (how well your profile matches the search query), distance (how close your practice is to the searcher), and prominence (how well-known and authoritative your practice is, based on reviews, photos, posts, and website authority).",
      },
      {
        type: "p",
        text: "You can't control distance — your practice is where it is. But you can control relevance (through GBP categories, services, and attributes) and prominence (through review velocity, regular posts, and a strong supporting website). This is why local SEO for doctors in Florida is primarily GBP management in the first 90 days, and then a combination of GBP and website optimization over the following 6 to 12 months. For the common case of a smaller review count winning, see [why a practice with fewer reviews can rank above you](/guides/why-a-practice-with-fewer-reviews-outranks-yours).",
      },
      {
        type: "h2",
        text: "The Role of Your Website",
      },
      {
        type: "p",
        text: "Your website sends authority signals back to your Google Business Profile and independently ranks in organic search below the map pack. A website with specific, locally-targeted service pages — \"same-day sick visit West Palm Beach,\" \"geriatric care specialist Boynton Beach,\" \"Medicare primary care Palm Beach Gardens\" — performs significantly better than a generic brochure site with only a homepage and a contact page.",
      },
      {
        type: "p",
        text: "The technical quality of your website also matters. Core Web Vitals (loading speed, interactivity, and layout stability) are Google ranking factors. Mobile usability is a ranking factor. Schema markup — structured data that tells Google exactly what your practice does and where — reinforces the connection between your website and your GBP. A practice with a fast, mobile-optimized website with correct schema markup has a measurable advantage over a practice running a slow, template-based site from 2017.",
      },
      {
        type: "h2",
        text: "What Results Look Like at 30, 60, and 90 Days",
      },
      {
        type: "h3",
        text: "30 Days: Profile Live, Baseline Established",
      },
      {
        type: "p",
        text: "By day 30, your GBP should be fully verified, configured with 8–10 categories, 30+ services in patient-search language, all attributes filled, and the review generation system installed. You'll have a Local Falcon baseline — a grid map showing where your practice currently ranks across your geographic service area. This gives you a before snapshot to measure against.",
      },
      {
        type: "h3",
        text: "60 Days: Review Velocity Building, Early Movement",
      },
      {
        type: "p",
        text: "By day 60, you should have 8 to 15 new Google reviews from the NFC cards, QR codes, and email follow-up system. You'll likely see early map pack movement on lower-competition local terms — your practice name, your street address area, long-tail searches with your city and specialty. Primary keyword movement takes longer; this is not failure, it's the expected timeline for local SEO for doctors in Florida.",
      },
      {
        type: "h3",
        text: "90 Days: Secondary Keywords Ranking, Website Traffic Growing",
      },
      {
        type: "p",
        text: "By day 90, most Primara clients see map pack appearances on 3 to 8 secondary keyword combinations. Website organic traffic is growing modestly. Local Falcon shows meaningful rank improvement in the immediate proximity of the practice. Phone calls from GBP are measurably increasing — Google's own data in your dashboard shows calls attributed to your profile.",
      },
      {
        type: "h2",
        text: "What Clients Should Track",
      },
      {
        type: "ul",
        items: [
          "Local Falcon rank grid: where you appear in the map pack across your service area, updated monthly",
          "GBP Impressions: how many times your profile appeared in search results (in your Google Business dashboard under Performance)",
          "GBP Calls: how many phone calls were initiated directly from your GBP listing",
          "GBP Direction Requests: how many people requested directions to your practice from your profile",
          "New review count: total reviews and the velocity (new reviews per month)",
          "Website organic traffic: sessions from non-paid search (in Google Search Console or Analytics)",
        ],
      },
      {
        type: "h2",
        text: "How Local SEO Differs from Google Ads",
      },
      {
        type: "p",
        text: "Google Ads for doctors produces immediate visibility — your ad appears at the top of search results the day your campaign launches. But it stops the moment you stop paying. There's no compounding, no asset built, and no organic ranking improvement. Local SEO for doctors Florida works more slowly but builds an asset. The practice that invests 18 months in local SEO has a ranking position that competitors have to actively work to displace. The practice that runs Google Ads for 18 months and then stops has nothing to show for it the following month.",
      },
      {
        type: "p",
        text: "Many Florida practices use both — ads for immediate patient acquisition while SEO builds — but the goal should always be to reduce ad dependency over time by building organic ranking. Primara's local SEO for medical practices service is designed around that trajectory.",
      },
    ],
  },

  {
    slug: "hipaa-compliant-google-review-responses",
    related: [
      { href: "/services/online-reputation-management", label: "Online Reputation Management", description: "Review generation and response systems built for medical practices." },
      { href: "/blog/how-many-google-reviews-does-a-medical-practice-need", label: "How Many Google Reviews Do You Need?", description: "How to set a review target from the profiles shown beside yours." },
      { href: "/mental-health", label: "Mental Health Marketing", description: "How Primara helps independent therapists and mental health practices nationwide." },
    ],
    title: "How to Respond to Google Reviews Without Violating HIPAA",
    metaTitle: "HIPAA-Compliant Google Review Responses for Medical Practices | Primara",
    metaDescription:
      "Responding to Google reviews incorrectly can violate HIPAA. Here are the exact rules, compliant response templates, and examples for positive and negative reviews.",
    excerpt:
      "Responding to patient Google reviews seems simple until you realize that a casual \"glad your visit went well\" can be a HIPAA violation if it confirms a patient-provider relationship. Here are the three HIPAA rules that apply to review responses, what you can and cannot say, and exact response templates you can use today.",
    author: "Gio LaRoche",
    publishDate: "2026-06-12T09:00:00Z",
    keyword: "HIPAA compliant Google review responses",
    sections: [
      {
        type: "p",
        text: "When a patient leaves a Google review, your first instinct as a practice owner is to respond warmly and personally. That instinct is right in spirit — responding to reviews signals to Google and to prospective patients that your practice is engaged and cares about feedback. But the way you respond can trigger a HIPAA violation if you're not careful, and the stakes are real: HHS OCR has issued guidance specifically on social media and review responses.",
      },
      {
        type: "h2",
        text: "The Three HIPAA Rules That Apply to Review Responses",
      },
      {
        type: "h3",
        text: "Rule 1: Do Not Confirm or Deny the Patient-Provider Relationship",
      },
      {
        type: "p",
        text: "The moment you respond to a review in a way that confirms the reviewer is your patient, you've disclosed PHI — specifically, that the person received care at your practice. Even if the patient publicly identified themselves as your patient in their review, your confirmation of that relationship in a public response is a potential HIPAA violation. The patient's disclosure does not waive your obligation.",
      },
      {
        type: "h3",
        text: "Rule 2: Do Not Reference Any Clinical Details",
      },
      {
        type: "p",
        text: "Referencing the nature of the visit, the reason for the appointment, any diagnosis, medication, or treatment — even indirectly — in a review response is a PHI disclosure. A response like \"We're glad your follow-up went smoothly\" or \"Thank you for trusting us with your chronic condition management\" crosses this line. The clinical detail doesn't have to be specific to be a violation.",
      },
      {
        type: "h3",
        text: "Rule 3: Take Disputes Offline Immediately",
      },
      {
        type: "p",
        text: "When a negative review contains inaccurate information about a clinical interaction, your instinct will be to correct it publicly. Don't. Any correction that references the specifics of a visit — even to deny them — can constitute PHI disclosure. The appropriate response is a brief, generic acknowledgment and an invitation to contact the practice directly. The dispute is resolved offline, not in the public review thread.",
      },
      {
        type: "h2",
        text: "What You Can and Cannot Say",
      },
      {
        type: "ul",
        items: [
          "CANNOT say: \"Thank you for coming in last Tuesday\" (confirms appointment date)",
          "CANNOT say: \"We're glad your procedure went well\" (confirms a procedure occurred)",
          "CANNOT say: \"We appreciate your feedback about your recent checkup\" (confirms a visit type)",
          "CANNOT say: \"We're sorry your wait time was long on your most recent visit\" (confirms a visit)",
          "CAN say: \"Thank you for sharing your feedback\"",
          "CAN say: \"We appreciate you taking the time to leave a review\"",
          "CAN say: \"Patient experience is very important to us. Please reach out to our office directly if you'd like to discuss any concerns.\"",
          "CAN say: \"We're grateful for your kind words and for choosing our practice\"",
        ],
      },
      {
        type: "h2",
        text: "Compliant Response Templates for Positive Reviews",
      },
      {
        type: "h3",
        text: "Template A: Short and warm",
      },
      {
        type: "blockquote",
        text: "Thank you so much for taking the time to leave a review. We truly appreciate your kind words and are grateful you chose our practice. We look forward to continuing to be here for you.",
        cite: "Compliant positive response — Template A",
      },
      {
        type: "h3",
        text: "Template B: Highlights the team without confirming specifics",
      },
      {
        type: "blockquote",
        text: "We're so glad to hear you had a positive experience. Our entire team works hard to make every visit as comfortable and efficient as possible, and feedback like this means a great deal to us. Thank you for trusting us with your care.",
        cite: "Compliant positive response — Template B",
      },
      {
        type: "h3",
        text: "Template C: Encourages the referral without specifics",
      },
      {
        type: "blockquote",
        text: "Thank you for your generous review. It's a privilege to serve patients in our community, and we're deeply appreciative when our patients take time to share their experiences. We hope to see you again.",
        cite: "Compliant positive response — Template C",
      },
      {
        type: "h2",
        text: "Compliant Response Templates for Negative Reviews",
      },
      {
        type: "h3",
        text: "Template D: Neutral acknowledgment with offline redirect",
      },
      {
        type: "blockquote",
        text: "We take all feedback seriously and are sorry to hear your experience did not meet your expectations. We'd welcome the opportunity to speak with you directly. Please contact our office at [phone number] and ask for our practice manager. We're committed to making things right.",
        cite: "Compliant negative response — Template D",
      },
      {
        type: "h3",
        text: "Template E: When the review claims something factually incorrect",
      },
      {
        type: "blockquote",
        text: "We understand your frustration and appreciate you sharing your feedback. We hold our team to a high standard and take concerns like this seriously. We invite you to contact us directly at [phone number] so we can address this personally. We're committed to resolving any concerns our patients have.",
        cite: "Compliant negative response — Template E",
      },
      {
        type: "h2",
        text: "Why 'Thank You for Your Feedback' Is the Right Default",
      },
      {
        type: "p",
        text: "When in doubt, the correct HIPAA compliant Google review response is the most generic acknowledgment possible: \"Thank you for your feedback. We take all patient experiences seriously and are always looking for ways to improve.\" This response confirms nothing about the reviewer's identity, history, or relationship with the practice. It demonstrates engagement — which Google rewards with a small ranking signal — without creating legal exposure.",
      },
      {
        type: "p",
        text: "Some practice managers worry that a generic response looks impersonal. In the context of HIPAA compliance, impersonal is correct. The personalization of the patient relationship belongs inside the practice, not in a public Google review thread. Prospective patients reading your reviews are evaluating your responsiveness and professionalism — they're not expecting you to share clinical details.",
      },
      {
        type: "h2",
        text: "Building Review Response Into Your GBP Workflow",
      },
      {
        type: "p",
        text: "Primara recommends responding to all Google reviews within 48 hours. Set up email notifications in your Google Business Profile dashboard so you're alerted when new reviews arrive. Assign one team member as the review response owner, give them the compliant templates above, and establish a rule: no response deviates from the approved templates without review from practice leadership.",
      },
      {
        type: "p",
        text: "If you're managing reviews across multiple providers in a group practice, the review response workflow becomes more complex. Primara's online reputation management service includes monthly review response drafting using HIPAA-compliant templates, so your team never has to navigate this alone.",
      },
    ],
  },

  {
    slug: "how-long-does-local-seo-take-for-medical-practices",
    related: [
      { href: "/services/local-seo-for-medical-practices", label: "Local SEO for Medical Practices", description: "The core service and realistic timeline explained in this post." },
      { href: "/services/seo", label: "SEO", description: "The full SEO service — technical, on-page, and content." },
      { href: "/primary-care", label: "Primary Care Marketing", description: "How Primara works with independent primary care physicians nationwide." },
    ],
    title: "How Long Does Local SEO Take for a Medical Practice in Florida?",
    metaTitle: "How Long Does Local SEO Take for a Medical Practice? | Primara",
    metaDescription:
      "Local SEO for Florida medical practices takes 6–18 months for competitive keywords. Here's a realistic month-by-month timeline and what to track along the way.",
    excerpt:
      "The honest answer is that meaningful local SEO results for a Florida medical practice take 6 to 18 months, depending on your market competition, starting point, and how consistently the work gets done. Here's a month-by-month breakdown of what happens when, what to measure, and why slow compounding beats fast volatility.",
    author: "Liam Costello",
    publishDate: "2026-06-14T09:00:00Z",
    keyword: "how long local SEO medical practice",
    sections: [
      {
        type: "p",
        text: "Every independent physician or practice manager who contacts Primara asks the same question in the first consultation: \"How long until I see results?\" It's the right question, and it deserves an honest answer — not a hedge. Local SEO for medical practices in Florida follows a predictable timeline if the foundational work is done correctly. Here's what that timeline actually looks like.",
      },
      {
        type: "h2",
        text: "Month 1: GBP Live, Baseline Established",
      },
      {
        type: "p",
        text: "In the first 30 days, the work is entirely foundational. Your Google Business Profile is claimed, verified, and fully configured — 8 to 10 categories, 30+ services written in patient-search language, all attributes filled, photos uploaded, and the review generation system installed. A Local Falcon baseline grid is run at the end of the month to document your starting rank position across your service area. You may see modest early movement in Google Search Console impressions — these are leading indicators, not results.",
      },
      {
        type: "h2",
        text: "Months 2–3: Review Velocity Building, Secondary Keyword Movement",
      },
      {
        type: "p",
        text: "By month two, the review generation system is active — NFC tap cards in place, QR codes posted, email follow-up sequence running. Most practices onboarded with Primara generate 8 to 20 new reviews in the first 60 days from a near-zero baseline. This velocity is immediately visible to Google's algorithm as a freshness and prominence signal.",
      },
      {
        type: "p",
        text: "Secondary keyword movement typically begins in months two and three. \"Secondary\" means searches with lower competition than your primary terms — longer-tail combinations like \"[your practice name] West Palm Beach,\" \"family doctor accepting new patients [your neighborhood],\" or specific condition searches where competition is thin. Ranking movement on these terms is a leading indicator that primary keyword movement is coming.",
      },
      {
        type: "h2",
        text: "Months 4–6: Primary Keyword Appearance Begins",
      },
      {
        type: "p",
        text: "This is where most practices start to see meaningful movement on their primary target terms — \"primary care West Palm Beach,\" \"internist Fort Lauderdale,\" \"family medicine Boca Raton.\" Map pack appearances on these terms begin, though not yet consistent three-pack placement. GBP impressions are noticeably higher than the month-one baseline. Phone calls attributed to GBP are measurably increasing.",
      },
      {
        type: "blockquote",
        text: "Month six is when the investment starts to look obviously worthwhile on paper. Before that, you're trusting the process. The practices that stick with it past six months are the ones that build dominant local positions.",
        cite: "Liam Costello, Primara",
      },
      {
        type: "h2",
        text: "Months 6–12: Compounding and Consolidation",
      },
      {
        type: "p",
        text: "From month six onward, how long local SEO medical practice results continue to grow depends almost entirely on consistency. Practices that stop generating reviews, stop updating their GBP, and stop building website content plateau. Practices that maintain the system compound. Each new review adds to an existing velocity. Each new website page adds to an existing authority. Each month of consistent GBP posting signals ongoing relevance to Google.",
      },
      {
        type: "p",
        text: "By month 12, most Primara clients in South Florida markets outside Miami hold consistent map pack positions for their primary keyword combinations. GBP phone calls have typically doubled or tripled from baseline. Website organic traffic from local searches is growing monthly. The review generation system is running on autopilot.",
      },
      {
        type: "h2",
        text: "Month 12–18: Primary Keywords Consolidate, Competitive Markets Crack",
      },
      {
        type: "p",
        text: "Miami is the exception to the 12-month primary keyword rule. In Miami-Dade County, the top-ranked primary care practices in competitive ZIP codes have 200+ reviews, 50+ website pages targeting local terms, and 18 to 36 months of consistent GBP activity. Breaking into the map pack for \"primary care Miami\" or \"internist Coral Gables\" requires that accumulated weight. Fort Lauderdale and West Palm Beach are achievable earlier; Miami requires patience.",
      },
      {
        type: "h2",
        text: "What to Track Month by Month",
      },
      {
        type: "ul",
        items: [
          "Local Falcon rank grid: run monthly, same day each month, to track movement across your geographic service area — not just your exact address",
          "GBP Impressions (Discovery): found in Google Business dashboard under Performance → Search type 'Discovery' — how many times patients found you through category/keyword search rather than by name",
          "GBP Calls: number of phone calls initiated from your GBP listing — direct, attributable to the profile",
          "New reviews: count and velocity (reviews per month) — velocity matters more than total",
          "Website organic sessions: from Google Search Console — sessions from non-branded, local search queries",
          "Rank for 5 target keywords: manual check (in incognito mode, with your city as search location) on the same 5 terms each month",
        ],
      },
      {
        type: "h2",
        text: "Why Slow Compounding Beats Fast Volatile Tactics",
      },
      {
        type: "p",
        text: "There are vendors who promise page-one Google rankings in 30 days using tactics that violate Google's guidelines — review manipulation, keyword stuffing in GBP descriptions, fake citations, PBN links. Some of these produce short-term ranking movement. All of them carry the risk of profile suspension, which wipes out every review and ranking position you've accumulated. A suspended GBP in a competitive Florida market can take six to twelve months to recover from, if it recovers at all.",
      },
      {
        type: "p",
        text: "Primara's approach to how long local SEO medical practice results take is built on Google's own publicly stated ranking factors: relevance, distance, and prominence. These build slowly and hold durably. A map pack position earned through 18 months of consistent review velocity, complete GBP optimization, and website local content is significantly harder for a competitor to displace than one earned through a burst of short-term tactics.",
      },
      {
        type: "p",
        text: "If you want to see where your practice currently ranks across your service area — not just at your address — our free online presence audit includes a Local Falcon snapshot as part of the deliverable.",
      },
    ],
  },

  {
    slug: "google-business-profile-for-mental-health-therapists",
    related: [
      { href: "/services/google-business-profile", label: "Google Business Profile", description: "The full GBP service behind the setup guide in this post." },
      { href: "/mental-health", label: "Mental Health Marketing", description: "How Primara helps independent therapists and mental health practices nationwide." },
      { href: "/blog/psychology-today-vs-google-seo-for-therapists", label: "Psychology Today vs. Google SEO", description: "Which actually grows a private practice: a directory listing or owned Google visibility." },
    ],
    title: "Google Business Profile for Therapists: The Complete Setup Guide",
    metaTitle: "Google Business Profile for Therapists: Complete Setup Guide | Primara",
    metaDescription:
      "Set up your Google Business Profile correctly as a therapist in Florida. Correct categories, client-language services, Google Posts, and HIPAA-compliant review responses.",
    excerpt:
      "A correctly configured Google Business Profile is the single highest-leverage marketing action a private practice therapist in Florida can take. Most therapy GBP profiles are under-configured, use clinical jargon instead of client search language, and have no active review system. Here's how to set it up right, from categories to HIPAA-compliant review strategy.",
    author: "Gio LaRoche",
    publishDate: "2026-06-16T09:00:00Z",
    keyword: "Google Business Profile therapist Florida",
    sections: [
      {
        type: "p",
        text: "When a potential therapy client in South Florida searches \"anxiety therapist near me\" or \"EMDR therapist Boca Raton,\" they see a map pack before they see any website results. If your Google Business Profile isn't configured correctly, you won't appear in that map pack — and you'll be invisible to clients who are actively searching for exactly what you offer. This guide walks through every step of GBP setup for therapists in Florida, with specific attention to HIPAA compliance throughout.",
      },
      {
        type: "h2",
        text: "Step 1: Claim and Verify Your Profile",
      },
      {
        type: "p",
        text: "Before configuring anything, you need to confirm you own your Google Business Profile. Go to business.google.com and search your practice name. If a listing exists, claim it rather than creating a new one — duplicate listings split your review count and confuse Google's algorithm. Verification for mental health practices most commonly happens via video call with a Google Business support representative, who will ask you to show your physical practice space on camera. Have your professional license visible if possible.",
      },
      {
        type: "p",
        text: "If you operate a virtual-only therapy practice in Florida, you can still have a GBP — but you'll need to set your profile as a service-area business (SAB) rather than a location business. SAB profiles hide your physical address and instead display the cities and counties you serve. These profiles rank differently than location-based profiles, and the setup process is slightly different. Primara configures both types for mental health clients.",
      },
      {
        type: "h2",
        text: "Step 2: Select the Correct GBP Categories for Therapists",
      },
      {
        type: "p",
        text: "GBP categories are the most impactful ranking factor for a Google Business Profile therapist Florida setup. The correct category list for mental health practices is entirely separate from the primary care category list. Here are the categories to configure:",
      },
      {
        type: "ul",
        items: [
          "Psychotherapist — use this as your primary category if you provide talk therapy; it covers the broadest therapy search intent",
          "Mental Health Service — a broader category that captures clinic-intent searches and group practice searches",
          "Counselor — covers searches for 'counselor' and 'counseling near me' — commonly used by clients who are new to therapy",
          "Psychologist — include if you or any provider in your practice holds a doctoral degree in psychology",
          "Marriage Counselor — essential if you offer couples therapy or marriage counseling; 'couples therapist' and 'marriage counselor' are both high-volume search terms in Florida",
          "Mental Health Clinic — relevant for group practices with multiple providers",
          "Therapist — a catch-all that captures informal searches like 'find a therapist near me'",
        ],
      },
      {
        type: "p",
        text: "Do not use categories outside your actual scope of practice. If you're a licensed clinical social worker providing talk therapy, \"Psychologist\" is not appropriate unless a psychologist is on staff. Google cross-references your categories against your website content and reviews, and mismatched categories can trigger profile review flags.",
      },
      {
        type: "h2",
        text: "Step 3: Write Services in Client Search Language, Not Clinical Jargon",
      },
      {
        type: "p",
        text: "The services section of your GBP is where most therapists make the biggest mistake. They list services using clinical terminology: \"CBT,\" \"DBT,\" \"EMDR,\" \"somatic experiencing,\" \"psychodynamic therapy.\" These terms are accurate, but they're not how clients search. A person who has never been in therapy before doesn't search \"CBT therapist Florida.\" They search \"anxiety therapist,\" \"therapist for depression,\" \"help with relationship issues,\" or \"trauma therapist near me.\"",
      },
      {
        type: "p",
        text: "Your GBP services should include both the clinical modality and the problem the client is experiencing. For example: \"Anxiety therapy (CBT),\" \"Depression counseling,\" \"EMDR for trauma and PTSD,\" \"Couples counseling and marriage therapy,\" \"Teen and adolescent therapy,\" \"Grief and loss counseling,\" \"Therapy for work stress and burnout.\" Each service listing is indexed by Google as content that can match client searches. The more services you list in client-facing language, the more search variations your profile can appear for.",
      },
      {
        type: "h2",
        text: "Step 4: Google Post Ideas for Therapists",
      },
      {
        type: "p",
        text: "Google Posts are updates you publish directly to your GBP that appear in your profile on Google Maps and Search. They signal to Google that your practice is active — a freshness factor the algorithm rewards. For therapists, Google Posts require some content judgment to avoid clinical overreach or HIPAA-adjacent content.",
      },
      {
        type: "ul",
        items: [
          "New client openings: 'Now accepting new clients for in-person and telehealth sessions in [city]'",
          "Telehealth availability: 'Virtual therapy sessions available throughout Florida — no commute required'",
          "Awareness month content: 'May is Mental Health Awareness Month — here are 3 signs you might benefit from talking to someone'",
          "Insurance and fees: 'We are in-network with [insurance] and offer sliding scale fees for qualifying clients'",
          "Specialty announcement: 'Now offering EMDR intensives for trauma — inquire about scheduling'",
          "General practice content: 'What to expect in your first therapy session — a brief overview for new clients'",
        ],
      },
      {
        type: "p",
        text: "Post at least twice per month. Monthly posting is the minimum to maintain the freshness signal. Primara schedules a full year of Google Posts at onboarding, then refreshes the queue quarterly for mental health clients.",
      },
      {
        type: "h2",
        text: "Step 5: HIPAA-Compliant Review Strategy for Mental Health",
      },
      {
        type: "p",
        text: "The HIPAA-compliance stakes for review responses are higher in mental health than in primary care because the very fact that someone is a therapy client can be considered sensitive PHI. A response that confirms a reviewer is your patient — even warmly and generally — discloses that the person has sought mental health treatment. This is a category of PHI that carries additional sensitivity under HIPAA's privacy rule.",
      },
      {
        type: "p",
        text: "The correct approach is the same as for any medical practice, but with heightened care: every response should be generic enough that it could plausibly apply to anyone who might have found your profile. \"Thank you for your feedback\" is always safe. \"Thank you for being part of our practice community\" is also acceptable. \"We're glad your sessions have been helpful\" is a HIPAA violation because it confirms both the patient relationship and the treatment.",
      },
      {
        type: "blockquote",
        text: "For mental health practices specifically, our default recommendation is a single-sentence response to every review: 'Thank you so much for taking the time to share your experience — it means a great deal to us.' Nothing more.",
        cite: "Gio LaRoche, Primara",
      },
      {
        type: "h2",
        text: "Step 6: HIPAA-Compliant Review Generation for Therapists",
      },
      {
        type: "p",
        text: "Generating reviews as a therapist requires the same methods as any medical practice — NFC tap cards, QR codes, and post-session email follow-up — but the email copy needs careful writing. The follow-up email cannot reference the nature of the service (\"your therapy session\") or anything that implies the person received mental health treatment. A compliant email reads: \"Thank you for visiting [Practice Name]. If you have a moment, a Google review helps other people in our community find our practice. Here's the direct link: [URL].\" That's the entire message. No \"we hope your journey is going well.\" No \"thank you for trusting us with your mental health.\" The link and the ask, nothing more.",
      },
      {
        type: "p",
        text: "For mental health practices in Florida, Primara's Google Business Profile optimization service is built around these specific constraints. Every template, every post, and every review response is written with HIPAA compliance as the first filter. If you'd like to see how your current GBP profile compares to the top-ranking therapists in your market, our free audit includes a category-by-category gap analysis.",
      },
    ],
  },



];
