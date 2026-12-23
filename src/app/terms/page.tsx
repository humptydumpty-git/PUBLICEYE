import type { Metadata } from "next";
import Link from "next/link";
import LegalLayout from "@/components/LegalLayout";
import { SITE } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Terms & Conditions",
  description:
    "The terms that govern your use of The Public Eye Media website — content, comments, accuracy, intellectual property, advertising and liability.",
  path: "/terms",
});

const UPDATED = "22 December 2026";

export default function TermsPage() {
  return (
    <LegalLayout title="Terms & Conditions" updated={UPDATED}>
      <p className="mt-4 text-base leading-relaxed text-ink/70 sm:text-lg">
        These Terms &amp; Conditions govern your use of the {SITE.name} website
        ({SITE.domain}). By reading, commenting on, or otherwise using the
        site, you agree to these terms. If you do not agree, please do not use
        the site.
      </p>

      <h2 className="mt-10 text-2xl font-extrabold text-ink">1. Who we are</h2>
      <p className="mt-4 leading-relaxed text-ink/70">
        {SITE.name} is an independent Ghanaian news outlet. You can reach us at{" "}
        <a href={`mailto:${SITE.email}`} className="font-semibold text-brand hover:underline">
          {SITE.email}
        </a>{" "}
        or through our{" "}
        <Link href="/contact" className="font-semibold text-brand hover:underline">
          contact page
        </Link>
        .
      </p>

      <h2 className="mt-10 text-2xl font-extrabold text-ink">2. Using the site</h2>
      <p className="mt-4 leading-relaxed text-ink/70">
        You may use the site for your own personal, non-commercial reading and
        research. You must not misuse the site, attempt to disrupt it, or use
        it in a way that is unlawful, defamatory, abusive, or harmful to others.
        We may restrict or block access if these terms are breached.
      </p>

      <h2 className="mt-10 text-2xl font-extrabold text-ink">3. Our content</h2>
      <p className="mt-4 leading-relaxed text-ink/70">
        Articles, headlines, photographs, graphics and other material published
        by us are owned by {SITE.name} or its contributors and are protected by
        copyright and other laws. You may share links to our stories, and quote
        short extracts with clear attribution and a link back. Republishing
        whole articles or using our content commercially requires our written
        permission.
      </p>

      <h2 className="mt-10 text-2xl font-extrabold text-ink">4. Accuracy and corrections</h2>
      <p className="mt-4 leading-relaxed text-ink/70">
        We aim for accurate, timely reporting and check our facts carefully.
        News is fast-moving, however, and errors can occur. If you spot an
        error, please contact us and we will review it promptly. Where a
        correction is needed, we will publish one clearly on the affected
        article.
      </p>

      <h2 className="mt-10 text-2xl font-extrabold text-ink">5. Opinion and third-party content</h2>
      <p className="mt-4 leading-relaxed text-ink/70">
        Opinion pieces and commentaries reflect the views of their authors, not
        necessarily those of {SITE.name}. Links to third-party websites are
        provided for convenience; we do not control or endorse those sites or
        their content, and their own terms and privacy policies apply.
      </p>

      <h2 className="mt-10 text-2xl font-extrabold text-ink">6. Comments and contributions</h2>
      <p className="mt-4 leading-relaxed text-ink/70">
        You may post comments and other contributions, and you are responsible
        for what you post. By posting, you grant us a non-exclusive right to
        display it on the site. Comments must not be defamatory, abusive,
        hateful, discriminatory, misleading, or unlawful, and must not contain
        spam or advertising. We may edit, refuse or remove any comment without
        notice.
      </p>

      <h2 className="mt-10 text-2xl font-extrabold text-ink">7. Newsletter and accounts</h2>
      <p className="mt-4 leading-relaxed text-ink/70">
        Newsletter sign-ups are voluntary and you can unsubscribe at any time
        using the link in each email. Staff sign-in accounts are created only
        by an administrator for authorised newsroom use; you must keep your
        credentials confidential and must not share your account.
      </p>

      <h2 className="mt-10 text-2xl font-extrabold text-ink">8. Advertising</h2>
      <p className="mt-4 leading-relaxed text-ink/70">
        The site may carry advertisements from third parties. Advertisers are
        responsible for their own content. The presence of an advertisement
        does not imply our endorsement of the advertiser or its products.
      </p>

      <h2 className="mt-10 text-2xl font-extrabold text-ink">9. Availability</h2>
      <p className="mt-4 leading-relaxed text-ink/70">
        We try to keep the site available, but we do not guarantee it will be
        uninterrupted or error-free. Access may be suspended for maintenance or
        security, and we may change or withdraw features at any time.
      </p>

      <h2 className="mt-10 text-2xl font-extrabold text-ink">10. Liability</h2>
      <p className="mt-4 leading-relaxed text-ink/70">
        To the fullest extent permitted by law, {SITE.name} is not liable for
        losses arising from your use of (or inability to use) the site, or from
        reliance on information published here. Nothing in these terms limits
        liability that cannot lawfully be limited.
      </p>

      <h2 className="mt-10 text-2xl font-extrabold text-ink">11. Governing law</h2>
      <p className="mt-4 leading-relaxed text-ink/70">
        These terms are governed by the laws of the Republic of Ghana, and any
        dispute will be subject to the jurisdiction of the Ghanaian courts.
      </p>

      <h2 className="mt-10 text-2xl font-extrabold text-ink">12. Changes to these terms</h2>
      <p className="mt-4 leading-relaxed text-ink/70">
        We may update these terms from time to time. The &ldquo;Last
        updated&rdquo; date above shows when they were last changed. Continued
        use of the site after an update means you accept the revised terms.
      </p>

      <p className="mt-10 text-sm leading-relaxed text-ink/50">
        Related documents:{" "}
        <Link href="/privacy" className="font-semibold text-brand hover:underline">
          Privacy Policy
        </Link>{" "}
        ·{" "}
        <Link href="/legal" className="font-semibold text-brand hover:underline">
          Legal page
        </Link>
      </p>
    </LegalLayout>
  );
}
