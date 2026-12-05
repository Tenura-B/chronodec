import React from "react";
import type { Metadata } from "next";
import JsonLd from "@/components/seo/json-ld";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import Footer from "@/components/ui/home/footer";
import WorkHero from "@/components/ui/work/work-hero";
import BlogLatest from "@/components/ui/blog/blog-latest";
import FeaturedBlogs from "@/components/ui/blog/featured-blogs";

export const metadata: Metadata = pageMetadata({
  title: "Blog: AI, Web & Digital Marketing Insights",
  description:
    "Practical articles on AI, web development, SEO and digital marketing from Chronodec IT, a digital agency in Kandy, Sri Lanka.",
  path: "/blog",
  keywords: ["digital marketing blog Sri Lanka", "SEO tips Sri Lanka"],
});

export default function BlogPage() {
  return (
    <div
      className="w-full bg-[#020304] text-white"
      style={{ fontFamily: "var(--font-geist-sans), Inter, system-ui, sans-serif" }}
    >
      <JsonLd
        data={[
          webPageSchema({
            type: "Blog",
            path: "/blog",
            name: "Chronodec IT Blog",
            description: "Insights on AI, software, design and digital growth from the Chronodec IT team in Kandy.",
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
          ]),
        ]}
      />
      <WorkHero
        active="blog"
        fullHeight
        title="Ideas and insights to"
        accent="grow your business."
        description="Practical articles on AI, software, design and digital growth from the Chronodeck team, written to help you build smarter and move faster."
      >
        <BlogLatest />
      </WorkHero>
      <FeaturedBlogs />
      <Footer />
    </div>
  );
}
