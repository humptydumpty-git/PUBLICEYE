"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth";
import { SITE } from "@/lib/data";

/**
 * Change-password screen. Used both for the mandatory change at first
 * login (must_change_password = true — the app funnels users here) and
 * for voluntary changes from the account menu / Secure Desk.
 */
export default function ChangePasswordPage() {
  const { user, profile, loading, refreshProfile, isStaff, getAccessToken } = useAuth();
  const router = useRouter();
  const [current, setCurrent] = useState("");
  const [next1, setNext1] = useState("");
  const [next2, setNext2] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [next, setNext] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setNext(params.get("next"));
  }, []);

  useEffect(() => {
    if (!loading && !user) {
      router.replace("/pe-access?next=%2Fchange-password");
    }
  }, [loading, user, router]);

  const forced = profile?.must_change_password ?? false;

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (next1.length < 8) {
      setError("New password must be at least 8 characters.");
      return;
    }
    if (next1 !== next2) {
      setError("New passwords do not match.");
      return;
    }
    if (current && current === next1) {
      setError("Your new password must be different from the current one.");
      return;
    }
    if (!current) {
      setError("Enter your current password to confirm this change.");
      return;
    }
    setBusy(true);
    const token = await getAccessToken();
    const res = await fetch("/api/me/change-password", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ currentPassword: current, newPassword: next1 }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setBusy(false);
      setError(data.error || "Could not change password.");
      return;
    }
    // Server verified the current password and cleared the forced flag.
    await refreshProfile();
    const dest =
      next && next !== "/change-password"
        ? next
        : isStaff
          ? SITE.adminPath
          : "/account";
    router.replace(dest);
    router.refresh();
  }

  const inputCls =
    "min-h-11 w-full rounded-md border border-black/10 bg-white px-3 py-2.5 text-base outline-none focus:border-brand sm:text-sm";

  if (loading || !user) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-mist px-4">
        <p className="text-sm font-semibold text-ink/60">Loading…</p>
      </div>
    );
  }

  return (
    <div className="flex min-h-[70dvh] items-center justify-center bg-mist px-4 py-10">
      <form
        onSubmit={onSubmit}
        className="w-full max-w-sm rounded-2xl border border-black/10 bg-white p-6 shadow-card sm:p-8"
      >
        <h1 className="text-xl font-extrabold text-ink">
          {forced ? "Set a new password" : "Change password"}
        </h1>
        <p className="mt-1 text-sm text-ink/60">
          {forced
            ? "This is your first login (default password 12345678, or your password was reset by the administrator), so you must choose a new password before continuing."
            : "Choose a new password for your account. You'll stay signed in."}
        </p>

        <div className="mt-5 space-y-3">
          <label className="block">
            <span className="mb-1 block text-xs font-semibold text-ink/70">
              Current password
            </span>
            <input
              type="password"
              required
              autoComplete="current-password"
              value={current}
              onChange={(e) => setCurrent(e.target.value)}
              placeholder="Current password"
              className={inputCls}
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-xs font-semibold text-ink/70">
              New password
            </span>
            <input
              type="password"
              required
              autoComplete="new-password"
              value={next1}
              onChange={(e) => setNext1(e.target.value)}
              placeholder="At least 8 characters"
              className={inputCls}
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-xs font-semibold text-ink/70">
              Confirm new password
            </span>
            <input
              type="password"
              required
              autoComplete="new-password"
              value={next2}
              onChange={(e) => setNext2(e.target.value)}
              placeholder="Repeat the new password"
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
          {busy ? "Updating…" : forced ? "Set password & continue" : "Update password"}
        </button>

        {!forced && (
          <button
            type="button"
            onClick={() => router.back()}
            className="mt-3 w-full text-sm font-semibold text-ink/60 hover:text-ink"
          >
            Cancel
          </button>
        )}
      </form>
    </div>
  );
}
