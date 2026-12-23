import type { ReactNode } from "react";

/**
 * Shared shell for legal pages (Privacy, Terms, Legal hub) — matches the
 * About page's typographic style: gold rule, large title, comfortable
 * measure. Keeps the legal documents visually consistent.
 */
export default function LegalLayout({
  title,
  updated,
  children,
}: {
  title: string;
  /** e.g. "22 December 2026" — omitted on the Legal hub. */
  updated?: string;
  children: ReactNode;
}) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-12">
      <div className="rule-gold mb-4" />
      <h1 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
        {title}
      </h1>
      {updated && (
        <p className="mt-3 text-sm text-ink/50">Last updated: {updated}</p>
      )}
      {children}
    </div>
  );
}
