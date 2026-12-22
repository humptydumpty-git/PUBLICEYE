import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Privacy & Cookies",
  description:
    "How The Public Eye Media handles comments, newsletter sign-ups and analytics — and what changes in production.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-12">
      <div className="rule-gold mb-4" />
      <h1 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
        Privacy &amp; Cookies
      </h1>
      <p className="mt-4 text-ink/70">
        This is a prototype demo of {`The Public Eye Media`}. No real personal
        data is collected by this preview. In production, the site would collect
        only what is needed to operate comments, newsletters and analytics, with
        clear consent and opt-outs.
      </p>
      <h2 className="mt-8 text-xl font-extrabold text-ink">What we would collect</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-ink/70">
        <li>Comments you choose to post (name + message).</li>
        <li>Newsletter sign-ups (email only, with consent).</li>
        <li>Aggregated, anonymous analytics to improve the site.</li>
      </ul>
      <p className="mt-8 text-sm text-ink/50">
        Prototype notice — for demonstration purposes only.
      </p>
    </div>
  );
}
