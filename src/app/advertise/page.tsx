import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Advertise",
  description: `Reach engaged Ghanaian audiences with ${SITE.name}. Ad slots, specs and demo rates.`,
  path: "/advertise",
});

const INVENTORY = [
  {
    name: "Leaderboard",
    size: "970 × 120 px",
    placement: "Top of homepage & category pages",
    rate: "GH₵ 4,500 / week",
  },
  {
    name: "Medium Rectangle",
    size: "300 × 250 px",
    placement: "Article-page sidebar",
    rate: "GH₵ 3,000 / week",
  },
  {
    name: "In-Article Banner",
    size: "728 × 90 px",
    placement: "Within article body",
    rate: "GH₵ 3,500 / week",
  },
  {
    name: "Newsletter Sponsorship",
    size: "Logo + 50 words",
    placement: "Daily & weekly digest",
    rate: "GH₵ 2,500 / send",
  },
];

export default function AdvertisePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <div className="rule-gold mb-4" />
      <h1 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
        Advertise with {SITE.name}
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-ink/70">
        Reach an engaged, Ghana-first audience that cares about accountability,
        business and culture. We sell directly — no third-party trackers on our
        readers by default, just clean, brand-safe placements.
      </p>

      <h2 className="mt-10 text-xl font-extrabold tracking-tight text-ink">
        Available inventory
      </h2>
      {/* The 4-column rate table scrolls sideways on phones instead of
          squeezing text into unreadable columns. */}
      <div className="mt-4 overflow-x-auto rounded-xl border border-black/10">
        <table className="w-full min-w-[560px] text-left text-sm">
          <thead className="bg-mist text-ink/70">
            <tr>
              <th className="px-4 py-3 font-semibold">Placement</th>
              <th className="px-4 py-3 font-semibold">Size</th>
              <th className="px-4 py-3 font-semibold">Where it appears</th>
              <th className="px-4 py-3 text-right font-semibold">Demo rate</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-black/5">
            {INVENTORY.map((row) => (
              <tr key={row.name}>
                <td className="px-4 py-3 font-semibold text-ink">{row.name}</td>
                <td className="px-4 py-3 text-ink/70">{row.size}</td>
                <td className="px-4 py-3 text-ink/70">{row.placement}</td>
                <td className="px-4 py-3 text-right font-semibold text-brand">
                  {row.rate}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-xs text-ink/40">
        Rates shown are illustrative demo figures for the prototype.
      </p>

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        <div className="rounded-xl border border-black/10 p-5 sm:p-6">
          <h3 className="text-lg font-bold text-ink">Why advertise here</h3>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-ink/70">
            <li>• Ghana-first, high-intent readership</li>
            <li>• Brand-safe, editorially separated placements</li>
            <li>• No opaque third-party ad tracking by default</li>
            <li>• Flexible weekly and campaign packages</li>
          </ul>
        </div>
        <div className="rounded-xl bg-ink p-5 text-white sm:p-6">
          <h3 className="text-lg font-bold">Book a slot</h3>
          <p className="mt-2 text-sm leading-relaxed text-white/70">
            Tell us your campaign goal and we&apos;ll send a media kit and
            availability within one business day.
          </p>
          <a
            href={`mailto:${SITE.email}?subject=Advertising%20enquiry`}
            className="mt-4 inline-flex min-h-11 items-center rounded-md bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark"
          >
            Email the team
          </a>
          <p className="mt-3 text-xs text-white/50">{SITE.email}</p>
        </div>
      </div>

      <p className="mt-10 text-sm text-ink/50">
        Looking for editorial or partnership enquiries?{" "}
        <Link href="/contact" className="font-semibold text-brand hover:underline">
          Contact the newsroom →
        </Link>
      </p>
    </div>
  );
}
