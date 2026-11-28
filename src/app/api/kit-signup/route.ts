import { NextResponse } from "next/server";
import { rateLimit, getClientIp } from "@/lib/rateLimit";
import { validateSignup, stripDashes } from "@/lib/signup";
import { KIT } from "@/lib/kit";
import { sealToken } from "@/lib/confirmToken";
import { KIT_FROM, SITE_URL, resendPost, emailHtml } from "@/lib/resend";

// Step 1 of double opt-in: send a confirmation link. Nothing is added to the
// list here; /api/kit-confirm does that once the inbox owner presses Confirm.
// The email address is never logged.

const UNAVAILABLE = { error: "Sign-up is unavailable right now. Try again later." };

function confirmationEmail(link: string) {
  const lines = [
    "Please confirm your email address.",
    `Open this link and press Confirm to join the ${KIT.name} list: ${link}`,
    `Once you confirm, we'll email you when the kit is ready, by ${KIT.deliveryDate}, plus a few short SA crypto tax reminders before the July 2027 filing season. Every list email has an unsubscribe link.`,
    "Didn't ask for this? Ignore this email. You won't be added to anything.",
    `Satoshis & Rands. Sold by ${KIT.seller}, ${KIT.sellerCity}. Education only, not tax advice.`,
  ].map(stripDashes);
  return { subject: stripDashes(`Confirm your email for the ${KIT.name}`), text: lines.join("\n\n"), html: emailHtml(lines) };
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
  if (parsed.bot) return NextResponse.json({ ok: true }); // look like success, send nothing

  const key = process.env.RESEND_API_KEY;
  const secret = process.env.KIT_SIGNING_SECRET;
  if (!key || !secret) {
    console.error("kit-signup: RESEND_API_KEY or KIT_SIGNING_SECRET is not set");
    return NextResponse.json(UNAVAILABLE, { status: 503 });
  }

  try {
    const link = `${SITE_URL}/crypto-tax-kit/confirm#t=${sealToken(parsed.email, Date.now(), secret)}`;
    const mail = confirmationEmail(link);
    const sent = await resendPost("/emails", key, {
      from: KIT_FROM,
      to: [parsed.email],
      reply_to: KIT.contactEmail,
      subject: mail.subject,
      text: mail.text,
      html: mail.html,
      tags: [{ name: "source", value: parsed.source }],
    });
    if (!sent.ok) {
      console.error(`kit-signup: Resend emails returned ${sent.status}`);
      return NextResponse.json(UNAVAILABLE, { status: 502 });
    }
  } catch {
    console.error("kit-signup: Resend request failed");
    return NextResponse.json(UNAVAILABLE, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
