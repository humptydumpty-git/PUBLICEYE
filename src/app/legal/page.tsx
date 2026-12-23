import type { Metadata } from "next";
import Link from "next/link";
import LegalLayout from "@/components/LegalLayout";
import { SITE } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Legal",
  description:
    "Legal information for The Public Eye Media — our Terms & Conditions, Privacy Policy, corrections policy and how to contact us about legal matters.",
  path: "/legal",
});

const DOCUMENTS = [
  {
    title: "Terms & Conditions",
    href: "/terms",
    blurb:
      "The rules that govern your use of this website — content, comments, accuracy, intellectual property and liability.",
  },
  {
    title: "Privacy Policy",
    href: "/privacy",
    blurb:
      "How we collect, use and protect personal data, and the rights you have under Ghana's Data Protection Act, 2012 (Act 843).",
  },
];

export default function LegalPage() {
  return (
    <LegalLayout title="Legal">
      <p className="mt-4 text-base leading-relaxed text-ink/70 sm:text-lg">
        The legal information that governs this website and our relationship
        with readers. Please read the documents below carefully.
      </p>

      <div className="mt-8 space-y-4">
        {DOCUMENTS.map((doc) => (
          <Link
            key={doc.href}
            href={doc.href}
            className="group block rounded-2xl border border-black/10 bg-white p-5 transition-colors hover:border-brand/40 sm:p-6"
          >
            <span className="flex items-baseline justify-between gap-4">
              <span className="text-lg font-extrabold text-ink group-hover:text-brand">
                {doc.title}
              </span>
              <span aria-hidden="true" className="text-brand">
                →
              </span>
            </span>
            <span className="mt-1 block leading-relaxed text-ink/70">{doc.blurb}</span>
          </Link>
        ))}
      </div>

      <h2 className="mt-10 text-2xl font-extrabold text-ink">Corrections</h2>
      <p className="mt-4 leading-relaxed text-ink/70">
        Accuracy matters to us. If you believe a story contains an error, send
        us the details and we will review it promptly. Where a correction is
        needed, we will publish it clearly on the affected article.
      </p>

      <h2 className="mt-10 text-2xl font-extrabold text-ink">Legal enquiries</h2>
      <p className="mt-4 leading-relaxed text-ink/70">
        For legal, privacy or permissions enquiries, contact{" "}
        <a href={`mailto:${SITE.email}`} className="font-semibold text-brand hover:underline">
          {SITE.email}
        </a>{" "}
        or visit our{" "}
        <Link href="/contact" className="font-semibold text-brand hover:underline">
          contact page
        </Link>
        . These terms and policies are governed by the laws of the Republic of
        Ghana.
      </p>
    </LegalLayout>
  );
}
