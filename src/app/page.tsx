import Link from "next/link";
import { Fragment } from "react";
import Thumbnail from "@/components/Thumbnail";
import CategoryBadge from "@/components/CategoryBadge";
import ArticleCard from "@/components/ArticleCard";
import RelativeTime from "@/components/RelativeTime";
import NewsletterForm from "@/components/NewsletterForm";
import AdSlot from "@/components/AdSlot";
import { CATEGORIES, SITE } from "@/lib/data";
import { getFeatured, getAllArticles, getArticlesByCategory, getTrending } from "@/lib/news";
import { absoluteUrl } from "@/lib/seo";

export const revalidate = 60;

export default async function HomePage() {
  const all = await getAllArticles();
  const featured = await getFeatured();
  const hero = featured[0] ?? all[0];
  const latest = all.filter((a) => a.slug !== hero?.slug).slice(0, 6);
  const trending = await getTrending(5);
  const videos = all.filter((a) => a.youtubeId);
  const byCategory = new Map(
    await Promise.all(
      CATEGORIES.map(async (c) => [c.slug, await getArticlesByCategory(c.slug)] as const)
    )
  );

  // ItemList structured data: helps search engines understand the lead
  // stories on the homepage without changing the visible layout.
  const homeLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `Latest news — ${SITE.name}`,
    itemListElement: all.slice(0, 6).map((a, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: absoluteUrl(`/article/${a.slug}`),
      name: a.title,
    })),
  };

  return (
    <div className="mx-auto max-w-site px-4 py-6 sm:px-6 sm:py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeLd) }}
      />
      {/* HERO / LEAD STORY — fluid height so the headline never
          overflows the photo on a small phone. */}
      {hero && (
        <section className="grid gap-5 sm:gap-6 lg:grid-cols-3">
          <Link
            href={`/article/${hero.slug}`}
            className="group relative block overflow-hidden rounded-2xl shadow-card lg:col-span-2"
            aria-label={hero.title}
          >
            <Thumbnail
              seed={hero.imageSeed}
              category={hero.category}
              youtubeId={hero.youtubeId}
              image={hero.image}
              imageAlt={hero.imageAlt}
              priority
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 860px"
              rounded="rounded-2xl"
              className="min-h-[300px] w-full max-h-[68vh] sm:min-h-[400px] lg:min-h-[460px]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6">
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <span className="rounded bg-brand px-2 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-white">
                  Top Story
                </span>
                <CategoryBadge category={hero.category} asLink={false} />
              </div>
              <h1 className="max-w-2xl text-[1.7rem] font-extrabold leading-[1.15] text-white group-hover:text-brand-light sm:text-4xl lg:text-[2.75rem]">
                {hero.title}
              </h1>
              <p className="mt-2 line-clamp-2 max-w-xl text-sm text-white/80 sm:line-clamp-3 sm:text-base">
                {hero.excerpt}
              </p>
              <p className="mt-3 text-xs text-white/60 sm:text-sm">
                {hero.author} · <RelativeTime date={hero.date} /> · {hero.readMinutes} min read
              </p>
            </div>
          </Link>

          <div className="flex flex-col gap-4">
            {latest.slice(0, 3).map((a) => (
              <Link
                key={a.id}
                href={`/article/${a.slug}`}
                className="group flex min-h-11 gap-3 rounded-xl border border-black/5 bg-white p-3 shadow-card hover:shadow-lift sm:gap-4"
              >
                <Thumbnail
                  seed={a.imageSeed}
                  category={a.category}
                  youtubeId={a.youtubeId}
                  image={a.image}
                  imageAlt={a.imageAlt}
                  sizes="(max-width: 640px) 112px, 144px"
                  rounded="rounded-lg"
                  className="w-28 shrink-0 sm:w-36"
                />
                <div className="min-w-0 self-center">
                  <CategoryBadge category={a.category} />
                  <h3 className="mt-1 line-clamp-3 text-[15px] font-bold leading-snug text-ink group-hover:text-brand sm:text-base">
                    {a.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* TRENDING TOPICS — desktop only; phones/tablets go straight to
          the news so the page doesn't feel crowded. */}
      <div className="mt-6 hidden flex-wrap items-center gap-2 lg:flex">
        <span className="text-xs font-extrabold uppercase tracking-wider text-brand">
          🔥 Trending
        </span>
        {["2027 Budget", "Black Stars", "Cedi", "5G", "Korle Bu", "Accra-Kumasi", "WASSCE"].map((t) => (
          <Link
            key={t}
            href={`/search?q=${encodeURIComponent(t)}`}
            className="flex min-h-11 items-center rounded-full border border-black/10 bg-mist px-3.5 text-[13px] font-semibold text-ink/70 transition-colors hover:border-brand hover:text-brand"
          >
            {t}
          </Link>
        ))}
      </div>

      {/* LATEST + MOST READ — side-by-side from tablet (md) up, so tablets
          get the full layout instead of one long stacked column. */}
      <section className="mt-10 grid gap-8 md:grid-cols-[1fr_280px] md:gap-10 lg:grid-cols-[1fr_320px] sm:mt-12">
        <div>
          <div className="rule-red mb-4" />
          <div className="mb-5 flex items-baseline justify-between gap-3">
            <h2 className="text-2xl font-extrabold tracking-tight text-ink">
              Latest News
            </h2>
            <Link
              href="/search"
              className="flex min-h-11 items-center shrink-0 text-sm font-semibold text-brand hover:underline"
            >
              All stories →
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 sm:gap-6">
            {latest.map((a) => (
              <ArticleCard key={a.id} article={a} />
            ))}
          </div>
        </div>

        <aside className="md:border-l md:border-black/5 md:pl-6 lg:pl-8">
          <h2 className="mb-5 text-xl font-extrabold tracking-tight text-ink">
            Latest updates
          </h2>
          <ol className="mb-8 space-y-3">
            {all.slice(0, 6).map((a) => (
              <li key={a.id} className="flex gap-3 border-b border-black/5 pb-3 last:border-0">
                <span className="w-14 shrink-0 text-xs font-bold leading-snug text-brand sm:w-16">
                  {a.date.includes("T") ? (
                    new Date(a.date).toLocaleTimeString("en-GB", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })
                  ) : (
                    <RelativeTime date={a.date} />
                  )}
                </span>
                <Link
                  href={`/article/${a.slug}`}
                  className="flex min-h-11 items-center text-sm font-semibold leading-snug text-ink hover:text-brand"
                >
                  {a.title}
                </Link>
              </li>
            ))}
          </ol>

          <h2 className="mb-5 text-xl font-extrabold tracking-tight text-ink">
            Most Read
          </h2>
          <ol className="space-y-5">
            {trending.map((a, i) => (
              <li key={a.id} className="flex gap-3">
                <span className="text-2xl font-extrabold text-brand/30">
                  {i + 1}
                </span>
                <Link
                  href={`/article/${a.slug}`}
                  className="group text-sm font-semibold leading-snug text-ink hover:text-brand"
                >
                  {a.title}
                  <span className="mt-1 block text-xs font-normal text-ink/50">
                    <RelativeTime date={a.date} />
                  </span>
                </Link>
              </li>
            ))}
          </ol>

          <div className="mt-8 rounded-xl bg-ink p-5 text-white">
            <h3 className="text-sm font-bold uppercase tracking-wide text-brand-light">
              Stay informed
            </h3>
            <p className="mt-2 text-sm text-white/70">
              {SITE.tagline}. Get the stories Ghana is talking about — straight
              to your inbox.
            </p>
            <NewsletterForm variant="card" />
          </div>
        </aside>
      </section>

      {/* PUBLIC EYE TV — video stories (multimedia band). Only rendered
          when at least one article carries a real YouTube embed. */}
      {videos.length > 0 && (
        <section id="public-eye-tv" className="mt-10 scroll-mt-32 rounded-2xl bg-ink p-4 sm:mt-12 sm:p-6 lg:p-8">
          <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-2xl font-extrabold tracking-tight text-white">
              ▶ Public Eye TV
            </h2>
            <span className="text-sm font-semibold text-white/60">
              Watch the stories
            </span>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 sm:gap-6">
            {videos.map((a) => (
              <ArticleCard key={a.id} article={a} />
            ))}
          </div>
        </section>
      )}

      {/* PER-SECTION MODULES — CDR-style "More from X" blocks */}
      {CATEGORIES.map((cat, idx) => {
        const items = (byCategory.get(cat.slug) ?? [])
          .filter((a) => a.slug !== hero?.slug)
          .slice(0, 4);
        if (items.length === 0) return null;
        return (
          <Fragment key={cat.slug}>
            <section className="mt-12">
              <div className="rule-red mb-4" />
              <div className="mb-5 flex items-baseline justify-between">
                <h2 className="text-2xl font-extrabold tracking-tight text-ink">
                  {cat.name}
                </h2>
                <Link
                  href={`/category/${cat.slug}`}
                  className="text-sm font-semibold text-brand hover:underline"
                >
                  More from {cat.name} →
                </Link>
              </div>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 sm:gap-6">
                {items.map((a) => (
                  <ArticleCard key={a.id} article={a} />
                ))}
              </div>
            </section>
            {idx === 3 && <AdSlot size="leaderboard" />}
          </Fragment>
        );
      })}

      {/* NEWSLETTER CTA (end of homepage) */}
      <section className="mt-12 overflow-hidden rounded-2xl bg-gradient-to-br from-brand to-brand-dark p-6 text-center text-white sm:mt-14 sm:p-10 lg:p-12">
        <h2 className="text-2xl font-extrabold sm:text-3xl lg:text-4xl">
          The headlines, by email
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-sm text-white/80">
          A short digest of what matters across Ghana. Free, and you can leave
          whenever you like.
        </p>
        <NewsletterForm variant="banner" />
        <p className="mt-3 text-xs text-white/60">
          We send a confirmation link first, and never share your address.
        </p>
      </section>
    </div>
  );
}
