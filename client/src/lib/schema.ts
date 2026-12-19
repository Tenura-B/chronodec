import { FAQS } from "@/lib/faq-data";
import { SERVICES } from "@/lib/services";
import { SITE, absoluteUrl } from "@/lib/site";

type Json = Record<string, unknown>;

export const ORG_ID = `${SITE.url}/#organization`;
export const WEBSITE_ID = `${SITE.url}/#website`;

/** Remove undefined / empty values so we never publish blank structured data. */
function compact<T extends Json>(obj: T): T {
  return Object.fromEntries(
    Object.entries(obj).filter(([, v]) => {
      if (v === undefined || v === null || v === "") return false;
      if (Array.isArray(v) && v.length === 0) return false;
      return true;
    }),
  ) as T;
}

/** Local business + professional service (GEO: tells Google/AI where we are and what we do). */
export function organizationSchema(): Json {
  return compact({
    "@context": "https://schema.org",
    "@type": ["ProfessionalService", "LocalBusiness"],
    "@id": ORG_ID,
    name: SITE.name,
    legalName: SITE.legalName,
    alternateName: ["Chronodec", "ChronodecIT", "Chronodec IT Sri Lanka"],
    url: SITE.url,
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl("/icon.png"),
      width: 256,
      height: 256,
    },
    image: absoluteUrl("/opengraph-image"),
    description: SITE.description,
    slogan: "Build smarter. Grow faster.",
    knowsAbout: [
      "Digital marketing",
      "Search engine optimisation",
      "Web design",
      "Web development",
      "Mobile app development",
      "Artificial intelligence",
      "Business process automation",
      "ERP software",
      "E-commerce",
    ],
    email: SITE.email,
    telephone: SITE.phone,
    address: compact({
      "@type": "PostalAddress",
      streetAddress: SITE.address.street,
      addressLocality: SITE.address.locality,
      addressRegion: SITE.address.region,
      postalCode: SITE.address.postalCode,
      addressCountry: SITE.address.countryCode,
    }),
    geo: {
      "@type": "GeoCoordinates",
      latitude: SITE.geo.latitude,
      longitude: SITE.geo.longitude,
    },
    hasMap: `https://www.google.com/maps/search/?api=1&query=${SITE.geo.latitude},${SITE.geo.longitude}`,
    areaServed: [
      { "@type": "Country", name: "Sri Lanka" },
      { "@type": "Place", name: "Worldwide" },
    ],
    sameAs: SITE.sameAs,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Digital marketing and IT services",
      itemListElement: SERVICES.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.label, description: s.description },
      })),
    },
    contactPoint: compact({
      "@type": "ContactPoint",
      contactType: "sales",
      email: SITE.email,
      telephone: SITE.phone,
      areaServed: "LK",
      availableLanguage: ["English", "Sinhala"],
    }),
  });
}

export function websiteSchema(): Json {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE.url,
    name: SITE.name,
    description: SITE.description,
    inLanguage: SITE.language,
    publisher: { "@id": ORG_ID },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqSchema(): Json {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

export function servicesSchema(): Json {
  return {
    "@context": "https://schema.org",
    "@graph": SERVICES.map((s) => ({
      "@type": "Service",
      name: s.label,
      description: s.description,
      serviceType: s.label,
      provider: { "@id": ORG_ID },
      areaServed: [
        { "@type": "Country", name: "Sri Lanka" },
        { "@type": "Place", name: "Worldwide" },
      ],
      url: absoluteUrl(`/services/${s.slug}`),
    })),
  };
}

export function webPageSchema(opts: {
  type: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage" | "Blog";
  path: string;
  name: string;
  description: string;
}): Json {
  return {
    "@context": "https://schema.org",
    "@type": opts.type,
    "@id": `${absoluteUrl(opts.path)}#webpage`,
    url: absoluteUrl(opts.path),
    name: opts.name,
    description: opts.description,
    inLanguage: SITE.language,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
  };
}

/** A single Service entity for a /services/[slug] page. */
export function serviceSchema(opts: { name: string; description: string; path: string }): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: opts.name,
    serviceType: opts.name,
    description: opts.description,
    url: absoluteUrl(opts.path),
    provider: { "@id": ORG_ID },
    areaServed: [
      { "@type": "Country", name: "Sri Lanka" },
      { "@type": "Place", name: "Worldwide" },
    ],
  };
}

/** FAQPage schema from an arbitrary list of questions (used on service pages). */
export function faqListSchema(faqs: { question: string; answer: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

/** BlogPosting schema for a /blog/[slug] article. */
export function articleSchema(opts: {
  title: string;
  description: string;
  path: string;
  image: string;
  datePublished: string;
  dateModified: string;
  authorName: string;
  keywords: string[];
}): Json {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: opts.title,
    description: opts.description,
    image: absoluteUrl(opts.image),
    datePublished: opts.datePublished,
    dateModified: opts.dateModified,
    author: { "@type": "Person", name: opts.authorName, worksFor: { "@type": "Organization", name: SITE.name, url: SITE.url } },
    publisher: { "@id": ORG_ID },
    mainEntityOfPage: { "@type": "WebPage", "@id": absoluteUrl(opts.path) },
    keywords: opts.keywords.join(", "),
    inLanguage: "en",
  };
}
