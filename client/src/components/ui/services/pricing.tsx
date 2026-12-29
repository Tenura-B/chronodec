import React from "react";
import Link from "next/link";

// Section background: the brand green, kept light/mid so it is not too dark.
const SECTION_GRADIENT =
  "radial-gradient(ellipse 70% 60% at 85% 0%, rgba(56, 217, 208, 0.28) 0%, transparent 62%), linear-gradient(145deg, #12a082 0%, #0c8574 50%, #08675f 100%)";

// Featured plan card: deeper green so it stands out on the section background.
const FEATURED_GRADIENT =
  "radial-gradient(ellipse 80% 60% at 90% 100%, rgba(2, 39, 44, 0.7) 0%, transparent 70%), linear-gradient(160deg, #065a54 0%, #04383a 55%, #02272c 100%)";

interface Plan {
  name: string;
  tagline: string;
  cta: string;
  features: string[];
  featured?: boolean;
}

// No prices shown: every project is quoted individually.
const PLANS: Plan[] = [
  {
    name: "Launch",
    tagline: "For small businesses getting online",
    cta: "Get a Quote",
    features: [
      "Custom responsive website",
      "Modern UI/UX design",
      "Basic SEO setup",
      "Contact forms and WhatsApp integration",
      "Launch support",
    ],
  },
  {
    name: "Growth",
    tagline: "For businesses ready to sell and scale online",
    cta: "Get a Quote",
    featured: true,
    features: [
      "Custom web app, mobile app or online store",
      "Admin dashboard",
      "Payment and third-party integrations",
      "Analytics and reporting",
      "Post-launch support",
    ],
  },
  {
    name: "Enterprise",
    tagline: "For companies that need to run smarter",
    cta: "Let's Talk",
    features: [
      "Custom ERP or SaaS platform",
      "AI agents and workflow automation",
      "Integration with your existing systems",
      "User roles and secure access",
      "Staff training and ongoing support",
    ],
  },
];

function Check({ featured }: { featured?: boolean }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className={`w-3.5 h-3.5 shrink-0 ${featured ? "text-[#0f8a6e]" : "text-zinc-800"}`}
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 8.5l3.2 3L13 4.5" />
    </svg>
  );
}

export default function Pricing() {
  return (
    <section
      id="pricing"
      className="relative w-full text-white overflow-hidden py-16 sm:py-20 lg:py-24"
      style={{ backgroundImage: SECTION_GRADIENT, fontFamily: "var(--font-geist-sans), Inter, system-ui, sans-serif" }}
    >
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-7 lg:px-10 xl:px-14">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-[900px]">
            <p className="text-xs sm:text-sm text-white/70 tracking-wide mb-2">Plans</p>
            <h2 className="text-[1.95rem] sm:text-[2.75rem] lg:text-[3.35rem] xl:text-[3.75rem] font-medium tracking-[-0.025em] leading-[1.08] text-white">
              Solutions that{" "}
              <span className="text-[#b9fff4]">grow with you.</span>
            </h2>
            <p className="mt-4 max-w-[520px] text-sm sm:text-[15px] leading-[1.65] text-white/75">
              Every business is different, so every quote is too. Choose a starting point
              and we&apos;ll shape it around your goals, scope and budget.
            </p>
          </div>
        </div>

        {/* Plans */}
        <div className="mt-10 sm:mt-14 grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6 items-stretch">
          {PLANS.map((plan) => {
            const f = plan.featured;
            return (
              <article
                key={plan.name}
                className={`flex flex-col rounded-[26px] p-3 sm:p-3.5 ${
                  f
                    ? "text-white border border-[#02272c]/50 shadow-[0_30px_70px_-30px_rgba(2,39,44,0.8)] md:-my-4"
                    : "bg-white text-zinc-950 border border-white/60 shadow-[0_24px_50px_-30px_rgba(2,39,44,0.55)]"
                }`}
                style={f ? { backgroundImage: FEATURED_GRADIENT } : undefined}
              >
                <div className="px-3 sm:px-4 pt-4 pb-5">
                  <h3 className="text-base font-medium">{plan.name}</h3>
                  <p className={`mt-1 text-[13px] ${f ? "text-white/70" : "text-zinc-500"}`}>
                    {plan.tagline}
                  </p>

                  <Link
                    href="/contact"
                    className={`mt-6 flex items-center justify-center w-full rounded-full py-3 text-[13px] font-medium transition-colors ${
                      f
                        ? "bg-[#38d9d0] text-[#02272c] hover:bg-[#5eead4]"
                        : "border border-zinc-300 text-zinc-900 hover:bg-zinc-50"
                    }`}
                  >
                    {plan.cta}
                  </Link>
                </div>

                <ul
                  className={`flex-1 rounded-[18px] px-5 py-5 space-y-3.5 ${
                    f ? "bg-white text-zinc-800" : "bg-zinc-100 text-zinc-800"
                  }`}
                >
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-[13px]">
                      <Check featured={f} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
