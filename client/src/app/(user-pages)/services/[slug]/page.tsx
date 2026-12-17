import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JsonLd from "@/components/seo/json-ld";
import { breadcrumbSchema, faqListSchema, serviceSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { SERVICE_PAGES, servicePath } from "@/lib/service-pages";
import { SERVICE_DETAILS, SERVICE_DETAIL_SLUGS } from "@/lib/service-details";
import { SERVICE_FAQS } from "@/lib/service-faqs";
import ServiceDetailHero from "@/components/ui/service-detail/service-detail-hero";
import ServiceOverview from "@/components/ui/service-detail/service-overview";
import ServiceHelp from "@/components/ui/service-detail/service-help";
import FaqSection from "@/components/ui/home/faq";
import Footer from "@/components/ui/home/footer";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return SERVICE_DETAIL_SLUGS.map((slug) => ({ slug }));
}

function getService(slug: string) {
  const service = SERVICE_PAGES.find((s) => s.slug === slug);
  const detail = SERVICE_DETAILS[slug];
  return service && detail ? { service, detail } : null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const found = getService(slug);
  if (!found) return {};
  return pageMetadata({
    title: found.detail.seoTitle,
    description: found.detail.seoDescription,
    path: servicePath(slug),
    keywords: found.detail.keywords,
  });
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const found = getService(slug);
  // Only services with written content get a page; any other slug is a 404.
  if (!found) notFound();
  const { service, detail } = found;
  const faqs = SERVICE_FAQS[slug] ?? [];

  return (
    <div
      className="w-full bg-white text-zinc-950"
      style={{ fontFamily: "var(--font-geist-sans), Inter, system-ui, sans-serif" }}
    >
      <JsonLd
        data={[
          serviceSchema({ name: service.label, description: detail.seoDescription, path: servicePath(slug) }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: service.label, path: servicePath(slug) },
          ]),
          ...(faqs.length ? [faqListSchema(faqs)] : []),
        ]}
      />
      <ServiceDetailHero service={service} detail={detail} />
      <ServiceOverview detail={detail} />
      <ServiceHelp service={service} detail={detail} />
      <FaqSection
        items={faqs.length ? faqs : undefined}
        heading={
          <>
            {service.label}: <span className="text-[#1a8280]">common questions answered.</span>
          </>
        }
      />
      <Footer />
    </div>
  );
}
