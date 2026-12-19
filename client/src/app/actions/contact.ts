"use server";

import nodemailer from "nodemailer";

export type ContactState = { ok: boolean; error?: string } | null;

const TO = process.env.CONTACT_TO_EMAIL || "chronodec@gmail.com";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const clip = (v: FormDataEntryValue | null, max: number) => String(v ?? "").trim().slice(0, max);
const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Sends a contact-form submission to the Chronodec inbox through Gmail SMTP. */
export async function sendContact(formData: FormData): Promise<ContactState> {
  // Honeypot: real people never fill this hidden field.
  if (clip(formData.get("company_website"), 200)) return { ok: true };

  const name = clip(formData.get("name"), 120);
  const email = clip(formData.get("email"), 200);
  const phone = clip(formData.get("phone"), 40);
  const message = clip(formData.get("message"), 5000);
  const interests = clip(formData.get("interests"), 500);
  const source = clip(formData.get("source"), 40) || "Website";

  if (!name || !EMAIL_RE.test(email)) {
    return { ok: false, error: "Please enter your name and a valid email address." };
  }

  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;
  if (!user || !pass) {
    console.error("Contact form: GMAIL_USER / GMAIL_APP_PASSWORD are not set.");
    return { ok: false, error: `Sorry, we couldn't send that. Please email us at ${TO}.` };
  }

  const rows: [string, string][] = [
    ["Name", name],
    ["Email", email],
    ["Phone", phone],
    ["Interested in", interests],
    ["Message", message],
    ["Sent from", source],
  ];
  const filled = rows.filter(([, v]) => v);

  try {
    const transporter = nodemailer.createTransport({ service: "gmail", auth: { user, pass } });
    await transporter.sendMail({
      from: `"Chronodec Website" <${user}>`,
      to: TO,
      replyTo: `"${name.replace(/"/g, "")}" <${email}>`,
      subject: `New enquiry from ${name} (${source})`,
      text: filled.map(([k, v]) => `${k}: ${v}`).join("\n"),
      html: `<h2 style="font-family:sans-serif">New website enquiry</h2><table style="font-family:sans-serif;font-size:14px;border-collapse:collapse">${filled
        .map(
          ([k, v]) =>
            `<tr><td style="padding:6px 12px 6px 0;color:#555;vertical-align:top"><b>${k}</b></td><td style="padding:6px 0;white-space:pre-wrap">${escapeHtml(v)}</td></tr>`,
        )
        .join("")}</table>`,
    });
    return { ok: true };
  } catch (err) {
    console.error("Contact form: send failed", err);
    return { ok: false, error: `Sorry, something went wrong. Please email us at ${TO}.` };
  }
}
