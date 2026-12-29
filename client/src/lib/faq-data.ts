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
      "Chronodec IT is a digital marketing and IT agency based at 360, Meewathura, Kandy 20000, Sri Lanka. We work with clients across Sri Lanka and with international businesses around the world, both in person and remotely.",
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
    question: "Do you offer SEO and digital marketing?",
    answer:
      "Yes. We provide technical SEO, local and international SEO, content strategy, paid campaigns and conversion optimisation to bring in qualified traffic and leads.",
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

/** Questions about the company, shown on the About page and emitted as its FAQPage JSON-LD. */
export const ABOUT_FAQS: FaqItem[] = [
  {
    question: "What does Chronodec IT do?",
    answer:
      "Chronodec IT is a software company in Kandy, Sri Lanka. We design and build custom websites, web and mobile apps, ERP systems, e-commerce stores and AI automation, and we support them with SEO and digital marketing.",
  },
  {
    question: "Where is Chronodec IT based?",
    answer:
      "We are based at 360, Meewathura, Kandy 20000, Sri Lanka. We meet clients in person or work with them remotely.",
  },
  {
    question: "Do you work with clients outside Sri Lanka?",
    answer:
      "Yes. We work with businesses across Sri Lanka and overseas. International projects run remotely, with video calls, weekly progress updates and a staging link so you can try the work as it is built.",
  },
  {
    question: "Do you build custom software or use templates?",
    answer:
      "We build around how your business works. We start with your process, users and goals, then design and develop the features you need and connect them to your existing tools.",
  },
  {
    question: "How much does a project cost?",
    answer:
      "It depends on the scope, so we quote each project individually. After a first call we agree the scope with you, then offer a fixed price per milestone or a monthly team engagement.",
  },
  {
    question: "How do we get started?",
    answer:
      "Send us a message through the contact page or on WhatsApp and tell us what you want to build. We will arrange a free consultation to talk through your goals and the next steps.",
  },
];
