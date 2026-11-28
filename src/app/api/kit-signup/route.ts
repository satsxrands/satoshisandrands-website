import { NextResponse } from "next/server";
import { rateLimit, getClientIp } from "@/lib/rateLimit";
import { validateSignup, stripDashes } from "@/lib/signup";
import { KIT, preorderUrl } from "@/lib/kit";

// Sign-ups for the SARS-ready crypto kit. The list lives in a Resend audience
// (no database on this site). The email address is never logged.
const RESEND = "https://api.resend.com";
const FROM = "Satoshis & Rands <kit@go.tunelo.co.za>";

function confirmationEmail() {
  const pay = preorderUrl();
  const lines = [
    "Thanks for signing up.",
    `We'll email you when the ${KIT.name} is ready, by ${KIT.deliveryDate}, and send a few short SA crypto tax reminders before the July 2027 filing season.`,
    pay ? `Want it at the R${KIT.preorderPrice} pre-order price instead of R${KIT.launchPrice}? Pre-order here: ${pay}` : "",
    "Didn't sign up? Reply with the word remove and we'll take you off the list.",
    `Satoshis & Rands. Sold by ${KIT.seller}, ${KIT.sellerCity}. Education only, not tax advice.`,
  ].filter(Boolean).map(stripDashes);
  const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const html = lines
    .map((l) => esc(l).replace(/(https:\/\/[^\s]+)/g, '<a href="$1">$1</a>'))
    .map((l) => `<p style="font-family:Arial,sans-serif;font-size:15px;line-height:1.6;color:#141414">${l}</p>`)
    .join("");
  return { subject: stripDashes(`You're on the ${KIT.name} list`), text: lines.join("\n\n"), html };
}

async function resend(path: string, key: string, body: unknown) {
  return fetch(`${RESEND}${path}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(8000),
  });
}

export async function POST(request: Request) {
  const { allowed, resetAt } = rateLimit(`kit-signup:${getClientIp(request)}`, 6, 10 * 60_000);
  if (!allowed) {
    return NextResponse.json(
      { error: "Too many attempts. Try again in a few minutes." },
      { status: 429, headers: { "Retry-After": String(Math.ceil((resetAt - Date.now()) / 1000)) } },
    );
  }
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Send the form again." }, { status: 400 });
  }
  const parsed = validateSignup(body);
  if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 400 });
  if (parsed.bot) return NextResponse.json({ ok: true }); // look like success, store nothing

  const key = process.env.RESEND_API_KEY;
  const audience = process.env.KIT_AUDIENCE_ID;
  if (!key || !audience) {
    console.error("kit-signup: RESEND_API_KEY or KIT_AUDIENCE_ID is not set");
    return NextResponse.json({ error: "Sign-up is unavailable right now. Try again later." }, { status: 503 });
  }

  try {
    const added = await resend(`/audiences/${encodeURIComponent(audience)}/contacts`, key, {
      email: parsed.email,
      unsubscribed: false,
    });
    if (!added.ok && added.status !== 409) {
      console.error(`kit-signup: Resend contacts returned ${added.status}`);
      return NextResponse.json({ error: "Sign-up is unavailable right now. Try again later." }, { status: 502 });
    }
    const mail = confirmationEmail();
    const sent = await resend("/emails", key, {
      from: FROM,
      to: [parsed.email],
      reply_to: KIT.contactEmail,
      subject: mail.subject,
      text: mail.text,
      html: mail.html,
      tags: [{ name: "source", value: parsed.source }],
    });
    if (!sent.ok) console.error(`kit-signup: Resend emails returned ${sent.status}`); // still signed up
  } catch {
    console.error("kit-signup: Resend request failed");
    return NextResponse.json({ error: "Sign-up is unavailable right now. Try again later." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
