import React from "react";
import Link from "next/link";
import SiteNavbar from "@/components/ui/site-navbar";
import { EightPointStar } from "@/components/ui/eight-point-star";
import { HERO_BACKGROUND_COLOR, HERO_BACKGROUND_IMAGE } from "@/lib/hero-background";
import type { ServicePage } from "@/lib/service-pages";
import type { ServiceDetail } from "@/lib/service-details";
import { CONTAINER } from "@/components/ui/services/services-shared";

export default function ServiceDetailHero({ service, detail }: { service: ServicePage; detail: ServiceDetail }) {
  return (
    <section className="relative w-full overflow-hidden text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundColor: HERO_BACKGROUND_COLOR,
          backgroundImage: [
            "radial-gradient(ellipse 55% 65% at 80% 45%, rgba(15, 138, 110, 0.32) 0%, rgba(4, 38, 42, 0.18) 45%, transparent 75%)",
            "radial-gradient(ellipse 60% 50% at 0% 0%, rgba(8, 72, 74, 0.45) 0%, transparent 70%)",
            HERO_BACKGROUND_IMAGE,
          ].join(", "),
        }}
      />

      <div className={`relative ${CONTAINER}`}>
        <SiteNavbar active="services" />

        <div className="pt-12 sm:pt-16 lg:pt-20 pb-16 sm:pb-20 lg:pb-24 grid grid-cols-1 lg:grid-cols-[1fr_1.05fr] gap-12 lg:gap-16 items-center">
          {/* Left: copy */}
          <div>
            <nav aria-label="Breadcrumb" className="text-xs text-white/45">
              <Link href="/" className="hover:text-white">Home</Link>
              <span className="mx-2">/</span>
              <Link href="/services" className="hover:text-white">Services</Link>
              <span className="mx-2">/</span>
              <span className="text-white/80">{service.label}</span>
            </nav>

            <h1 className="mt-8 text-[2.6rem] sm:text-[3.6rem] lg:text-[4.2rem] xl:text-[4.8rem] font-light tracking-[-0.035em] leading-[1.02] text-white/95">
              {service.label}
            </h1>
            <p className="mt-5 max-w-[520px] text-[13px] sm:text-[15px] xl:text-base font-light leading-[1.7] text-white/70">
              {detail.intro}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-stretch gap-[2px] shadow-xl">
                <Link
                  href="/contact"
                  className="px-6 py-2.5 bg-white text-black text-[11px] sm:text-xs font-medium tracking-wide hover:bg-zinc-200 transition-colors"
                >
                  Book a Free Consultation
                </Link>
                <Link
                  href="/contact"
                  aria-label="Book a Free Consultation"
                  className="w-10 bg-white text-black flex items-center justify-center hover:bg-zinc-200 transition-colors"
                >
                  <EightPointStar className="w-3.5 h-3.5 text-black" />
                </Link>
              </div>
              <Link
                href="/work"
                className="flex items-center gap-2.5 px-4 py-2.5 border border-white/25 hover:bg-white/10 hover:border-white/45 text-[11px] sm:text-xs tracking-wide text-white/90 transition-colors"
              >
                <svg viewBox="0 0 12 12" fill="currentColor" className="w-2.5 h-2.5 text-white/85" aria-hidden="true">
                  <path d="M2.5 1.8v8.4L10 6z" />
                </svg>
                <span>See Our Work</span>
              </Link>
            </div>

            {/* Key facts */}
            <dl className="mt-12 grid grid-cols-3 max-w-[520px] border-t border-white/[0.1]">
              {service.facts.map((f, i) => (
                <div key={f.label} className={`pt-5 ${i > 0 ? "pl-4 sm:pl-6 border-l border-white/[0.1]" : "pr-4"}`}>
                  <dd className="text-[1.5rem] sm:text-[2rem] font-light tracking-[-0.03em] leading-none text-white">{f.value}</dd>
                  <dt className="mt-2 text-[11px] sm:text-xs text-white/50 capitalize">{f.label}</dt>
                </div>
              ))}
            </dl>
          </div>

          {/* Right: framed image */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-[24px] border border-[#1a8280]/30 bg-[#03070b] aspect-[4/3.4] shadow-[0_40px_100px_-40px_rgba(15,138,110,0.55)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={detail.heroImage}
                alt={detail.heroImageAlt}
                loading="eager"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#020304]/70 via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
