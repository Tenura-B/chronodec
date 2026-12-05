export interface FaqItem {
  question: string;
  answer: string;
}

/**
 * FAQ content shown on the home page accordion AND emitted as FAQPage JSON-LD.
 * Keep answers short, factual and self-contained: AI assistants and Google
 * quote them directly (answer-engine optimisation).
 */
export const FAQS: FaqItem[] = [
  {
    question: "Where is Chronodec IT located?",
    answer:
      "Chronodec IT is a digital marketing and IT agency based at 360, Meewathura, Peradeniya, Kandy, Sri Lanka (20564). We work with clients across Kandy, Colombo and the rest of Sri Lanka, as well as international businesses, in person and remotely.",
  },
  {
    question: "What services does Chronodec IT offer?",
    answer:
      "We offer web design, web development, mobile app development, AI-driven solutions, AI agents and automation, ERP software, ERP and e-commerce systems, and digital marketing with SEO.",
  },
  {
    question: "What kind of products do you build?",
    answer:
      "We design and engineer custom software across AI, SaaS, web, mobile and ERP, from first prototype to production-ready systems.",
  },
  {
    question: "How long does a typical project take?",
    answer:
      "Most projects ship their first working version in 4–8 weeks. Larger platforms are delivered in phases so you can use real features early.",
  },
  {
    question: "How is pricing structured?",
    answer:
      "We scope each project together, then offer either a fixed price per milestone or a monthly team engagement, whichever fits your goals.",
  },
  {
    question: "Do you offer SEO and digital marketing in Kandy?",
    answer:
      "Yes. We provide technical SEO, local SEO for Kandy and Sri Lankan businesses, content strategy, paid campaigns and conversion optimisation to bring in qualified traffic and leads.",
  },
  {
    question: "Do you offer support after launch?",
    answer:
      "Yes. We provide monitoring, updates and ongoing improvements after launch, with clear response times agreed up front.",
  },
  {
    question: "Can you work with our existing systems?",
    answer:
      "Absolutely. We integrate with your current tools, databases and APIs, and can modernise legacy systems step by step without downtime.",
  },
];
