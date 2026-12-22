"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { roleLabel, useAuth } from "@/lib/auth";
import { SITE } from "@/lib/data";

export default function LoginPage() {
  const { user, profile, loading, signIn } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [idleNotice, setIdleNotice] = useState(false);
  const [next, setNext] = useState<string | null>(null);
  const redirectedRef = useRef(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setNext(params.get("next"));
    if (params.get("reason") === "idle") setIdleNotice(true);
    try {
      if (sessionStorage.getItem("pe-idle-logout")) {
        sessionStorage.removeItem("pe-idle-logout");
        setIdleNotice(true);
      }
    } catch {
      /* ignore */
    }
  }, []);

  // Already signed in → send to the right home.
  useEffect(() => {
    if (loading || !user || !profile || redirectedRef.current) return;
    redirectedRef.current = true;
    const staff = profile.role === "admin" || profile.role === "editor";
    const dest = profile.must_change_password
      ? `/change-password${next ? `?next=${encodeURIComponent(next)}` : ""}`
      : next || (staff ? SITE.adminPath : "/account");
    router.replace(dest);
  }, [loading, user, profile, next, router]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const { error } = await signIn(email.trim(), password);
    setBusy(false);
    if (error) setError(error);
    // Success: the effect above performs the redirect once the
    // profile is loaded.
  }

  const inputCls =
    "min-h-11 w-full rounded-md border border-black/10 bg-white px-3 py-2.5 text-base outline-none focus:border-brand sm:text-sm";

  return (
    <div className="flex min-h-[70dvh] items-center justify-center bg-mist px-4 py-10">
      <form
        onSubmit={onSubmit}
        className="w-full max-w-sm rounded-2xl border border-black/10 bg-white p-6 shadow-card sm:p-8"
      >
        <div className="mb-6 flex items-center gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-lg text-white">
            👁
          </span>
          <div>
            <p className="text-sm font-extrabold text-ink">{SITE.name}</p>
            <p className="text-xs text-ink/50">Account sign-in — new accounts use default password 12345678</p>
          </div>
        </div>

        <h1 className="text-xl font-extrabold text-ink">Sign in</h1>
        {idleNotice && (
          <p className="mt-3 rounded-md bg-amber-50 px-3 py-2 text-xs font-medium text-amber-800">
            You were signed out after 5 minutes of inactivity on the Secure
            Desk. Please sign in again.
          </p>
        )}

        <div className="mt-5 space-y-3">
          <label className="block">
            <span className="mb-1 block text-xs font-semibold text-ink/70">
              Email
            </span>
            <input
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@thepubliceyemedia.com"
              className={inputCls}
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-xs font-semibold text-ink/70">
              Password
            </span>
            <input
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Your password"
              className={inputCls}
            />
          </label>
        </div>

        {error && (
          <p className="mt-3 rounded-md bg-red-50 px-3 py-2 text-xs font-semibold text-red-700">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={busy}
          className="mt-5 flex min-h-11 w-full items-center justify-center rounded-md bg-brand px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark disabled:opacity-60"
        >
          {busy ? "Signing in…" : "Sign in"}
        </button>

        <div className="mt-4 space-y-1 text-center text-xs text-ink/50">
          <p>
            Accounts are created by the newsroom administrator.{" "}
            {profile
              ? `Signed in as ${profile.email} (${roleLabel(profile.role)}).`
              : "No public registration."}
          </p>
          <p>
            Forgot your password? Ask the administrator to reset it for you.
          </p>
          <p>
            <Link href="/" className="font-semibold text-brand hover:underline">
              ← Back to the news site
            </Link>
          </p>
        </div>
      </form>
    </div>
  );
}
