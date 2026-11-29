export interface NewsItem {
  title: string;
  excerpt: string;
  url: string;
  source: string;
  pubDate: string;
  category: "SA" | "BTC" | "Regulation" | "Market";
  sentiment: "bullish" | "bearish" | "neutral" | "unavailable";
  sentimentScore: number;
}
export interface NewsFeed {
  url: string;
  source: string;
  category: NewsItem["category"];
  local?: boolean;
  cryptoOnly?: boolean;
  website?: string;
}
export interface NewsData {
  items: NewsItem[];
  updatedAt: string;
  partial: boolean;
  localSources: { name: string; url: string; status: "available" | "empty" | "unavailable"; count: number }[];
}

type Headline = Omit<NewsItem, "sentiment" | "sentimentScore">;
function decode(text: string): string {
  return text.replace(/&#(x[\da-f]+|\d+);/gi, (_, value: string) => {
    const code = value[0].toLowerCase() === "x" ? parseInt(value.slice(1), 16) : Number(value);
    return code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : "";
  }).replace(/&(amp|lt|gt|quot|apos|nbsp|rsquo|lsquo|rdquo|ldquo|ndash|mdash);/g, (_, key: string) =>
    ({amp:"&",lt:"<",gt:">",quot:'"',apos:"'",nbsp:" ",rsquo:"’",lsquo:"‘",rdquo:"”",ldquo:"“",ndash:"–",mdash:"—"}[key] ?? ""));
}
// House style for text from outside feeds: no dashes as punctuation and no emoji.
const EMOJI = /[\u{1F000}-\u{1FAFF}\u2600-\u27BF\u2B00-\u2BFF\uFE0F\u200D\u20E3]/gu;
export function houseStyle(text: string): string {
  return text
    .replace(EMOJI, "")
    .replace(/(\d%?)\s*[\u2013\u2014]\s*(?=R?\d)/g, "$1 to ")
    .replace(/\s*[\u2013\u2014]\s*/g, ", ")
    .replace(/\s{2,}/g, " ")
    .replace(/\s+([,.;:!?])/g, "$1")
    .replace(/,\s*,/g, ",")
    .trim();
}
function tag(block: string, name: string): string {
  const value = block.match(new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${name}>`, "i"))?.[1] ?? "";
  return value.replace(/^\s*<!\[CDATA\[([\s\S]*?)\]\]>\s*$/, "$1").trim();
}
export function parseRSS(xml: string, feed: NewsFeed): Headline[] {
  if (!/<(?:rss|rdf:RDF)\b/i.test(xml)) throw new Error("Invalid RSS response");
  return [...xml.matchAll(/<item(?:\s[^>]*)?>([\s\S]*?)<\/item>/gi)].flatMap((match) => {
    const block = match[1];
    const title = houseStyle(decode(tag(block, "title")));
    const url = decode(tag(block, "link") || tag(block, "guid"));
    const description = houseStyle(decode(tag(block, "description").replace(/<[^>]*>/g, " ")).replace(/\s+/g, " "));
    if (!title || !url) return [];
    // Test the complete feed description before shortening the displayed excerpt.
    const text = `${title} ${description}`;
    if (feed.cryptoOnly && !/\b(?:crypto(?:currency|currencies|[ -]assets?)?|bitcoin|blockchain|stablecoins?|ethereum|digital[ -]assets?|tokeni[sz](?:ed|ation))\b/i.test(text)) return [];
    const sa = /south afric|\bSA[’'\s]|\b(?:SARS|FSCA|SARB|ZAR|Eskom|Absa|Nedbank|Standard Bank|Capitec|Financial Intelligence Centre|South African Reserve Bank|VALR|AltCoinTrader|EasyEquities|Godongwana|Cape Town|Johannesburg|Africa Bitcoin Corporation|Mirror Trading International)\b/i.test(text)
      || (feed.local && /exchange control|cross-border rules|\bNTC\b/i.test(text));
    const category = sa ? "SA" : feed.category === "SA" ? "Market" : feed.category;
    return [{ title, url, excerpt: description.slice(0, 110) + (description.length > 110 ? "…" : ""), source: feed.source, pubDate: tag(block, "pubDate"), category }];
  });
}
export function selectHeadlines(headlines: Headline[], now = Date.now()): NewsItem[] {
  const seen = new Set<string>();
  const recent = headlines.filter(item => {
    const date = Date.parse(item.pubDate);
    let url: URL;
    try { url = new URL(item.url); } catch { return false; }
    if (!["https:", "http:"].includes(url.protocol) || !Number.isFinite(date) || date > now + 3600000 || date < now - 30 * 86400000) return false;
    url.search = ""; url.hash = "";
    const key = url.toString();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  }).sort((a, b) => Date.parse(b.pubDate) - Date.parse(a.pubDate));
  // Reserve room for up to twelve local stories even during busy global news cycles.
  const sa = recent.filter(item => item.category === "SA").slice(0, 12);
  const remaining = recent.filter(item => !sa.includes(item)).slice(0, 30 - sa.length);
  return [...sa, ...remaining].sort((a, b) => Date.parse(b.pubDate) - Date.parse(a.pubDate))
    .map(item => ({ ...item, sentiment: "unavailable", sentimentScore: 0 }));
}
