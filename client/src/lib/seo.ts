import type { Metadata } from "next";
import { SITE } from "@/lib/site";

interface PageSeo {
  /** Page title WITHOUT the site name (the layout template appends " | Chronodec IT"). */
  title: string;
  description: string;
  /** Route path, e.g. "/about". */
  path: string;
  keywords?: string[];
}

/** Builds consistent title, description, canonical, Open Graph and Twitter metadata for a page. */
export function pageMetadata({ title, description, path, keywords }: PageSeo): Metadata {
  const fullTitle = `${title} | ${SITE.name}`;
  return {
    title,
    description,
    keywords: keywords ? [...keywords, ...SITE.keywords] : [...SITE.keywords],
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE.name,
      locale: SITE.locale,
      title: fullTitle,
      description,
      url: path,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}
