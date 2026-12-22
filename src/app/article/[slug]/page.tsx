import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import CategoryBadge from "@/components/CategoryBadge";
import Thumbnail from "@/components/Thumbnail";
import ArticleCard from "@/components/ArticleCard";
import LikeButton from "@/components/LikeButton";
import ShareButtons from "@/components/ShareButtons";
import CommentSection from "@/components/CommentSection";
import AdSlot from "@/components/AdSlot";
import { getArticle, getRelated, getAllArticles, getCategory, formatDate, SITE } from "@/lib/data";

export function generateStaticParams() {
  return getAllArticles().map((a) => ({ slug: a.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const a = getArticle(params.slug);
  if (!a) return { title: "Article not found" };
  return {
    title: a.title,
    description: a.excerpt,
    openGraph: {
      title: a.title,
      description: a.excerpt,
      type: "article",
      images: a.image
        ? [{ url: a.image, width: 1200, height: 750, alt: a.imageAlt ?? a.title }]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: a.title,
      description: a.excerpt,
      images: a.image ? [a.image] : undefined,
    },
  };
}

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const article = getArticle(params.slug);
  if (!article) notFound();

  const related = getRelated(article);

  const absoluteImage = article.image
    ? article.image.startsWith("http")
      ? article.image
      : `https://${SITE.domain}${article.image}`
    : undefined;

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.title,
    description: article.excerpt,
    image: absoluteImage ? [absoluteImage] : undefined,
    datePublished: article.date,
    dateModified: article.date,
    author: { "@type": "Person", name: article.author },
    publisher: {
      "@type": "NewsMediaOrganization",
      "@id": `https://${SITE.domain}/#organization`,
      name: SITE.name,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://${SITE.domain}/article/${article.slug}`,
    },
    articleSection: getCategory(article.category).name,
  };

  return (
    <article className="mx-auto max-w-site px-4 py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }}
      />
      <nav className="mb-4 text-sm text-ink/50">
        <Link href="/" className="hover:text-brand">
          Home
        </Link>{" "}
        /{" "}
        <Link href={`/category/${article.category}`} className="hover:text-brand">
          {article.category}
        </Link>
      </nav>

      <div className="grid gap-10 lg:grid-cols-[1fr_300px]">
        <div>
          <CategoryBadge category={article.category} />
          <h1 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl">
            {article.title}
          </h1>
          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-ink/60">
            <span className="font-semibold text-ink">{article.author}</span>
            <span aria-hidden>·</span>
            <span>{formatDate(article.date)}</span>
            <span aria-hidden>·</span>
            <span>{article.readMinutes} min read</span>
          </div>

          <figure className="mt-6">
            <div className="relative overflow-hidden rounded-2xl">
              <Thumbnail
                seed={article.imageSeed}
                category={article.category}
                youtubeId={article.youtubeId}
                image={article.image}
                imageAlt={article.imageAlt}
                priority
                sizes="(max-width: 1024px) 100vw, 900px"
                rounded="rounded-2xl"
                className="min-h-[320px] w-full"
              />
            </div>
            {article.image && (
              <figcaption className="mt-2 text-xs text-ink/50">
                {article.imageAlt}
                {article.imageCredit && <> · Photo: {article.imageCredit}</>}
              </figcaption>
            )}
          </figure>

          {/* YouTube embed */}
          {article.youtubeId && (
            <div className="mt-6">
              <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-black">
                <iframe
                  src={`https://www.youtube.com/embed/${article.youtubeId}`}
                  title={article.title}
                  className="absolute inset-0 h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          )}

          {/* Body */}
          <div className="prose-news mt-6 max-w-none">
            {article.body.map((block, i) => {
              if (block.type === "h2")
                return <h2 key={i}>{block.text}</h2>;
              if (block.type === "quote")
                return <blockquote key={i}>{block.text}</blockquote>;
              if (block.type === "list")
                return (
                  <ul key={i}>
                    {block.items.map((it, j) => (
                      <li key={j}>{it}</li>
                    ))}
                  </ul>
                );
              return <p key={i}>{block.text}</p>;
            })}
          </div>

          {/* In-article ad */}
          <AdSlot size="inline" />

          {/* Engagement */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-y border-black/10 py-5">
            <LikeButton slug={article.slug} initialLikes={article.likes} />
            <ShareButtons title={article.title} slug={article.slug} />
          </div>

          <CommentSection
            slug={article.slug}
            initial={article.comments.map((c) => ({ ...c }))}
          />
        </div>

        {/* Sidebar */}
        <aside className="space-y-8">
          <AdSlot size="rectangle" />
          <div>
            <h3 className="mb-4 text-lg font-extrabold text-ink">More from {article.category}</h3>
            <div className="space-y-5">
              {related.length > 0 ? (
                related.map((a) => (
                  <ArticleCard key={a.id} article={a} variant="horizontal" />
                ))
              ) : (
                <p className="text-sm text-ink/50">No related stories yet.</p>
              )}
            </div>
          </div>

          <div className="rounded-xl bg-mist p-5">
            <h3 className="text-sm font-bold uppercase tracking-wide text-brand">
              About {SITE.name}
            </h3>
            <p className="mt-2 text-sm text-ink/70">
              {SITE.taglineAlt}. Independent, accountable journalism for Ghana.
            </p>
            <Link
              href="/about"
              className="mt-3 inline-block text-sm font-semibold text-brand hover:underline"
            >
              Learn more →
            </Link>
          </div>
        </aside>
      </div>

      {/* Related grid */}
      {related.length > 0 && (
        <section className="mt-14">
          <div className="rule-red mb-4" />
          <h2 className="mb-5 text-2xl font-extrabold tracking-tight text-ink">
            Related Stories
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((a) => (
              <ArticleCard key={a.id} article={a} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
