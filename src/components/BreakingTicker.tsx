"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getAllArticles, getBreaking } from "@/lib/data";
import RelativeTime from "./RelativeTime";

/**
 * Breaking-news strip (MyJoyOnline-style editorial capture): cycles
 * breaking headlines one at a time with a live pulse, pausing on hover.
 * Falls back to the freshest headlines when nothing is marked breaking.
 */
export default function BreakingTicker() {
  const breaking = getBreaking();
  const latest = getAllArticles().slice(0, 4);
  const pool = [
    ...breaking,
    ...latest.filter((a) => !breaking.some((b) => b.slug === a.slug)),
  ].slice(0, 5);

  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || pool.length < 2) return;
    const t = setInterval(
      () => setIndex((v) => (v + 1) % pool.length),
      5000
    );
    return () => clearInterval(t);
  }, [paused, pool.length]);

  if (pool.length === 0) return null;
  const article = pool[index % pool.length];
  const isBreaking = breaking.some((b) => b.slug === article.slug);

  return (
    <div
      className="bg-brand text-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mx-auto flex max-w-site items-center gap-3 px-4 py-2">
        <span className="flex shrink-0 items-center gap-1.5 rounded bg-black/25 px-2 py-0.5 text-xs font-extrabold uppercase tracking-wider">
          <span className="h-2 w-2 rounded-full bg-white animate-pe-pulse" />
          {isBreaking ? "Breaking" : "Latest"}
        </span>

        <Link
          key={article.id}
          href={`/article/${article.slug}`}
          className="animate-pe-fade min-w-0 flex-1 truncate text-sm font-medium hover:underline"
        >
          {article.title}
        </Link>

        <span className="hidden shrink-0 text-xs text-white/70 sm:block">
          <RelativeTime date={article.date} />
        </span>

        {pool.length > 1 && (
          <span className="flex shrink-0 items-center gap-1.5">
            {pool.map((a, i) => (
              <button
                key={a.id}
                type="button"
                aria-label={`Show headline ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-2 rounded-full transition-all ${
                  i === index % pool.length
                    ? "w-5 bg-white"
                    : "w-2 bg-white/40 hover:bg-white/70"
                }`}
              />
            ))}
          </span>
        )}
      </div>
    </div>
  );
}
