"use client";

import { useMemo, useState } from "react";
import { CATEGORIES } from "@/lib/data";
import { CategorySlug, StaffArticle } from "@/lib/types";
import { slugify } from "@/lib/articles-api";
import { useAuth } from "@/lib/auth";

type BlockDraft =
  | { type: "p" | "h2" | "quote"; text: string }
  | { type: "list"; text: string }; // one item per line

const inputCls =
  "w-full rounded-md border border-black/10 bg-white px-3 py-2.5 text-sm outline-none focus:border-brand disabled:opacity-60";
const labelCls = "mb-1 block text-xs font-bold uppercase tracking-wide text-ink/60";

function toDraftBlocks(article?: StaffArticle | null): BlockDraft[] {
  if (!article) return [{ type: "p", text: "" }];
  return article.body.map((b) =>
    b.type === "list"
      ? { type: "list" as const, text: b.items.join("\n") }
      : { type: b.type, text: b.text }
  );
}

function toApiBlocks(blocks: BlockDraft[]) {
  return blocks.map((b) =>
    b.type === "list"
      ? {
          type: "list" as const,
          items: b.text.split("\n").map((s) => s.trim()).filter(Boolean),
        }
      : { type: b.type, text: b.text.trim() }
  );
}

export default function ArticleEditor({
  initial,
  authorDefault,
  onClose,
  onSaved,
}: {
  initial: StaffArticle | null;
  authorDefault: string;
  onClose: () => void;
  onSaved: () => void;
}) {
  const { getAccessToken } = useAuth();
  const [title, setTitle] = useState(initial?.title ?? "");
  const [slug, setSlug] = useState(initial?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(!!initial?.slug);
  const [excerpt, setExcerpt] = useState(initial?.excerpt ?? "");
  const [category, setCategory] = useState<CategorySlug>(
    initial?.category ?? "ghana"
  );
  const [author, setAuthor] = useState(initial?.author ?? authorDefault);
  const [publishedAt, setPublishedAt] = useState(
    initial?.published_at ? initial.published_at.slice(0, 16) : ""
  );
  const [readMinutes, setReadMinutes] = useState(initial?.read_minutes ?? 3);
  const [image, setImage] = useState(initial?.image ?? "");
  const [imageAlt, setImageAlt] = useState(initial?.image_alt ?? "");
  const [youtubeId, setYoutubeId] = useState(initial?.youtube_id ?? "");
  const [featured, setFeatured] = useState(initial?.featured ?? false);
  const [breaking, setBreaking] = useState(initial?.breaking ?? false);
  const [status, setStatus] = useState<"draft" | "published">(
    initial?.status ?? "draft"
  );
  const [source, setSource] = useState(initial?.source ?? "");
  const [sourceUrl, setSourceUrl] = useState(initial?.source_url ?? "");
  const [blocks, setBlocks] = useState<BlockDraft[]>(() =>
    toDraftBlocks(initial)
  );
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const effectiveSlug = useMemo(
    () => (slugTouched ? slugify(slug) : slugify(title)),
    [slug, slugTouched, title]
  );

  const updateBlock = (i: number, patch: Partial<BlockDraft>) =>
    setBlocks((prev) =>
      prev.map((b, idx) => (idx === i ? { ...b, ...patch } : b))
    );

  const moveBlock = (i: number, dir: -1 | 1) =>
    setBlocks((prev) => {
      const next = [...prev];
      const j = i + dir;
      if (j < 0 || j >= next.length) return next;
      [next[i], next[j]] = [next[j], next[i]];
      return next;
    });

  const save = async (asStatus: "draft" | "published") => {
    setBusy(true);
    setError("");
    const payload = {
      title,
      slug: effectiveSlug,
      excerpt,
      body: toApiBlocks(blocks),
      category,
      author,
      published_at: publishedAt ? new Date(publishedAt).toISOString() : undefined,
      read_minutes: readMinutes,
      image: image || undefined,
      image_alt: imageAlt || undefined,
      youtube_id: youtubeId || undefined,
      featured,
      breaking,
      status: asStatus,
      source: source || undefined,
      source_url: sourceUrl || undefined,
    };
    try {
      const token = await getAccessToken();
      const res = await fetch(
        initial ? `/api/staff/articles/${initial.id}` : "/api/staff/articles",
        {
          method: initial ? "PATCH" : "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(payload),
        }
      );
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || `Save failed (${res.status})`);
      }
      onSaved();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Save failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-label={initial ? "Edit article" : "New article"}
    >
      <div className="my-8 w-full max-w-2xl rounded-2xl bg-white p-6 shadow-lift">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-extrabold text-ink">
            {initial ? "Edit article" : "New article"}
          </h2>
          <button
            onClick={onClose}
            className="text-ink/50 hover:text-ink"
            aria-label="Close editor"
          >
            ✕
          </button>
        </div>

        {error && (
          <p className="mb-4 rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-brand">
            {error}
          </p>
        )}

        <div className="space-y-4">
          <div>
            <label className={labelCls} htmlFor="ae-title">Headline</label>
            <input
              id="ae-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Headline"
              className={inputCls}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className={labelCls} htmlFor="ae-slug">Slug</label>
              <input
                id="ae-slug"
                value={slugTouched ? slug : effectiveSlug}
                onChange={(e) => {
                  setSlugTouched(true);
                  setSlug(e.target.value);
                }}
                placeholder="auto-generated from headline"
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls} htmlFor="ae-category">Category</label>
              <select
                id="ae-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as CategorySlug)}
                className={inputCls}
              >
                {CATEGORIES.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className={labelCls} htmlFor="ae-excerpt">Excerpt / standfirst</label>
            <textarea
              id="ae-excerpt"
              rows={3}
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              placeholder="One or two sentences shown on cards and in search results…"
              className={inputCls}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className={labelCls} htmlFor="ae-author">Byline</label>
              <input
                id="ae-author"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls} htmlFor="ae-published">Date</label>
              <input
                id="ae-published"
                type="datetime-local"
                value={publishedAt}
                onChange={(e) => setPublishedAt(e.target.value)}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls} htmlFor="ae-read">Read time (min)</label>
              <input
                id="ae-read"
                type="number"
                min={1}
                max={60}
                value={readMinutes}
                onChange={(e) => setReadMinutes(Number(e.target.value))}
                className={inputCls}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className={labelCls} htmlFor="ae-image">Image URL (optional)</label>
              <input
                id="ae-image"
                value={image}
                onChange={(e) => setImage(e.target.value)}
                placeholder="/images/… or https://…"
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls} htmlFor="ae-alt">Image alt text</label>
              <input
                id="ae-alt"
                value={imageAlt}
                onChange={(e) => setImageAlt(e.target.value)}
                placeholder="Describe the photo"
                className={inputCls}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className={labelCls} htmlFor="ae-source">Source outlet (optional)</label>
              <input
                id="ae-source"
                value={source}
                onChange={(e) => setSource(e.target.value)}
                placeholder="e.g. MyJoyOnline"
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls} htmlFor="ae-source-url">Source URL</label>
              <input
                id="ae-source-url"
                value={sourceUrl}
                onChange={(e) => setSourceUrl(e.target.value)}
                placeholder="https://…"
                className={inputCls}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className={labelCls} htmlFor="ae-youtube">YouTube video ID (optional)</label>
              <input
                id="ae-youtube"
                value={youtubeId}
                onChange={(e) => setYoutubeId(e.target.value)}
                placeholder="11-character video ID"
                className={inputCls}
              />
            </div>
            <div className="flex flex-wrap items-end gap-4 pb-1">
              <label className="flex min-h-11 items-center gap-2 text-sm font-semibold text-ink/80">
                <input
                  type="checkbox"
                  checked={featured}
                  onChange={(e) => setFeatured(e.target.checked)}
                  className="h-4 w-4 accent-brand"
                />
                Featured
              </label>
              <label className="flex min-h-11 items-center gap-2 text-sm font-semibold text-ink/80">
                <input
                  type="checkbox"
                  checked={breaking}
                  onChange={(e) => setBreaking(e.target.checked)}
                  className="h-4 w-4 accent-brand"
                />
                Breaking
              </label>
              <label className="flex min-h-11 items-center gap-2 text-sm font-semibold text-ink/80">
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as "draft" | "published")}
                  className="rounded-md border border-black/10 px-2 py-1.5 text-sm"
                >
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                </select>
              </label>
            </div>
          </div>

          {/* Body blocks */}
          <div>
            <p className={labelCls}>Story body</p>
            <div className="space-y-3">
              {blocks.map((b, i) => (
                <div key={i} className="rounded-xl border border-black/10 p-3">
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <select
                      aria-label="Block type"
                      value={b.type}
                      onChange={(e) =>
                        updateBlock(i, { type: e.target.value as BlockDraft["type"] })
                      }
                      className="rounded-md border border-black/10 px-2 py-1.5 text-sm font-semibold"
                    >
                      <option value="p">Paragraph</option>
                      <option value="h2">Heading</option>
                      <option value="quote">Quote</option>
                      <option value="list">List (one item per line)</option>
                    </select>
                    <span className="text-xs font-semibold text-ink/40">
                      Block {i + 1}
                    </span>
                    <span className="ml-auto flex gap-1">
                      <button
                        type="button"
                        onClick={() => moveBlock(i, -1)}
                        disabled={i === 0}
                        className="rounded-md border border-black/10 px-2 py-1 text-xs font-semibold disabled:opacity-40"
                      >
                        ↑
                      </button>
                      <button
                        type="button"
                        onClick={() => moveBlock(i, 1)}
                        disabled={i === blocks.length - 1}
                        className="rounded-md border border-black/10 px-2 py-1 text-xs font-semibold disabled:opacity-40"
                      >
                        ↓
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setBlocks((prev) => prev.filter((_, idx) => idx !== i))
                        }
                        disabled={blocks.length === 1}
                        className="rounded-md border border-black/10 px-2 py-1 text-xs font-semibold text-brand disabled:opacity-40"
                      >
                        Remove
                      </button>
                    </span>
                  </div>
                  <textarea
                    value={b.text}
                    onChange={(e) => updateBlock(i, { text: e.target.value })}
                    rows={b.type === "list" ? 4 : 3}
                    placeholder={
                      b.type === "list"
                        ? "First item\nSecond item\nThird item"
                        : "Write here…"
                    }
                    className={inputCls}
                  />
                </div>
              ))}
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              {(
                [
                  ["p", "+ Paragraph"],
                  ["h2", "+ Heading"],
                  ["quote", "+ Quote"],
                  ["list", "+ List"],
                ] as const
              ).map(([type, label]) => (
                <button
                  key={type}
                  type="button"
                  onClick={() =>
                    setBlocks((prev) => [...prev, { type, text: "" } as BlockDraft])
                  }
                  className="rounded-md border border-black/10 px-3 py-1.5 text-xs font-semibold text-ink/70 hover:bg-mist"
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            <button
              onClick={() => save("published")}
              disabled={busy}
              className="rounded-md bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-dark disabled:opacity-60"
            >
              {busy ? "Saving…" : "Publish"}
            </button>
            <button
              onClick={() => save("draft")}
              disabled={busy}
              className="rounded-md border border-black/10 px-4 py-2 text-sm font-semibold text-ink/70 hover:bg-mist disabled:opacity-60"
            >
              Save draft
            </button>
            <button
              onClick={onClose}
              disabled={busy}
              className="ml-auto rounded-md px-4 py-2 text-sm font-semibold text-ink/50"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
