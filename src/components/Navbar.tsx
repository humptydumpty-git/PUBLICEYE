"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import { CATEGORIES, SITE } from "@/lib/data";
import { roleLabel, useAuth } from "@/lib/auth";

function AccountMenu({ onNavigate }: { onNavigate?: () => void }) {
  const { user, profile, loading, isStaff, signOut } = useAuth();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  if (loading) return <span className="h-9 w-20 animate-pulse rounded-md bg-mist" />;

  if (!user) {
    return (
      <Link
        href="/login"
        onClick={onNavigate}
        className="rounded-md bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-dark"
      >
        Sign in
      </Link>
    );
  }

  const label = profile?.display_name || profile?.email || user.email || "Account";
  const initial = label.trim().charAt(0).toUpperCase();

  async function handleSignOut() {
    setOpen(false);
    onNavigate?.();
    await signOut();
    router.replace("/login");
    router.refresh();
  }

  const itemCls =
    "block px-4 py-2.5 text-sm font-medium text-ink/80 hover:bg-mist hover:text-brand";

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 rounded-full border border-black/10 bg-white py-1 pl-1 pr-3 text-sm font-semibold text-ink hover:border-brand"
        aria-haspopup="menu"
        aria-expanded={open}
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand text-xs font-extrabold text-white">
          {initial}
        </span>
        <span className="hidden max-w-28 truncate sm:block">{label}</span>
        <span aria-hidden className="text-[10px] text-ink/50">▾</span>
      </button>

      {open && (
        <>
          <button
            type="button"
            aria-label="Close account menu"
            className="fixed inset-0 z-40 cursor-default"
            onClick={() => setOpen(false)}
          />
          <div className="absolute right-0 z-50 mt-2 w-56 overflow-hidden rounded-xl border border-black/10 bg-white py-1 shadow-lift">
            <div className="border-b border-black/5 px-4 py-3">
              <p className="truncate text-sm font-bold text-ink">{label}</p>
              <p className="truncate text-xs text-ink/50">
                {profile?.email || user.email}
                {profile ? ` · ${roleLabel(profile.role)}` : ""}
              </p>
            </div>
            <Link href="/account" className={itemCls} onClick={() => { setOpen(false); onNavigate?.(); }}>
              My account
            </Link>
            <Link href="/change-password" className={itemCls} onClick={() => { setOpen(false); onNavigate?.(); }}>
              Change password
            </Link>
            {isStaff && (
              <Link href={SITE.adminPath} className={itemCls} onClick={() => { setOpen(false); onNavigate?.(); }}>
                Secure Desk
              </Link>
            )}
            <button
              type="button"
              onClick={handleSignOut}
              className="block w-full px-4 py-2.5 text-left text-sm font-medium text-ink/80 hover:bg-red-50 hover:text-brand"
            >
              Sign out
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [today, setToday] = useState("");

  useEffect(() => {
    setToday(
      new Date().toLocaleDateString("en-GB", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "Africa/Accra",
      })
    );
  }, []);

  const navItems = [
    { label: "Home", href: "/" },
    ...CATEGORIES.map((c) => ({
      label: c.name,
      href: `/category/${c.slug}`,
    })),
    { label: "▶ Watch", href: "/#public-eye-tv" },
  ];

  return (
    <>
      {/* Date / utility bar (MyJoyOnline-style newspaper masthead strip) */}
      <div className="bg-ink text-white">
        <div className="mx-auto flex max-w-site items-center justify-between gap-4 px-4 py-1.5 text-xs">
          <span className="truncate font-medium text-white/80">
            {today ? `${today} · Accra, Ghana` : SITE.tagline}
          </span>
          <span className="hidden shrink-0 font-semibold tracking-wide text-brand-light sm:block">
            {SITE.tagline}
          </span>
          <span className="hidden shrink-0 text-white/60 md:block">
            {SITE.domain}
          </span>
        </div>
      </div>

      <header className="sticky top-0 z-50 bg-white/95 shadow-sm backdrop-blur">
        {/* Masthead row */}
        <div className="mx-auto flex max-w-site items-center justify-between gap-3 px-4 py-3">
          <Link href="/" aria-label={`${SITE.name} — home`} className="shrink-0">
            <Logo width={180} />
          </Link>

          <div className="flex items-center gap-2 sm:gap-3">
            <form action="/search" method="get" className="hidden items-center md:flex">
              <input
                type="search"
                name="q"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search news…"
                className="w-36 rounded-l-md border border-black/10 bg-mist px-3 py-2 text-sm outline-none focus:border-brand lg:w-44"
              />
              <button
                type="submit"
                className="rounded-r-md bg-brand px-3 py-2 text-sm font-semibold text-white hover:bg-brand-dark"
              >
                Go
              </button>
            </form>

            <AccountMenu />

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="rounded-md p-2 text-ink lg:hidden"
              aria-label="Toggle menu"
            >
              <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current">
                {open ? (
                  <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Section navigation bar (CDR-style clarity, horizontal scroll) */}
        <nav className="hidden bg-ink lg:block" aria-label="Sections">
          <div className="no-scrollbar mx-auto flex max-w-site items-center gap-1 overflow-x-auto px-4">
            {navItems.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : item.href.startsWith("/category") &&
                    pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`whitespace-nowrap border-b-[3px] px-3 py-2.5 text-sm font-semibold transition-colors ${
                    active
                      ? "border-brand text-white"
                      : "border-transparent text-white/75 hover:border-brand-light hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </nav>

        {/* Mobile menu */}
        {open && (
          <nav className="border-t border-black/5 bg-white px-4 py-2 lg:hidden" aria-label="Mobile sections">
            <div className="flex flex-col">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="border-b border-black/5 py-2.5 text-sm font-semibold text-ink/80 hover:text-brand"
                >
                  {item.label}
                </Link>
              ))}
              <form action="/search" method="get" className="flex py-3">
                <input
                  type="search"
                  name="q"
                  placeholder="Search news…"
                  className="w-full rounded-l-md border border-black/10 bg-mist px-3 py-2 text-sm outline-none focus:border-brand"
                />
                <button
                  type="submit"
                  className="rounded-r-md bg-brand px-4 text-sm font-semibold text-white"
                >
                  Go
                </button>
              </form>
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
