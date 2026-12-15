import Link from "next/link";
import type { Metadata } from "next";
import ArticleCard from "@/components/ArticleCard";
import { searchArticles } from "@/lib/data";

export const metadata: Metadata = { title: "Search" };

export default function SearchPage({
  searchParams,
}: {
  searchParams: { q?: string };
}) {
  const q = searchParams.q ?? "";
  const results = q ? searchArticles(q) : [];

  return (
    <div className="mx-auto max-w-site px-4 py-8">
      <div className="rule-red mb-4" />
      <h1 className="text-3xl font-extrabold tracking-tight text-ink">
        Search
      </h1>

      <form action="/search" method="get" className="mt-4 flex max-w-lg gap-2">
        <input
          type="search"
          name="q"
          defaultValue={q}
          placeholder="Search news, topics, people…"
          className="w-full rounded-md border border-black/10 bg-mist px-4 py-2.5 text-sm outline-none focus:border-brand"
        />
        <button
          type="submit"
          className="rounded-md bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark"
        >
          Search
        </button>
      </form>

      {q && (
        <p className="mt-6 text-sm text-ink/60">
          {results.length > 0
            ? `${results.length} result${results.length === 1 ? "" : "s"} for “${q}”`
            : `No results for “${q}”.`}{" "}
          <Link href="/" className="font-semibold text-brand hover:underline">
            Back home
          </Link>
        </p>
      )}

      {results.length > 0 && (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((a) => (
            <ArticleCard key={a.id} article={a} />
          ))}
        </div>
      )}
    </div>
  );
}
