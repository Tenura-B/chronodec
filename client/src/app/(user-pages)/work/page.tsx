import React from "react";
import type { Metadata } from "next";
import JsonLd from "@/components/seo/json-ld";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import Footer from "@/components/ui/home/footer";
import WorkHero from "@/components/ui/work/work-hero";
import FeaturedProjects from "@/components/ui/work/featured-projects";

export const metadata: Metadata = pageMetadata({
  title: "Our Work: Websites, Apps & Marketing Projects",
  description:
    "Explore websites, SaaS platforms, mobile apps and e-commerce projects delivered by Chronodec IT, a Kandy, Sri Lanka digital marketing and software agency.",
  path: "/work",
  keywords: ["web design portfolio Sri Lanka", "software projects Kandy"],
});

export default function WorkPage() {
  return (
    <div
      className="w-full bg-[#020304] text-white"
      style={{ fontFamily: "var(--font-geist-sans), Inter, system-ui, sans-serif" }}
    >
      <JsonLd
        data={[
          webPageSchema({
            type: "CollectionPage",
            path: "/work",
            name: "Our Work",
            description: "Selected websites, SaaS, mobile app and e-commerce projects by Chronodec IT.",
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Our Work", path: "/work" },
          ]),
        ]}
      />
      <WorkHero />
      <FeaturedProjects />
      <Footer />
    </div>
  );
}
