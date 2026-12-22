import type { MetadataRoute } from "next";
import { getAllArticles, getArticlesByCategory, CATEGORIES, SITE } from "@/lib/data";

/**
 * Only indexable, canonical pages. Search results (duplicate, query-based),
 * auth and admin routes are intentionally absent — they are noindex /
 * disallowed in robots.ts.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = `https://${SITE.domain}`;
  const now = new Date();

  // Static pages: no lastModified — claiming "today" for every rebuild
  // would mislead crawlers about freshness.
  const staticPages: MetadataRoute.Sitemap = ["", "/about", "/advertise", "/contact", "/privacy"].map(
    (p) => ({
      url: `${base}${p}`,
      changeFrequency: p === "" ? "daily" : "weekly",
      priority: p === "" ? 1 : 0.6,
    })
  );

  const articles: MetadataRoute.Sitemap = getAllArticles().map((a) => ({
    url: `${base}/article/${a.slug}`,
    lastModified: new Date(a.date),
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const categories: MetadataRoute.Sitemap = CATEGORIES.map((c) => {
    const latest = getArticlesByCategory(c.slug)[0];
    return {
      url: `${base}/category/${c.slug}`,
      ...(latest ? { lastModified: new Date(latest.date) } : {}),
      changeFrequency: "daily",
      priority: 0.7,
    };
  });

  // Home is rebuilt on every deploy; keep its timestamp honest.
  staticPages[0].lastModified = now;

  return [...staticPages, ...articles, ...categories];
}
