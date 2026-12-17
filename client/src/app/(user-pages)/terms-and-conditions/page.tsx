import React from "react";
import type { Metadata } from "next";
import JsonLd from "@/components/seo/json-ld";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";
import LegalPage, { type LegalSection } from "@/components/ui/legal/legal-page";

export const metadata: Metadata = pageMetadata({
  title: "Terms & Conditions",
  description: `The terms and conditions for using the ${SITE.name} website and engaging our software, web design, AI and digital marketing services.`,
  path: "/terms-and-conditions",
});

const UPDATED = "17 December 2026";

const SECTIONS: LegalSection[] = [
  {
    heading: "About these terms",
    body: [
      `These terms apply to your use of the ${SITE.name} website. By using the website, you agree to them. If you don't agree, please don't use the website.`,
      "Projects we deliver for clients are governed by a separate written proposal, quotation or agreement. If that agreement conflicts with these terms, the agreement takes priority.",
    ],
  },
  {
    heading: "Use of the website",
    body: [
      "You agree to use the website lawfully and not to:",
      [
        "Attempt to gain unauthorised access to the website, its servers or connected systems.",
        "Introduce viruses, malware or other harmful code.",
        "Copy, scrape or reproduce website content for commercial purposes without our permission.",
        "Use the website in any way that could damage our reputation or interfere with other users.",
      ],
    ],
  },
  {
    heading: "Intellectual property",
    body: [
      `All content on this website, including text, graphics, logos, designs and code, belongs to ${SITE.name} or its licensors and is protected by intellectual property laws. Project images shown in our portfolio remain the property of their respective owners and are displayed with permission.`,
      "Ownership of work created for clients is set out in each project agreement. Unless agreed otherwise in writing, ownership of final deliverables passes to the client once full payment has been received.",
    ],
  },
  {
    heading: "Quotations and projects",
    body: [
      [
        "Quotations are valid for the period stated on them and are based on the information provided at the time.",
        "Project scope, timelines, payment schedules and deliverables are confirmed in a written proposal or agreement before work begins.",
        "Changes to the agreed scope may affect the timeline and cost, and will be agreed with you in writing first.",
        "Timelines depend on receiving content, feedback and approvals from you on time.",
      ],
    ],
  },
  {
    heading: "Payments",
    body: [
      "Payment terms are set out in each proposal or invoice. We may pause work on a project if payments are overdue. Third-party costs, such as hosting, domains, software licences, paid plugins and advertising spend, are the client's responsibility unless agreed otherwise.",
    ],
  },
  {
    heading: "Client responsibilities",
    body: [
      "You are responsible for making sure that content, images, trademarks and data you provide to us are accurate, lawful and that you have the right to use them.",
    ],
  },
  {
    heading: "Third-party services",
    body: [
      "Our work may rely on third-party platforms and services, such as hosting providers, payment gateways, app stores, AI models and advertising platforms. We are not responsible for their availability, changes to their terms or pricing, or decisions they make, such as app store approvals.",
    ],
  },
  {
    heading: "Results",
    body: [
      "We work hard to deliver great outcomes, but results such as search rankings, traffic, sales or app store approval depend on many factors outside our control. Unless stated in writing, we do not guarantee specific results.",
    ],
  },
  {
    heading: "Limitation of liability",
    body: [
      "The website and its content are provided \"as is\" for general information. To the fullest extent permitted by law, we are not liable for any indirect or consequential loss arising from your use of the website. Our liability for services is limited as set out in the relevant project agreement.",
    ],
  },
  {
    heading: "Links to other websites",
    body: [
      "The website may link to third-party websites. We are not responsible for their content, availability or practices.",
    ],
  },
  {
    heading: "Privacy",
    body: ["How we handle personal information is explained in our Privacy Policy."],
  },
  {
    heading: "Governing law",
    body: [
      "These terms are governed by the laws of the Democratic Socialist Republic of Sri Lanka, and the courts of Sri Lanka have jurisdiction over any disputes, unless a project agreement states otherwise.",
    ],
  },
  {
    heading: "Changes to these terms",
    body: [
      "We may update these terms from time to time. The latest version will always be on this page, with the date it was last updated.",
    ],
  },
  {
    heading: "Contact us",
    body: [`Questions about these terms? Contact us at ${SITE.email} or ${SITE.phoneDisplay}.`],
  },
];

export default function TermsPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            type: "WebPage",
            path: "/terms-and-conditions",
            name: "Terms & Conditions",
            description: `Terms and conditions for ${SITE.name}.`,
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Terms & Conditions", path: "/terms-and-conditions" },
          ]),
        ]}
      />
      <LegalPage
        title="Terms & Conditions"
        intro={`Please read these terms carefully. They explain the rules for using our website and how we work with clients.`}
        updated={UPDATED}
        sections={SECTIONS}
      />
    </>
  );
}
