import { contact } from "@/content/site";

/** Contact form rules, shared by the browser (instant feedback) and /api/contact (the real check). */

export type ContactInput = { name: string; email: string; message: string };
export type ContactField = keyof ContactInput;
export type ContactErrors = Partial<Record<ContactField, string>>;

/** JSON shape returned by POST /api/contact. */
export type ContactResponse = { ok: boolean; error?: string; errors?: ContactErrors };

export const CONTACT_LIMITS = { name: 100, email: 254, messageMin: 10, messageMax: 5000 } as const;

/** Hidden field real people never fill in. A value means a bot. */
export const HONEYPOT_FIELD = "website";

// Pragmatic check: something@domain.tld, no spaces or address-breaking characters.
const EMAIL_PATTERN = /^[^\s@<>(),;:"]+@[^\s@<>(),;:"]+\.[^\s@<>(),;:".]{2,}$/;

const asText = (value: unknown) => (typeof value === "string" ? value : "");

export function validateContact(
  raw: Record<string, unknown>,
): { ok: true; data: ContactInput } | { ok: false; errors: ContactErrors } {
  const messages = contact.form.errors;
  const name = asText(raw.name).replace(/\s+/g, " ").trim();
  const email = asText(raw.email).trim();
  const message = asText(raw.message).replace(/\r\n?/g, "\n").trim();
  const errors: ContactErrors = {};

  if (!name) errors.name = messages.nameMissing;
  else if (name.length > CONTACT_LIMITS.name) errors.name = messages.nameLong;

  if (!email) errors.email = messages.emailMissing;
  else if (email.length > CONTACT_LIMITS.email || !EMAIL_PATTERN.test(email)) {
    errors.email = messages.emailInvalid;
  }

  if (!message) errors.message = messages.messageMissing;
  else if (message.length < CONTACT_LIMITS.messageMin) errors.message = messages.messageShort;
  else if (message.length > CONTACT_LIMITS.messageMax) errors.message = messages.messageLong;

  return Object.keys(errors).length > 0
    ? { ok: false, errors }
    : { ok: true, data: { name, email, message } };
}
