import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ArticleCard from "@/components/ArticleCard";
import AdSlot from "@/components/AdSlot";
import { CATEGORIES, getCategory } from "@/lib/data";
import { getArticlesByCategory } from "@/lib/news";
import { CategorySlug } from "@/lib/types";
import { pageMetadata, absoluteUrl } from "@/lib/seo";

export const revalidate = 60;

const VALID = new Set(CATEGORIES.map((c) => c.slug));

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  if (!VALID.has(params.slug as CategorySlug)) return { title: "Not found" };
  const cat = getCategory(params.slug as CategorySlug);
  return pageMetadata({
    title: `${cat.name} News`,
    description: cat.description,
    path: `/category/${cat.slug}`,
  });
}

export default async function CategoryPage({ params }: { params: { slug: string } }) {
  if (!VALID.has(params.slug as CategorySlug)) notFound();
  const cat = getCategory(params.slug as CategorySlug);
  const articles = await getArticlesByCategory(cat.slug);

  const collectionLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${cat.name} News | The Public Eye Media`,
    description: cat.description,
    url: absoluteUrl(`/category/${cat.slug}`),
    mainEntity: {
      "@type": "ItemList",
      itemListElement: articles.map((a, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: absoluteUrl(`/article/${a.slug}`),
        name: a.title,
      })),
    },
  };

  return (
    <div className="mx-auto max-w-site px-4 py-6 sm:px-6 sm:py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionLd) }}
      />
      <header>
        <div className="rule-gold mb-2" />
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            {cat.name}
          </h1>
          <p className="mt-2 max-w-2xl text-base leading-relaxed text-ink/60 sm:text-lg">
            {cat.description}
          </p>
        </div>
      </header>

      <AdSlot size="leaderboard" />

      {articles.length === 0 ? (
        <p className="rounded-xl border border-dashed border-black/15 p-8 text-center text-ink/50 sm:p-10">
          No stories in this section yet — check back soon.
        </p>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 sm:gap-6">
          {articles.map((a) => (
            <ArticleCard key={a.id} article={a} />
          ))}
        </div>
      )}
    </div>
  );
}
