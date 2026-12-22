"use client";

import { useEffect, useState } from "react";
import { formatDate } from "@/lib/data";

interface LocalComment {
  id: string;
  author: string;
  text: string;
  date: string;
  approved: boolean;
}

export default function CommentSection({
  slug,
  initial,
}: {
  slug: string;
  initial: LocalComment[];
}) {
  const key = `pem:comments:${slug}`;
  const [comments, setComments] = useState<LocalComment[]>(initial);
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const [justPosted, setJustPosted] = useState(false);

  // Load any reader-submitted comments from this browser.
  useEffect(() => {
    const raw = localStorage.getItem(key);
    if (raw) {
      try {
        const extra = JSON.parse(raw) as LocalComment[];
        setComments((prev) => merge(prev, extra));
      } catch {
        /* ignore malformed */
      }
    }
  }, [key]);

  function merge(base: LocalComment[], extra: LocalComment[]) {
    const map = new Map<string, LocalComment>();
    [...base, ...extra].forEach((c) => map.set(c.id, c));
    return Array.from(map.values()).sort((a, b) =>
      a.date < b.date ? 1 : -1
    );
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !text.trim()) return;
    const c: LocalComment = {
      id: `local-${Date.now()}`,
      author: name.trim(),
      text: text.trim(),
      date: new Date().toISOString(),
      approved: false,
    };
    const raw = localStorage.getItem(key);
    const existing = raw ? (JSON.parse(raw) as LocalComment[]) : [];
    const next = [...existing, c];
    localStorage.setItem(key, JSON.stringify(next));
    setComments((prev) => merge(prev, next));
    setName("");
    setText("");
    setJustPosted(true);
    setTimeout(() => setJustPosted(false), 4000);
  }

  const approved = comments.filter((c) => c.approved);

  return (
    <section className="mt-12" id="comments">
      <h2 className="text-xl font-extrabold text-ink">
        Comments{" "}
        <span className="text-base font-semibold text-ink/50">
          ({approved.length})
        </span>
      </h2>

      <form
        onSubmit={submit}
        className="mt-4 rounded-xl border border-black/10 bg-mist p-4"
      >
        {/* Stacked on phones; a single row from sm: up. Textarea (not a
            one-line input) so long comments fit comfortably. */}
        <div className="flex flex-col gap-3 sm:grid sm:grid-cols-[1fr_2fr_auto] sm:items-start">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            aria-label="Your name"
            className="min-h-11 rounded-md border border-black/10 bg-white px-3 py-2.5 text-base outline-none focus:border-brand sm:text-sm"
          />
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Add a comment…"
            aria-label="Your comment"
            rows={3}
            className="min-h-11 resize-y rounded-md border border-black/10 bg-white px-3 py-2.5 text-base outline-none focus:border-brand sm:text-sm"
          />
          <button
            type="submit"
            className="flex min-h-11 items-center justify-center rounded-md bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark"
          >
            Post
          </button>
        </div>
        {justPosted && (
          <p className="mt-2 text-xs font-medium text-brand">
            Thanks! Your comment is awaiting moderation.
          </p>
        )}
      </form>

      <ul className="mt-6 space-y-4">
        {approved.length === 0 && (
          <li className="text-sm text-ink/50">
            No comments yet. Be the first to weigh in.
          </li>
        )}
        {approved.map((c) => (
          <li
            key={c.id}
            className="rounded-xl border border-black/10 bg-white p-4"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand/10 font-bold text-brand">
                {c.author.charAt(0).toUpperCase()}
              </span>
              <div>
                <p className="text-sm font-bold text-ink">{c.author}</p>
                <p className="text-xs text-ink/50">{formatDate(c.date)}</p>
              </div>
            </div>
            <p className="mt-3 text-sm text-ink/80">{c.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
