import type { MetadataRoute } from "next";
import { articles } from "@/content/blog/articles";
import { modules } from "@/content/learn/modules";
import { pageDate } from "@/lib/seo/page-dates";

// lastModified has to mean something.
//
// Every static route here previously carried `new Date()`, which stamps them
// all with the build time: ten URLs claiming they changed at the same
// millisecond, and then claiming it again on the next deploy whether or not a
// word had changed. A crawler that checks a few of those and finds nothing new
// learns to discount the field for the whole site — which costs exactly the
// pages where a real change date would have helped.
//
// So: derive it where a real date exists, and omit it where none does. An
// absent lastmod is ignored; a wrong one is worse than ignored.

const base = "https://satoshisandrands.com";

/**
 * Newest of a set of dates, or undefined if the set is empty. Accepts both
 * shapes the content files use: `articles[].date` is an ISO string,
 * `modules[].publishedAt` is a Date.
 */
function newest(dates: Array<string | Date>): Date | undefined {
  let latest: number | undefined;
  for (const d of dates) {
    const t = new Date(d).getTime();
    if (!Number.isNaN(t) && (latest === undefined || t > latest)) latest = t;
  }
  return latest === undefined ? undefined : new Date(latest);
}

export default function sitemap(): MetadataRoute.Sitemap {
  const newestArticle = newest(articles.map((a) => a.updatedAt ?? a.date));
  const newestModule = newest(modules.map((m) => m.updatedAt ?? m.publishedAt));

  // Live snapshots change independently of builds; do not stamp them with build time.
  const liveRoutes: MetadataRoute.Sitemap = [
    { url: `${base}/market`, changeFrequency: "hourly", priority: 0.7 },
    { url: `${base}/news`, changeFrequency: "hourly", priority: 0.6 },
  ];

  // Index pages change when their content changes, so they inherit the newest
  // item they list.
  const indexRoutes: MetadataRoute.Sitemap = [
    { url: `${base}/blog`, lastModified: newestArticle, changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/learn`, lastModified: newestModule, changeFrequency: "weekly", priority: 0.8 },
  ];

  // Hand-written pages carry the date of the last commit that changed them
  // (src/lib/seo/page-dates.ts).
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: base, lastModified: pageDate("/"), changeFrequency: "weekly", priority: 1 },
    { url: `${base}/tax-tools`, lastModified: pageDate("/tax-tools"), changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/crypto-tax-kit`, lastModified: pageDate("/crypto-tax-kit"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/tax-tools/cgt`, lastModified: pageDate("/tax-tools/cgt"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/tax-tools/classifier`, lastModified: pageDate("/tax-tools/classifier"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/tax-tools/carf`, lastModified: pageDate("/tax-tools/carf"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/learn/glossary`, lastModified: pageDate("/learn/glossary"), changeFrequency: "weekly", priority: 0.8 },
  ];

  const blogRoutes: MetadataRoute.Sitemap = articles.map((article) => ({
    url: `${base}/blog/${article.slug}`,
    lastModified: new Date(article.updatedAt ?? article.date),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const learnRoutes: MetadataRoute.Sitemap = modules.map((module) => ({
    url: `${base}/learn/${module.slug}`,
    lastModified: new Date(module.updatedAt ?? module.publishedAt),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const informationRoutes: MetadataRoute.Sitemap = ["about","contact","privacy","terms","methodology","series/coffee-x-crypto"].map(path=>({url:`${base}/${path}`,lastModified:pageDate(`/${path}`)}));
  return [...informationRoutes,...staticRoutes, ...indexRoutes, ...liveRoutes, ...blogRoutes, ...learnRoutes];
}
