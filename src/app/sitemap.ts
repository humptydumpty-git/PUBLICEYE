import type { MetadataRoute } from "next";
import { CATEGORIES, SITE } from "@/lib/data";
import { getAllArticles, getArticlesByCategory } from "@/lib/news";

/**
 * Only indexable, canonical pages. Search results (duplicate, query-based),
 * auth and admin routes are intentionally absent — they are noindex /
 * disallowed in robots.ts.
 */
export const revalidate = 60;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = `https://${SITE.domain}`;
  const now = new Date();
  const all = await getAllArticles();
  const byCategory = await Promise.all(
    CATEGORIES.map(async (c) => [c.slug, await getArticlesByCategory(c.slug)] as const)
  );
  const categoryArticles = new Map(byCategory);

  // Static pages: no lastModified — claiming "today" for every rebuild
  // would mislead crawlers about freshness.
  const staticPages: MetadataRoute.Sitemap = ["", "/about", "/advertise", "/contact", "/privacy", "/terms", "/legal"].map(
    (p) => ({
      url: `${base}${p}`,
      changeFrequency: p === "" ? "daily" : "weekly",
      priority: p === "" ? 1 : 0.6,
    })
  );

  const articles: MetadataRoute.Sitemap = all.map((a) => ({
    url: `${base}/article/${a.slug}`,
    lastModified: new Date(a.date),
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const categories: MetadataRoute.Sitemap = CATEGORIES.map((c) => {
    const latest = categoryArticles.get(c.slug)?.[0];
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
