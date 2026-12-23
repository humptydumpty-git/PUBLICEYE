import Link from "next/link";
import Logo from "./Logo";
import { CATEGORIES, SITE } from "@/lib/data";

const SOCIALS = [
  { label: "X (Twitter)", short: "X", href: "https://x.com" },
  { label: "Facebook", short: "f", href: "https://www.facebook.com" },
  { label: "WhatsApp", short: "W", href: "https://wa.me" },
  { label: "YouTube", short: "▶", href: "https://www.youtube.com" },
];

export default function Footer() {
  return (
    <footer className="mt-12 border-t border-black/10 bg-ink text-white/80 sm:mt-16">
      <div className="mx-auto grid max-w-site grid-cols-1 gap-8 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:gap-10 lg:py-12">
        <div>
          <span className="inline-block rounded-xl bg-white px-3 py-2"><Logo width={200} className="w-40 sm:w-[200px]" /></span>
          <p className="mt-4 max-w-xs text-sm text-white/60">
            {SITE.taglineAlt}. Independent, accountable journalism for Ghana —
            watching what matters.
          </p>
        </div>

        <nav aria-label="Sections">
          <h4 className="mb-3 text-sm font-bold uppercase tracking-wide text-white">
            Sections
          </h4>
          <ul className="space-y-1 text-sm">
            {CATEGORIES.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/category/${c.slug}`}
                  className="inline-flex min-h-11 items-center py-1.5 hover:text-brand-light"
                >
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Company">
          <h4 className="mb-3 text-sm font-bold uppercase tracking-wide text-white">
            Company
          </h4>
          <ul className="space-y-1 text-sm">
            {[
              { label: "About", href: "/about" },
              { label: "Advertise", href: "/advertise" },
              { label: "Contact", href: "/contact" },
              { label: "Terms & Conditions", href: "/terms" },
              { label: "Privacy", href: "/privacy" },
              { label: "Legal", href: "/legal" },
            ].map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="inline-flex min-h-11 items-center py-1.5 hover:text-brand-light"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h4 className="mb-3 text-sm font-bold uppercase tracking-wide text-white">
            Follow
          </h4>
          <div className="flex gap-2">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${SITE.name} on ${s.label}`}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-sm font-bold text-white/80 transition-colors hover:bg-brand hover:text-white"
              >
                {s.short}
              </a>
            ))}
          </div>
          <p className="mt-4 text-sm text-white/60">
            <a href={`mailto:${SITE.email}`} className="inline-flex min-h-11 items-center hover:text-brand-light">
              {SITE.email}
            </a>
          </p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-site flex-col items-center justify-between gap-1 px-4 py-4 text-xs text-white/50 sm:flex-row sm:px-6">
          <span>
            © {new Date().getFullYear()} {SITE.name}
          </span>
          <span>thepubliceyemedia.com</span>
        </div>
      </div>
    </footer>
  );
}
