import Link from "next/link";
import type { Metadata } from "next";
import ArticleCard from "@/components/ArticleCard";
import { searchArticles } from "@/lib/news";

export const metadata: Metadata = {
  title: "Search",
  description: "Search news, topics and people on The Public Eye Media.",
  // Results are query-specific duplicates — keep them out of the index,
  // but let crawlers follow the links they contain.
  robots: { index: false, follow: true },
};

export default async function SearchPage({
  searchParams,
}: {
  searchParams: { q?: string };
}) {
  const q = searchParams.q ?? "";
  const results = q ? await searchArticles(q) : [];

  return (
    <div className="mx-auto max-w-site px-4 py-6 sm:px-6 sm:py-8">
      <div className="rule-gold mb-4" />
      <h1 className="text-3xl font-extrabold tracking-tight text-ink">
        Search
      </h1>

      <form action="/search" method="get" className="mt-4 flex max-w-lg gap-2">
        <label className="sr-only" htmlFor="search-q">
          Search news
        </label>
        <input
          id="search-q"
          type="search"
          name="q"
          defaultValue={q}
          placeholder="Search news, topics, people…"
          className="min-h-11 w-full rounded-md border border-black/10 bg-mist px-4 py-2.5 text-base outline-none focus:border-brand sm:text-sm"
        />
        <button
          type="submit"
          className="flex min-h-11 shrink-0 items-center rounded-md bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark"
        >
          Search
        </button>
      </form>

      {q && (
        <p className="mt-6 text-sm text-ink/60">
          {results.length > 0
            ? `${results.length} result${results.length === 1 ? "" : "s"} for “${q}”`
            : `No results for “${q}”.`}{" "}
          <Link href="/" className="inline-flex min-h-11 items-center font-semibold text-brand hover:underline">
            Back home
          </Link>
        </p>
      )}

      {results.length > 0 && (
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 sm:gap-6">
          {results.map((a) => (
            <ArticleCard key={a.id} article={a} />
          ))}
        </div>
      )}
    </div>
  );
}
