import { parseRSS, selectHeadlines, type NewsData, type NewsFeed } from "./news-feed";
export type { NewsItem, NewsData } from "./news-feed";

const FEEDS: NewsFeed[] = [
  { url: "https://techcentral.co.za/feed/", website: "https://techcentral.co.za/category/sections/cryptocurrencies/", source: "TechCentral", category: "Market", local: true, cryptoOnly: true },
  { url: "https://www.itweb.co.za/rss", website: "https://www.itweb.co.za/categories/wbrpO7gz4DWvDLZn", source: "ITWeb", category: "Market", local: true, cryptoOnly: true },
  { url: "https://dailyinvestor.com/feed/", website: "https://dailyinvestor.com/", source: "Daily Investor", category: "Market", local: true, cryptoOnly: true },
  { url: "https://mybroadband.co.za/news/cryptocurrency/feed", source: "MyBroadband", category: "Market", local: true },
  { url: "https://www.moneyweb.co.za/category/moneyweb-crypto/feed/", source: "Moneyweb", category: "Market", local: true },
  { url: "https://cointelegraph.com/rss/tag/south-africa", source: "CoinTelegraph", category: "SA" },
  { url: "https://coindesk.com/arc/outboundfeeds/rss/", source: "CoinDesk", category: "Market" },
  { url: "https://cointelegraph.com/rss/tag/regulation", source: "CoinTelegraph", category: "Regulation" },
  { url: "https://cointelegraph.com/rss/tag/bitcoin", source: "CoinTelegraph", category: "BTC" },
];

export async function getNews(): Promise<NewsData> {
  const results = await Promise.allSettled(FEEDS.map(async feed => {
    const res = await fetch(feed.url, { headers: { "User-Agent": "SatoshisAndRands/1.0" }, next: { revalidate: 900 }, signal: AbortSignal.timeout(8000) });
    if (!res.ok) throw new Error(`Feed returned HTTP ${res.status}`);
    return parseRSS(await res.text(), feed);
  }));
  results.forEach((result, index) => {
    if (result.status === "rejected") console.warn(`News feed ${FEEDS[index].source} unavailable: ${result.reason instanceof Error ? result.reason.message : "fetch failed"}`);
  });
  const items = selectHeadlines(results.flatMap(result => result.status === "fulfilled" ? result.value : []));
  if (!items.length) throw new Error("No recent news available");
  const localSources: NewsData["localSources"] = FEEDS.flatMap((feed, index) => {
    if (!feed.local) return [];
    const result = results[index];
    const count = items.filter(item => item.source === feed.source && item.category === "SA").length;
    return [{ name: feed.source, url: feed.website ?? feed.url.replace(/\/feed\/?$/, ""), status: result.status === "rejected" ? "unavailable" : count ? "available" : "empty", count }];
  });
  return { items, updatedAt: new Date().toISOString(), partial: results.some(result => result.status === "rejected"), localSources };
}
