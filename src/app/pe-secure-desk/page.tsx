"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ARTICLES,
  CATEGORIES,
  SITE,
  getCategory,
} from "@/lib/data";
import { CategorySlug } from "@/lib/types";
import { roleLabel, useAuth } from "@/lib/auth";
import IdleLogout from "@/components/IdleLogout";
import UsersManager from "@/components/UsersManager";

function Stat({ label, value }: { label: string; value: number | string }) {
  return (
    <div className="rounded-xl border border-black/10 bg-white p-5">
      <p className="text-3xl font-extrabold text-ink">{value}</p>
      <p className="mt-1 text-sm text-ink/60">{label}</p>
    </div>
  );
}

export default function AdminPage() {
  const { user, profile, loading, isStaff, signOut } = useAuth();
  const router = useRouter();
  const [tab, setTab] = useState<
    "dashboard" | "posts" | "categories" | "comments" | "users"
  >("dashboard");
  const [editing, setEditing] = useState(false);

  // Demo-only mutable copies so the prototype feels interactive.
  const [posts, setPosts] = useState(ARTICLES);
  const [comments, setComments] = useState(
    ARTICLES.flatMap((a) =>
      a.comments.map((c) => ({ ...c, articleTitle: a.title }))
    )
  );

  // Real authentication gate: signed-in staff only (admin/editor).
  // Reader accounts are denied; signed-out visitors go to /login.
  const isAdmin = profile?.role === "admin";
  useEffect(() => {
    if (!loading && !user) {
      router.replace(`/login?next=${encodeURIComponent(SITE.adminPath)}`);
    }
  }, [loading, user, router]);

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

  const pending = comments.filter((c) => !c.approved).length;

  return (
    <div className="min-h-[80vh] bg-mist">
      <IdleLogout />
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
              onClick={async () => { await signOut(); router.replace("/login"); router.refresh(); }}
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
          {([
            ["dashboard", "Dashboard"],
            ["posts", "Posts"],
            ["categories", "Categories"],
            ["comments", "Comments"],
          ] as const).map(([id, label]) => (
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
              {id === "comments" && pending > 0 && (
                <span className="ml-2 rounded-full bg-brand-light px-1.5 text-xs">
                  {pending}
                </span>
              )}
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
                <button
                  onClick={() => setEditing(true)}
                  className="rounded-md bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-dark"
                >
                  + New Post
                </button>
              </div>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                <Stat label="Published posts" value={posts.length} />
                <Stat label="Categories" value={CATEGORIES.length} />
                <Stat label="Comments" value={comments.length} />
                <Stat label="Pending mod." value={pending} />
              </div>
              <p className="mt-6 rounded-xl border border-dashed border-black/15 bg-white p-5 text-sm text-ink/60">
                Welcome back{profile?.display_name ? `, ${profile.display_name}` : ""}. You&apos;re signed in as{" "}
                <span className="font-semibold text-ink">{profile?.email}</span> ({profile ? roleLabel(profile.role) : ""}).
                Use the menu to manage posts, categories and comments{isAdmin ? ", and user accounts under Users" : ""}.
                For security, this desk signs you out after 5 minutes of inactivity. Content still runs on demo data — changes here are session-only.
              </p>
            </div>
          )}

          {tab === "posts" && (
            <div>
              <div className="mb-5 flex items-center justify-between">
                <h1 className="text-2xl font-extrabold text-ink">Posts</h1>
                <button
                  onClick={() => setEditing(true)}
                  className="rounded-md bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-dark"
                >
                  + New Post
                </button>
              </div>
              <div className="overflow-hidden rounded-xl border border-black/10 bg-white">
                <table className="w-full text-sm">
                  <thead className="bg-mist text-left text-ink/60">
                    <tr>
                      <th className="px-4 py-3 font-semibold">Title</th>
                      <th className="px-4 py-3 font-semibold">Category</th>
                      <th className="px-4 py-3 font-semibold">Status</th>
                      <th className="px-4 py-3 font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {posts.map((p) => (
                      <tr key={p.id} className="border-t border-black/5">
                        <td className="px-4 py-3 font-medium text-ink">
                          {p.title}
                        </td>
                        <td className="px-4 py-3 text-ink/60">
                          {getCategory(p.category).name}
                        </td>
                        <td className="px-4 py-3">
                          <span className="rounded-full bg-green-100 px-2 py-0.5 text-xs font-semibold text-green-700">
                            Published
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <button className="text-brand hover:underline">
                            Edit
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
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
              <ul className="space-y-3">
                {comments.map((c) => (
                  <li
                    key={c.id}
                    className="rounded-xl border border-black/10 bg-white p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-sm font-bold text-ink">{c.author}</p>
                        <p className="text-xs text-ink/50">{c.articleTitle}</p>
                        <p className="mt-2 text-sm text-ink/80">{c.text}</p>
                      </div>
                      <div className="flex shrink-0 flex-col gap-2">
                        {!c.approved ? (
                          <button
                            onClick={() =>
                              setComments((prev) =>
                                prev.map((x) =>
                                  x.id === c.id ? { ...x, approved: true } : x
                                )
                              )
                            }
                            className="rounded-md bg-green-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-green-700"
                          >
                            Approve
                          </button>
                        ) : (
                          <span className="rounded-md bg-green-100 px-3 py-1.5 text-xs font-semibold text-green-700">
                            Approved
                          </span>
                        )}
                        <button
                          onClick={() =>
                            setComments((prev) =>
                              prev.filter((x) => x.id !== c.id)
                            )
                          }
                          className="rounded-md bg-black/5 px-3 py-1.5 text-xs font-semibold text-ink/70 hover:bg-red-50 hover:text-brand"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {tab === "users" && isAdmin && <UsersManager />}
        </div>
      </div>

      {/* Post editor modal (demo) */}
      {editing && (
        <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/50 p-4">
          <div className="my-8 w-full max-w-2xl rounded-2xl bg-white p-6 shadow-lift">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-extrabold text-ink">New Post</h2>
              <button
                onClick={() => setEditing(false)}
                className="text-ink/50 hover:text-ink"
              >
                ✕
              </button>
            </div>
            <div className="space-y-3">
              <input
                placeholder="Headline"
                className="w-full rounded-md border border-black/10 bg-white px-3 py-2.5 text-sm outline-none focus:border-brand"
              />
              <textarea
                rows={5}
                placeholder="Body…"
                className="w-full rounded-md border border-black/10 bg-white px-3 py-2.5 text-sm outline-none focus:border-brand"
              />
              <div className="grid grid-cols-2 gap-3">
                <select className="rounded-md border border-black/10 bg-white px-3 py-2.5 text-sm outline-none focus:border-brand">
                  {CATEGORIES.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.name}
                    </option>
                  ))}
                </select>
                <input
                  placeholder="YouTube URL (optional)"
                  className="rounded-md border border-black/10 bg-white px-3 py-2.5 text-sm outline-none focus:border-brand"
                />
              </div>
              <div className="flex gap-2 pt-2">
                <button className="rounded-md bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-dark">
                  Publish
                </button>
                <button className="rounded-md border border-black/10 px-4 py-2 text-sm font-semibold text-ink/70">
                  Save draft
                </button>
                <button
                  onClick={() => setEditing(false)}
                  className="ml-auto rounded-md px-4 py-2 text-sm font-semibold text-ink/50"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
