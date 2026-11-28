import { KIT } from "./kit.ts";
import { stripDashes } from "./signup.ts";
import { escapeHtml } from "./resend.ts";

// The double opt-in confirmation email, in the Satoshis & Rands brand:
// dark #0D0D0D ground (the logo is only ever shown on dark), gold #F5A623
// accents, off-white #F5F0E8 text. Tables and inline styles only. Every piece
// of information is in text too, because many clients block images.

export const EMAIL_LOGO_PATH = "/email/satslogo-144.png";

const C = { ground: "#0D0D0D", card: "#161616", gold: "#F5A623", text: "#F5F0E8", body: "#C8C0B0", muted: "#888888", rule: "#2A2A2A" };
const SANS = "'Nunito',Arial,Helvetica,sans-serif";
const DISPLAY = "'Bebas Neue','Arial Narrow',Arial,sans-serif";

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

  const text = [
    "SATOSHIS & RANDS",
    "Confirm your email",
    intro,
    `Confirm here: ${link}`,
    after,
    ignore,
    footer,
  ].map(stripDashes).join("\n\n");

  const p = (s: string, color = C.body, size = 15) =>
    `<p style="margin:0 0 16px;font-family:${SANS};font-size:${size}px;line-height:1.6;color:${color}">${ent(stripDashes(s))}</p>`;
  const logo = `${siteUrl}${EMAIL_LOGO_PATH}`;
  const href = escapeHtml(link);

  const html = `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="dark"><title>${ent(subject)}</title></head>
<body style="margin:0;padding:0;background:${C.ground}">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${C.ground}"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px;background:${C.ground}">
<tr><td style="padding:8px 8px 20px;border-bottom:3px solid ${C.gold}">
<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
<td style="padding-right:14px;vertical-align:middle"><img src="${logo}" width="56" height="57" alt="Satoshis &amp; Rands" style="display:block;border:0;width:56px;height:auto;max-width:100%"></td>
<td style="vertical-align:middle;font-family:${DISPLAY};font-size:26px;letter-spacing:2px;color:${C.gold};font-weight:bold">SATOSHIS &amp; RANDS</td>
</tr></table></td></tr>
<tr><td style="padding:28px 8px 8px">
<h1 style="margin:0 0 16px;font-family:${DISPLAY};font-size:34px;line-height:1.15;letter-spacing:1px;color:${C.text};font-weight:bold">CONFIRM YOUR EMAIL</h1>
${p(intro, C.text, 16)}
<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:8px 0 24px"><tr><td style="background:${C.gold};border-radius:8px">
<a href="${href}" style="display:inline-block;padding:15px 28px;font-family:${SANS};font-size:16px;font-weight:bold;color:#111111;text-decoration:none">Confirm my email</a>
</td></tr></table>
<p style="margin:0 0 24px;font-family:${SANS};font-size:12px;line-height:1.6;color:${C.muted}">Button not working? Paste this into your browser:<br><a href="${href}" style="color:${C.gold};word-break:break-all">${href}</a></p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${C.card};border-left:3px solid ${C.gold};margin:0 0 24px"><tr><td style="padding:16px 18px">
${p(after, C.body, 14).replace("margin:0 0 16px", "margin:0")}
</td></tr></table>
${p(ignore, C.muted, 13)}
</td></tr>
<tr><td style="padding:16px 8px 8px;border-top:1px solid ${C.rule}">
<p style="margin:0;font-family:${SANS};font-size:12px;line-height:1.6;color:${C.muted}">${ent(stripDashes(footer))}</p>
</td></tr>
</table></td></tr></table></body></html>`;

  return { subject, text, html };
}
