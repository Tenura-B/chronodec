import { SITE } from "@/lib/site";

export interface EmailDraft {
  subject: string;
  body: string;
}

const query = ({ subject, body }: EmailDraft) =>
  `subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

/** Default email app; the fallback when Gmail isn't installed. */
export const mailtoHref = (draft: EmailDraft) => `mailto:${SITE.email}?${query(draft)}`;

/** Gmail in the browser, with everything filled in. */
export const gmailWebHref = ({ subject, body }: EmailDraft) =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(SITE.email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

/** Opens the Gmail app on phones. Returns false on computers, which have no Gmail app. */
export function openGmailApp(draft: EmailDraft): boolean {
  const ua = navigator.userAgent;
  if (/Android/i.test(ua)) {
    window.location.href = `intent:${SITE.email}?${query(draft)}#Intent;scheme=mailto;action=android.intent.action.SENDTO;package=com.google.android.gm;end`;
    return true;
  }
  if (/iPhone|iPad|iPod/i.test(ua)) {
    window.location.href = `googlegmail:///co?to=${encodeURIComponent(SITE.email)}&${query(draft)}`;
    return true;
  }
  return false;
}

/** Gmail app on phones, Gmail in a new tab on computers. */
export function openGmail(draft: EmailDraft) {
  if (!openGmailApp(draft)) window.open(gmailWebHref(draft), "_blank", "noopener,noreferrer");
}

/** Turns the form answers into an email; empty answers are left out. */
export function enquiryEmail(data: FormData, interests: string[] = []): EmailDraft {
  const get = (key: string) => String(data.get(key) ?? "").trim();
  const details = [
    ["Name", get("name")],
    ["Email", get("email")],
    ["Phone", get("phone")],
    ["Interested in", interests.join(", ")],
  ]
    .filter(([, value]) => value)
    .map(([label, value]) => `${label}: ${value}`);
  return {
    subject: `New enquiry from ${get("name")}`,
    body: ["Hi Chronodec team,", get("message"), details.join("\n")].filter(Boolean).join("\n\n"),
  };
}

/** Blank email for plain "email us" links. */
export const GENERAL_EMAIL: EmailDraft = {
  subject: "Enquiry from the website",
  body: "Hi Chronodec team,\n\n",
};
