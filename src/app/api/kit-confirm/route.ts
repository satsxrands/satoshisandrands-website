import { NextResponse } from "next/server";
import { rateLimit, getClientIp } from "@/lib/rateLimit";
import { openToken } from "@/lib/confirmToken";
import { resendPost } from "@/lib/resend";

// Step 2 of double opt-in: the inbox owner pressed Confirm. POST only, so a
// mail scanner that follows the emailed link cannot confirm on anyone's behalf.

const UNAVAILABLE = { error: "Confirmation is unavailable right now. Try again later." };

export async function POST(request: Request) {
  const { allowed } = rateLimit(`kit-confirm:${getClientIp(request)}`, 10, 10 * 60_000);
  if (!allowed) return NextResponse.json({ error: "Too many attempts. Try again in a few minutes." }, { status: 429 });

  const key = process.env.RESEND_API_KEY;
  const secret = process.env.KIT_SIGNING_SECRET;
  const audience = process.env.KIT_AUDIENCE_ID;
  if (!key || !secret || !audience) {
    console.error("kit-confirm: RESEND_API_KEY, KIT_SIGNING_SECRET or KIT_AUDIENCE_ID is not set");
    return NextResponse.json(UNAVAILABLE, { status: 503 });
  }
  let token: unknown;
  try {
    token = ((await request.json()) as { token?: unknown })?.token;
  } catch {
    token = undefined;
  }
  const email = openToken(token, Date.now(), secret);
  if (!email) {
    return NextResponse.json({ error: "This link has expired or is incomplete. Sign up again to get a new one." }, { status: 400 });
  }
  try {
    // The inbox owner has just confirmed, so an explicit unsubscribed:false is their own choice.
    const added = await resendPost(`/audiences/${encodeURIComponent(audience)}/contacts`, key, { email, unsubscribed: false });
    if (!added.ok && added.status !== 409) {
      console.error(`kit-confirm: Resend contacts returned ${added.status}`);
      return NextResponse.json(UNAVAILABLE, { status: 502 });
    }
  } catch {
    console.error("kit-confirm: Resend request failed");
    return NextResponse.json(UNAVAILABLE, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
