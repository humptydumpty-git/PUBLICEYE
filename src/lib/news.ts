import { cache } from "react";
import { ARTICLES, getAllArticles as staticGetAllArticles } from "./data";
import { getCategory } from "./data";
import type { Article, CategorySlug } from "./types";
import { publicClient } from "./supabase/server";

/**
 * Server-side news data layer.
 *
 * Reads PUBLISHED articles from Supabase (`public.pe_articles`, public
 * read through Row Level Security). When Supabase is not configured, the
 * query fails, or the table is empty, it falls back to the bundled
 * articles in `src/lib/data.ts` so the site never renders empty.
 *
 * All helpers are async; pages using them must be server components.
 */

interface PeArticleRow {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  body: unknown;
  category: string;
  author: string;
  published_at: string;
  read_minutes: number;
  image_seed: string;
  image: string | null;
  image_alt: string | null;
  image_credit: string | null;
  youtube_id: string | null;
  featured: boolean;
  breaking: boolean;
  status: string;
  source: string | null;
  source_url: string | null;
}

const CATEGORY_SLUGS = new Set<string>([
  "ghana",
  "governance",
  "business",
  "sports",
  "entertainment",
  "opinion",
  "world",
  "health",
  "education",
  "technology",
  "crime",
]);

function rowToArticle(row: PeArticleRow): Article | null {
  if (!CATEGORY_SLUGS.has(row.category)) return null;
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt ?? "",
    body: Array.isArray(row.body) ? (row.body as Article["body"]) : [],
    category: row.category as CategorySlug,
    author: row.author || "Public Eye Desk",
    date: row.published_at,
    readMinutes: row.read_minutes ?? 3,
    imageSeed: row.image_seed || row.slug,
    image: row.image ?? undefined,
    imageAlt: row.image_alt ?? undefined,
    imageCredit: row.image_credit ?? undefined,
    youtubeId: row.youtube_id ?? undefined,
    source: row.source ?? undefined,
    sourceUrl: row.source_url ?? undefined,
    featured: !!row.featured,
    breaking: row.breaking || undefined,
    likes: 0,
    comments: [],
  };
}

const fetchPublishedArticles = cache(async (): Promise<Article[]> => {
  const client = publicClient();
  if (!client) return staticGetAllArticles();
  try {
    const { data, error } = await client
      .from("pe_articles")
      .select("*")
      .eq("status", "published")
      .order("published_at", { ascending: false });
    if (error || !data || data.length === 0) return staticGetAllArticles();
    const articles = (data as PeArticleRow[])
      .map(rowToArticle)
      .filter((a): a is Article => a !== null);
    return articles.length > 0 ? articles : staticGetAllArticles();
  } catch {
    return staticGetAllArticles();
  }
});

export async function getAllArticles(): Promise<Article[]> {
  return fetchPublishedArticles();
}

export async function getArticle(slug: string): Promise<Article | undefined> {
  const all = await fetchPublishedArticles();
  return all.find((a) => a.slug === slug);
}

export async function getFeatured(): Promise<Article[]> {
  const all = await fetchPublishedArticles();
  return all.filter((a) => a.featured);
}

export async function getBreaking(): Promise<Article[]> {
  const all = await fetchPublishedArticles();
  return all.filter((a) => a.breaking);
}

export async function getTrending(limit = 5): Promise<Article[]> {
  const all = await fetchPublishedArticles();
  return [...all]
    .sort(
      (a, b) =>
        b.likes + b.comments.length * 10 - (a.likes + a.comments.length * 10)
    )
    .slice(0, limit);
}

export async function getRelated(
  article: Article,
  limit = 3
): Promise<Article[]> {
  const all = await fetchPublishedArticles();
  return all
    .filter((a) => a.slug !== article.slug && a.category === article.category)
    .slice(0, limit);
}

export async function getArticlesByCategory(
  slug: CategorySlug
): Promise<Article[]> {
  const all = await fetchPublishedArticles();
  return all.filter((a) => a.category === slug);
}

export async function searchArticles(query: string): Promise<Article[]> {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const all = await fetchPublishedArticles();
  return all.filter((a) => {
    const hay = [
      a.title,
      a.excerpt,
      a.author,
      getCategory(a.category).name,
      ...a.body.map((b) => ("text" in b ? b.text : "")),
    ]
      .join(" ")
      .toLowerCase();
    return hay.includes(q);
  });
}

/**
 * Slugs to prerender: published DB articles plus the bundled set, so
 * article pages exist at build time even before the first DB publish.
 */
export async function getStaticArticleSlugs(): Promise<{ slug: string }[]> {
  const all = await fetchPublishedArticles();
  const seen = new Set<string>();
  const slugs: { slug: string }[] = [];
  for (const a of [...all, ...ARTICLES]) {
    if (!seen.has(a.slug)) {
      seen.add(a.slug);
      slugs.push({ slug: a.slug });
    }
  }
  return slugs;
}
