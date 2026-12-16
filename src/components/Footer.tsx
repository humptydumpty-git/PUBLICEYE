import Link from "next/link";
import Logo from "./Logo";
import { CATEGORIES, SITE } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-black/10 bg-ink text-white/80">
      <div className="mx-auto grid max-w-site gap-10 px-4 py-12 md:grid-cols-4">
        <div>
          <Logo width={200} />
          <p className="mt-4 max-w-xs text-sm text-white/60">
            {SITE.taglineAlt}. Independent, accountable journalism for Ghana —
            watching what matters.
          </p>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-bold uppercase tracking-wide text-white">
            Sections
          </h4>
          <ul className="space-y-2 text-sm">
            {CATEGORIES.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/category/${c.slug}`}
                  className="hover:text-brand-light"
                >
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-bold uppercase tracking-wide text-white">
            Company
          </h4>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/about" className="hover:text-brand-light">
                About
              </Link>
            </li>
            <li>
              <Link href="/advertise" className="hover:text-brand-light">
                Advertise
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-brand-light">
                Contact
              </Link>
            </li>
            <li>
              <Link href="/privacy" className="hover:text-brand-light">
                Privacy
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-bold uppercase tracking-wide text-white">
            Follow
          </h4>
          <div className="flex gap-3">
            {["X", "Facebook", "WhatsApp", "YouTube"].map((s) => (
              <span
                key={s}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-xs font-bold text-white/80"
                title={s}
              >
                {s[0]}
              </span>
            ))}
          </div>
          <p className="mt-4 text-sm text-white/60">{SITE.email}</p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-site flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-white/50 sm:flex-row">
          <span>
            © {new Date().getFullYear()} {SITE.name}. Prototype demo.
          </span>
          <span>thepubliceyemedia.com</span>
        </div>
      </div>
    </footer>
  );
}
