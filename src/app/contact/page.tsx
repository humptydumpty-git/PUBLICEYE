import type { Metadata } from "next";
import { SITE } from "@/lib/data";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <div className="rule-red mb-4" />
      <h1 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
        Contact the newsroom
      </h1>
      <p className="mt-4 text-lg text-ink/70">
        Tips, story ideas, corrections or partnership enquiries — we read every
        message.
      </p>

      <div className="mt-8 grid gap-8 sm:grid-cols-2">
        <div className="rounded-xl border border-black/10 p-6">
          <h2 className="text-lg font-bold text-ink">Newsroom</h2>
          <p className="mt-2 text-sm text-ink/70">{SITE.email}</p>
          <p className="mt-1 text-sm text-ink/70">{SITE.phone}</p>
          <p className="mt-1 text-sm text-ink/70">{SITE.address}</p>
        </div>
        <form className="rounded-xl border border-black/10 p-6">
          <h2 className="text-lg font-bold text-ink">Send a message</h2>
          <div className="mt-4 space-y-3">
            <input
              placeholder="Your name"
              className="w-full rounded-md border border-black/10 bg-white px-3 py-2 text-sm outline-none focus:border-brand"
            />
            <input
              type="email"
              placeholder="Email"
              className="w-full rounded-md border border-black/10 bg-white px-3 py-2 text-sm outline-none focus:border-brand"
            />
            <textarea
              rows={4}
              placeholder="Your message…"
              className="w-full rounded-md border border-black/10 bg-white px-3 py-2 text-sm outline-none focus:border-brand"
            />
            <button
              type="button"
              className="w-full rounded-md bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-dark"
            >
              Send (demo)
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
