import type { Metadata } from "next";
import Logo from "@/components/Logo";
import { SITE } from "@/lib/data";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <div className="rule-red mb-4" />
      <h1 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
        About {SITE.name}
      </h1>
      <p className="mt-4 text-lg text-ink/70">
        {SITE.taglineAlt}. We are an independent Ghanaian newsroom built on a
        simple belief: the public deserves a clear, accountable eye on power,
        money and everyday life.
      </p>

      <h2 className="mt-10 text-2xl font-extrabold text-ink">What we stand for</h2>
      <ul className="mt-4 space-y-3 text-ink/70">
        <li>
          <span className="font-semibold text-ink">Watchful &amp; credible</span> —
          the public&apos;s eye on truth and accountability.
        </li>
        <li>
          <span className="font-semibold text-ink">Bold &amp; direct</span> — clear
          headlines, no fluff.
        </li>
        <li>
          <span className="font-semibold text-ink">Ghana-rooted, modern</span> —
          proudly local, held to global standards.
        </li>
        <li>
          <span className="font-semibold text-ink">Accessible</span> — easy for
          ordinary citizens to read and engage.
        </li>
      </ul>

      <div className="mt-10 rounded-2xl bg-mist p-8 text-center">
        <Logo width={200} withLink={false} className="mx-auto" />
        <p className="mt-4 text-sm text-ink/60">{SITE.tagline}</p>
      </div>
    </div>
  );
}
