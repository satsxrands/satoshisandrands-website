"use client";
import { useEffect, useState } from "react";
import { YEAR_RULES } from "@/lib/tax/estimate";
import { FestiveLights } from "@/components/FestiveStrip";

type Coin = { symbol: string; price: number };
type Market = { coins: Coin[]; updatedAt: string };

const price = (n: number) => `R${Math.round(n).toLocaleString("en-ZA").replace(/\s/g, " ")}`;
const sast = (iso: string) =>
  `${new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Africa/Johannesburg" }).format(new Date(iso))} SAST`;

// Prices come from the same /api/market route the Market page uses (CoinMarketCap, ZAR).
export function HomeTicker() {
  const [market, setMarket] = useState<Market | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let live = true;
    fetch("/api/market")
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d: Market) => { if (live) setMarket(d); })
      .catch(() => { if (live) setFailed(true); });
    return () => { live = false; };
  }, []);
  const get = (s: string) => market?.coins.find((c) => c.symbol === s);
  const cell = (s: string) => {
    const c = get(s);
    return <span>{s}/ZAR<b>{c ? price(c.price) : "       "}</b></span>;
  };
  return (
    <div className="hv2-ticker relative" aria-label="Market prices and the annual exclusion">
      <FestiveLights />
      {cell("BTC")}
      {cell("ETH")}
      <span className="hv2-ticker-src">
        {market ? `CoinMarketCap, ${sast(market.updatedAt)}` : failed ? "Prices unavailable right now" : "Loading prices"}
      </span>
      <span className="hv2-ticker-end">Annual exclusion 2026/27<b>{price(YEAR_RULES["2026/27"].exclusion)}</b></span>
    </div>
  );
}
