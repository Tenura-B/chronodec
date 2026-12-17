import React from "react";
import type { Metadata } from "next";
import JsonLd from "@/components/seo/json-ld";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";
import LegalPage, { type LegalSection } from "@/components/ui/legal/legal-page";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description: `How ${SITE.name} collects, uses and protects your personal information when you visit our website or contact us about a project.`,
  path: "/privacy-policy",
});

const UPDATED = "17 December 2026";

const SECTIONS: LegalSection[] = [
  {
    heading: "Who we are",
    body: [
      `${SITE.name} ("we", "us", "our") is a software and digital services company based in Sri Lanka. This policy explains how we handle personal information collected through ${SITE.url.replace("https://", "")} and when you contact us.`,
      `Address: ${SITE.fullAddress}. Email: ${SITE.email}. Phone: ${SITE.phoneDisplay}.`,
    ],
  },
  {
    heading: "Information we collect",
    body: [
      "We only collect information that you choose to give us, or that is needed to run the website. This may include:",
      [
        "Contact details, such as your name, email address, phone number and company name, when you fill in a form, email us or message us on WhatsApp.",
        "Project information you share with us, such as your requirements, budget range and the services you're interested in.",
        "Job application details, such as your CV and portfolio, if you apply for a role.",
        "Basic technical data, such as your browser type, device and pages visited, which may be collected by our hosting provider or analytics tools.",
      ],
    ],
  },
  {
    heading: "How we use your information",
    body: [
      [
        "To reply to your enquiry and prepare proposals or quotations.",
        "To deliver and support the services you have engaged us for.",
        "To assess job applications.",
        "To send you updates you have asked for, such as our newsletter. You can unsubscribe at any time.",
        "To keep our website secure and improve its content and performance.",
        "To meet legal, accounting and regulatory obligations.",
      ],
      "We do not sell your personal information.",
    ],
  },
  {
    heading: "Legal basis",
    body: [
      "We process personal information with your consent, to take steps at your request before entering into a contract, to perform a contract with you, to comply with the law, or for our legitimate business interests where these are not overridden by your rights. We handle personal data in line with the Personal Data Protection Act No. 9 of 2022 of Sri Lanka and, for visitors in other regions, apply equivalent principles where they apply to us.",
    ],
  },
  {
    heading: "Sharing your information",
    body: [
      "We only share personal information when it is necessary, for example with:",
      [
        "Trusted service providers who help us run our business, such as hosting, email and analytics providers, under appropriate confidentiality obligations.",
        "Professional advisers, such as accountants and lawyers.",
        "Authorities, where we are required to by law.",
      ],
      "Some of these providers may store data outside Sri Lanka. Where this happens, we take reasonable steps to make sure your information stays protected.",
    ],
  },
  {
    heading: "Cookies and analytics",
    body: [
      "Our website may use cookies and similar technologies that are needed for it to work, and analytics tools that help us understand how visitors use the site. You can block or delete cookies in your browser settings; some parts of the site may not work as intended if you do.",
    ],
  },
  {
    heading: "How long we keep information",
    body: [
      "We keep personal information only for as long as we need it for the purposes above, including to meet legal and accounting requirements. Enquiries that don't lead to a project are deleted when they are no longer needed.",
    ],
  },
  {
    heading: "Security",
    body: [
      "We use reasonable technical and organisational measures to protect personal information against loss, misuse and unauthorised access. No method of transmission over the internet is completely secure, so we cannot guarantee absolute security.",
    ],
  },
  {
    heading: "Your rights",
    body: [
      "Depending on where you live, you may have the right to access, correct, update or delete your personal information, to withdraw consent, and to object to or restrict certain processing. To make a request, email us at " + SITE.email + ". We will respond within a reasonable time.",
    ],
  },
  {
    heading: "Third-party links",
    body: [
      "Our website may link to other websites and social media platforms. We are not responsible for their content or privacy practices, so please review their policies.",
    ],
  },
  {
    heading: "Changes to this policy",
    body: [
      "We may update this policy from time to time. The latest version will always be on this page, with the date it was last updated.",
    ],
  },
  {
    heading: "Contact us",
    body: [`If you have any questions about this policy or how we handle your information, contact us at ${SITE.email} or ${SITE.phoneDisplay}.`],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            type: "WebPage",
            path: "/privacy-policy",
            name: "Privacy Policy",
            description: `Privacy policy for ${SITE.name}.`,
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Privacy Policy", path: "/privacy-policy" },
          ]),
        ]}
      />
      <LegalPage
        title="Privacy Policy"
        intro={`Your privacy matters to us. This policy explains what information ${SITE.name} collects, how we use it, and the choices you have.`}
        updated={UPDATED}
        sections={SECTIONS}
      />
    </>
  );
}
