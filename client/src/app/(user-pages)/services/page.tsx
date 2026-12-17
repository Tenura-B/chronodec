import React from "react";
import type { Metadata } from "next";
import JsonLd from "@/components/seo/json-ld";
import { breadcrumbSchema, servicesSchema, webPageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import ServicesPageHero from "@/components/ui/services/services-page-hero";
import ServiceHub from "@/components/ui/services/service-hub";
import WhoWeWorkWith from "@/components/ui/services/who-we-work-with";
import Approach from "@/components/ui/services/approach";
import WhyChronodec from "@/components/ui/services/why-chronodec";
import FaqSection from "@/components/ui/home/faq";
import Footer from "@/components/ui/home/footer";

export const metadata: Metadata = pageMetadata({
  title: "Software, Web Design & AI Services in Sri Lanka",
  description:
    "Web design, web and mobile app development, AI solutions and automation, ERP, e-commerce, SEO and digital marketing from Chronodec IT, a Sri Lankan software company working with clients worldwide.",
  path: "/services",
  keywords: ["software development services Sri Lanka", "web development services Sri Lanka", "outsource software development Sri Lanka"],
});

export default function ServicesPage() {
  return (
    <div
      className="w-full bg-[#020304] text-white"
      style={{ fontFamily: "var(--font-geist-sans), Inter, system-ui, sans-serif" }}
    >
      <JsonLd
        data={[
          webPageSchema({
            type: "CollectionPage",
            path: "/services",
            name: "Chronodec IT Services",
            description:
              "All IT and digital marketing services offered by Chronodec IT, Sri Lanka.",
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
          ]),
          servicesSchema(),
        ]}
      />
      <ServicesPageHero />
      <ServiceHub />
      <WhoWeWorkWith />
      <Approach />
      <WhyChronodec />
      <FaqSection />
      <Footer />
    </div>
  );
}
