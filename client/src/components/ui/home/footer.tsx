"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { SITE } from "@/lib/site";
import { SocialLinks } from "@/components/ui/social-links";

const FOOTER_COLUMNS = [
  {
    title: "SERVICES",
    links: [
      { label: "Web Design", href: "/services/web-design" },
      { label: "Web Development", href: "/services/web-development" },
      { label: "Mobile Apps", href: "/services/mobile-app-development" },
      { label: "AI Solutions", href: "/services/ai-solutions" },
      { label: "AI Agents & Automation", href: "/services/ai-agents-automation" },
      { label: "ERP Software", href: "/services/erp-software" },
      { label: "E-Commerce", href: "/services/ecommerce-development" },
      { label: "SEO & Marketing", href: "/services/digital-marketing-seo" },
    ],
  },
  {
    title: "COMPANY",
    links: [
      { label: "Our story", href: "/about" },
      { label: "Careers", href: "/careers" },
      { label: "Our work", href: "/work" },
      { label: "Products", href: "/#products" },
      { label: "Testimonials", href: "/#testimonials" },
    ],
  },
  {
    title: "CONNECT",
    links: [
      { label: "Get in touch", href: "/contact" },
      { label: "FAQ", href: "/#faq" },
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Conditions", href: "/terms-and-conditions" },
    ],
  },
];

const CONTACT_ITEMS = [
  { label: SITE.fullAddress, href: undefined as string | undefined, icon: "M12 21s-6-5.6-6-10a6 6 0 1112 0c0 4.4-6 10-6 10zm0-7.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z" },
  { label: SITE.phoneDisplay, href: SITE.whatsapp as string | undefined, icon: "M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" },
  { label: SITE.email as string, href: `mailto:${SITE.email}` as string | undefined, icon: "M4 6h16v12H4zM4 7l8 6 8-6" },
];

// Fixed positions (no randomness) so server and client render identically.
const STARS = [
  { x: "19%", y: "11%", s: 3 },
  { x: "7%", y: "34%", s: 2 },
  { x: "28%", y: "26%", s: 3 },
  { x: "47%", y: "10%", s: 2 },
  { x: "56%", y: "46%", s: 2 },
  { x: "66%", y: "18%", s: 3 },
  { x: "81%", y: "8%", s: 2 },
  { x: "94%", y: "22%", s: 3 },
  { x: "88%", y: "52%", s: 2 },
  { x: "38%", y: "58%", s: 2 },
];

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const watermarkRef = useRef<HTMLDivElement>(null);

  // Static value is used during prerender; the real year is read after mount.
  const yearRef = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (yearRef.current) {
      yearRef.current.textContent = String(new Date().getFullYear());
    }
  }, []);

  // Update CSS variables directly (no React re-render on every mouse move).
  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const el = footerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
    el.style.setProperty("--glow", "1");

    // Cursor position relative to the watermark, for its spotlight mask.
    const wm = watermarkRef.current?.getBoundingClientRect();
    if (wm) {
      el.style.setProperty("--wx", `${e.clientX - wm.left}px`);
      el.style.setProperty("--wy", `${e.clientY - wm.top}px`);
    }
  };

  const handlePointerLeave = () => {
    footerRef.current?.style.setProperty("--glow", "0");
  };

  return (
    <footer
      ref={footerRef}
      id="contact"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative w-full bg-[#020304] text-white overflow-hidden"
      style={
        {
          fontFamily: "var(--font-geist-sans), Inter, system-ui, sans-serif",
          "--mx": "70%",
          "--my": "70%",
          "--wx": "70%",
          "--wy": "50%",
          "--glow": "0",
        } as React.CSSProperties
      }
    >
      {/* --- Atmospheric Teal Glow --- */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: [
            "radial-gradient(ellipse 60% 46% at 78% 100%, rgba(20, 112, 128, 0.55) 0%, rgba(10, 74, 82, 0.28) 42%, rgba(2, 3, 4, 0) 78%)",
            "radial-gradient(ellipse 40% 30% at 90% 72%, rgba(30, 122, 134, 0.22) 0%, rgba(2, 3, 4, 0) 80%)",
          ].join(", "),
        }}
      />

      {/* --- Cursor-Following Light --- */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: "var(--glow)",
          backgroundImage:
            "radial-gradient(circle 420px at var(--mx) var(--my), rgba(52, 168, 178, 0.26) 0%, rgba(30, 122, 134, 0.12) 40%, rgba(2, 3, 4, 0) 72%)",
        }}
      />

      {/* --- Scattered Stars --- */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {STARS.map((star) => (
          <span
            key={`${star.x}-${star.y}`}
            className="absolute rounded-full bg-white/80"
            style={{
              left: star.x,
              top: star.y,
              width: star.s,
              height: star.s,
              boxShadow: "0 0 8px 2px rgba(120, 200, 215, 0.45)",
            }}
          />
        ))}
      </div>

      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-4 sm:px-7 lg:px-10 xl:px-14 pt-20 sm:pt-28 lg:pt-32">
        {/* --- Let's Talk --- */}
        <div className="flex flex-col items-center text-center">
          <h2 className="text-[3rem] sm:text-[4.5rem] lg:text-[6rem] font-light tracking-[-0.03em] leading-none text-white">
            Let&apos;s talk.
          </h2>

          <form
            onSubmit={(e) => e.preventDefault()}
            className="mt-10 sm:mt-12 w-full max-w-[560px] flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-0 border border-white/15 bg-white/[0.02] backdrop-blur-sm px-3 py-2.5 sm:py-2"
          >
            <input
              type="text"
              name="name"
              placeholder="Name"
              aria-label="Name"
              className="flex-1 min-w-0 bg-transparent px-2 py-1.5 text-xs text-white placeholder:text-white/70 outline-none"
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              aria-label="Email"
              className="flex-1 min-w-0 bg-transparent px-2 py-1.5 text-xs text-white placeholder:text-white/70 outline-none"
            />
            <button
              type="submit"
              className="shrink-0 inline-flex items-center justify-center gap-1.5 border border-white/25 px-4 py-1.5 text-[11px] sm:text-xs tracking-wide text-white/90 hover:bg-white/10 hover:border-white/45 transition-colors cursor-pointer"
            >
              Contact Us
              <span aria-hidden="true">›</span>
            </button>
          </form>
        </div>

        {/* --- Brand + Link Columns --- */}
        <div className="mt-24 sm:mt-32 lg:mt-40 grid grid-cols-2 lg:grid-cols-12 gap-x-6 gap-y-12">
          <div className="col-span-2 lg:col-span-5">
            <Link href="/" className="inline-flex items-center gap-2 text-white/95 hover:text-white transition-colors">
              <span className="relative w-6 h-6 shrink-0 rounded-md bg-white overflow-hidden flex items-center justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/chronolgo.png" alt="" className="w-full h-full object-contain scale-[1.7]" />
              </span>
              <span className="text-[13px] tracking-wide">Chronodec IT</span>
            </Link>
            <p
              className="mt-6 max-w-[360px] text-[11px] sm:text-xs uppercase leading-relaxed tracking-[0.04em] text-white/75"
              style={{ fontFamily: "var(--font-geist-mono), ui-monospace, monospace" }}
            >
              Bold ideas, engineered into intelligent software that scales with
              your business.
            </p>
            <address className="mt-6 not-italic space-y-3 text-xs text-white/75">
              {CONTACT_ITEMS.map((item) => (
                <p key={item.label} className="flex items-start gap-3">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 mt-px shrink-0 text-[#38d9d0]" aria-hidden="true">
                    <path d={item.icon} />
                  </svg>
                  {item.href ? (
                    <a href={item.href} {...(item.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="hover:text-white transition-colors">
                      {item.label}
                    </a>
                  ) : (
                    <span>{item.label}</span>
                  )}
                </p>
              ))}
            </address>
            <SocialLinks className="mt-6" />
          </div>

          {FOOTER_COLUMNS.map((column, index) => (
            <div
              key={column.title}
              className={`lg:col-span-2 ${index === 0 ? "lg:col-start-6" : ""}`}
            >
              <h3
                className="text-[11px] uppercase tracking-[0.12em] text-white/60"
                style={{ fontFamily: "var(--font-geist-mono), ui-monospace, monospace" }}
              >
                {column.title}
              </h3>
              <ul className="mt-5 space-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-xs text-white/85 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

      </div>

      {/* --- Chronodec Watermark --- */}
      <div
        aria-hidden="true"
        ref={watermarkRef}
        className="relative z-0 mt-14 sm:mt-20 w-full max-w-[1440px] mx-auto px-4 sm:px-7 lg:px-10 xl:px-14 pointer-events-none select-none"
      >
        {/* SVG text is stretched to the exact container width, so the edges
            line up with the content above. */}
        <svg viewBox="0 0 1000 135" className="block w-full h-auto" role="presentation">
          <text
            x="0"
            y="128"
            textLength="1000"
            lengthAdjust="spacingAndGlyphs"
            fill="white"
            fillOpacity="0.1"
            style={{
              fontFamily: "var(--font-geist-sans), Inter, system-ui, sans-serif",
              fontSize: 178,
              fontWeight: 700,
              letterSpacing: "-0.03em",
            }}
          >
            CHRONODEC
          </text>
        </svg>

        {/* Brighter copy of the watermark revealed only around the cursor */}
        <div
          className="absolute inset-0 px-4 sm:px-7 lg:px-10 xl:px-14 transition-opacity duration-500"
          style={{
            opacity: "var(--glow)",
            WebkitMaskImage:
              "radial-gradient(circle 240px at var(--wx) var(--wy), black 0%, transparent 100%)",
            maskImage:
              "radial-gradient(circle 240px at var(--wx) var(--wy), black 0%, transparent 100%)",
          }}
        >
          <svg viewBox="0 0 1000 135" className="block w-full h-auto" role="presentation">
            <text
              x="0"
              y="128"
              textLength="1000"
              lengthAdjust="spacingAndGlyphs"
              fill="#34a8b2"
              fillOpacity="0.55"
              style={{
                fontFamily: "var(--font-geist-sans), Inter, system-ui, sans-serif",
                fontSize: 178,
                fontWeight: 700,
                letterSpacing: "-0.03em",
              }}
            >
              CHRONODEC
            </text>
          </svg>
        </div>
      </div>

      {/* --- Bottom Bar (below watermark) --- */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-4 sm:px-7 lg:px-10 xl:px-14">
        <div className="py-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[11px] text-white/45">
          <span>
            © <span ref={yearRef}>2026</span> Chronodec IT. All rights reserved.
          </span>
          <nav aria-label="Legal" className="flex items-center gap-5">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms-and-conditions" className="hover:text-white transition-colors">Terms &amp; Conditions</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
