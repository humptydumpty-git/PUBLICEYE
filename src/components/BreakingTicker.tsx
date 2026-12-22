"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { Article } from "@/lib/types";
import RelativeTime from "./RelativeTime";

/**
 * Breaking-news strip (MyJoyOnline-style editorial capture): cycles
 * breaking headlines one at a time with a live pulse, pausing on hover.
 * Falls back to the freshest headlines when nothing is marked breaking.
 * Articles are supplied by the server wrapper (BreakingTickerServer)
 * so this client component stays free of data-layer imports.
 */
export default function BreakingTicker({
  breaking,
  latest,
}: {
  breaking: Article[];
  latest: Article[];
}) {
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
      role="region"
      aria-label="Breaking news"
      className="bg-brand text-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="mx-auto flex max-w-site items-center gap-2 px-4 py-1.5 sm:gap-3 sm:px-6 sm:py-2">
        <span className="flex shrink-0 items-center gap-1.5 rounded bg-black/25 px-2 py-1 text-xs font-extrabold uppercase tracking-wider">
          <span className="h-2 w-2 shrink-0 rounded-full bg-white animate-pe-pulse" />
          {isBreaking ? "Breaking" : "Latest"}
        </span>

        <Link
          key={article.id}
          href={`/article/${article.slug}`}
          className="animate-pe-fade flex min-h-11 min-w-0 flex-1 items-center truncate text-sm font-medium hover:underline sm:text-[15px]"
        >
          {article.title}
        </Link>

        <span className="hidden shrink-0 text-xs text-white/70 sm:block">
          <RelativeTime date={article.date} />
        </span>

        {pool.length > 1 && (
          <span className="flex shrink-0 items-center gap-0.5">
            {pool.map((a, i) => {
              const active = i === index % pool.length;
              return (
                <button
                  key={a.id}
                  type="button"
                  aria-label={`Show headline ${i + 1}`}
                  aria-pressed={active}
                  onClick={() => setIndex(i)}
                  // 44px hit area around the visible dot, so dots are
                  // tappable on phones.
                  className="flex h-11 w-8 items-center justify-center"
                >
                  <span
                    className={`rounded-full transition-all ${
                      active ? "h-2 w-5 bg-white" : "h-2 w-2 bg-white/40 hover:bg-white/70"
                    }`}
                  />
                </button>
              );
            })}
          </span>
        )}
      </div>
    </div>
  );
}
