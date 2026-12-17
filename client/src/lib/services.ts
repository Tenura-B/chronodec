export type ServiceIconName =
  | "design"
  | "code"
  | "mobile"
  | "ai"
  | "agent"
  | "erp"
  | "cart"
  | "marketing";

// 20x20 stroke-icon paths shared by the navbar dropdown and the services page.
export const SERVICE_ICON_PATHS: Record<ServiceIconName, string> = {
  design: "M3 4.5h14v9H3zM7 17h6M10 13.5V17M6 8l2 2-2 2M10 12h3",
  code: "M7 6l-4 4 4 4M13 6l4 4-4 4M11.2 4.5L8.8 15.5",
  mobile: "M6 2.5h8a1 1 0 011 1v13a1 1 0 01-1 1H6a1 1 0 01-1-1v-13a1 1 0 011-1zM8.5 15h3",
  ai: "M10 3l1.6 4.4L16 9l-4.4 1.6L10 15l-1.6-4.4L4 9l4.4-1.6zM15.5 14.5v3M14 16h3",
  agent:
    "M5 7h10a1.5 1.5 0 011.5 1.5v5A1.5 1.5 0 0115 15H5a1.5 1.5 0 01-1.5-1.5v-5A1.5 1.5 0 015 7zM10 4v3M8 11h.01M12 11h.01",
  erp: "M3.5 5.5h13v3h-13zM3.5 11.5h6v3h-6zM12 11.5h4.5v3H12z",
  cart: "M3 4h2l1.6 8h8l1.4-6H6M8 16h.01M14 16h.01",
  marketing: "M4 11V8l10-4v11L4 11zM4 11l1.5 5M16.5 8.5v2",
};

export interface ServiceItem {
  label: string;
  /** URL slug: page lives at /services/<slug>. */
  slug: string;
  icon: ServiceIconName;
  description: string;
}

// Order is interleaved so a 2-column grid reads down the left column first.
export const SERVICES: ServiceItem[] = [
  {
    label: "Web Design",
    slug: "web-design",
    icon: "design",
    description:
      "Modern, conversion-focused interfaces that make your brand look sharp on every screen.",
  },
  {
    label: "Web Development",
    slug: "web-development",
    icon: "code",
    description:
      "Fast, secure and scalable websites and web apps engineered with clean, maintainable code.",
  },
  {
    label: "Mobile App Development",
    slug: "mobile-app-development",
    icon: "mobile",
    description:
      "Smooth, intuitive iOS and Android apps that keep your customers engaged.",
  },
  {
    label: "AI-Driven Solutions",
    slug: "ai-solutions",
    icon: "ai",
    description:
      "Practical AI features, from smart search to predictions, that add real value to your product.",
  },
  {
    label: "AI Agents & Automation",
    slug: "ai-agents-automation",
    icon: "agent",
    description:
      "Custom agents and workflows that take repetitive work off your team's plate.",
  },
  {
    label: "ERP Software",
    slug: "erp-software",
    icon: "erp",
    description:
      "Unified systems for inventory, finance, HR and operations, tailored to how you work.",
  },
  {
    label: "ERP & E-Commerce",
    slug: "ecommerce-development",
    icon: "cart",
    description:
      "Online stores connected to your back office, with live stock, orders and fulfilment.",
  },
  {
    label: "Digital Marketing & SEO",
    slug: "digital-marketing-seo",
    icon: "marketing",
    description:
      "Search-first strategy and campaigns that bring in qualified traffic and leads.",
  },
];
