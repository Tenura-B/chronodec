import React from "react";
import Link from "next/link";
import { FEATURED_POSTS, blogPath, formatDate } from "@/lib/blog";
import { EightPointStar } from "@/components/ui/eight-point-star";

/** White "Featured blogs" section: heading + 6 post cards (3 per row). */
export default function FeaturedBlogs() {
  return (
    <section
      className="relative w-full bg-white text-zinc-950 py-16 sm:py-20 lg:py-24"
      style={{ fontFamily: "var(--font-geist-sans), Inter, system-ui, sans-serif" }}
    >
      <div className="w-full max-w-[1800px] mx-auto px-4 sm:px-7 lg:px-10 xl:px-14 2xl:px-16">
        <div className="max-w-[900px]">
          <p className="text-xs sm:text-sm text-zinc-500 tracking-wide mb-2">From the blog</p>
          <h2 className="text-[1.95rem] sm:text-[2.75rem] lg:text-[3.35rem] xl:text-[3.75rem] font-medium tracking-[-0.025em] leading-[1.08] text-zinc-950">
            More <span className="text-[#1a8280]">articles.</span>
          </h2>
        </div>

        <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
          {FEATURED_POSTS.map((post) => (
            <Link
              key={post.slug}
              href={blogPath(post.slug)}
              className="group flex flex-col rounded-[28px] border border-zinc-200 bg-white p-3 sm:p-3.5 transition-all duration-300 hover:border-[#1a8280]/40 hover:shadow-[0_24px_60px_-30px_rgba(2,39,44,0.45)]"
            >
              <div className="relative w-full aspect-[16/10] overflow-hidden rounded-2xl bg-[#f4fbfa]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={post.image}
                  alt={post.imageAlt}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  style={{ objectPosition: post.imagePosition }}
                />
              </div>

              <div className="px-2 pt-5 pb-3 flex flex-col flex-1">
                <span className="inline-flex self-start items-center gap-2 px-3 py-1 rounded-full border border-[#1a8280]/25 bg-[#eef7f6] text-[11px] font-medium text-[#1a8280]">
                  <span className="w-2 h-2 rounded-full bg-[#1a8280]" />
                  {post.category}
                </span>
                <h3 className="mt-4 text-[1.2rem] font-medium tracking-tight leading-snug text-zinc-950 group-hover:text-[#1a8280] transition-colors">
                  {post.title}
                </h3>
                <p className="mt-3 text-sm leading-[1.65] text-zinc-500">{post.excerpt}</p>
                <div className="mt-auto pt-6 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span aria-hidden="true" className="w-8 h-8 text-[11px] shrink-0 rounded-full flex items-center justify-center font-medium text-white" style={{ backgroundImage: "linear-gradient(145deg, #0f8a6e 0%, #02272c 100%)" }}>{post.author.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}</span>
                    <div className="min-w-0">
                      <p className="text-[13px] font-medium text-zinc-900 truncate">{post.author.name}</p>
                      <p className="text-[11px] text-zinc-400">
                        {formatDate(post.datePublished)} <span className="mx-1">•</span> {post.readTime}
                      </p>
                    </div>
                  </div>
                  {/* Site split button (dark variant); the whole card is the link */}
                  <span className="inline-flex items-stretch gap-[2px] shadow-lg" aria-hidden="true">
                    <span className="px-4 py-2 bg-[#020304] text-white text-[11px] font-medium tracking-wide transition-colors group-hover:bg-[#1a8280]">
                      Read Article
                    </span>
                    <span className="w-8 bg-[#020304] text-white flex items-center justify-center transition-colors group-hover:bg-[#1a8280]">
                      <EightPointStar className="w-3 h-3 text-white" />
                    </span>
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
