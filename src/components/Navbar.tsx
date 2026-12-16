"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Logo from "./Logo";
import { CATEGORIES, NAV_CATEGORIES, SITE } from "@/lib/data";

const NAV = [
  { label: "Home", href: "/" },
  ...NAV_CATEGORIES.map((c) => ({ label: c.name, href: `/category/${c.slug}` })),
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  return (
    <header className="sticky top-0 z-50 bg-white/95 shadow-sm backdrop-blur">
      {/* Top bar */}
      <div className="border-b border-black/5 bg-ink text-white">
        <div className="mx-auto flex max-w-site items-center justify-between px-4 py-1.5 text-xs">
          <span className="font-semibold tracking-wide text-brand-light">
            {SITE.tagline}
          </span>
          <div className="hidden items-center gap-4 text-white/70 sm:flex">
            <span>{SITE.domain}</span>
            <span aria-hidden>·</span>
            <span>Accra, Ghana</span>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div className="mx-auto flex max-w-site items-center justify-between gap-4 px-4 py-3">
        <Logo width={200} />
        <nav className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded px-3 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? "text-brand"
                    : "text-ink/80 hover:text-brand"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <form
            action="/search"
            method="get"
            className="hidden items-center md:flex"
          >
            <input
              type="search"
              name="q"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search news…"
              className="w-40 rounded-l-md border border-black/10 bg-mist px-3 py-2 text-sm outline-none focus:border-brand"
            />
            <button
              type="submit"
              className="rounded-r-md bg-brand px-3 py-2 text-sm font-semibold text-white hover:bg-brand-dark"
            >
              Go
            </button>
          </form>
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

      {/* Mobile menu */}
      {open && (
        <nav className="border-t border-black/5 bg-white px-4 py-2 lg:hidden">
          <div className="flex flex-col">
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="border-b border-black/5 py-2.5 text-sm font-semibold text-ink/80 hover:text-brand"
            >
              Home
            </Link>
            {CATEGORIES.map((c) => (
              <Link
                key={c.slug}
                href={`/category/${c.slug}`}
                onClick={() => setOpen(false)}
                className="border-b border-black/5 py-2.5 text-sm font-semibold text-ink/80 hover:text-brand"
              >
                {c.name}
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
  );
}
