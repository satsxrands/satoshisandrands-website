import { articles, type Article } from "@/content/blog/articles";

// The tool pages are dead ends.
//
// Measured 2026-08-20, in-body links with the site-wide footer excluded:
//
//   /tax-tools/cgt                    145 words,  6 in-body links, 0 to the blog
//   /tax-tools                        155 words,  6 in-body links, 0 to the blog
//   /blog/declare-crypto-on-itr12     631 words,  8 in-body links, 3 to siblings
//
// The link flow runs one way. Every article points INTO the tools; no tool
// points back at the writing that explains what it calculates. So the pages
// carrying the site's own subject are its thinnest, and the 631-word article
// that actually works a CGT example through the 2026/27 brackets is unreachable
// from the CGT calculator.
//
// The comparison that matters: RepoLens's best-performing page carries 50
// in-body links to sibling pages and 1,561 words, and it is the only property
// in the portfolio earning meaningful search traffic.
//
// The topic map is a judgement, written down. The ARTICLES are derived from the
// registry, so publishing into a mapped category surfaces it automatically.

export interface ToolArticleLink {
  href: string;
  title: string;
  excerpt: string;
  readTime: number;
}

/** Tool page path -> article categories, most relevant first. */
export const TOOL_ARTICLE_TOPICS: Record<string, string[]> = {
  "/tax-tools/cgt": ["CGT", "Filing"],
  "/tax-tools/classifier": ["Tax Basics", "CGT"],
  "/tax-tools/carf": ["CARF", "Filing"],
  "/tax-tools": ["Tax Basics", "CGT", "CARF"],
};

export function articleLinksFor(toolPath: string, limit = 4): ToolArticleLink[] {
  const categories = TOOL_ARTICLE_TOPICS[toolPath] ?? [];
  const out: ToolArticleLink[] = [];
  const seen = new Set<string>();

  for (const category of categories) {
    // Newest first inside a category: a tax explainer ages, and the 2026/27
    // brackets should outrank the 2025/26 ones if both ever exist.
    const inCategory = articles
      .filter((a: Article) => a.category === category && !seen.has(a.slug))
      .sort((a, b) => b.date.localeCompare(a.date));

    for (const a of inCategory) {
      seen.add(a.slug);
      out.push({
        href: `/blog/${a.slug}`,
        title: a.title,
        excerpt: a.excerpt,
        readTime: a.readTime,
      });
      if (out.length >= limit) return out;
    }
  }
  return out;
}
