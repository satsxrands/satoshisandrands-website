import { KIT } from "./kit.ts";
import { stripDashes } from "./signup.ts";
import { escapeHtml } from "./resend.ts";

// The double opt-in confirmation email (Trimm, 2026-11-28): white body, an
// orange #F5A623 header bar carrying the Satoshis & Rands logo, plain text
// below. Tables and inline styles only. Every piece of information is also
// in text, because many clients block images.

export const EMAIL_LOGO_PATH = "/email/satslogo-144.png";

const C = { white: "#FFFFFF", gold: "#F5A623", ink: "#141414", muted: "#666666", rule: "#E5E5E5" };
const SANS = "Arial,Helvetica,sans-serif";

/** HTML-escape, then turn any non-ASCII character into an entity so no client can misread it. */
function ent(s: string) {
  return escapeHtml(s)
    .replace(/'/g, "&#39;")
    .replace(/[^\x00-\x7f]/g, (c) => `&#${c.codePointAt(0)};`);
}

export function confirmationEmail(link: string, siteUrl: string) {
  const intro = `Thanks for signing up for the ${KIT.name}. Press the button to confirm this is your email address.`;
  const after = `Once you confirm, we'll email you when the kit is ready, by ${KIT.deliveryDate}, plus a few short SA crypto tax reminders before the July 2027 filing season. Every list email has an unsubscribe link.`;
  const ignore = "Didn't ask for this? Ignore this email. You won't be added to anything.";
  const footer = `Satoshis & Rands. Sold by ${KIT.seller}, ${KIT.sellerCity}. Education only, not tax advice.`;
  const subject = stripDashes(`Confirm your email for the ${KIT.name}`);

  const text = ["Satoshis & Rands", intro, `Confirm here: ${link}`, after, ignore, footer].map(stripDashes).join("\n\n");

  const p = (s: string, color = C.ink, size = 15) =>
    `<p style="margin:0 0 16px;font-family:${SANS};font-size:${size}px;line-height:1.6;color:${color}">${ent(stripDashes(s))}</p>`;
  const logo = `${siteUrl}${EMAIL_LOGO_PATH}`;
  const href = escapeHtml(link);

  const html = `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${ent(subject)}</title></head>
<body style="margin:0;padding:0;background:${C.white}">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${C.white}"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px;background:${C.white}">
<tr><td style="background:${C.gold};padding:14px 20px">
<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
<td style="padding-right:12px;vertical-align:middle"><img src="${logo}" width="48" height="49" alt="Satoshis &amp; Rands" style="display:block;border:0;width:48px;height:auto;max-width:100%"></td>
<td style="vertical-align:middle;font-family:${SANS};font-size:20px;letter-spacing:1px;color:${C.ink};font-weight:bold">SATOSHIS &amp; RANDS</td>
</tr></table></td></tr>
<tr><td style="padding:28px 20px 8px">
${p(intro)}
<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:8px 0 20px"><tr><td style="background:${C.gold};border-radius:6px">
<a href="${href}" style="display:inline-block;padding:13px 24px;font-family:${SANS};font-size:15px;font-weight:bold;color:${C.ink};text-decoration:none">Confirm my email</a>
</td></tr></table>
<p style="margin:0 0 20px;font-family:${SANS};font-size:12px;line-height:1.6;color:${C.muted}">Button not working? Paste this into your browser:<br><a href="${href}" style="color:${C.ink};word-break:break-all">${href}</a></p>
${p(after)}
${p(ignore, C.muted, 13)}
</td></tr>
<tr><td style="padding:16px 20px 8px;border-top:1px solid ${C.rule}">
<p style="margin:0;font-family:${SANS};font-size:12px;line-height:1.6;color:${C.muted}">${ent(stripDashes(footer))}</p>
</td></tr>
</table></td></tr></table></body></html>`;

  return { subject, text, html };
}
