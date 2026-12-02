"use client";
import { PageIntro } from "@/components/brand/PageIntro";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { ShareButton } from "@/components/ShareButton";

import type { NewsData } from "@/lib/news-feed";
import { InfoIcon } from "@/components/icons/LineIcons";
import { FestiveLights } from "@/components/FestiveStrip";

const SENTIMENT_CONFIG = {
  unavailable: {label:"Not scored",color:"var(--muted)",bg:"transparent",dot:"·"},
  bullish:  { label: "Bullish",  color: "var(--green)", bg: "rgba(6,214,160,0.12)",  dot: "▲" },
  bearish:  { label: "Bearish",  color: "var(--red)",   bg: "rgba(239,35,60,0.12)",  dot: "▼" },
  neutral:  { label: "Neutral",  color: "var(--muted)", bg: "rgba(136,136,136,0.1)", dot: "●" },
};

const CATEGORY_COLORS: Record<string, string> = {
  SA: "var(--gold)",
  BTC: "#F7931A",
  Regulation: "var(--red)",
  Market: "var(--green)",
};

const ALL_CATEGORIES = ["All", "SA", "BTC", "Regulation", "Market"] as const;

function timeAgo(dateStr: string): string {
  return new Date(dateStr).toISOString().slice(0,10);
}
export default function NewsClient({initialData}:{initialData:NewsData|null}) {
  const [data, setData] = useState<NewsData | null>(initialData);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(!initialData);
  const [activeCategory, setActiveCategory] = useState<string>("SA");

  const fetchNews = useCallback(async () => {
    try {
      const res = await fetch("/api/news");
      if (!res.ok) throw new Error("fetch failed");
      const json = await res.json();
      setData(json);
      setError(false);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if(!initialData)fetchNews();
    const interval = setInterval(fetchNews, 900_000); // refresh every 15 min
    return () => clearInterval(interval);
  }, [fetchNews,initialData]);

  const filtered = data?.items.filter(
    (item) => activeCategory === "All" || item.category === activeCategory
  ) ?? [];

  return (
    <div style={{ background: "var(--bg)", minHeight: "100vh", color: "var(--white)" }}>
      {/* Nav */}
      <nav style={{ position: "sticky", top: 0, zIndex: 100, height: "var(--topnav-h)", background: "rgba(13,13,13,0.97)", backdropFilter: "blur(12px)", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", padding: "0 40px", justifyContent: "space-between" }}>
        <FestiveLights />
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
          <Image src="/satslogo.png" alt="SatoshisAndRands" width={32} height={32} style={{ borderRadius: "50%" }} priority />
          <span className="home-brand-text" style={{ fontFamily: "var(--font-bebas), sans-serif", fontSize: 20, color: "var(--gold)", letterSpacing: "0.1em" }}>
            SATOSHIS & RANDS
          </span>
        </Link>
        <div className="nav-links" style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <Link href="/tax-tools" style={{ fontFamily: "var(--font-nunito), sans-serif", fontSize: 13, fontWeight: 800, color: "var(--muted)", textDecoration: "none", padding: "6px 16px" }}>Tax Tools</Link>
          <span style={{ color: "var(--border)" }}>|</span>
          <Link href="/market" style={{ fontFamily: "var(--font-nunito), sans-serif", fontSize: 13, fontWeight: 800, color: "var(--muted)", textDecoration: "none", padding: "6px 16px" }}>Market</Link>
          <span style={{ color: "var(--border)" }}>|</span>
          <Link href="/blog" style={{ fontFamily: "var(--font-nunito), sans-serif", fontSize: 13, fontWeight: 800, color: "var(--muted)", textDecoration: "none", padding: "6px 16px" }}>Guides</Link>
          <span style={{ color: "var(--border)" }}>|</span>
          <span style={{ fontFamily: "var(--font-nunito), sans-serif", fontSize: 13, fontWeight: 800, color: "var(--gold)", padding: "6px 16px" }}>News</span>
        </div>
      </nav>

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "48px 40px 80px" }} className="market-content">
        {/* Header */}
        <PageIntro eyebrow="News / South Africa & beyond">
          <p style={{ fontFamily: "var(--font-nunito), sans-serif", fontSize: 11, fontWeight: 900, color: "var(--gold)", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 8 }}>
            Source headlines
          </p>
          <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", flexWrap: "wrap", gap: 12, marginBottom: 12 }}>
            <h1 style={{ fontFamily: "var(--font-bebas), sans-serif", fontSize: 38, letterSpacing: "0.04em", color: "var(--white)" }}>
              SA CRYPTO NEWS
            </h1>
            {data?.updatedAt && (
              <span style={{ fontFamily: "var(--font-space-mono), monospace", fontSize: 11, color: "var(--muted)" }}>
                Updated {new Date(data.updatedAt).toISOString().replace("T"," ").slice(0,16)+" UTC"}
              </span>
            )}
          </div>
          <p style={{ fontFamily: "var(--font-nunito), sans-serif", fontSize: 14, fontWeight: 600, color: "var(--muted)" }}>
            South African crypto coverage from local publishers, alongside international headlines from the last 30 days. Refresh checks every 15 minutes; availability depends on publishers.
          </p>
        </PageIntro>

        {data?.localSources && (
          <div style={{ marginBottom: 24, fontSize: 12, color: "var(--muted)", lineHeight: 1.8 }}>
            <p style={{ marginBottom: 4, fontWeight: 800 }}>Local sources</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px 20px" }}>
              {data.localSources.map(source => (
                <span key={source.name}>
                  <a href={source.url} target="_blank" rel="noopener noreferrer" style={{ color: "var(--gold)" }}>{source.name}</a>
                  {" · "}{source.status === "unavailable" ? "feed temporarily unavailable" : source.count ? `${source.count} SA headlines` : "no recent SA headlines"}
                </span>
              ))}
            </div>
            {data.partial && <p>Some publisher feeds are temporarily unavailable. Headlines from available feeds are shown below.</p>}
          </div>
        )}

        {/* Category filter */}
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 28 }}>
          {ALL_CATEGORIES.map((cat) => {
            const color = cat === "All" ? "var(--gold)" : (CATEGORY_COLORS[cat] ?? "var(--gold)");
            const isActive = activeCategory === cat;
            const count = cat === "All" ? (data?.items.length ?? 0) : (data?.items.filter((i) => i.category === cat).length ?? 0);
            return (
              <button
                key={cat}
                aria-pressed={isActive}
                onClick={() => setActiveCategory(cat)}
                style={{
                  fontFamily: "var(--font-nunito), sans-serif",
                  fontSize: 11,
                  fontWeight: 900,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  padding: "5px 14px",
                  borderRadius: 20,
                  border: `1px solid ${isActive ? color : "var(--border)"}`,
                  background: isActive ? "rgba(245,166,35,0.1)" : "transparent",
                  color: isActive ? color : "var(--muted)",
                  cursor: "pointer",
                  transition: "all 150ms ease",
                }}
              >
                {cat === "SA" ? "South Africa" : cat}
                {data && <span style={{ marginLeft: 6, opacity: 0.6 }}>{count}</span>}
              </button>
            );
          })}
        </div>

        {/* States */}
        {loading && (
          <div style={{ textAlign: "center", padding: "80px 0" }}>
            <p style={{ fontFamily: "var(--font-space-mono), monospace", fontSize: 13, color: "var(--muted)" }}>Loading news…</p>
          </div>
        )}

        {error && (
          <div style={{ textAlign: "center", padding: "80px 0" }}>
            <p style={{ fontFamily: "var(--font-space-mono), monospace", fontSize: 13, color: "var(--red)" }}>Latest refresh unavailable. Any headlines below are the last available snapshot.</p>
          </div>
        )}

        {/* News tile grid — responsive 3/2/1 columns, fills the page horizontally to cut scroll length */}
        {!loading && data && (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 320px), 1fr))",
              gap: 16,
            }}
          >
            {filtered.map((item) => {
              const color = CATEGORY_COLORS[item.category] ?? "var(--gold)";
              return (
                <article className="brand-card"
                  key={item.url}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    background: "var(--card)",
                    border: "1px solid var(--border)",
                    borderTop: `3px solid ${color}`,
                    borderRadius: 12,
                    padding: "18px 18px 16px",
                    minHeight: 240,
                  }}
                >
                  {/* Tags row */}
                  <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 10, flexWrap: "wrap" }}>
                    <span style={{ fontFamily: "var(--font-nunito), sans-serif", fontSize: 10, fontWeight: 900, letterSpacing: "0.1em", textTransform: "uppercase", color, background: "rgba(245,166,35,0.1)", border: "1px solid var(--border)", padding: "3px 9px", borderRadius: 20 }}>
                      {item.category}
                    </span>
                    {item.sentiment && (() => {
                      const s = SENTIMENT_CONFIG[item.sentiment];
                      return (
                        <span style={{ fontFamily: "var(--font-nunito), sans-serif", fontSize: 10, fontWeight: 900, letterSpacing: "0.08em", textTransform: "uppercase", color: s.color, background: s.bg, padding: "3px 9px", borderRadius: 20, display: "inline-flex", alignItems: "center", gap: 4 }}>
                          <span style={{ fontSize: 8 }}>{s.dot}</span> {s.label}
                        </span>
                      );
                    })()}
                  </div>

                  {/* Title + excerpt — flex: 1 pushes the footer down so all tiles align */}
                  <div style={{ flex: 1 }}>
                    <h2 style={{ fontFamily: "var(--font-bebas), sans-serif", fontSize: 20, letterSpacing: "0.03em", color: "var(--white)", lineHeight: 1.12, marginBottom: 8, display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                      {item.title}
                    </h2>
                    {item.excerpt && (
                      <p style={{ fontFamily: "var(--font-nunito), sans-serif", fontSize: 12, fontWeight: 600, color: "var(--muted)", lineHeight: 1.5, marginBottom: 12, display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                        {item.excerpt}
                      </p>
                    )}
                  </div>

                  {/* Footer pinned to bottom of tile */}
                  <div style={{ borderTop: "1px solid var(--border)", paddingTop: 10, marginTop: 4 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10, fontFamily: "var(--font-space-mono), monospace", fontSize: 11, color: "var(--muted)" }}>
                      <span>{item.source}</span>
                      <span style={{ marginLeft: "auto" }}>{timeAgo(item.pubDate)}</span>
                    </div>
                    <div style={{ display: "flex", gap: 12, alignItems: "center", justifyContent: "space-between" }}>
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ fontFamily: "var(--font-nunito), sans-serif", fontSize: 12, fontWeight: 900, color, letterSpacing: "0.04em", textDecoration: "none" }}
                      >
                        Read article →
                      </a>
                      <ShareButton title={item.title} url={item.url} />
                    </div>
                  </div>
                </article>
              );
            })}

            {filtered.length === 0 && (
              <p style={{ gridColumn: "1 / -1", fontFamily: "var(--font-space-mono), monospace", fontSize: 13, color: "var(--muted)", textAlign: "center", padding: "40px 0" }}>
                {activeCategory === "SA" ? "No recent South African headlines are available from the connected feeds. Check the local source links above, or browse All news." : "No news in this category right now."}
              </p>
            )}
          </div>
        )}

        {/* Disclaimer */}
        <div style={{ marginTop: 32, padding: "16px 20px", background: "rgba(245,166,35,0.05)", border: "1px solid rgba(245,166,35,0.15)", borderRadius: 10 }}>
          <p style={{ fontFamily: "var(--font-nunito), sans-serif", fontSize: 12, fontWeight: 700, color: "var(--muted)", lineHeight: 1.6, display: "flex", gap: 10, alignItems: "flex-start" }}>
            <span style={{ marginTop: 1 }}><InfoIcon size={16} color="var(--gold)" /></span>
            <span>News sourced from external publications. Not financial advice. Prices and developments can change rapidly.</span>
          </p>
        </div>
      </div>

      <footer className="site-footer" style={{ borderTop: "1px solid var(--border)", padding: "28px 40px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
        <span style={{ fontFamily: "var(--font-bebas), sans-serif", fontSize: 18, color: "var(--gold)", letterSpacing: "0.1em" }}>SATOSHIS & RANDS</span>
        <span style={{ fontFamily: "var(--font-nunito), sans-serif", fontSize: 12, fontWeight: 600, color: "var(--muted)" }}>
          News for reference only. Not financial advice. © 2026 SatoshisAndRands
        </span>
      </footer>
    </div>
  );
}
