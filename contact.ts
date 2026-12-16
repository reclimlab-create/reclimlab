export const CONTACT_EMAIL = "info@reclimlab.com";

export const INTERESTS = ["framework", "workshops", "research", "consulting", "network"] as const;
export type Interest = (typeof INTERESTS)[number];

export type ContactInput = {
  name: string;
  email: string;
  org: string;
  interest: Interest | "";
  message: string;
};
export type ContactErrors = Partial<Record<"name" | "email" | "interest" | "message", true>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContact(d: ContactInput): ContactErrors {
  const e: ContactErrors = {};
  if (!d.name.trim() || d.name.length > 120) e.name = true;
  if (!EMAIL_RE.test(d.email.trim()) || d.email.length > 200) e.email = true;
  if (!d.interest || !INTERESTS.includes(d.interest)) e.interest = true;
  if (d.message.trim().length < 10 || d.message.length > 4000) e.message = true;
  return e;
}

export function buildMailto(d: ContactInput & { interestLabel: string }) {
  const subject = `RECLIMLAB — ${d.interestLabel} — ${d.name.trim()}`;
  const lines = [`Name: ${d.name.trim()}`, `Email: ${d.email.trim()}`];
  if (d.org.trim()) lines.push(`Organization: ${d.org.trim()}`);
  lines.push(`Area of interest: ${d.interestLabel}`, "", d.message.trim());
  const body = lines.join("\n");
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
