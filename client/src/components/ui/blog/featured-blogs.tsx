import React from "react";
import Link from "next/link";
import { FEATURED_POSTS } from "@/lib/blog";

/** White "Featured blogs" section: heading + 6 post cards (3 per row). */
export default function FeaturedBlogs() {
  return (
    <section
      className="relative w-full bg-[#020304] text-white py-16 sm:py-20 lg:py-24"
      style={{ fontFamily: "var(--font-geist-sans), Inter, system-ui, sans-serif" }}
    >
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-7 lg:px-10 xl:px-14">
        <div className="max-w-[900px]">
          <p className="text-xs sm:text-sm text-white/60 tracking-wide mb-2">From the blog</p>
          <h2 className="text-[1.95rem] sm:text-[2.75rem] lg:text-[3.35rem] xl:text-[3.75rem] font-medium tracking-[-0.025em] leading-[1.08] text-white">
            Featured <span className="text-[#38d9d0]">blogs.</span>
          </h2>
        </div>

        <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
          {FEATURED_POSTS.map((post) => (
            <Link
              key={post.slug}
              id={post.slug}
              href={`/blog#${post.slug}`}
              className="group flex flex-col rounded-[28px] border border-[#1a8280]/25 p-3 sm:p-3.5 transition-colors duration-300 hover:border-[#38d9d0]/50"
              style={{
                backgroundImage:
                  "linear-gradient(135deg, rgba(7, 44, 48, 0.95) 0%, rgba(4, 22, 27, 0.95) 60%, rgba(3, 14, 18, 1) 100%)",
              }}
            >
              <div className="relative w-full aspect-[16/10] overflow-hidden rounded-2xl bg-black/40">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={post.image}
                  alt={post.title}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="px-2 pt-5 pb-3 flex flex-col flex-1">
                <span className="inline-flex self-start items-center gap-2 px-3 py-1 rounded-full border border-[#38d9d0]/50 bg-[#043b3a]/70 text-[11px] font-medium text-white">
                  <span className="w-2 h-2 rounded-full bg-[#38d9d0]" />
                  {post.category}
                </span>
                <h3 className="mt-4 text-[1.2rem] font-medium tracking-tight leading-snug text-white">
                  {post.title}
                </h3>
                <p className="mt-3 text-sm leading-[1.65] text-white/65">{post.excerpt}</p>
                <p className="mt-auto pt-5 text-xs text-white/45">
                  {post.date} <span className="mx-1.5">•</span> {post.readTime}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
