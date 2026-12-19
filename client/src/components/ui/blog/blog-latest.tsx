import React from "react";
import Link from "next/link";
import { LATEST_POST, blogPath, formatDate } from "@/lib/blog";
import { EightPointStar } from "@/components/ui/eight-point-star";

/** Latest blog showcase for the hero: image on the left, post details on the right. */
export default function BlogLatest() {
  const post = LATEST_POST;
  const initials = (post.author?.name ?? "C")
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");

  return (
    <div className="mt-8 sm:mt-10 flex-1 flex flex-col text-left">
      <article
        className="flex-1 grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] items-stretch gap-6 lg:gap-12 rounded-[28px] border border-[#1a8280]/25 p-4 sm:p-5 lg:p-6 min-h-[560px] lg:min-h-[480px]"
        style={{
          backgroundImage:
            "linear-gradient(135deg, rgba(7, 44, 48, 0.9) 0%, rgba(4, 22, 27, 0.92) 60%, rgba(3, 14, 18, 0.96) 100%)",
        }}
      >
        {/* Image (left) */}
        <Link
          href={blogPath(post.slug)}
          className="group relative block overflow-hidden rounded-2xl bg-[#f4fbfa] min-h-[260px]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={post.image}
            alt={post.imageAlt}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            style={{ objectPosition: post.imagePosition }}
          />
        </Link>

        {/* Content (right) */}
        <div className="flex flex-col justify-center px-1 sm:px-3 lg:pr-8 py-2">
          <span className="inline-flex self-start items-center gap-2 px-3.5 py-1 rounded-full border border-[#38d9d0]/50 bg-[#043b3a]/70 text-xs text-white">
            <span className="w-2 h-2 rounded-full bg-[#38d9d0]" />
            {post.category}
          </span>

          <h2 className="mt-5 text-[1.6rem] sm:text-[2rem] lg:text-[2.3rem] font-medium tracking-[-0.02em] leading-[1.15] text-white">
            {post.title}
          </h2>

          <p className="mt-5 text-[15px] sm:text-[16px] leading-[1.7] text-white/70 max-w-[560px]">
            {post.excerpt}
          </p>

          {/* Author information */}
          <div className="mt-7 flex items-center gap-3.5 pt-6 border-t border-white/10">
            <span
              aria-hidden="true"
              className="w-11 h-11 rounded-full flex items-center justify-center text-sm font-medium text-white ring-1 ring-white/20"
              style={{ backgroundImage: "linear-gradient(145deg, #0f8a6e 0%, #02272c 100%)" }}
            >
              {initials}
            </span>
            <div className="min-w-0">
              <p className="text-sm font-medium text-white">{post.author?.name}</p>
              <p className="text-xs text-white/55">
                {post.author?.role} <span className="mx-1.5">•</span> {formatDate(post.datePublished)}{" "}
                <span className="mx-1.5">•</span> {post.readTime}
              </p>
            </div>
          </div>

          {/* Site primary button: white split button with star */}
          <div className="mt-7 self-start inline-flex items-stretch gap-[2px] shadow-xl">
            <Link
              href={blogPath(post.slug)}
              className="px-6 py-2.5 bg-white text-black text-[11px] sm:text-xs font-medium tracking-wide hover:bg-zinc-200 transition-colors"
            >
              Read Article
            </Link>
            <Link
              href={blogPath(post.slug)}
              aria-label={`Read article: ${post.title}`}
              className="w-10 bg-white text-black flex items-center justify-center hover:bg-zinc-200 transition-colors"
            >
              <EightPointStar className="w-3.5 h-3.5 text-black" />
            </Link>
          </div>
        </div>
      </article>
    </div>
  );
}
