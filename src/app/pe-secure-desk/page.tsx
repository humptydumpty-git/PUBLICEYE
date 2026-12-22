"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CATEGORIES, SITE, getCategory } from "@/lib/data";
import { StaffArticle } from "@/lib/types";
import { roleLabel, useAuth } from "@/lib/auth";
import UsersManager from "@/components/UsersManager";
import ArticleEditor from "@/components/ArticleEditor";

function Stat({ label, value }: { label: string; value: number | string }) {
  return (
    <div className="rounded-xl border border-black/10 bg-white p-5">
      <p className="text-3xl font-extrabold text-ink">{value}</p>
      <p className="mt-1 text-sm text-ink/60">{label}</p>
    </div>
  );
}

export default function AdminPage() {
  const { user, profile, loading, isStaff, signOut, getAccessToken } = useAuth();
  const router = useRouter();
  const [tab, setTab] = useState<
    "dashboard" | "posts" | "categories" | "comments" | "users"
  >("dashboard");
  const [posts, setPosts] = useState<StaffArticle[]>([]);
  const [postsLoading, setPostsLoading] = useState(false);
  const [postsError, setPostsError] = useState("");
  const [editor, setEditor] = useState<StaffArticle | null | undefined>(undefined); // undefined = closed
  const [deletingId, setDeletingId] = useState<string | null>(null);

  // Real authentication gate: signed-in staff only (admin/editor).
  // Reader accounts are denied; signed-out visitors go to /pe-access.
  const isAdmin = profile?.role === "admin";
  useEffect(() => {
    if (!loading && !user) {
      router.replace(`/pe-access?next=${encodeURIComponent(SITE.adminPath)}`);
    }
  }, [loading, user, router]);

  const loadPosts = useCallback(async () => {
    setPostsLoading(true);
    setPostsError("");
    try {
      const token = await getAccessToken();
      const res = await fetch("/api/staff/articles", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error(`Failed to load posts (${res.status})`);
      const data = await res.json();
      setPosts(data.articles ?? []);
    } catch (e) {
      setPostsError(e instanceof Error ? e.message : "Failed to load posts");
    } finally {
      setPostsLoading(false);
    }
  }, [getAccessToken]);

  useEffect(() => {
    if (isStaff) loadPosts();
  }, [isStaff, loadPosts]);

  const removePost = async (post: StaffArticle) => {
    if (
      !window.confirm(
        `Delete “${post.title}” permanently? This cannot be undone.`
      )
    )
      return;
    setDeletingId(post.id);
    try {
      const token = await getAccessToken();
      const res = await fetch(`/api/staff/articles/${post.id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error(`Delete failed (${res.status})`);
      setPosts((prev) => prev.filter((p) => p.id !== post.id));
    } catch (e) {
      setPostsError(e instanceof Error ? e.message : "Delete failed");
    } finally {
      setDeletingId(null);
    }
  };

  if (loading || !user) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-mist px-4">
        <p className="text-sm font-semibold text-ink/60">
          Checking your session…
        </p>
      </div>
    );
  }

  if (!isStaff) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-mist px-4">
        <div className="w-full max-w-sm rounded-2xl border border-black/10 bg-white p-8 text-center shadow-card">
          <p className="text-4xl" aria-hidden>🔒</p>
          <h1 className="mt-3 text-xl font-extrabold text-ink">Newsroom access only</h1>
          <p className="mt-2 text-sm text-ink/60">
            You&apos;re signed in
            {profile ? ` as ${profile.email} (${roleLabel(profile.role)})` : ""},
            but the Secure Desk is reserved for administrators and editors.
          </p>
          <div className="mt-5 flex flex-col gap-2">
            <Link href="/account" className="rounded-md bg-brand px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark">My account</Link>
            <Link href="/" className="rounded-md border border-black/10 px-4 py-2.5 text-sm font-semibold text-ink/70 hover:bg-mist">Back to site</Link>
          </div>
        </div>
      </div>
    );
  }

  const publishedCount = posts.filter((p) => p.status === "published").length;
  const draftCount = posts.length - publishedCount;
  const breakingCount = posts.filter(
    (p) => p.status === "published" && p.breaking
  ).length;

  const newPostButton = (
    <button
      onClick={() => setEditor(null)}
      className="rounded-md bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-dark"
    >
      + New Post
    </button>
  );

  return (
    <div className="min-h-[80vh] bg-mist">
      <div className="border-b border-black/10 bg-ink text-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand">
              👁
            </span>
            <span className="text-sm font-bold">
              Secure Desk · {SITE.adminPath}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden text-xs text-white/60 md:block">
              {profile?.email} · {profile ? roleLabel(profile.role) : ""}
            </span>
            <Link href="/change-password" className="text-xs font-semibold text-white/70 hover:text-white">
              Change password
            </Link>
            <button
              onClick={async () => { await signOut(); router.replace("/"); router.refresh(); }}
              className="text-xs font-semibold text-white/70 hover:text-white"
            >
              Sign out
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-5xl gap-6 px-4 py-8 md:grid-cols-[200px_1fr]">
        {/* Sidebar */}
        <nav className="flex gap-2 overflow-x-auto md:flex-col md:overflow-visible">
          {(
            [
              ["dashboard", "Dashboard"],
              ["posts", "Posts"],
              ["categories", "Categories"],
              ["comments", "Comments"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={`whitespace-nowrap rounded-md px-3 py-2 text-left text-sm font-semibold transition-colors ${
                tab === id
                  ? "bg-brand text-white"
                  : "bg-white text-ink/70 hover:bg-black/5"
              }`}
            >
              {label}
            </button>
          ))}
          {isAdmin && (
            <button
              onClick={() => setTab("users")}
              className={`whitespace-nowrap rounded-md px-3 py-2 text-left text-sm font-semibold transition-colors ${tab === "users" ? "bg-brand text-white" : "bg-white text-ink/70 hover:bg-black/5"}`}
            >
              Users
            </button>
          )}
          <Link
            href="/"
            className="whitespace-nowrap rounded-md px-3 py-2 text-left text-sm font-semibold text-ink/50 hover:text-brand"
          >
            ← View site
          </Link>
        </nav>

        {/* Content */}
        <div>
          {tab === "dashboard" && (
            <div>
              <div className="mb-5 flex items-center justify-between">
                <h1 className="text-2xl font-extrabold text-ink">Dashboard</h1>
                {newPostButton}
              </div>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                <Stat label="Published posts" value={publishedCount} />
                <Stat label="Drafts" value={draftCount} />
                <Stat label="Breaking stories" value={breakingCount} />
                <Stat label="Categories" value={CATEGORIES.length} />
              </div>
              <p className="mt-6 rounded-xl border border-dashed border-black/15 bg-white p-5 text-sm text-ink/60">
                Welcome back{profile?.display_name ? `, ${profile.display_name}` : ""}. You&apos;re signed in as{" "}
                <span className="font-semibold text-ink">{profile?.email}</span> ({profile ? roleLabel(profile.role) : ""}).
                Use the menu to manage posts, categories and comments{isAdmin ? ", and user accounts under Users" : ""}.
                For security, this desk signs you out after 5 minutes of inactivity. Articles publish to the live site from here.
              </p>
            </div>
          )}

          {tab === "posts" && (
            <div>
              <div className="mb-5 flex items-center justify-between">
                <h1 className="text-2xl font-extrabold text-ink">Posts</h1>
                {newPostButton}
              </div>
              {postsError && (
                <p className="mb-4 rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-brand">
                  {postsError}
                </p>
              )}
              {postsLoading ? (
                <p className="rounded-xl border border-black/10 bg-white p-6 text-sm text-ink/60">
                  Loading posts…
                </p>
              ) : posts.length === 0 ? (
                <p className="rounded-xl border border-dashed border-black/15 p-8 text-center text-sm text-ink/50">
                  No articles yet. Publish your first story with “New Post”.
                </p>
              ) : (
                <div className="overflow-x-auto rounded-xl border border-black/10 bg-white">
                  <table className="w-full min-w-[560px] text-sm">
                    <thead className="bg-mist text-left text-ink/60">
                      <tr>
                        <th className="px-4 py-3 font-semibold">Title</th>
                        <th className="px-4 py-3 font-semibold">Category</th>
                        <th className="px-4 py-3 font-semibold">Status</th>
                        <th className="px-4 py-3 font-semibold">Updated</th>
                        <th className="px-4 py-3 font-semibold">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {posts.map((p) => (
                        <tr key={p.id} className="border-t border-black/5">
                          <td className="px-4 py-3 font-medium text-ink">
                            {p.title}
                            {p.featured && (
                              <span className="ml-2 text-xs font-bold text-brand">★</span>
                            )}
                          </td>
                          <td className="px-4 py-3 text-ink/60">
                            {getCategory(p.category).name}
                          </td>
                          <td className="px-4 py-3">
                            {p.status === "published" ? (
                              <span className="rounded-full bg-green-100 px-2 py-0.5 text-xs font-semibold text-green-700">
                                Published
                              </span>
                            ) : (
                              <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-700">
                                Draft
                              </span>
                            )}
                          </td>
                          <td className="px-4 py-3 text-ink/60">
                            {new Date(p.updated_at).toLocaleDateString("en-GB", {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            })}
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex gap-3">
                              <button
                                onClick={() => setEditor(p)}
                                className="text-brand hover:underline"
                              >
                                Edit
                              </button>
                              {p.status === "published" && (
                                <Link
                                  href={`/article/${p.slug}`}
                                  target="_blank"
                                  className="text-ink/60 hover:underline"
                                >
                                  View
                                </Link>
                              )}
                              <button
                                onClick={() => removePost(p)}
                                disabled={deletingId === p.id}
                                className="text-red-600 hover:underline disabled:opacity-50"
                              >
                                {deletingId === p.id ? "Deleting…" : "Delete"}
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {tab === "categories" && (
            <div>
              <h1 className="mb-5 text-2xl font-extrabold text-ink">
                Categories
              </h1>
              <div className="grid gap-3 sm:grid-cols-2">
                {CATEGORIES.map((c) => (
                  <div
                    key={c.slug}
                    className="rounded-xl border border-black/10 bg-white p-4"
                  >
                    <p className="font-bold text-ink">{c.name}</p>
                    <p className="mt-1 text-xs text-ink/50">/{c.slug}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "comments" && (
            <div>
              <h1 className="mb-5 text-2xl font-extrabold text-ink">
                Comment moderation
              </h1>
              <p className="rounded-xl border border-dashed border-black/15 bg-white p-6 text-sm leading-relaxed text-ink/60">
                Reader comments are currently stored in each visitor&apos;s
                browser (localStorage) while the comments backend is being
                built, so there is nothing for staff to moderate here yet.
                Once comments move to Supabase, approval and deletion will
                appear in this panel.
              </p>
            </div>
          )}
          {tab === "users" && isAdmin && <UsersManager />}
        </div>
      </div>

      {editor !== undefined && (
        <ArticleEditor
          initial={editor}
          authorDefault={
            profile?.display_name || profile?.email || "Public Eye Desk"
          }
          onClose={() => setEditor(undefined)}
          onSaved={() => {
            setEditor(undefined);
            loadPosts();
          }}
        />
      )}
    </div>
  );
}
