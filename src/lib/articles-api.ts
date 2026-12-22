import type { Article, CategorySlug, StaffArticle } from "./types";

/** Category slugs accepted by the pe_articles table CHECK constraint. */
export const CATEGORY_SLUGS: CategorySlug[] = [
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
];

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 120);
}

export type ArticleBodyBlock = Article["body"][number];

export interface ArticleInput {
  title: string;
  slug: string;
  excerpt: string;
  body: ArticleBodyBlock[];
  category: CategorySlug;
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
  status: "draft" | "published";
  source: string | null;
  source_url: string | null;
}

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null;
}

function parseBody(raw: unknown): ArticleBodyBlock[] | null {
  if (!Array.isArray(raw)) return null;
  const blocks: ArticleBodyBlock[] = [];
  for (const item of raw) {
    if (!isRecord(item) || typeof item.type !== "string") return null;
    if (item.type === "list") {
      if (!Array.isArray(item.items)) return null;
      const items = item.items
        .filter((x): x is string => typeof x === "string")
        .map((x) => x.trim())
        .filter(Boolean);
      if (items.length === 0) return null;
      blocks.push({ type: "list", items });
    } else if (item.type === "p" || item.type === "h2" || item.type === "quote") {
      if (typeof item.text !== "string" || !item.text.trim()) return null;
      blocks.push({ type: item.type, text: item.text.trim() });
    } else {
      return null;
    }
  }
  return blocks;
}

/**
 * Validate + normalise a create/update payload from the Secure Desk.
 * Returns { value } on success or { error } with a user-facing message.
 */
export function parseArticleInput(
  raw: unknown,
  fallbackSlug: string | null = null
): { value: ArticleInput } | { error: string } {
  if (!isRecord(raw)) return { error: "Invalid request body" };

  const title = typeof raw.title === "string" ? raw.title.trim() : "";
  if (!title) return { error: "Headline is required" };
  if (title.length > 200) return { error: "Headline is too long (max 200 characters)" };

  const slugRaw = typeof raw.slug === "string" ? raw.slug.trim() : "";
  const slug = slugRaw ? slugify(slugRaw) : fallbackSlug ? slugify(fallbackSlug) : slugify(title);
  if (!slug) return { error: "Could not generate a valid slug from the headline" };

  const excerpt = typeof raw.excerpt === "string" ? raw.excerpt.trim() : "";
  if (!excerpt) return { error: "Excerpt / standfirst is required" };
  if (excerpt.length > 400) return { error: "Excerpt is too long (max 400 characters)" };

  const body = parseBody(raw.body);
  if (!body || body.length === 0) return { error: "Article body is required" };

  const category = raw.category as CategorySlug;
  if (!CATEGORY_SLUGS.includes(category)) return { error: "Unknown category" };

  const status = raw.status === "published" ? "published" : "draft";
  const publishedAt =
    typeof raw.published_at === "string" && !Number.isNaN(Date.parse(raw.published_at))
      ? new Date(raw.published_at).toISOString()
      : new Date().toISOString();

  const optStr = (v: unknown): string | null => {
    if (typeof v !== "string") return null;
    const t = v.trim();
    return t ? t : null;
  };

  return {
    value: {
      title,
      slug,
      excerpt,
      body,
      category,
      author: (optStr(raw.author) ?? "Public Eye Desk"),
      published_at: publishedAt,
      read_minutes:
        typeof raw.read_minutes === "number" && raw.read_minutes > 0
          ? Math.min(60, Math.round(raw.read_minutes))
          : 3,
      image_seed: optStr(raw.image_seed) ?? slug,
      image: optStr(raw.image),
      image_alt: optStr(raw.image_alt),
      image_credit: optStr(raw.image_credit),
      youtube_id: optStr(raw.youtube_id),
      featured: raw.featured === true,
      breaking: raw.breaking === true,
      status,
      source: optStr(raw.source),
      source_url: optStr(raw.source_url),
    },
  };
}

/** Map a pe_articles row to the shape the Secure Desk editor expects. */
export function rowToStaffArticle(row: Record<string, unknown>): StaffArticle {
  return {
    id: String(row.id),
    slug: String(row.slug),
    title: String(row.title),
    excerpt: String(row.excerpt ?? ""),
    body: Array.isArray(row.body) ? (row.body as StaffArticle["body"]) : [],
    category: row.category as CategorySlug,
    author: String(row.author ?? "Public Eye Desk"),
    published_at: String(row.published_at),
    read_minutes: Number(row.read_minutes ?? 3),
    image_seed: String(row.image_seed ?? row.slug ?? ""),
    image: (row.image as string | null) ?? null,
    image_alt: (row.image_alt as string | null) ?? null,
    image_credit: (row.image_credit as string | null) ?? null,
    youtube_id: (row.youtube_id as string | null) ?? null,
    featured: row.featured === true,
    breaking: row.breaking === true,
    status: row.status === "published" ? "published" : "draft",
    source: (row.source as string | null) ?? null,
    source_url: (row.source_url as string | null) ?? null,
    created_at: String(row.created_at ?? ""),
    updated_at: String(row.updated_at ?? ""),
  };
}
