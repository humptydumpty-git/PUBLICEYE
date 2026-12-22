"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Logo from "./Logo";
import { CATEGORIES, SITE } from "@/lib/data";
import { roleLabel, useAuth } from "@/lib/auth";

function AccountMenu({ onNavigate }: { onNavigate?: () => void }) {
  const { user, profile, loading, isStaff, signOut } = useAuth();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  // The menu is a real popup: close it with Escape. Hooks must run in the
  // same order on every render, so this stays above the early returns.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (loading) return <span className="h-11 w-20 animate-pulse rounded-md bg-mist" />;

  // Signed-out visitors see no sign-in entry point: access is by direct
  // URL only (/pe-access), so the login is never advertised publicly.
  if (!user) return null;

  const label = profile?.display_name || profile?.email || user.email || "Account";
  const initial = label.trim().charAt(0).toUpperCase();

  async function handleSignOut() {
    setOpen(false);
    onNavigate?.();
    await signOut();
    router.replace("/");
    router.refresh();
  }

  const itemCls =
    "block px-4 py-3 text-sm font-medium text-ink/80 hover:bg-mist hover:text-brand";

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex min-h-11 items-center gap-2 rounded-full border border-black/10 bg-white py-1 pl-1 pr-3 text-sm font-semibold text-ink hover:border-brand"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls="account-menu"
      >
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand text-xs font-extrabold text-white">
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
          <div
            id="account-menu"
            role="menu"
            className="absolute right-0 z-50 mt-2 w-56 overflow-hidden rounded-xl border border-black/10 bg-white py-1 shadow-lift"
          >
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
              className="block w-full px-4 py-3 text-left text-sm font-medium text-ink/80 hover:bg-red-50 hover:text-brand"
            >
              Sign out
            </button>
          </div>
        </>
      )}
    </div>
  );
}

const SEARCH_INPUT =
  "w-full rounded-l-md border border-black/10 bg-mist px-3 py-2.5 text-base outline-none focus:border-brand sm:text-sm";
const SEARCH_BUTTON =
  "flex min-h-11 shrink-0 items-center rounded-r-md bg-brand px-3.5 text-sm font-semibold text-white hover:bg-brand-dark sm:px-4";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [today, setToday] = useState("");
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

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

  // Close the mobile menu with Escape / when tapping outside it.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onClick = (e: MouseEvent) => {
      // The toggle button itself is outside the panel: exempt it, or its
      // mousedown closes the menu and the following click re-opens it.
      if (
        menuRef.current &&
        !menuRef.current.contains(e.target as Node) &&
        toggleRef.current &&
        !toggleRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  // Close the menu whenever the route changes.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Nav (curated) for the horizontal bar; ALL categories for the phone menu
  // so Health / Education / Technology / Crime & Justice are reachable too.
  const navItems = [
    { label: "Home", href: "/" },
    ...CATEGORIES.filter((c) => c.nav).map((c) => ({
      label: c.name,
      href: `/category/${c.slug}`,
    })),
    { label: "▶ Watch", href: "/#public-eye-tv" },
  ];
  const mobileItems = [
    { label: "Home", href: "/" },
    ...CATEGORIES.map((c) => ({ label: c.name, href: `/category/${c.slug}` })),
    { label: "▶ Watch", href: "/#public-eye-tv" },
  ];

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : href.startsWith("/category") && pathname.startsWith(href);

  return (
    <>
      {/* Date / utility bar (MyJoyOnline-style newspaper masthead strip) */}
      <div className="bg-ink text-white">
        <div className="mx-auto flex max-w-site items-center justify-between gap-4 px-4 py-2 text-xs sm:px-6">
          <span className="truncate font-medium text-white/80">
            {today ? `${today} · Accra, Ghana` : SITE.tagline}
          </span>
          <span className="hidden shrink-0 font-semibold tracking-wide text-brand-light sm:block">
            {SITE.tagline}
          </span>
          <span className="hidden shrink-0 text-white/60 lg:block">
            {SITE.domain}
          </span>
        </div>
      </div>

      <header className="sticky top-0 z-50 bg-white/95 shadow-sm backdrop-blur">
        {/* Masthead row — logo shrinks on phones so it never overflows. */}
        <div className="mx-auto flex max-w-site items-center justify-between gap-2 px-4 py-1.5 sm:gap-3 sm:px-6 sm:py-2">
          <Link href="/" aria-label={`${SITE.name} — home`} className="shrink-0">
            <Logo width={180} withLink={false} className="w-28 sm:w-36" />
          </Link>

          <div className="flex items-center gap-1.5 sm:gap-3">
            <form action="/search" method="get" className="hidden items-center sm:flex">
              <input
                type="search"
                name="q"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search news…"
                aria-label="Search news"
                className={`${SEARCH_INPUT} w-32 sm:w-36 lg:w-44`}
              />
              <button type="submit" className={SEARCH_BUTTON}>
                Go
              </button>
            </form>

            <AccountMenu />

            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="flex min-h-11 min-w-11 items-center justify-center rounded-md p-2.5 text-ink md:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden>
                {open ? (
                  <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Section navigation bar — visible from tablet up; horizontally
            scrollable so all sections stay reachable without a wrap. */}
        <nav className="hidden bg-ink md:block" aria-label="Sections">
          <div className="no-scrollbar mx-auto flex max-w-site items-center gap-1 overflow-x-auto px-4 sm:px-6">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`flex min-h-11 items-center whitespace-nowrap border-b-[3px] px-3 text-sm font-semibold transition-colors ${
                  isActive(item.href)
                    ? "border-brand text-white"
                    : "border-transparent text-white/75 hover:border-brand-light hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>

        {/* Phone menu — every section, large tap targets, scrollable. */}
        {open && (
          <div ref={menuRef} className="md:hidden">
            <nav
              id="mobile-menu"
              aria-label="Mobile sections"
              className="max-h-[calc(100dvh-8rem)] overflow-y-auto border-t border-black/5 bg-white px-4 py-2 shadow-lift"
            >
              <div className="flex flex-col">
                {mobileItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={`flex min-h-11 items-center border-b border-black/5 py-2.5 text-[15px] font-semibold ${
                      isActive(item.href) ? "text-brand" : "text-ink/80 hover:text-brand"
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
                <form action="/search" method="get" className="flex py-3">
                  <input
                    type="search"
                    name="q"
                    placeholder="Search news…"
                    aria-label="Search news"
                    className={SEARCH_INPUT}
                  />
                  <button type="submit" className={SEARCH_BUTTON}>
                    Go
                  </button>
                </form>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
