import type { Metadata } from "next";
import { SITE } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description:
    "Tips, story ideas, corrections or partnership enquiries — contact the newsroom at The Public Eye Media, Accra, Ghana.",
  path: "/contact",
});

const INPUT =
  "min-h-11 w-full rounded-md border border-black/10 bg-white px-3 py-2.5 text-base outline-none focus:border-brand sm:text-sm";

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-12">
      <div className="rule-gold mb-4" />
      <h1 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
        Contact the newsroom
      </h1>
      <p className="mt-4 text-base leading-relaxed text-ink/70 sm:text-lg">
        Tips, story ideas, corrections or partnership enquiries — we read every
        message.
      </p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 sm:gap-8">
        <div className="rounded-xl border border-black/10 p-5 sm:p-6">
          <h2 className="text-lg font-bold text-ink">Newsroom</h2>
          <p className="mt-2 text-sm text-ink/70">
            <a href={`mailto:${SITE.email}`} className="inline-flex min-h-11 items-center hover:text-brand">
              {SITE.email}
            </a>
          </p>
          <p className="mt-1 text-sm text-ink/70">
            <a href={`tel:${SITE.phone.replace(/\s/g, "")}`} className="inline-flex min-h-11 items-center hover:text-brand">
              {SITE.phone}
            </a>
          </p>
          <p className="mt-1 text-sm text-ink/70">{SITE.address}</p>
        </div>
        <form className="rounded-xl border border-black/10 p-5 sm:p-6">
          <h2 className="text-lg font-bold text-ink">Send a message</h2>
          <div className="mt-4 space-y-3">
            <label className="block">
              <span className="sr-only">Your name</span>
              <input placeholder="Your name" autoComplete="name" className={INPUT} />
            </label>
            <label className="block">
              <span className="sr-only">Email</span>
              <input type="email" placeholder="Email" inputMode="email" autoComplete="email" className={INPUT} />
            </label>
            <label className="block">
              <span className="sr-only">Your message</span>
              <textarea rows={4} placeholder="Your message…" className={`${INPUT} resize-y`} />
            </label>
            <button
              type="button"
              className="flex min-h-11 w-full items-center justify-center rounded-md bg-brand px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark"
            >
              Send (demo)
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
