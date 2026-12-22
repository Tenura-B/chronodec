import React from "react";
import type { Metadata } from "next";
import JsonLd from "@/components/seo/json-ld";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import Footer from "@/components/ui/home/footer";
import PartnerLogoStrip from "@/components/ui/partner-logo-strip";
import CareersHero from "@/components/ui/careers/careers-hero";
import { CareersPerks, CareersProcess } from "@/components/ui/careers/careers-sections";
import CareersRoles from "@/components/ui/careers/careers-roles";

export const metadata: Metadata = pageMetadata({
  title: "Careers at Chronodec IT, a Software Company in Sri Lanka",
  description:
    "Join Chronodec IT in Sri Lanka. Now hiring commission-based sales partners to sell our hotel management software. Flexible, remote, 50% commission.",
  path: "/careers",
  keywords: ["Chronodec IT careers", "IT jobs Sri Lanka", "developer jobs Sri Lanka"],
});

export default function CareersPage() {
  return (
    <div
      className="w-full bg-[#020304] text-white"
      style={{ fontFamily: "var(--font-geist-sans), Inter, system-ui, sans-serif" }}
    >
      <JsonLd
        data={[
          webPageSchema({
            type: "WebPage",
            path: "/careers",
            name: "Careers at Chronodec IT",
            description: "Open roles and how we hire at Chronodec IT, Sri Lanka.",
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Careers", path: "/careers" },
          ]),
        ]}
      />
      <CareersHero />
      <PartnerLogoStrip theme="dark" />
      <CareersPerks />
      <CareersRoles />
      <CareersProcess />
      <Footer />
    </div>
  );
}
