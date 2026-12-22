"use client";

import { useState } from "react";
import Link from "next/link";
import { SITE } from "@/lib/data";

/**
 * One-time first-administrator bootstrap. Works only with the PE_SETUP_TOKEN
 * and only while no administrator exists. Not linked from anywhere.
 */
export default function SetupPage() {
  const [token, setToken] = useState("");
  const [email, setEmail] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  const inputCls =
    "min-h-11 w-full rounded-md border border-black/10 bg-white px-3 py-2.5 text-base outline-none focus:border-brand sm:text-sm";

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/admin/bootstrap", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          token: token.trim(),
          email: email.trim(),
          password,
          display_name: displayName.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Setup failed.");
      setDone(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Setup failed.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex min-h-[70dvh] items-center justify-center bg-mist px-4 py-10">
      <div className="w-full max-w-sm rounded-2xl border border-black/10 bg-white p-6 shadow-card sm:p-8">
        <h1 className="text-xl font-extrabold text-ink">
          First administrator setup
        </h1>
        <p className="mt-1 text-sm text-ink/60">
          One-time bootstrap for {SITE.name}. Enter the setup token given to
          the site owner, then create the first administrator account. This
          closes permanently once an administrator exists.
        </p>

        {done ? (
          <div className="mt-5">
            <p className="rounded-md bg-green-50 px-3 py-2 text-sm font-semibold text-green-800">
              Administrator created for {email}. Sign in and you&apos;ll be
              asked to set a new password right away.
            </p>
            <Link
              href="/pe-access"
              className="mt-4 block rounded-md bg-brand px-4 py-2.5 text-center text-sm font-semibold text-white hover:bg-brand-dark"
            >
              Go to sign-in
            </Link>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="mt-5 space-y-3">
            <input
              value={token}
              onChange={(e) => setToken(e.target.value)}
              placeholder="Setup token"
              required
              className={inputCls}
            />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Administrator email"
              className={inputCls}
            />
            <input
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder="Display name (optional)"
              className={inputCls}
            />
            <input
              type="password"
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Temporary password (optional — blank = 12345678)"
              className={inputCls}
            />
            {error && (
              <p className="rounded-md bg-red-50 px-3 py-2 text-xs font-semibold text-red-700">
                {error}
              </p>
            )}
            <button
              type="submit"
              disabled={busy}
              className="flex min-h-11 w-full items-center justify-center rounded-md bg-brand px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark disabled:opacity-60"
            >
              {busy ? "Creating…" : "Create administrator"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
