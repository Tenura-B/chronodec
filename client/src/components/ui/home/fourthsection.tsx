import React from "react";
import Link from "next/link";
import { EightPointStar } from "@/components/ui/eight-point-star";

interface ProductCardItem {
  id: string;
  badge: string;
  isPreview?: boolean;
  name: string;
  ctaLabel: string;
  image: string;
  imageAlt: string;
}

const PRODUCTS: ProductCardItem[] = [
  {
    id: "hotel-saas",
    badge: "Live SaaS",
    name: "Hotel Management SaaS",
    ctaLabel: "Explore SaaS",
    image: "/images/projects/pro23.webp",
    imageAlt: "Hotel Management SaaS interface showcase",
  },
  {
    id: "mobile-app",
    badge: "Still in Preview",
    isPreview: true,
    name: "Chronodeck Mobile App",
    ctaLabel: "Request Preview",
    image: "/images/projects/mobile2.jpg",
    imageAlt: "Chronodeck Mobile App preview showcase",
  },
];

export default function FourthSection() {
  return (
    <section
      id="products"
      className="relative w-full bg-white text-zinc-950 overflow-hidden py-16 sm:py-20 lg:py-24"
      style={{ fontFamily: "var(--font-geist-sans), Inter, system-ui, sans-serif" }}
    >
      <div className="w-full max-w-[1800px] mx-auto px-4 sm:px-7 lg:px-10 xl:px-14 2xl:px-16">
        {/* --- Section Header --- */}
        <div className="max-w-[780px] pb-8 sm:pb-10">
          <p className="text-xs sm:text-sm text-zinc-500 tracking-wide mb-2">
            Our Flagship Products
          </p>
          <h2 className="text-[1.95rem] sm:text-[2.75rem] lg:text-[3.35rem] xl:text-[3.75rem] font-medium tracking-[-0.025em] leading-[1.08] text-zinc-950">
            Purpose-Built Suites,{" "}
            <span className="text-[#1a8280]">Ready to Deploy.</span>
          </h2>
        </div>

        {/* --- 2-Container Full-Width Image Product Showcase --- */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5">
          {PRODUCTS.map((product) => (
            <article
              key={product.id}
              className="group relative flex flex-col justify-end rounded-2xl overflow-hidden bg-[#020304] border border-[#1a8280]/35 min-h-[420px] sm:min-h-[500px] lg:min-h-[540px] shadow-[0_24px_60px_-24px_rgba(2,3,4,0.35)]"
            >
              {/* Full-Width Product Image */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={product.image}
                alt={product.imageAlt}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
              />

              {/* Bottom-to-Up Progressive Blur & Readability Gradient */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[52%] backdrop-blur-lg bg-gradient-to-t from-[#020304]/90 via-[#020304]/45 to-transparent"
                style={{
                  maskImage:
                    "linear-gradient(to top, black 0%, black 36%, rgba(0,0,0,0.6) 68%, transparent 100%)",
                  WebkitMaskImage:
                    "linear-gradient(to top, black 0%, black 36%, rgba(0,0,0,0.6) 68%, transparent 100%)",
                }}
              />

              {/* Minimal Bottom Product Label & CTA */}
              <div className="relative z-10 p-5 sm:p-7 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#22e5d4] text-[#020304] text-[11px] font-semibold tracking-wide shadow-sm">
                    {product.isPreview && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#020304]" />
                    )}
                    <span>{product.badge}</span>
                  </span>

                  <h3 className="mt-3 text-xl sm:text-2xl xl:text-[1.85rem] font-medium tracking-[-0.02em] text-white leading-tight">
                    {product.name}
                  </h3>
                </div>

                <div className="inline-flex items-stretch gap-[2px] shadow-xl">
                  <Link
                    href="/about"
                    className="px-5 py-2.5 bg-white text-black text-[11px] sm:text-xs font-medium tracking-wide hover:bg-zinc-200 transition-colors"
                  >
                    {product.ctaLabel}
                  </Link>
                  <Link
                    href="/about"
                    aria-label={product.ctaLabel}
                    className="w-10 bg-white text-black flex items-center justify-center hover:bg-zinc-200 transition-colors"
                  >
                    <EightPointStar className="w-3.5 h-3.5 text-black" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
