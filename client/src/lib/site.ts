/**
 * Single source of truth for SEO / GEO / AEO data.
 *
 * Business details that are not known yet (street address, phone, email, social
 * profiles) are read from environment variables and are simply left out of the
 * structured data until you set them. See `.env.example`.
 */

const clean = (value: string | undefined) => (value && value.trim() ? value.trim() : undefined);

export const SITE = {
  name: "Chronodec IT",
  legalName: "Chronodec IT",
  /** Public site URL (override with `NEXT_PUBLIC_SITE_URL`). */
  url: (clean(process.env.NEXT_PUBLIC_SITE_URL) ?? "https://chronodec.com").replace(/\/$/, ""),
  tagline: "Digital Marketing & IT Agency in Kandy, Sri Lanka",
  description:
    "Chronodec IT is a digital marketing and IT agency in Kandy, Sri Lanka. We build websites, mobile apps, AI automation, ERP and e-commerce systems, and grow brands with SEO and digital marketing.",
  locale: "en_LK",
  language: "en",
  foundingLocation: "Kandy, Sri Lanka",
  address: {
    street: clean(process.env.NEXT_PUBLIC_ADDRESS_STREET),
    locality: "Kandy",
    region: "Central Province",
    postalCode: clean(process.env.NEXT_PUBLIC_ADDRESS_POSTAL_CODE),
    countryCode: "LK",
    country: "Sri Lanka",
  },
  /** Approximate city centre of Kandy. Replace with your exact office pin for best local results. */
  geo: { latitude: 7.2906, longitude: 80.6337 },
  email: clean(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
  phone: clean(process.env.NEXT_PUBLIC_CONTACT_PHONE),
  /** Comma-separated profile URLs (Facebook, LinkedIn, Instagram, X, YouTube, Google Business Profile). */
  sameAs: (clean(process.env.NEXT_PUBLIC_SOCIAL_LINKS) ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean),
  googleSiteVerification: clean(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION),
  bingSiteVerification: clean(process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION),
  keywords: [
    "digital marketing agency Kandy",
    "IT company Kandy",
    "software company Kandy",
    "web design Kandy",
    "web development Sri Lanka",
    "SEO services Kandy",
    "SEO company Sri Lanka",
    "mobile app development Sri Lanka",
    "AI automation Sri Lanka",
    "AI solutions Sri Lanka",
    "ERP software Sri Lanka",
    "e-commerce development Sri Lanka",
    "digital marketing Sri Lanka",
    "Chronodec IT",
  ],
} as const;

export function absoluteUrl(path = "/") {
  return `${SITE.url}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Pages included in the sitemap (path, change frequency, priority). */
export const SITE_PAGES = [
  { path: "/", changeFrequency: "weekly", priority: 1 },
  { path: "/about", changeFrequency: "monthly", priority: 0.9 },
  { path: "/work", changeFrequency: "weekly", priority: 0.8 },
  { path: "/blog", changeFrequency: "weekly", priority: 0.7 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.9 },
] as const;

/** Update this date whenever page content changes meaningfully (used in the sitemap). */
export const CONTENT_LAST_MODIFIED = "2026-12-05";
