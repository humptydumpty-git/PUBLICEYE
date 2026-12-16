import Link from "next/link";
import Thumbnail from "@/components/Thumbnail";
import CategoryBadge from "@/components/CategoryBadge";
import ArticleCard from "@/components/ArticleCard";
import { CATEGORIES, SITE, getFeatured, getAllArticles, getArticlesByCategory, getTrending, formatDate } from "@/lib/data";

export default function HomePage() {
  const all = getAllArticles();
  const featured = getFeatured();
  const hero = featured[0] ?? all[0];
  const latest = all.filter((a) => a.slug !== hero?.slug).slice(0, 6);
  const trending = getTrending(5);

  return (
    <div className="mx-auto max-w-site px-4 py-8">
      {/* HERO / LEAD STORY */}
      {hero && (
        <section className="grid gap-6 lg:grid-cols-3">
          <Link
            href={`/article/${hero.slug}`}
            className="group relative overflow-hidden rounded-2xl shadow-card lg:col-span-2"
          >
            <Thumbnail
              seed={hero.imageSeed}
              category={hero.category}
              youtubeId={hero.youtubeId}
              rounded="rounded-2xl"
              className="h-full min-h-[360px] w-full"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <div className="mb-3">
                <CategoryBadge category={hero.category} />
              </div>
              <h1 className="max-w-2xl text-2xl font-extrabold leading-tight text-white group-hover:text-brand-light sm:text-4xl">
                {hero.title}
              </h1>
              <p className="mt-2 max-w-xl text-sm text-white/80 sm:text-base">
                {hero.excerpt}
              </p>
              <p className="mt-3 text-xs text-white/60">
                {hero.author} · {formatDate(hero.date)} · {hero.readMinutes} min read
              </p>
            </div>
          </Link>

          <div className="flex flex-col gap-4">
            {latest.slice(0, 3).map((a) => (
              <Link
                key={a.id}
                href={`/article/${a.slug}`}
                className="group flex gap-3 rounded-xl border border-black/5 bg-white p-3 shadow-card hover:shadow-lift"
              >
                <Thumbnail
                  seed={a.imageSeed}
                  category={a.category}
                  youtubeId={a.youtubeId}
                  rounded="rounded-lg"
                  className="w-28 shrink-0"
                />
                <div className="min-w-0">
                  <CategoryBadge category={a.category} />
                  <h3 className="mt-1 line-clamp-3 font-bold leading-snug text-ink group-hover:text-brand">
                    {a.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* LATEST + MOST READ */}
      <section className="mt-12 grid gap-10 lg:grid-cols-[1fr_320px]">
        <div>
          <div className="rule-red mb-4" />
          <div className="mb-5 flex items-baseline justify-between">
            <h2 className="text-2xl font-extrabold tracking-tight text-ink">
              Latest News
            </h2>
            <Link
              href="/search"
              className="text-sm font-semibold text-brand hover:underline"
            >
              All stories →
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            {latest.map((a) => (
              <ArticleCard key={a.id} article={a} />
            ))}
          </div>
        </div>

        <aside className="lg:border-l lg:border-black/5 lg:pl-8">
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
                    {formatDate(a.date)}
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
            <button
              type="button"
              className="mt-4 w-full rounded-md bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-dark"
            >
              Subscribe (demo)
            </button>
          </div>
        </aside>
      </section>

      {/* PER-SECTION MODULES — CDR-style "More from X" blocks */}
      {CATEGORIES.map((cat) => {
        const items = getArticlesByCategory(cat.slug)
          .filter((a) => a.slug !== hero?.slug)
          .slice(0, 4);
        if (items.length === 0) return null;
        return (
          <section key={cat.slug} className="mt-12">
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
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {items.map((a) => (
                <ArticleCard key={a.id} article={a} />
              ))}
            </div>
          </section>
        );
      })}

      {/* NEWSLETTER CTA (end of homepage) */}
      <section className="mt-14 overflow-hidden rounded-2xl bg-gradient-to-br from-brand to-brand-dark p-8 text-center text-white sm:p-12">
        <h2 className="text-2xl font-extrabold sm:text-3xl">
          The headlines, by email
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-sm text-white/80">
          A short digest of what matters across Ghana. Free, and you can leave
          whenever you like.
        </p>
        <form className="mx-auto mt-5 flex max-w-md flex-col gap-2 sm:flex-row">
          <input
            type="email"
            placeholder="you@email.com"
            className="w-full rounded-md border border-white/20 bg-white/10 px-4 py-2.5 text-sm text-white outline-none placeholder:text-white/60 focus:border-white"
          />
          <button
            type="button"
            className="rounded-md bg-white px-5 py-2.5 text-sm font-semibold text-brand hover:bg-white/90"
          >
            Subscribe (demo)
          </button>
        </form>
        <p className="mt-3 text-xs text-white/60">
          We send a confirmation link first, and never share your address.
        </p>
      </section>
    </div>
  );
}
