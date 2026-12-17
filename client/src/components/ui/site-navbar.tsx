"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { SERVICES as SERVICES_MENU, SERVICE_ICON_PATHS } from "@/lib/services";

// Set to true to bring back the Services mega dropdown (and its arrow).
const SHOW_SERVICES_MENU = true;

export type NavbarPage = "home" | "about" | "services" | "work" | "blog" | "careers" | "contact" | "none";

interface SiteNavbarProps {
  active: NavbarPage;
  /** Extra classes for the outer <header> (e.g. ordering inside a flex layout). */
  className?: string;
}

export default function SiteNavbar({ active, className = "" }: SiteNavbarProps) {
  // Open while hovered, or pinned open by clicking the arrow (works on touch screens too).
  const [servicesHover, setServicesHover] = useState(false);
  const [servicesPinned, setServicesPinned] = useState(false);
  const servicesOpen = servicesHover || servicesPinned;
  const setServicesOpen = (open: boolean) => {
    setServicesHover(open);
    if (!open) setServicesPinned(false);
  };
  const servicesRef = useRef<HTMLDivElement>(null);

  // Hover intent: a short grace period lets the cursor travel from "Services" down into the
  // dropdown without it closing; leaving the dropdown (or the link) closes it after the delay.
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = null;
  };
  const openServices = () => {
    cancelClose();
    setServicesHover(true);
  };
  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => {
      setServicesHover(false);
      setServicesPinned(false);
    }, 180);
  };
  useEffect(() => cancelClose, []);

  // Close the pinned dropdown on an outside click.
  useEffect(() => {
    if (!servicesPinned) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!servicesRef.current?.contains(e.target as Node)) setServicesPinned(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [servicesPinned]);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(active === "services");

  const MOBILE_LINKS: { label: string; href: string; page?: NavbarPage }[] = [
    { label: "Home", href: "/", page: "home" },
    { label: "About", href: "/about", page: "about" },
    { label: "Our Work", href: "/work", page: "work" },
    { label: "Blog", href: "/blog", page: "blog" },
    { label: "Careers", href: "/careers", page: "careers" },
    { label: "Contact", href: "/contact", page: "contact" },
  ];

  const linkClass = (page: NavbarPage) =>
    `relative transition-colors py-0.5 hover:text-white ${
      active === page ? "text-white/95" : ""
    }`;

  const underline = (page: NavbarPage) =>
    active === page ? (
      <span
        aria-hidden="true"
        className="absolute left-0 right-0 -bottom-1 h-[1.5px] bg-[#38d9d0]/85"
      />
    ) : null;

  return (
          <header
            className={`relative z-30 w-full px-4 pt-2.5 sm:pt-3.5 xl:pt-5 ${className}`}
            onKeyDown={(e) => {
              if (e.key === "Escape") setMobileOpen(false);
            }}
          >
            <div className="relative w-full max-w-[660px] xl:max-w-[720px] 2xl:max-w-[760px] mx-auto px-4 sm:px-5 py-2 xl:py-2.5 rounded-2xl bg-[#040608]/85 backdrop-blur-md border border-white/[0.09] shadow-[0_12px_32px_-8px_rgba(0,0,0,0.8)] flex items-center justify-between">
              {/* Left: ✳ Chronodeck */}
              <Link href="/" className="flex items-center gap-2 text-white/95 hover:text-white transition-colors">
                <span className="relative w-6 h-6 shrink-0 rounded-md bg-white overflow-hidden flex items-center justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/images/chronolgo.png" alt="" className="w-full h-full object-contain scale-[1.7]" />
                </span>
                <span className="text-[13px] xl:text-[14px] font-normal tracking-wide">Chronodec IT</span>
              </Link>
  
              {/* Center Nav Links */}
              <nav className="hidden sm:flex items-center gap-6 xl:gap-7 text-[11px] xl:text-[12px] tracking-wide text-white/65">
                <Link href="/" className={linkClass("home")}>
                  <span>Home</span>
                  {underline("home")}
                </Link>
                <Link href="/about" className={linkClass("about")}>
                  <span>About</span>
                  {underline("about")}
                </Link>
                <div
                  ref={servicesRef}
                  className="flex items-center gap-1"
                  onMouseEnter={openServices}
                  onMouseLeave={scheduleClose}
                  onKeyDown={(e) => {
                    if (e.key === "Escape") setServicesOpen(false);
                  }}
                >
                  <Link
                    href="/services"
                    onClick={() => setServicesOpen(false)}
                    className={`${linkClass("services")} cursor-pointer ${servicesOpen ? "text-white" : ""}`}
                  >
                    <span>Services</span>
                    {underline("services")}
                  </Link>
                  {SHOW_SERVICES_MENU && (
                    <button
                      type="button"
                      aria-label={servicesOpen ? "Close services menu" : "Open services menu"}
                      aria-haspopup="true"
                      aria-expanded={servicesOpen}
                      aria-controls="services-menu"
                      onClick={() => {
                        if (servicesPinned) setServicesOpen(false);
                        else setServicesPinned(true);
                      }}
                      className="-m-1.5 p-1.5 rounded cursor-pointer text-white/60 hover:text-white transition-colors"
                    >
                    <svg
                      viewBox="0 0 12 12"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      className={`w-2.5 h-2.5 transition-transform duration-200 ${
                        servicesOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 4.5l3 3 3-3" />
                    </svg>
                    </button>
                  )}

                  {/* Services mega dropdown (pt-3 bridges the hover gap) */}
                  {SHOW_SERVICES_MENU && (
                  <div
                    id="services-menu"
                    className={`absolute left-1/2 top-full z-40 w-[min(92vw,760px)] -translate-x-1/2 pt-3 transition-all duration-200 ${
                      servicesOpen
                        ? "opacity-100 translate-y-0 pointer-events-auto"
                        : "opacity-0 -translate-y-1 pointer-events-none"
                    }`}
                  >
                    <div
                      className="rounded-[26px] border border-[#0fa89a]/35 p-3 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9),0_0_60px_-20px_rgba(15,168,154,0.5)] text-left"
                      style={{
                        backgroundColor: "#03060a",
                        backgroundImage:
                          "radial-gradient(ellipse 60% 90% at 100% 50%, rgba(15, 168, 154, 0.38) 0%, transparent 70%)",
                      }}
                    >
                      <div className="grid grid-cols-1 md:grid-cols-[1.6fr_1fr] gap-3">
                        {/* Left: Our Services */}
                        <div className="flex flex-col gap-4">
                          <div className="flex items-center justify-between gap-4 rounded-2xl bg-white/[0.04] px-5 py-4">
                            <div>
                              <h3 className="text-[15px] font-semibold text-white tracking-tight">
                                Our Services
                              </h3>
                              <p className="mt-1 text-[12px] text-white/80 font-normal tracking-normal">
                                Complete digital transformation services.
                              </p>
                            </div>
                            <Link
                              href="/services"
                              onClick={() => setServicesOpen(false)}
                              aria-label="View all services"
                              className="w-8 h-8 rounded-full bg-[#0fa89a] hover:bg-[#12c0b0] text-white flex items-center justify-center shrink-0 transition-colors"
                            >
                              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-3.5 h-3.5" aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M3 8h10M9 4l4 4-4 4" />
                              </svg>
                            </Link>
                          </div>
  
                          <ul className="grid grid-cols-2 gap-x-4 gap-y-4 px-4 pb-3 pt-1">
                            {SERVICES_MENU.map((service) => (
                              <li key={service.label}>
                                <Link
                                  href={`/services/${service.slug}`}
                                  onClick={() => setServicesOpen(false)}
                                  className="flex items-center gap-3 text-[12.5px] font-normal tracking-normal text-white hover:text-[#5eead4] transition-colors"
                                >
                                  <svg
                                    viewBox="0 0 20 20"
                                    fill="none"
                                    stroke="#2dd4bf"
                                    strokeWidth="1.3"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    className="w-4 h-4 shrink-0"
                                    aria-hidden="true"
                                  >
                                    <path d={SERVICE_ICON_PATHS[service.icon]} />
                                  </svg>
                                  <span>{service.label}</span>
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
  
                        {/* Right: Transform Your Business */}
                        <div
                          className="relative overflow-hidden rounded-2xl border border-white/[0.07] p-5 min-h-[210px] flex flex-col justify-between"
                          style={{
                            backgroundImage:
                              "linear-gradient(180deg, #04070b 0%, rgba(4, 7, 11, 0.9) 45%, rgba(15, 100, 100, 0.55) 100%)",
                          }}
                        >
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute left-1/2 top-[48%] w-40 h-40 -translate-x-1/2 -translate-y-1/2 rounded-full"
                            style={{
                              backgroundImage:
                                "radial-gradient(circle, rgba(15, 168, 154, 0.5) 0%, rgba(15, 168, 154, 0.18) 45%, transparent 70%)",
                            }}
                          />
                          <div className="relative">
                            <h3 className="text-[15px] font-semibold text-white tracking-tight">
                              Transform Your Business
                            </h3>
                            <p className="mt-2 text-[12px] text-white/80 font-normal tracking-normal leading-snug max-w-[170px]">
                              Discover how we can drive your growth.
                            </p>
                          </div>
                          <Link
                            href="/contact"
                            onClick={() => setServicesOpen(false)}
                            className="relative self-start px-5 py-2.5 bg-white text-black text-[11px] sm:text-xs font-medium tracking-wide hover:bg-zinc-200 transition-colors"
                          >
                            Find out more
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                  )}
                </div>
                <Link href="/work" className={linkClass("work")}>
                  <span>Our Work</span>
                  {underline("work")}
                </Link>
                <Link href="/blog" className={linkClass("blog")}>
                  <span>Blog</span>
                  {underline("blog")}
                </Link>
                <Link href="/careers" className={linkClass("careers")}>
                  <span>Careers</span>
                  {underline("careers")}
                </Link>
              </nav>
  
              {/* Right: Let's Talk → (original rectangular button style) */}
              <Link
                href="/contact"
                className="hidden sm:flex items-center gap-2 px-3.5 py-1.5 border border-white/25 bg-transparent hover:bg-white/10 hover:border-white/45 text-[11px] xl:text-[12px] tracking-wide text-white/90 transition-colors cursor-pointer"
              >
                <span>Let&apos;s Talk</span>
                <svg
                  viewBox="0 0 14 14"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  className="w-3 h-3 text-white/85"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.5 7h9M8 3.5L11.5 7 8 10.5" />
                </svg>
              </Link>

              {/* Mobile: hamburger */}
              <button
                type="button"
                className="sm:hidden -mr-1 w-9 h-9 flex items-center justify-center rounded-lg text-white/90 hover:bg-white/10 transition-colors cursor-pointer"
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileOpen}
                aria-controls="mobile-menu"
                onClick={() => setMobileOpen((v) => !v)}
              >
                <span className="relative block w-5 h-3.5" aria-hidden="true">
                  <span
                    className={`absolute left-0 w-5 h-[1.5px] rounded bg-current transition-all duration-300 ${
                      mobileOpen ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0"
                    }`}
                  />
                  <span
                    className={`absolute left-0 top-1/2 -translate-y-1/2 w-5 h-[1.5px] rounded bg-current transition-opacity duration-200 ${
                      mobileOpen ? "opacity-0" : "opacity-100"
                    }`}
                  />
                  <span
                    className={`absolute left-0 w-5 h-[1.5px] rounded bg-current transition-all duration-300 ${
                      mobileOpen ? "top-1/2 -translate-y-1/2 -rotate-45" : "bottom-0"
                    }`}
                  />
                </span>
              </button>

              {/* Mobile: menu panel */}
              <div
                id="mobile-menu"
                className={`sm:hidden absolute left-0 right-0 top-full mt-2 origin-top rounded-2xl border border-white/[0.09] bg-[#040608]/95 backdrop-blur-xl p-2 shadow-[0_24px_48px_-12px_rgba(0,0,0,0.9)] transition-all duration-200 ${
                  mobileOpen
                    ? "opacity-100 translate-y-0 pointer-events-auto"
                    : "opacity-0 -translate-y-2 pointer-events-none"
                }`}
              >
                <nav aria-label="Mobile">
                  <ul className="flex flex-col max-h-[70vh] overflow-y-auto">
                    {MOBILE_LINKS.map((item) => {
                      const isActive = item.page === active;
                      return (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            onClick={() => setMobileOpen(false)}
                            tabIndex={mobileOpen ? 0 : -1}
                            aria-current={isActive ? "page" : undefined}
                            className={`flex items-center justify-between rounded-xl px-4 py-3 text-[15px] transition-colors ${
                              isActive
                                ? "bg-white/[0.07] text-white"
                                : "text-white/75 hover:bg-white/[0.05] hover:text-white"
                            }`}
                          >
                            <span>{item.label}</span>
                            {isActive && (
                              <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#38d9d0]" />
                            )}
                          </Link>
                          {item.page === "about" && (
                            <div>
                              <button
                                type="button"
                                onClick={() => setMobileServicesOpen((v) => !v)}
                                aria-expanded={mobileServicesOpen}
                                tabIndex={mobileOpen ? 0 : -1}
                                className={`w-full flex items-center justify-between rounded-xl px-4 py-3 text-[15px] transition-colors cursor-pointer ${
                                  active === "services"
                                    ? "bg-white/[0.07] text-white"
                                    : "text-white/75 hover:bg-white/[0.05] hover:text-white"
                                }`}
                              >
                                <span>Services</span>
                                <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.4" className={`w-3 h-3 transition-transform ${mobileServicesOpen ? "rotate-180" : ""}`} aria-hidden="true">
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 4.5l3 3 3-3" />
                                </svg>
                              </button>
                              {mobileServicesOpen && (
                                <ul className="ml-4 mb-1 border-l border-white/10 pl-2">
                                  <li>
                                    <Link href="/services" onClick={() => setMobileOpen(false)} tabIndex={mobileOpen ? 0 : -1} className="block rounded-lg px-3 py-2 text-[13.5px] text-[#38d9d0] hover:bg-white/[0.05]">
                                      All services
                                    </Link>
                                  </li>
                                  {SERVICES_MENU.map((service) => (
                                    <li key={service.slug}>
                                      <Link
                                        href={`/services/${service.slug}`}
                                        onClick={() => setMobileOpen(false)}
                                        tabIndex={mobileOpen ? 0 : -1}
                                        className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-[13.5px] text-white/70 hover:bg-white/[0.05] hover:text-white"
                                      >
                                        <svg viewBox="0 0 20 20" fill="none" stroke="#2dd4bf" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 shrink-0" aria-hidden="true">
                                          <path d={SERVICE_ICON_PATHS[service.icon]} />
                                        </svg>
                                        {service.label}
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              )}
                            </div>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </nav>
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  tabIndex={mobileOpen ? 0 : -1}
                  className="mt-2 flex items-center justify-center gap-2 px-6 py-2.5 bg-white text-black text-[11px] sm:text-xs font-medium tracking-wide hover:bg-zinc-200 transition-colors"
                >
                  <span>Let&apos;s Talk</span>
                  <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-3 h-3" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.5 7h9M8 3.5L11.5 7 8 10.5" />
                  </svg>
                </Link>
              </div>
            </div>
          </header>
  );
}
