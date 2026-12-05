import type { Metadata } from "next";
import JsonLd from "@/components/seo/json-ld";
import { faqSchema, servicesSchema, webPageSchema } from "@/lib/schema";
import { SITE } from "@/lib/site";
import HeroSection from "@/components/ui/home/herosection";
import SecondSection from "@/components/ui/home/secondsection";
import ThirdSection from "@/components/ui/home/thirdsection";
import FourthSection from "@/components/ui/home/fourthsection";
import ProjectsSection from "@/components/ui/home/projects";
import TestimonialsSection from "@/components/ui/home/testimonials";
import FaqSection from "@/components/ui/home/faq";
import Footer from "@/components/ui/home/footer";

export const metadata: Metadata = {
  title: { absolute: `${SITE.name} | ${SITE.tagline}` },
  description: SITE.description,
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <main className="w-full min-h-screen bg-black">
      <JsonLd
        data={[
          webPageSchema({
            type: "WebPage",
            path: "/",
            name: `${SITE.name} | ${SITE.tagline}`,
            description: SITE.description,
          }),
          faqSchema(),
          servicesSchema(),
        ]}
      />
      <HeroSection />
      <SecondSection />
      <ThirdSection />
      <FourthSection />
      <ProjectsSection />
      <TestimonialsSection />
      <FaqSection />
      <Footer />
    </main>
  );
}
