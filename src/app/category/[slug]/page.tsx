import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ArticleCard from "@/components/ArticleCard";
import AdSlot from "@/components/AdSlot";
import { CATEGORIES, getArticlesByCategory, getCategory } from "@/lib/data";
import { CategorySlug } from "@/lib/types";

const VALID = new Set(CATEGORIES.map((c) => c.slug));

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  if (!VALID.has(params.slug as CategorySlug)) return { title: "Not found" };
  const cat = getCategory(params.slug as CategorySlug);
  return { title: cat.name, description: cat.description };
}

export default function CategoryPage({ params }: { params: { slug: string } }) {
  if (!VALID.has(params.slug as CategorySlug)) notFound();
  const cat = getCategory(params.slug as CategorySlug);
  const articles = getArticlesByCategory(cat.slug);

  return (
    <div className="mx-auto max-w-site px-4 py-8">
      <header className="rule-red mb-2" />
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          {cat.name}
        </h1>
        <p className="mt-2 max-w-2xl text-ink/60">{cat.description}</p>
      </div>

      <AdSlot size="leaderboard" />

      {articles.length === 0 ? (
        <p className="rounded-xl border border-dashed border-black/15 p-10 text-center text-ink/50">
          No stories in this section yet — check back soon.
        </p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((a) => (
            <ArticleCard key={a.id} article={a} />
          ))}
        </div>
      )}
    </div>
  );
}
