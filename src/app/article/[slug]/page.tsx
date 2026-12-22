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
import { getCategory, formatDate, SITE } from "@/lib/data";
import { getArticle, getRelated, getStaticArticleSlugs } from "@/lib/news";
import { absoluteUrl } from "@/lib/seo";

export const revalidate = 60;

export async function generateStaticParams() {
  return getStaticArticleSlugs();
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const a = await getArticle(params.slug);
  if (!a) return { title: "Article not found" };
  const url = absoluteUrl(`/article/${a.slug}`);
  const image = a.image ? absoluteUrl(a.image) : undefined;
  return {
    title: a.title,
    description: a.excerpt,
    alternates: { canonical: url },
    openGraph: {
      title: a.title,
      description: a.excerpt,
      url,
      siteName: SITE.name,
      locale: "en_GH",
      type: "article",
      publishedTime: a.date,
      modifiedTime: a.date,
      section: getCategory(a.category).name,
      authors: [a.author],
      images: image
        ? [{ url: image, width: 1200, height: 750, alt: a.imageAlt ?? a.title }]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: a.title,
      description: a.excerpt,
      images: image ? [image] : undefined,
    },
  };
}

export default async function ArticlePage({ params }: { params: { slug: string } }) {
  const article = await getArticle(params.slug);
  if (!article) notFound();

  const related = await getRelated(article);
  const category = getCategory(article.category);

  const absoluteImage = article.image
    ? article.image.startsWith("http")
      ? article.image
      : absoluteUrl(article.image)
    : undefined;

  const wordCount = article.body
    .map((b) => ("text" in b ? b.text : b.items.join(" ")))
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.title,
    description: article.excerpt,
    image: absoluteImage ? [absoluteImage] : undefined,
    datePublished: article.date,
    dateModified: article.date,
    inLanguage: "en-GH",
    isAccessibleForFree: true,
    wordCount,
    articleSection: category.name,
    keywords: category.name,
    author: { "@type": "Person", name: article.author },
    publisher: {
      "@type": "NewsMediaOrganization",
      "@id": `https://${SITE.domain}/#organization`,
      name: SITE.name,
      logo: {
        "@type": "ImageObject",
        url: `https://${SITE.domain}/icon.png`,
        width: 512,
        height: 512,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": absoluteUrl(`/article/${article.slug}`),
    },
  };

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: absoluteUrl("/"),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: category.name,
        item: absoluteUrl(`/category/${article.category}`),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: article.title,
        item: absoluteUrl(`/article/${article.slug}`),
      },
    ],
  };

  return (
    <article className="mx-auto max-w-site px-4 py-6 sm:px-6 sm:py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <nav className="mb-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-ink/50" aria-label="Breadcrumb">
        <Link href="/" className="flex min-h-11 items-center hover:text-brand">
          Home
        </Link>
        <span aria-hidden>/</span>
        <Link href={`/category/${article.category}`} className="flex min-h-11 items-center hover:text-brand">
          {category.name}
        </Link>
        <span aria-hidden>/</span>
        <span aria-current="page" className="line-clamp-1 min-w-0 max-w-[12rem] sm:max-w-none">
          {article.title}
        </span>
      </nav>

      {/* Tablet (md) gets a side-by-side layout too, not just lg+. */}
      <div className="grid gap-10 md:grid-cols-[1fr_280px] lg:grid-cols-[1fr_300px] xl:gap-12">
        <div className="min-w-0">
          <CategoryBadge category={article.category} asLink={false} />
          <h1 className="mt-3 text-[1.7rem] font-extrabold leading-[1.15] tracking-tight text-ink sm:text-4xl lg:text-[2.6rem]">
            {article.title}
          </h1>
          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-ink/60">
            <span className="font-semibold text-ink">{article.author}</span>
            <span aria-hidden>·</span>
            <time dateTime={article.date}>{formatDate(article.date)}</time>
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
                sizes="(max-width: 768px) 100vw, 900px"
                rounded="rounded-2xl"
                className="min-h-[240px] w-full sm:min-h-[360px] lg:min-h-[420px]"
              />
            </div>
            {article.image && (
              <figcaption className="mt-2 text-xs leading-relaxed text-ink/50">
                {article.imageAlt}
                {article.imageCredit && <> · Photo: {article.imageCredit}</>}
              </figcaption>
            )}
          </figure>

          {article.source && article.sourceUrl && (
            <p className="mt-4 rounded-xl border border-ink/10 bg-ink/[0.03] px-4 py-3 text-sm leading-relaxed text-ink/70">
              Reported by the Public Eye Desk based on{" "}
              <a href={article.sourceUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand underline decoration-brand/40 underline-offset-2 hover:decoration-brand">
                {article.source}
              </a>
              . Read the original story.
            </p>
          )}

          {/* YouTube embed — lazy + privacy-enhanced so the video doesn't
              slow the first paint on mobile data. */}
          {article.youtubeId && (
            <div className="mt-6">
              <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-black">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${article.youtubeId}`}
                  title={article.title}
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  className="absolute inset-0 h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          )}

          {/* Body — capped at a comfortable measure so lines never run
              across a full tablet-width screen. */}
          <div className="prose-news mt-6 max-w-[72ch]">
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
        <aside className="min-w-0 space-y-8">
          <AdSlot size="rectangle" />
          <div>
            <h2 className="mb-4 text-lg font-extrabold text-ink">More from {category.name}</h2>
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
            <h2 className="text-sm font-bold uppercase tracking-wide text-brand">
              About {SITE.name}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink/70">
              {SITE.taglineAlt}. Independent, accountable journalism for Ghana.
            </p>
            <Link
              href="/about"
              className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-brand hover:underline"
            >
              Learn more →
            </Link>
          </div>
        </aside>
      </div>

      {/* Related grid */}
      {related.length > 0 && (
        <section className="mt-12 sm:mt-14">
          <div className="rule-gold mb-4" />
          <h2 className="mb-5 text-2xl font-extrabold tracking-tight text-ink">
            Related Stories
          </h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 sm:gap-6">
            {related.map((a) => (
              <ArticleCard key={a.id} article={a} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
