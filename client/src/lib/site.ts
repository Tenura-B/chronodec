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
  tagline: "Software, Web Design & AI Company in Sri Lanka",
  description:
    "Sri Lankan software company building modern websites, mobile apps, AI automation, ERP and e-commerce systems for clients in Sri Lanka and worldwide.",
  locale: "en_LK",
  language: "en",
  foundingLocation: "Kandy, Sri Lanka",
  address: {
    street: clean(process.env.NEXT_PUBLIC_ADDRESS_STREET) ?? "360, Meewathura",
    locality: "Peradeniya, Kandy",
    region: "Central Province",
    postalCode: clean(process.env.NEXT_PUBLIC_ADDRESS_POSTAL_CODE) ?? "20564",
    countryCode: "LK",
    country: "Sri Lanka",
  },
  /** Approximate centre of Peradeniya. Replace with your exact office pin for best local results. */
  geo: { latitude: 7.2597, longitude: 80.5955 },
  email: clean(process.env.NEXT_PUBLIC_CONTACT_EMAIL) ?? "chronodec@gmail.com",
  phone: clean(process.env.NEXT_PUBLIC_CONTACT_PHONE) ?? "+94776548782",
  phoneDisplay: "077 654 8782",
  whatsapp: "https://wa.me/94776548782",
  facebook: "https://www.facebook.com/profile.php?id=61591494848871",
  instagram: "https://www.instagram.com/chronodec/",
  linkedin: "https://www.linkedin.com/in/chronodecit/",
  fullAddress: "360, Meewathura, Peradeniya, Kandy, Sri Lanka, 20564",
  /** Comma-separated profile URLs (Facebook, LinkedIn, Instagram, X, YouTube, Google Business Profile). */
  sameAs: (clean(process.env.NEXT_PUBLIC_SOCIAL_LINKS) ?? "https://www.facebook.com/profile.php?id=61591494848871,https://www.instagram.com/chronodec/,https://www.linkedin.com/in/chronodecit/")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean),
  googleSiteVerification: clean(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION),
  bingSiteVerification: clean(process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION),
  keywords: [
    "software company Sri Lanka",
    "top software companies in Sri Lanka",
    "web design company Sri Lanka",
    "web development company Sri Lanka",
    "IT company Sri Lanka",
    "offshore software development Sri Lanka",
    "outsource web development Sri Lanka",
    "web development Sri Lanka",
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
  { path: "/services", changeFrequency: "monthly", priority: 0.9 },
  { path: "/work", changeFrequency: "weekly", priority: 0.8 },
  { path: "/blog", changeFrequency: "weekly", priority: 0.7 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.9 },
  { path: "/careers", changeFrequency: "monthly", priority: 0.6 },
  { path: "/privacy-policy", changeFrequency: "yearly", priority: 0.3 },
  { path: "/terms-and-conditions", changeFrequency: "yearly", priority: 0.3 },
] as const;

/** Update this date whenever page content changes meaningfully (used in the sitemap). */
export const CONTENT_LAST_MODIFIED = "2026-12-19";
