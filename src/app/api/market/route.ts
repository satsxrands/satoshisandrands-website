import { NextResponse } from "next/server";
import { rateLimit, getClientIp } from "@/lib/rateLimit";

import {getMarket} from "@/lib/market";
export async function GET(request: Request) {
  const ip = getClientIp(request);
  const { allowed, resetAt } = rateLimit(ip, 10, 60_000); // 10 req/min per IP
  if (!allowed) {
    return NextResponse.json(
      { error: "Too many requests" },
      { status: 429, headers: { "Retry-After": String(Math.ceil((resetAt - Date.now()) / 1000)) } }
    );
  }

  try {return NextResponse.json(await getMarket());}
 catch {return NextResponse.json({error:"Market provider temporarily unavailable"},{status:503});}
}
