import React from "react";
import Link from "next/link";
import { EightPointStar } from "@/components/ui/eight-point-star";
import { SERVICES, type ServiceItem } from "@/lib/services";

// Thumbnail per service (existing site artwork).
const THUMBS: Record<string, string> = {
  "Web Design": "/images/projects/dashboard.webp",
  "Web Development": "/images/service-web-mobile.webp",
  "Mobile App Development": "/images/projects/mobile.webp",
  "AI-Driven Solutions": "/images/service-ai.webp",
  "AI Agents & Automation": "/images/product-ai-core.webp",
  "ERP Software": "/images/product-commerce-tablet.webp",
  "ERP & E-Commerce": "/images/service-erp-ecommerce.webp",
  "Digital Marketing & SEO": "/images/service-marketing.webp",
};

// What each service covers (shown as the list under the description).
const OFFERINGS: Record<string, string[]> = {
  "Web Design": ["UI & Visual Design", "Design Systems", "Prototyping", "UX Research & Testing", "Landing Pages", "Brand-Aligned Interfaces"],
  "Web Development": ["Frontend & Backend Development", "Next.js & React Apps", "CMS Implementation", "API Integrations", "Performance & Security", "Ongoing Maintenance"],
  "Mobile App Development": ["iOS & Android Apps", "Cross-Platform Builds", "App UI & Interaction Design", "Offline & Push Features", "App Store Launch", "Updates & Support"],
  "AI-Driven Solutions": ["Custom AI Features", "Smart Search & Recommendations", "Predictive Analytics", "Chatbots & Copilots", "Data Pipelines", "Model Integration"],
  "AI Agents & Automation": ["Workflow Automation", "Custom AI Agents", "Document Processing", "Lead & Support Automation", "System Integrations", "Monitoring & Tuning"],
  "ERP Software": ["Inventory Management", "Finance & Accounting", "HR & Payroll", "Reporting & Dashboards", "Role-Based Access", "Custom Modules"],
  "ERP & E-Commerce": ["Online Storefronts", "Live Stock Sync", "Order Management", "Payment Integrations", "Multi-Warehouse Fulfillment", "Back-Office Connection"],
  "Digital Marketing & SEO": ["Technical SEO", "Content Strategy", "Paid Campaigns (PPC)", "Social Media Growth", "Conversion Optimization", "Analytics & Reporting"],
};

function ServiceBlock({ service, index }: { service: ServiceItem; index: number }) {
  const imageRight = index % 2 === 1;
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-8 lg:gap-12">
      {/* Image container (square, like the reference) */}
      <div
        className={`relative w-full max-w-[540px] aspect-square overflow-hidden bg-zinc-100 ${
          imageRight ? "lg:order-2 lg:justify-self-end" : "lg:order-1 lg:justify-self-start"
        }`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={THUMBS[service.label]}
          alt={service.label}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover"
        />
      </div>

      {/* Content */}
      <div
        className={`max-w-[540px] ${
          imageRight ? "lg:order-1" : "lg:order-2 lg:justify-self-start"
        }`}
      >
        <h3 className="text-[2.1rem] sm:text-[2.6rem] lg:text-[3rem] font-medium tracking-[-0.025em] leading-[1.08] text-zinc-950">
          {service.label}
        </h3>
        <p className="mt-6 text-base sm:text-[17px] leading-[1.6] text-zinc-800">
          {service.description}
        </p>
        <ul className="mt-9 space-y-2.5">
          {(OFFERINGS[service.label] ?? []).map((item) => (
            <li key={item} className="text-[15px] font-medium text-zinc-950">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function ServicesProcess() {
  return (
    <section
      id="what-we-do"
      className="relative w-full bg-white text-zinc-950 overflow-hidden pt-14 pb-8 sm:pt-16 sm:pb-10 lg:pt-20 lg:pb-12"
      style={{ fontFamily: "var(--font-geist-sans), Inter, system-ui, sans-serif" }}
    >
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-7 lg:px-10 xl:px-14">
        {/* --- Header --- */}
        <div className="flex flex-col gap-5 pb-10 sm:pb-12">
          <div className="max-w-[1000px]">
            <p className="text-xs sm:text-sm text-zinc-500 tracking-wide mb-2">How we help</p>
            <h2 className="text-[1.95rem] sm:text-[2.75rem] lg:text-[3.35rem] xl:text-[3.75rem] font-medium tracking-[-0.025em] leading-[1.08] text-zinc-950">
              One team for{" "}
              <span className="text-[#1a8280]">every digital need.</span>
            </h2>
          </div>
          <p className="max-w-[620px] text-sm sm:text-[15px] leading-[1.65] text-zinc-500">
            Design, engineering, AI and growth all connect through a single
            Chronodeck team, so your product moves faster with nothing lost
            between handoffs.
          </p>
        </div>

        {/* --- Alternating service blocks --- */}
        <div className="flex flex-col gap-16 sm:gap-24 lg:gap-32">
          {SERVICES.map((svc, i) => (
            <ServiceBlock key={svc.label} service={svc} index={i} />
          ))}
        </div>

        {/* --- Bottom prompt --- */}
        <div className="mt-16 sm:mt-24 flex flex-col sm:flex-row items-center justify-center gap-3 text-center">
          <div className="inline-flex items-stretch gap-[2px] shadow-xl">
            <Link
              href="#contact"
              className="px-6 py-2.5 bg-[#02272c] text-white text-[11px] sm:text-xs font-medium tracking-wide hover:bg-[#065a54] transition-colors"
            >
              Book a Free Consultation
            </Link>
            <Link
              href="#contact"
              aria-label="Book a Free Consultation"
              className="w-10 bg-[#02272c] text-white flex items-center justify-center hover:bg-[#065a54] transition-colors"
            >
              <EightPointStar className="w-3.5 h-3.5 text-white" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
