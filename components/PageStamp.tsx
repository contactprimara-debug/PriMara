"use client";
import { usePathname } from "next/navigation";
import dates from "@/lib/page-dates.json";

// Visible "Updated <date> · By <business>" + matching schema on every content page.
// Dates come from git (scripts/page-dates.mjs). No entry = no stamp; never invent one.
const SITE = "https://primara365.com";
const AUTHOR = { "@type": "Organization", "@id": "https://primara365.com/#organization", name: "Primara365", url: "https://primara365.com/" };
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export default function PageStamp() {
  const raw = usePathname() || "/";
  const path = raw.length > 1 ? raw.replace(/\/$/, "") : raw;
  const date = (dates as Record<string, string>)[path];
  if (!date) return null;
  const [y, m, d] = date.split("-");
  const url = SITE + (path === "/" ? "/" : path + "");
  return (
    <p className="page-stamp" style={{ margin: 0, padding: "12px 20px", textAlign: "center", fontSize: "13px", lineHeight: 1.6 }}>
      Updated <time dateTime={date}>{`${MONTHS[+m - 1]} ${+d}, ${y}`}</time> · By{" "}
      <a rel="author" href="/about" style={{ textDecoration: "underline", display: "inline-block", padding: "4px 0" }}>Primara365</a>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "WebPage", "@id": `${url}#webpage`, url, dateModified: date, author: AUTHOR, publisher: { "@id": AUTHOR["@id"] } }) }}
      />
    </p>
  );
}
