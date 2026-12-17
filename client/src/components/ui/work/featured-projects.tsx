"use client";

import React, { useState } from "react";

const CATEGORIES = ["Websites", "Logo & Branding", "SaaS", "Mobile Apps", "ERP E-Commerce"] as const;
type Category = (typeof CATEGORIES)[number];

interface Project {
  title: string;
  category: Category;
  description: string;
  tags: string[];
  image: string;
  href: string;
}

const PROJECTS: Project[] = [
  {
    title: "E-Commerce Storefront",
    category: "Websites",
    description:
      "A conversion-focused online store with smooth browsing, quick checkout and a design that lets the products take centre stage.",
    tags: ["Retail", "Storefront", "Custom Build"],
    image: "/images/projects/rightimage.webp",
    href: "#",
  },
  {
    title: "AI Automation Platform",
    category: "Websites",
    description:
      "A marketing and product site for an AI automation platform, explaining complex workflows with simple visuals and clear messaging.",
    tags: ["AI", "Automation", "Marketing Site"],
    image: "/images/projects/ai.webp",
    href: "#",
  },
  {
    title: "Brand Identity System",
    category: "Logo & Branding",
    description:
      "A complete identity with logo, colour and type guidelines that keeps every touchpoint consistent and recognisable.",
    tags: ["Logo", "Guidelines", "Identity"],
    image: "/images/projects/pro1.jpg",
    href: "#",
  },
  {
    title: "Analytics Dashboard Platform",
    category: "SaaS",
    description:
      "A clean, data-rich SaaS dashboard with clear reporting, fast filtering and an interface your team will enjoy using every day.",
    tags: ["Dashboard", "Analytics", "UI Design"],
    image: "/images/projects/dashboard.webp",
    href: "#",
  },
  {
    title: "Team Workspace SaaS",
    category: "SaaS",
    description:
      "A collaborative workspace product with onboarding, subscriptions and role-based access, built to scale from first users to thousands.",
    tags: ["SaaS", "Subscriptions", "Web App"],
    image: "/images/projects/topimage.webp",
    href: "#",
  },
  {
    title: "Wellness & Fitness App",
    category: "Mobile Apps",
    description:
      "A smooth iOS and Android app with personalised plans, progress tracking and push reminders that keep users coming back.",
    tags: ["iOS", "Android", "Tracking"],
    image: "/images/projects/mobilenew.webp",
    href: "#",
  },
  {
    title: "Food Ordering App",
    category: "Mobile Apps",
    description:
      "A fast ordering experience with live order status, saved favourites and secure in-app payments for restaurants and customers.",
    tags: ["Ordering", "Payments", "Cross-Platform"],
    image: "/images/projects/mobile.webp",
    href: "#",
  },
  {
    title: "ERP E-Commerce Suite",
    category: "ERP E-Commerce",
    description:
      "An online store connected live to inventory, orders and finance, so stock and fulfilment always match what customers see.",
    tags: ["ERP", "Inventory", "Fulfilment"],
    image: "/images/projects/tankhqpro.webp",
    href: "#",
  },
];

export default function FeaturedProjects() {
  const [active, setActive] = useState<Category>("Websites");
  const visible = PROJECTS.filter((p) => p.category === active);

  return (
    <section
      className="relative w-full bg-[#020304] text-white pt-4 pb-20 sm:pb-24 lg:pb-28"
      style={{ fontFamily: "var(--font-geist-sans), Inter, system-ui, sans-serif" }}
    >
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-7 lg:px-10 xl:px-14">
        {/* Filter pills */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
          {CATEGORIES.map((cat) => {
            const isActive = cat === active;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActive(cat)}
                aria-pressed={isActive}
                className={`px-5 py-2 rounded-full border text-[13px] transition-colors cursor-pointer ${
                  isActive
                    ? "bg-[#043b3a] border-[#38d9d0]/60 text-white"
                    : "border-white/25 text-white/80 hover:border-white/50 hover:text-white"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Project containers */}
        <div className="mt-10 sm:mt-14 flex flex-col gap-6 sm:gap-8">
          {visible.map((project, i) => (
            <article
              key={project.title}
              className="grid grid-cols-1 md:grid-cols-2 items-center gap-6 md:gap-10 rounded-[28px] border border-[#1a8280]/25 p-4 sm:p-5 md:p-6"
              style={{
                backgroundImage:
                  "linear-gradient(135deg, rgba(7, 44, 48, 0.95) 0%, rgba(4, 22, 27, 0.95) 60%, rgba(3, 14, 18, 1) 100%)",
              }}
            >
              <div
                className={`relative w-full aspect-[6/5] overflow-hidden rounded-2xl bg-black/40 ${
                  i % 2 === 1 ? "md:order-2" : ""
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>

              <div className="px-1 sm:px-3 md:px-4 py-2">
                <span className="inline-block px-3.5 py-1 rounded-full border border-[#38d9d0]/50 bg-[#043b3a]/70 text-xs text-white">
                  {project.category}
                </span>
                <h3 className="mt-5 text-[1.7rem] sm:text-[2rem] font-medium tracking-tight leading-tight text-white">
                  {project.title}
                </h3>
                <p className="mt-4 text-[15px] sm:text-[17px] leading-[1.65] text-white/75 max-w-[520px]">
                  {project.description}
                </p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="px-3.5 py-1 rounded-full border border-[#38d9d0]/40 bg-[#043b3a]/60 text-[13px] text-white"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
                {project.href !== "#" && (
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex items-center justify-center gap-2.5 px-4 py-2.5 border border-white/25 bg-transparent hover:bg-white/10 hover:border-white/45 text-[11px] sm:text-xs tracking-wide text-white/90 transition-colors"
                >
                  View Site
                </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
