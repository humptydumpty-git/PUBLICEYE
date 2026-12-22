"use client";

import { useEffect, useState } from "react";

export default function LikeButton({
  slug,
  initialLikes,
}: {
  slug: string;
  initialLikes: number;
}) {
  const key = `pem:like:${slug}`;
  const [likes, setLikes] = useState(initialLikes);
  const [liked, setLiked] = useState(false);

  useEffect(() => {
    const v = localStorage.getItem(key);
    if (v === "1") {
      setLiked(true);
      setLikes((n) => n + 1);
    }
  }, [key]);

  function toggle() {
    if (liked) {
      localStorage.removeItem(key);
      setLiked(false);
      setLikes((n) => n - 1);
    } else {
      localStorage.setItem(key, "1");
      setLiked(true);
      setLikes((n) => n + 1);
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={liked}
      className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition-colors ${
        liked
          ? "border-brand bg-brand text-white"
          : "border-black/15 bg-white text-ink hover:border-brand hover:text-brand"
      }`}
    >
      <span aria-hidden>{liked ? "♥" : "♡"}</span>
      <span>{likes}</span>
      <span className="sr-only">likes</span>
    </button>
  );
}
