import React from "react";
import type { Metadata } from "next";
import JsonLd from "@/components/seo/json-ld";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import Footer from "@/components/ui/home/footer";
import WorkHero from "@/components/ui/work/work-hero";
import ContactSection from "@/components/ui/contact/contact-section";

export const metadata: Metadata = pageMetadata({
  title: "Contact Us: Get a Free Project Quote",
  description:
    "Contact Chronodec IT, a software company in Sri Lanka working with clients worldwide, to request a quotation for web design, apps, AI automation, ERP or SEO and digital marketing services.",
  path: "/contact",
  keywords: ["contact software company Sri Lanka", "request quotation web development Sri Lanka"],
});

export default function ContactPage() {
  return (
    <div
      className="w-full bg-[#020304] text-white"
      style={{ fontFamily: "var(--font-geist-sans), Inter, system-ui, sans-serif" }}
    >
      <JsonLd
        data={[
          webPageSchema({
            type: "ContactPage",
            path: "/contact",
            name: "Contact Chronodec IT",
            description: "Request a quotation or start a project with Chronodec IT.",
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ]),
        ]}
      />
      <WorkHero
        active="contact"
        title="Let's build something"
        accent="great together."
        description="Tell us about your idea and the services you need. Our team will reply with a clear plan, a quotation and the next steps for your project."
      />
      <ContactSection />
      <Footer />
    </div>
  );
}
