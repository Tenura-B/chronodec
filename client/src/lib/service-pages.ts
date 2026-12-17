import { SERVICES, type ServiceItem } from "@/lib/services";

export interface ServicePage extends ServiceItem {
  /** Short headline used on the overview card. */
  headline: string;
  image: string;
  whatWeDo: string[];
  whatYouGet: string[];
  /** Plain, verifiable facts (timelines, scope). Avoid invented client numbers. */
  facts: { value: string; label: string }[];
}

const DETAILS: Record<string, Omit<ServicePage, keyof ServiceItem>> = {
  "web-design": {
    headline: "Websites that look sharp and turn visitors into leads",
    image: "/images/projects/dashboard.webp",
    whatWeDo: ["UI & visual design", "UX research & wireframes", "Design systems", "Landing pages"],
    whatYouGet: ["Clickable prototype", "Mobile-first layouts", "Ready-to-build design files"],
    facts: [
      { value: "2–4", label: "weeks typical" },
      { value: "3", label: "review rounds" },
      { value: "100%", label: "responsive" },
    ],
  },
  "web-development": {
    headline: "Fast, secure web apps built on clean code",
    image: "/images/service-web-mobile.webp",
    whatWeDo: ["Next.js & React apps", "CMS setup", "API integrations", "Performance & security"],
    whatYouGet: ["SEO-ready build", "Hosting & deployment", "Ongoing maintenance"],
    facts: [
      { value: "4–10", label: "weeks typical" },
      { value: "90+", label: "Lighthouse target" },
      { value: "24/7", label: "monitoring" },
    ],
  },
  "mobile-app-development": {
    headline: "iOS and Android apps your customers keep opening",
    image: "/images/projects/mobile.webp",
    whatWeDo: ["Cross-platform builds", "App UI & interaction", "Offline & push features", "Backend & APIs"],
    whatYouGet: ["App Store & Play listing", "Analytics setup", "Updates & support"],
    facts: [
      { value: "8–16", label: "weeks typical" },
      { value: "2", label: "platforms, one codebase" },
      { value: "1", label: "dedicated team" },
    ],
  },
  "ai-solutions": {
    headline: "Practical AI that adds real value to your product",
    image: "/images/service-ai.webp",
    whatWeDo: ["Smart search & recommendations", "Chatbots & copilots", "Predictive analytics", "Model integration"],
    whatYouGet: ["Proof of concept first", "Data privacy built in", "Measurable success metrics"],
    facts: [
      { value: "2–3", label: "weeks to a prototype" },
      { value: "1", label: "clear use case first" },
      { value: "0", label: "lock-in to one model" },
    ],
  },
  "ai-agents-automation": {
    headline: "Agents and workflows that take busywork off your team",
    image: "/images/product-ai-core.webp",
    whatWeDo: ["Workflow automation", "Custom AI agents", "Document processing", "Lead & support automation"],
    whatYouGet: ["Mapped process audit", "Hours-saved tracking", "Monitoring & tuning"],
    facts: [
      { value: "3–6", label: "weeks typical" },
      { value: "24/7", label: "always running" },
      { value: "1", label: "dashboard to track it" },
    ],
  },
  "erp-software": {
    headline: "One system for inventory, finance, HR and operations",
    image: "/images/product-commerce-tablet.webp",
    whatWeDo: ["Inventory management", "Finance & accounting", "HR & payroll", "Custom modules"],
    whatYouGet: ["Role-based access", "Live reports & dashboards", "Staff training"],
    facts: [
      { value: "8–20", label: "weeks typical" },
      { value: "1", label: "source of truth" },
      { value: "∞", label: "users, no per-seat fees" },
    ],
  },
  "ecommerce-development": {
    headline: "Online stores wired into your back office",
    image: "/images/service-erp-ecommerce.webp",
    whatWeDo: ["Online storefronts", "Live stock sync", "Payment integrations", "Order management"],
    whatYouGet: ["Local & card payments", "Multi-warehouse fulfilment", "Sales analytics"],
    facts: [
      { value: "4–12", label: "weeks typical" },
      { value: "Live", label: "stock & orders" },
      { value: "1", label: "connected system" },
    ],
  },
  "digital-marketing-seo": {
    headline: "Search-first marketing that brings in qualified leads",
    image: "/images/service-marketing.webp",
    whatWeDo: ["Technical SEO", "Content strategy", "Paid campaigns (PPC)", "Social media growth"],
    whatYouGet: ["Keyword & competitor audit", "Monthly reporting", "Conversion tracking"],
    facts: [
      { value: "3–6", label: "months to rank" },
      { value: "Monthly", label: "reports" },
      { value: "1", label: "growth plan" },
    ],
  },
};

export const SERVICE_PAGES: ServicePage[] = SERVICES.map((s) => ({ ...s, ...DETAILS[s.slug] }));

export const servicePath = (slug: string) => `/services/${slug}`;
