import type { MetadataRoute } from "next";
import { CONTENT_LAST_MODIFIED, SITE_PAGES, absoluteUrl } from "@/lib/site";
import { servicePath } from "@/lib/service-pages";
import { SERVICE_DETAIL_SLUGS } from "@/lib/service-details";
import { POSTS, blogPath } from "@/lib/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = SITE_PAGES.map((page) => ({
    url: absoluteUrl(page.path),
    lastModified: CONTENT_LAST_MODIFIED,
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));
  // Only services that have a published page.
  const services: MetadataRoute.Sitemap = SERVICE_DETAIL_SLUGS.map((slug) => ({
    url: absoluteUrl(servicePath(slug)),
    lastModified: CONTENT_LAST_MODIFIED,
    changeFrequency: "monthly",
    priority: 0.9,
  }));
  const posts: MetadataRoute.Sitemap = POSTS.map((p) => ({
    url: absoluteUrl(blogPath(p.slug)),
    lastModified: p.dateModified,
    changeFrequency: "monthly",
    priority: 0.7,
  }));
  return [...pages, ...services, ...posts];
}
