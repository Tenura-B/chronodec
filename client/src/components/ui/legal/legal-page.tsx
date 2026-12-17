import React from "react";
import Link from "next/link";
import SiteNavbar from "@/components/ui/site-navbar";
import Footer from "@/components/ui/home/footer";
import { HERO_BACKGROUND_COLOR, HERO_BACKGROUND_IMAGE } from "@/lib/hero-background";
import { CONTAINER } from "@/components/ui/services/services-shared";

export interface LegalSection {
  heading: string;
  /** Paragraphs; a string array renders as a bullet list. */
  body: (string | string[])[];
}

/** Shared layout for the Privacy Policy and Terms & Conditions pages. */
export default function LegalPage({
  title,
  intro,
  updated,
  sections,
}: {
  title: string;
  intro: string;
  /** Human-readable "last updated" date. */
  updated: string;
  sections: LegalSection[];
}) {
  const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

  return (
    <div className="w-full bg-white text-zinc-950" style={{ fontFamily: "var(--font-geist-sans), Inter, system-ui, sans-serif" }}>
      {/* Header */}
      <section className="relative w-full overflow-hidden text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundColor: HERO_BACKGROUND_COLOR,
            backgroundImage: [
              "radial-gradient(ellipse 90% 60% at 50% 0%, rgba(8, 72, 74, 0.6) 0%, rgba(4, 38, 42, 0.3) 45%, rgba(2, 3, 4, 0) 80%)",
              HERO_BACKGROUND_IMAGE,
            ].join(", "),
          }}
        />
        <div className={`relative ${CONTAINER}`}>
          <SiteNavbar active="none" />
          <div className="pt-12 sm:pt-16 pb-14 sm:pb-20">
            <nav aria-label="Breadcrumb" className="text-xs text-white/45">
              <Link href="/" className="hover:text-white">Home</Link>
              <span className="mx-2">/</span>
              <span className="text-white/80">{title}</span>
            </nav>
            <h1 className="mt-6 text-[2.4rem] sm:text-[3.3rem] lg:text-[3.8rem] font-light tracking-[-0.03em] leading-[1.05] text-white/95">
              {title}
            </h1>
            <p className="mt-4 max-w-[640px] text-[13px] sm:text-[15px] font-light leading-[1.7] text-white/70">{intro}</p>
            <p className="mt-5 text-xs text-[#38d9d0]">Last updated: {updated}</p>
          </div>
        </div>
      </section>

      {/* Body */}
      <section className="w-full py-14 sm:py-20">
        <div className={`${CONTAINER} grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-10 lg:gap-16`}>
          {/* Table of contents */}
          <nav aria-label="On this page" className="hidden lg:block">
            <div className="sticky top-8">
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#1a8280]">On this page</p>
              <ol className="mt-4 space-y-2.5 text-[13px] text-zinc-500">
                {sections.map((s, i) => (
                  <li key={s.heading}>
                    <a href={`#${slugify(s.heading)}`} className="hover:text-zinc-950 transition-colors">
                      {i + 1}. {s.heading}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>

          <div className="max-w-[780px] space-y-12">
            {sections.map((s, i) => (
              <section key={s.heading} id={slugify(s.heading)} className="scroll-mt-8">
                <h2 className="text-xl sm:text-2xl font-medium tracking-[-0.015em]">
                  {i + 1}. {s.heading}
                </h2>
                <div className="mt-4 space-y-4 text-[15px] leading-[1.75] text-zinc-600">
                  {s.body.map((block, j) =>
                    Array.isArray(block) ? (
                      <ul key={j} className="list-disc pl-5 space-y-1.5 marker:text-[#1a8280]">
                        {block.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    ) : (
                      <p key={j}>{block}</p>
                    ),
                  )}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
