// ── Primara structured data ────────────────────────────────────────────────
//
// Schema type rationale:
//   Primara is a marketing agency — not a MedicalOrganization.
//   ProfessionalService is the most specific applicable schema.org type.
//
// AggregateRating: intentionally ABSENT. Primara publishes no testimonials
//   or review counts for itself. Do not add rating markup until there are
//   real, publicly verifiable reviews to point at.
// Person schema: activated — exported for /about page.
// geo: activated — West Palm Beach office coordinates.
// openingHours: activated — Mo–Th 08:00–17:00, Fr 08:00–13:00.
// ──────────────────────────────────────────────────────────────────────────

export const SITE_URL = "https://primara365.com";

// ── 1. Primary business schema — injected on every page ───────────────────
export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "ProfessionalService"],
  "@id": `${SITE_URL}/#organization`,
  name: "Primara",
  alternateName: "Primara365",
  url: SITE_URL,
  logo: `${SITE_URL}/primara-logo-square.png`,
  image: [`${SITE_URL}/primara-logo.png`, `${SITE_URL}/primara-logo-square.png`],
  telephone: "+15612912681",
  email: "liam.costello@primara365.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "West Palm Beach, FL",
    addressLocality: "West Palm Beach",
    addressRegion: "FL",
    postalCode: "33401",
    addressCountry: "US",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 26.7153,
    longitude: -80.0534,
  },
  openingHours: ["Mo-Th 08:00-17:00", "Fr 08:00-13:00"],
  priceRange: "$$",
  areaServed: {
    "@type": "Country",
    name: "United States",
  },
  description:
    "We help independent medical practices get more patients by optimizing their digital presence and running their ads.",
  // NOTE: no aggregateRating here on purpose. Google prohibits self-serving
  // review markup on LocalBusiness, and a count not backed by verifiable
  // public reviews risks a structured-data manual action. Re-add only when
  // pulling real counts from a live review source (e.g. the GBP profile).
  founder: [
    {
      "@type": "Person",
      name: "Liam Costello",
      jobTitle: "Co-Founder",
      address: { "@type": "PostalAddress", addressLocality: "West Palm Beach", addressRegion: "FL" },
    },
    {
      "@type": "Person",
      name: "Gio LaRoche",
      jobTitle: "Co-Founder",
      address: { "@type": "PostalAddress", addressLocality: "West Palm Beach", addressRegion: "FL" },
    },
  ],
  knowsAbout: [
    "Medical Practice Marketing",
    "Google Business Profile Management",
    "Local SEO for Medical Practices",
    "Healthcare Digital Marketing",
    "Patient Acquisition",
    "Meta Ads for Healthcare",
    "Primary Care Practice Marketing",
    "Mental Health Practice Marketing",
  ],
};

// ── 2. Person schemas — injected on /about page ───────────────────────────
export const liamSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Liam Costello",
  jobTitle: "Co-Founder",
  worksFor: { "@type": "LocalBusiness", name: "Primara", url: SITE_URL },
  address: { "@type": "PostalAddress", addressLocality: "West Palm Beach", addressRegion: "FL" },
  knowsAbout: [
    "Digital Marketing",
    "Medical Practice Marketing",
    "Google Business Profile",
    "Local SEO",
  ],
};

export const gioSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Gio LaRoche",
  jobTitle: "Co-Founder",
  worksFor: { "@type": "LocalBusiness", name: "Primara", url: SITE_URL },
  address: { "@type": "PostalAddress", addressLocality: "West Palm Beach", addressRegion: "FL" },
  knowsAbout: [
    "Digital Marketing",
    "Medical Practice Marketing",
    "Google Business Profile",
    "Local SEO",
  ],
};

// ── 4. Primary Care vertical schema ─────────────────────────────────────
export const primaryCareSchema = {
  "@context": "https://schema.org",
  "@type": ["MedicalOrganization", "ProfessionalService"],
  name: "Primara — Primary Care Digital Marketing",
  url: `${SITE_URL}/primary-care`,
  telephone: "+15612912681",
  email: "liam.costello@primara365.com",
  medicalSpecialty: "PrimaryCare",
  areaServed: { "@type": "Country", name: "United States" },
  description:
    "Primara helps independent primary care physicians rank higher on Google Maps, fill their schedule, and outrank hospital systems — without a marketing department.",
  provider: {
    "@type": "ProfessionalService",
    name: "Primara",
    url: SITE_URL,
  },
};

// ── 5. Mental Health vertical schema ─────────────────────────────────────
export const mentalHealthSchema = {
  "@context": "https://schema.org",
  "@type": ["MedicalClinic", "ProfessionalService"],
  name: "Primara — Mental Health Practice Digital Marketing",
  url: `${SITE_URL}/mental-health`,
  telephone: "+15612912681",
  email: "liam.costello@primara365.com",
  medicalSpecialty: "Psychiatric",
  areaServed: { "@type": "Country", name: "United States" },
  description:
    "Primara helps independent therapists, psychologists, and group mental health practices rank higher on Google and grow without relying on Psychology Today or insurance directories.",
  provider: {
    "@type": "ProfessionalService",
    name: "Primara",
    url: SITE_URL,
  },
};

// ── Helper: wrap any schema object as a JSON-LD string ───────────────────
export function toJsonLd(schema: Record<string, unknown>): string {
  return JSON.stringify(schema);
}
