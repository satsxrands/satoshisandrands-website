// Validation for the kit sign-up form. Pure, so it is tested without a server.

export const SIGNUP_SOURCES = ["kit-page", "cgt-result"] as const;
export type SignupSource = (typeof SIGNUP_SOURCES)[number];

export type SignupResult =
  | { ok: true; email: string; source: SignupSource; bot: boolean }
  | { ok: false; error: string };

// Deliberately plain: one @, no spaces, a dot in the domain. Resend rejects the rest.
const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,63}$/;

export function validateSignup(body: unknown): SignupResult {
  if (!body || typeof body !== "object") return { ok: false, error: "Send the form again." };
  const { email, consent, source, website } = body as Record<string, unknown>;
  // Honeypot: a hidden field people never see. Bots fill it; we accept silently and store nothing.
  const bot = typeof website === "string" && website.trim() !== "";
  if (typeof email !== "string") return { ok: false, error: "Enter your email address." };
  const clean = email.trim().toLowerCase();
  if (clean.length > 254 || !EMAIL.test(clean)) return { ok: false, error: "Enter a valid email address." };
  if (consent !== true) return { ok: false, error: "Tick the box to agree to receive the emails." };
  const src = SIGNUP_SOURCES.includes(source as SignupSource) ? (source as SignupSource) : "kit-page";
  return { ok: true, email: clean, source: src, bot };
}

/** Customer copy never carries an em or en dash (house rule); strip them at the send point. */
export function stripDashes(text: string): string {
  return text.replace(/\s*[—–]\s*/g, ", ");
}
