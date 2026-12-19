import type { Metadata } from "next";
import BookCalendar from "@/components/home/BookCalendar";
import "../home.css";

/* Dedicated booking page (WEBSITE-STANDARD item 19: every Book CTA stays on our domain and lands on the calendar).
   Same calendar component as the homepage, so the thank-you conversion path is identical. No prices. */
export const metadata: Metadata = {
  title: "Book a Free Strategy Call for Your Practice | Primara",
  description:
    "Pick a time for a free 30 minute call. We review your Google profile and website first, then show you what to fix first to get more patient calls. Founders only.",
  alternates: { canonical: "https://primara365.com/book-a-call" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Book a Free Strategy Call for Your Practice | Primara",
    description: "Free 30 minute call with the founders. We look at your Google profile and website before we talk.",
    type: "website",
    url: "https://primara365.com/book-a-call",
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image", images: ["/opengraph-image"] },
};

export default function BookACallPage() {
  return (
    <main style={{ backgroundColor: "var(--void)", paddingTop: "64px" }}>
      <h1 className="rh-sr">Book a free strategy call with Primara</h1>
      <BookCalendar />
    </main>
  );
}
