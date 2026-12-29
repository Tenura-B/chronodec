import React from "react";
import type { Metadata } from "next";
import JsonLd from "@/components/seo/json-ld";
import { breadcrumbSchema, faqListSchema, servicesSchema, webPageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import Footer from "@/components/ui/home/footer";
import ServicesHero from "@/components/ui/services/services-hero";
import PartnerLogoStrip from "@/components/ui/partner-logo-strip";
import ServicesStatement from "@/components/ui/services/statement";
import MissionVision from "@/components/ui/services/mission-vision";
import Pricing from "@/components/ui/services/pricing";
import FaqSection from "@/components/ui/home/faq";
import { ABOUT_FAQS } from "@/lib/faq-data";

export const metadata: Metadata = pageMetadata({
  title: "About Chronodec IT, a Software Company in Sri Lanka",
  description:
    "Meet Chronodec IT, a Sri Lankan software company. Modern web design, web and mobile development, AI automation, ERP, e-commerce and SEO for businesses in Sri Lanka and worldwide.",
  path: "/about",
  keywords: ["about Chronodec IT", "software company Sri Lanka", "IT company Sri Lanka"],
});

export default function AboutPage() {
  return (
    <div
      className="w-full bg-[#020304] text-white"
      style={{ fontFamily: "var(--font-geist-sans), Inter, system-ui, sans-serif" }}
    >
      <JsonLd
        data={[
          webPageSchema({
            type: "AboutPage",
            path: "/about",
            name: "About Chronodec IT",
            description:
              "Chronodec IT is a Sri Lankan software company serving clients in Sri Lanka and internationally.",
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
          ]),
          servicesSchema(),
          faqListSchema(ABOUT_FAQS),
        ]}
      />
      <ServicesHero />
      <PartnerLogoStrip theme="dark" />
      <MissionVision />
      <ServicesStatement />
      <Pricing />
      <FaqSection
        items={ABOUT_FAQS}
        heading={
          <>
            Good to know{" "}
            <span className="text-[#1a8280]">before we work together.</span>
          </>
        }
      />
      <Footer />
    </div>
  );
}
