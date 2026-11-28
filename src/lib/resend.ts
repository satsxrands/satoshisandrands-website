// Minimal Resend REST helper shared by the kit sign-up and confirm routes.
const RESEND = "https://api.resend.com";
export const KIT_FROM = "Satoshis & Rands <kit@go.tunelo.co.za>";
// Fixed, never taken from the request's Host header, so a forged Host cannot
// make our confirmation email link somewhere else. Overridable for local tests.
export const SITE_URL = process.env.KIT_SITE_URL || "https://satoshisandrands.com";

export async function resendPost(path: string, key: string, body: unknown) {
  return fetch(`${RESEND}${path}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(8000),
  });
}

export function escapeHtml(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

/** Paragraphs to simple, safe email HTML; https URLs become links. */
export function emailHtml(lines: string[]) {
  return lines
    .map((l) => escapeHtml(l).replace(/(https:\/\/[^\s<]+)/g, '<a href="$1">$1</a>'))
    .map((l) => `<p style="font-family:Arial,sans-serif;font-size:15px;line-height:1.6;color:#141414">${l}</p>`)
    .join("");
}
