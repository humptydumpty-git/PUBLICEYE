"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { roleLabel, useAuth } from "@/lib/auth";
import { SITE } from "@/lib/data";

export default function AccountPage() {
  const { user, profile, loading, isStaff, signOut } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) router.replace("/login?next=%2Faccount");
  }, [loading, user, router]);

  if (loading || !user) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center bg-mist px-4">
        <p className="text-sm font-semibold text-ink/60">Loading…</p>
      </div>
    );
  }

  const initial = (profile?.display_name || profile?.email || user.email || "?")
    .trim()
    .charAt(0)
    .toUpperCase();

  return (
    <div className="bg-mist">
      <div className="mx-auto max-w-2xl px-4 py-10">
        <div className="rounded-2xl border border-black/10 bg-white p-8 shadow-card">
          <div className="flex items-center gap-4">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand text-2xl font-extrabold text-white">
              {initial}
            </span>
            <div>
              <h1 className="text-2xl font-extrabold text-ink">
                {profile?.display_name || "Your account"}
              </h1>
              <p className="text-sm text-ink/60">{profile?.email || user.email}</p>
              {profile && (
                <span className="mt-1 inline-block rounded-full bg-mist px-2.5 py-0.5 text-xs font-bold text-brand">
                  {roleLabel(profile.role)}
                </span>
              )}
            </div>
          </div>

          <div className="mt-6 space-y-3 border-t border-black/5 pt-6 text-sm">
            <p className="text-ink/70">
              Welcome to {SITE.name}. Manage your password and, for newsroom
              staff, jump straight to the Secure Desk.
            </p>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <Link
              href="/change-password"
              className="rounded-md bg-brand px-4 py-3 text-center text-sm font-semibold text-white hover:bg-brand-dark"
            >
              Change password
            </Link>
            {isStaff && (
              <Link
                href={SITE.adminPath}
                className="rounded-md bg-ink px-4 py-3 text-center text-sm font-semibold text-white hover:bg-black"
              >
                Open Secure Desk
              </Link>
            )}
            <Link
              href="/"
              className="rounded-md border border-black/10 px-4 py-3 text-center text-sm font-semibold text-ink/80 hover:bg-mist"
            >
              Back to the news site
            </Link>
            <button
              type="button"
              onClick={async () => {
                await signOut();
                router.replace("/login");
                router.refresh();
              }}
              className="rounded-md border border-black/10 px-4 py-3 text-sm font-semibold text-ink/80 hover:bg-red-50 hover:text-brand"
            >
              Sign out
            </button>
          </div>

          <p className="mt-5 text-xs text-ink/50">
            Forgot a password on a colleague&apos;s account? Only the
            administrator can reset it — from the Secure Desk → Users.
          </p>
        </div>
      </div>
    </div>
  );
}
