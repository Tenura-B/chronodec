import Link from "next/link";
import SiteNavbar from "@/components/ui/site-navbar";
import { HERO_BACKGROUND_COLOR, HERO_BACKGROUND_IMAGE } from "@/lib/hero-background";
import { formatDate, type BlogPost } from "@/lib/blog";

/** Dark hero (home-page background): back link, headline, description and meta. */
export default function ArticleHero({ post }: { post: BlogPost }) {
  const initials = post.author.name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");

  return (
    <section
      className="relative w-full text-white"
      style={{
        backgroundColor: HERO_BACKGROUND_COLOR,
        backgroundImage: [
          "radial-gradient(ellipse 90% 60% at 50% 0%, rgba(8, 72, 74, 0.6) 0%, rgba(4, 38, 42, 0.3) 45%, rgba(2, 3, 4, 0) 80%)",
          HERO_BACKGROUND_IMAGE,
        ].join(", "),
      }}
    >
      <div className="w-full max-w-[1800px] mx-auto px-4 sm:px-7 lg:px-10 xl:px-14 2xl:px-16">
        <SiteNavbar active="blog" />
      </div>

      <div className="w-full max-w-[1800px] mx-auto px-4 sm:px-7 lg:px-10 xl:px-14 2xl:px-16 pt-10 sm:pt-14 lg:pt-16 pb-14 sm:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 xl:gap-20 items-center">
        <div className="min-w-0">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/[0.04] px-3 py-1.5 text-xs text-white/80 hover:bg-white/10 hover:text-white transition-colors"
        >
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-3 h-3" aria-hidden="true">
            <path d="M10 3 5 8l5 5" />
          </svg>
          Go Back
        </Link>

        <span className="mt-8 flex w-fit items-center gap-2 px-3.5 py-1 rounded-full border border-[#38d9d0]/50 bg-[#043b3a]/70 text-xs">
          <span className="w-2 h-2 rounded-full bg-[#38d9d0]" />
          {post.category}
        </span>

        <h1 className="mt-5 text-[2rem] sm:text-[2.6rem] lg:text-[2.9rem] xl:text-[3.4rem] font-light tracking-[-0.03em] leading-[1.1] text-white/95">
          {post.title}
        </h1>

        <p className="mt-5 max-w-[640px] text-[15px] sm:text-[17px] font-light leading-[1.7] text-white/70">
          {post.excerpt}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 pt-6 border-t border-white/10 text-xs text-white/55">
          <span className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-medium text-white ring-1 ring-white/20"
              style={{ backgroundImage: "linear-gradient(145deg, #0f8a6e 0%, #02272c 100%)" }}
            >
              {initials}
            </span>
            <span className="text-[13px] text-white/85">{post.author.name}</span>
          </span>
          <time dateTime={post.datePublished}>{formatDate(post.datePublished)}</time>
          <span>{post.readTime}</span>
        </div>
        </div>

        <div className="relative w-full aspect-[1200/630] overflow-hidden rounded-[20px] sm:rounded-[24px] border border-white/10 bg-white/[0.03] shadow-[0_30px_80px_-30px_rgba(56,217,208,0.25)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={post.image}
            alt={post.imageAlt}
            width={1200}
            height={630}
            loading="eager"
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover"
            style={{ objectPosition: post.imagePosition }}
          />
        </div>
        </div>
      </div>
    </section>
  );
}
