import { NextResponse } from "next/server";
import { rateLimit, getClientIp } from "@/lib/rateLimit";

import { getNews } from "@/lib/news";

export async function GET(request: Request) {
  const ip = getClientIp(request);
  const { allowed, resetAt } = rateLimit(ip, 4, 60_000); // 4 req/min per IP (data revalidates every 15 min)
  if (!allowed) {
    return NextResponse.json(
      { error: "Too many requests" },
      { status: 429, headers: { "Retry-After": String(Math.ceil((resetAt - Date.now()) / 1000)) } }
    );
  }

  try {return NextResponse.json(await getNews());}
 catch {return NextResponse.json({error:"Recent news is temporarily unavailable",items:[]},{status:503});}
}
