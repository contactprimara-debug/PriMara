// ── Primara Guides ─────────────────────────────────────────────────────────
//
// Long-form, answer-first pages aimed at what Florida practice owners actually
// type into Google (and ask ChatGPT/Perplexity): what things cost, which
// channel to pick, and how to do the work themselves. Built to the standard in
// ~/Primara-Clients/PAGE-STANDARD.md — answer box in the first 40–60 words,
// FAQPage markup, Article/HowTo + Organization + BreadcrumbList schema, real
// outbound citations, and internal links to the matching service + two city
// pages.
//
// NOT city-templated. One page per intent, written once. Do not clone these
// with a city swap — the location system (lib/locations-*.ts) already covers
// geography and duplicating intent pages by city is exactly what got 41 URLs
// stuck in "Discovered – currently not indexed".
//
// Sitemap: app/sitemap.ts reads `guides` directly, and lib/lastmod.ts maps
// /guides/* to THIS file's commit date (guides are data, not one file per
// route) — same treatment as lib/blog.ts.

import { guidesPartOne } from "@/lib/guides-pricing";
import { guidesPartTwo } from "@/lib/guides-playbooks";
import { guidesPartThree } from "@/lib/guides-answers";
import { guidesPartFour } from "@/lib/guides-batch-20260923";
import { guidesPartFive } from "@/lib/guides-batch2-20260923";
import { guidesPartSix } from "@/lib/guides-batch3-20260924";
import { guidesPartSeven } from "@/lib/guides-batch4-20260925";
import { guidesPartEight } from "@/lib/guides-batch5-20260929";
import { guidesPartNine } from "@/lib/guides-batch6-20261001";
import { guidesPartTen } from "@/lib/guides-batch7-20261002";
import { guidesPartEleven } from "@/lib/guides-batch8-20261005";
import { guidesPartTwelve } from "@/lib/guides-batch9-20261005";
import { guidesPartThirteen } from "@/lib/guides-batch10-20261006";
import { guidesPartFourteen } from "@/lib/guides-batch11-20261007";
import { guidesPartFifteen } from "@/lib/guides-batch12-20261008";
import { guidesPartSixteen } from "@/lib/guides-batch13-20261009";
import { guidesPartSeventeen } from "@/lib/guides-batch14-20261009";
import { guidesPartEighteen } from "@/lib/guides-batch15-20261012";
import { guidesPartNineteen } from "@/lib/guides-batch16-20261012";
import { guidesPartTwenty } from "@/lib/guides-batch17-20261013";
import { guidesPartTwentyOne } from "@/lib/guides-batch18-20261014";
import { guidesPartTwentyTwo } from "@/lib/guides-batch19-20261015";
import { guidesPartTwentyThree } from "@/lib/guides-batch20-20261016";
import { guidesPartTwentyFour } from "@/lib/guides-batch21-20261019";
import { guidesPartTwentyFive } from "@/lib/guides-batch22-20261020";
import { guidesPartTwentySix } from "@/lib/guides-batch23-20261021";
import { guidesPartTwentySeven } from "@/lib/guides-batch24-20261022";
import { guidesPartTwentyEight } from "@/lib/guides-batch25-20261023";
import { guidesPartTwentyNine } from "@/lib/guides-batch26-20261026";
import { guidesPartThirty } from "@/lib/guides-batch27-20261027";
import { guidesPartThirtyOne } from "@/lib/guides-batch28-20261028";
import { guidesPartThirtyTwo } from "@/lib/guides-batch29-20261028";
import { guidesPartThirtyThree } from "@/lib/guides-batch30-20261029";
import { guidesPartThirtyFour } from "@/lib/guides-batch31-20261030";
import { guidesPartThirtyFive } from "@/lib/guides-batch32-20261102";
import { guidesPartThirtySix } from "@/lib/guides-batch33-20261103";
import { guidesPartThirtySeven } from "@/lib/guides-batch34-20261104";
import { guidesPartThirtyEight } from "@/lib/guides-batch35-20261105";
import { guidesPartThirtyNine } from "@/lib/guides-batch36-20261106";
import { guidesPartForty } from "@/lib/guides-batch37-20261106";
import { guidesPartForty1 } from "@/lib/guides-batch38-20261109";
import { guidesPartForty2 } from "@/lib/guides-batch39-20261109";
import { guidesPartForty3 } from "@/lib/guides-batch40-20261110";
import { guidesPartForty4 } from "@/lib/guides-batch41-20261110";
import { guidesPartForty5A } from "@/lib/guides-batch42a-20261111";
import { guidesPartForty5B } from "@/lib/guides-batch42b-20261111";
import { guidesPartForty5C } from "@/lib/guides-batch42c-20261111";
import { guidesPartForty6A } from "@/lib/guides-batch43a-20261113";
import { guidesPartForty6B } from "@/lib/guides-batch43b-20261113";
import { guidesPartForty7A } from "@/lib/guides-batch44a-20261116";
import { guidesPartForty7B } from "@/lib/guides-batch44b-20261116";
import { guidesPartForty8 } from "@/lib/guides-batch45-20261116";
import { guidesPartForty9 } from "@/lib/guides-batch46-20261117";
import { guidesPartForty10 } from "@/lib/guides-batch47-20261117";
import { guidesPartForty11 } from "@/lib/guides-batch48-20261118";
import { guidesPartForty12 } from "@/lib/guides-batch49-20261118";
import { guidesPartForty13 } from "@/lib/guides-batch50-20261119";
import { guidesPartForty14 } from "@/lib/guides-batch51-20261123";
import { guidesPartForty15 } from "@/lib/guides-batch52-20261123";
import { guidesPartForty16 } from "@/lib/guides-batch53-20261124";
import { guidesPartForty17 } from "@/lib/guides-batch54-20261124";
import { guidesPartForty18 } from "@/lib/guides-batch55-20261125";
import { guidesPartForty19 } from "@/lib/guides-batch56-20261125";
import { guidesPartForty20 } from "@/lib/guides-batch57-20261126";
import { guidesPartForty21 } from "@/lib/guides-batch58-20261127";
import { guidesPartForty22 } from "@/lib/guides-batch59-20261130";
import { guidesPartForty23 } from "@/lib/guides-batch60-20261130";
import { guidesPartForty24 } from "@/lib/guides-batch61-20261201";
import { guidesPartForty25 } from "@/lib/guides-batch62-20261201";
import { guidesPartForty26 } from "@/lib/guides-batch63-20261202";
import { guidesPartForty27 } from "@/lib/guides-batch64-20261202";
import { guidesPartForty28 } from "@/lib/guides-batch65-20261202";
import { guidesPartForty29 } from "@/lib/guides-batch66-20261207";
import { guidesPartForty30 } from "@/lib/guides-batch67-20261207";
import { guidesPartForty31 } from "@/lib/guides-batch68-20261207";
import { guidesPartForty32 } from "@/lib/guides-batch69-20261208";
import { guidesPartForty33 } from "@/lib/guides-batch70-20261208";
import { guidesPartForty34 } from "@/lib/guides-batch71-20261208";
import { guidesPartForty35 } from "@/lib/guides-batch72-20261208";
import { guidesPartForty36 } from "@/lib/guides-batch73-20261209";
import { guidesPartForty37 } from "@/lib/guides-batch74-20261209";
import { guidesPartForty38 } from "@/lib/guides-batch75-20261209";
import { guidesPartForty39 } from "@/lib/guides-batch76-20261210";
import { guidesPartForty40 } from "@/lib/guides-batch77-20261210";
import { guidesPartForty41 } from "@/lib/guides-batch78-20261211";
import { guidesPartForty42 } from "@/lib/guides-batch79-20261211";
import { guidesPartForty43 } from "@/lib/guides-batch80-20261211";
import { guidesPartForty44 } from "@/lib/guides-batch81-20261214";
import { guidesPartForty45 } from "@/lib/guides-batch82-20261214";
import { guidesPartForty46 } from "@/lib/guides-batch83-20261215";
import { guidesPartForty47 } from "@/lib/guides-batch84-20261215";
import { guidesPartForty48 } from "@/lib/guides-batch85-20261215";
import { guidesPartForty49 } from "@/lib/guides-batch86-20261216";
import { guidesPartForty50 } from "@/lib/guides-batch87-20261216";
import { guidesPartForty51 } from "@/lib/guides-batch88-20261216";
import { guidesPartForty52 } from "@/lib/guides-batch89-20261217";
import { guidesPartForty53 } from "@/lib/guides-batch90-20261217";
import { guidesPartForty54 } from "@/lib/guides-batch91-20261218";
import { guidesPartForty55 } from "@/lib/guides-batch92-20261221";
import { guidesPartForty56 } from "@/lib/guides-batch93-20261222";
import { guidesPartFiftySeven } from "@/lib/guides-batch94-20261224";
import { guidesPartFiftyEight } from "@/lib/guides-batch95-20261225";
import { guidesPartFiftyNine } from "@/lib/guides-batch96-20261228";
import { guidesPartSixty } from "@/lib/guides-batch97-20261229";
import { guidesPartSixtyOne } from "@/lib/guides-batch98-20270101";

export type GuideSectionType = "h2" | "h3" | "p" | "ul" | "ol" | "table" | "callout";

export interface GuideSection {
  type: GuideSectionType;
  text?: string;
  items?: string[];
  headers?: [string, string];
  rows?: [string, string][];
}

export interface GuideFaq {
  q: string;
  a: string;
}

/** An outbound citation. Google, HHS/OCR, FTC, CDC — never a competitor. */
export interface GuideCitation {
  publisher: string;
  label: string;
  href: string;
}

export interface GuideLink {
  href: string;
  label: string;
  description: string;
}

export interface GuideHowTo {
  name: string;
  steps: { name: string; text: string }[];
}

export interface Guide {
  slug: string;
  /** Search intent this page owns. One page, one intent. */
  keyword: string;
  category: "Pricing" | "Comparison" | "How-to" | "Checklist" | "Playbook";
  title: string;
  metaTitle: string;
  metaDescription: string;
  /** The answer box: 40–60 words, plain language, first thing on the page. */
  answer: string;
  author: "Gio LaRoche" | "Liam Costello";
  publishDate: string;
  dateModified: string;
  readMinutes: number;
  sections: GuideSection[];
  faqs: GuideFaq[];
  citations: GuideCitation[];
  /** Service hub + two city pages + sibling guides. */
  links: GuideLink[];
  howTo?: GuideHowTo;
}

export const guides: Guide[] = [
  ...guidesPartOne,
  ...guidesPartTwo,
  ...guidesPartThree,
  ...guidesPartFour,
  ...guidesPartFive,
  ...guidesPartSix,
  ...guidesPartSeven,
  ...guidesPartEight,
  ...guidesPartNine,
  ...guidesPartTen,
  ...guidesPartEleven,
  ...guidesPartTwelve,
  ...guidesPartThirteen,
  ...guidesPartFourteen,
  ...guidesPartFifteen,
  ...guidesPartSixteen,
  ...guidesPartSeventeen,
  ...guidesPartEighteen,
  ...guidesPartNineteen,
  ...guidesPartTwenty,
  ...guidesPartTwentyOne,
  ...guidesPartTwentyTwo,
  ...guidesPartTwentyThree,
  ...guidesPartTwentyFour,
  ...guidesPartTwentyFive,
  ...guidesPartTwentySix,
  ...guidesPartTwentySeven,
  ...guidesPartTwentyEight,
  ...guidesPartTwentyNine,
  ...guidesPartThirty,
  ...guidesPartThirtyOne,
  ...guidesPartThirtyTwo,
  ...guidesPartThirtyThree,
  ...guidesPartThirtyFour,
  ...guidesPartThirtyFive,
  ...guidesPartThirtySix,
  ...guidesPartThirtySeven,
  ...guidesPartThirtyEight,
  ...guidesPartThirtyNine,
  ...guidesPartForty,
  ...guidesPartForty1,
  ...guidesPartForty2,
  ...guidesPartForty3,
  ...guidesPartForty4,
  ...guidesPartForty5A,
  ...guidesPartForty5B,
  ...guidesPartForty5C,
  ...guidesPartForty6A,
  ...guidesPartForty6B,
  ...guidesPartForty7A,
  ...guidesPartForty7B,
  ...guidesPartForty8,
  ...guidesPartForty9,
  ...guidesPartForty10,
  ...guidesPartForty11,
  ...guidesPartForty12,
  ...guidesPartForty13,
  ...guidesPartForty14,
  ...guidesPartForty15,
  ...guidesPartForty16,
  ...guidesPartForty17,
  ...guidesPartForty18,
  ...guidesPartForty19,
  ...guidesPartForty20,
  ...guidesPartForty21,
  ...guidesPartForty22,
  ...guidesPartForty23,
  ...guidesPartForty24,
  ...guidesPartForty25,
  ...guidesPartForty26,
  ...guidesPartForty27,
  ...guidesPartForty28,
  ...guidesPartForty29,
  ...guidesPartForty30,
  ...guidesPartForty31,
  ...guidesPartForty32,
  ...guidesPartForty33,
  ...guidesPartForty34,
  ...guidesPartForty35,
  ...guidesPartForty36,
  ...guidesPartForty37,
  ...guidesPartForty38,
  ...guidesPartForty39,
  ...guidesPartForty40,
  ...guidesPartForty41,
  ...guidesPartForty42,
  ...guidesPartForty43,
  ...guidesPartForty44,
  ...guidesPartForty45,
  ...guidesPartForty46,
  ...guidesPartForty47,
  ...guidesPartForty48,
  ...guidesPartForty49,
  ...guidesPartForty50,
  ...guidesPartForty51,
  ...guidesPartForty52,
  ...guidesPartForty53,
  ...guidesPartForty54,
  ...guidesPartForty55,
  ...guidesPartForty56,
  ...guidesPartFiftySeven,
  ...guidesPartFiftyEight,
  ...guidesPartFiftyNine,
  ...guidesPartSixty,
  ...guidesPartSixtyOne,
];

export function getGuide(slug: string): Guide | undefined {
  return guides.find((g) => g.slug === slug);
}

export const guideCategories: Guide["category"][] = [
  "Pricing",
  "Comparison",
  "How-to",
  "Checklist",
  "Playbook",
];
