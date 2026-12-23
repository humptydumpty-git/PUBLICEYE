import type { Metadata } from "next";
import Link from "next/link";
import LegalLayout from "@/components/LegalLayout";
import { SITE } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How The Public Eye Media collects, uses and protects personal data — comments, newsletter sign-ups, likes and staff accounts — under Ghana's Data Protection Act, 2012 (Act 843).",
  path: "/privacy",
});

const UPDATED = "22 December 2026";

export default function PrivacyPage() {
  return (
    <LegalLayout title="Privacy Policy" updated={UPDATED}>
      <p className="mt-4 text-base leading-relaxed text-ink/70 sm:text-lg">
        This Privacy Policy explains what personal data {SITE.name} (&ldquo;we&rdquo;,
        &ldquo;us&rdquo;) collects when you use this website, why we collect it,
        and the choices you have. We handle personal data in line with
        Ghana&apos;s Data Protection Act, 2012 (Act 843).
      </p>

      <h2 className="mt-10 text-2xl font-extrabold text-ink">1. Data we collect</h2>
      <p className="mt-4 leading-relaxed text-ink/70">
        We collect as little as possible. Depending on how you use the site:
      </p>
      <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-ink/70">
        <li>
          <strong className="text-ink">Comments.</strong> If you post a comment,
          the name and message you enter. Comments are stored on your own device
          (in your browser&apos;s local storage) and are not sent to our servers.
        </li>
        <li>
          <strong className="text-ink">Likes.</strong> Whether you have liked an
          article, stored only on your own device.
        </li>
        <li>
          <strong className="text-ink">Newsletter sign-ups.</strong> Your email
          address, only when you choose to subscribe. We use it solely to send
          the newsletter you asked for.
        </li>
        <li>
          <strong className="text-ink">Staff accounts.</strong> Email address,
          name and role for authorised newsroom staff who sign in to publish
          and manage content. Staff accounts are created by an administrator —
          there is no public registration.
        </li>
        <li>
          <strong className="text-ink">Basic technical data.</strong> Standard
          server logs (such as IP address, browser type and pages requested)
          needed to operate and secure the site.
        </li>
      </ul>

      <h2 className="mt-10 text-2xl font-extrabold text-ink">2. How we use your data</h2>
      <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-ink/70">
        <li>To display comments and likes you create on this site.</li>
        <li>To send the newsletter or other messages you have opted in to.</li>
        <li>To operate staff accounts, publish articles and keep the site secure.</li>
        <li>To understand, in aggregate, which stories readers find useful.</li>
      </ul>
      <p className="mt-4 leading-relaxed text-ink/70">
        We do not sell personal data, and we do not use it for advertising
        targeting.
      </p>

      <h2 className="mt-10 text-2xl font-extrabold text-ink">3. Cookies and local storage</h2>
      <p className="mt-4 leading-relaxed text-ink/70">
        We use essential browser storage only: your sign-in session for staff,
        and your on-device preferences for comments and likes. We do not use
        advertising or third-party tracking cookies. If we ever introduce
        analytics or tracking, we will update this policy first and, where
        required, ask for your consent.
      </p>

      <h2 className="mt-10 text-2xl font-extrabold text-ink">4. Sharing your data</h2>
      <p className="mt-4 leading-relaxed text-ink/70">
        We share personal data only with the service providers that run the
        site on our behalf — for example, our hosting provider (Vercel) and
        our authentication and database provider (Supabase) — and only to the
        extent needed to provide the service. We may disclose data where the
        law requires it, for example to comply with a lawful court order.
      </p>

      <h2 className="mt-10 text-2xl font-extrabold text-ink">5. How long we keep data</h2>
      <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-ink/70">
        <li>
          Comments and likes stay on your device until you clear your browser
          storage — you can remove them at any time.
        </li>
        <li>
          Newsletter email addresses are kept until you unsubscribe.
        </li>
        <li>
          Staff account records are kept while the account is active and
          deleted when the account is removed.
        </li>
        <li>Server logs are retained only for a short period for security.</li>
      </ul>

      <h2 className="mt-10 text-2xl font-extrabold text-ink">6. Your rights</h2>
      <p className="mt-4 leading-relaxed text-ink/70">
        Under the Data Protection Act, 2012 (Act 843), you may request to:
        access the personal data we hold about you; correct inaccurate data;
        delete your data; object to or withdraw consent for certain uses;
        and ask how your data is being processed. To exercise any of these
        rights, contact us at{" "}
        <a href={`mailto:${SITE.email}`} className="font-semibold text-brand hover:underline">
          {SITE.email}
        </a>
        . We will respond within a reasonable time. You may also complain to
        the Data Protection Commission of Ghana.
      </p>

      <h2 className="mt-10 text-2xl font-extrabold text-ink">7. Security</h2>
      <p className="mt-4 leading-relaxed text-ink/70">
        We use industry-standard safeguards, including encrypted connections
        and access controls, to protect personal data. No online system is
        completely risk-free, so please use a strong, unique password if you
        hold a staff account and sign out when you finish.
      </p>

      <h2 className="mt-10 text-2xl font-extrabold text-ink">8. Children</h2>
      <p className="mt-4 leading-relaxed text-ink/70">
        This site is aimed at general audiences and is not directed at children
        under 18. We do not knowingly collect personal data from children.
        Parents or guardians who believe a child has provided data should
        contact us so we can remove it.
      </p>

      <h2 className="mt-10 text-2xl font-extrabold text-ink">9. Changes to this policy</h2>
      <p className="mt-4 leading-relaxed text-ink/70">
        We may update this policy from time to time. The &ldquo;Last
        updated&rdquo; date above shows when it was last changed. Continued use
        of the site after an update means you accept the revised policy.
      </p>

      <h2 className="mt-10 text-2xl font-extrabold text-ink">10. Contact us</h2>
      <p className="mt-4 leading-relaxed text-ink/70">
        Questions about this policy or your data? Email{" "}
        <a href={`mailto:${SITE.email}`} className="font-semibold text-brand hover:underline">
          {SITE.email}
        </a>{" "}
        or visit our{" "}
        <Link href="/contact" className="font-semibold text-brand hover:underline">
          contact page
        </Link>
        . Related terms: see our{" "}
        <Link href="/terms" className="font-semibold text-brand hover:underline">
          Terms &amp; Conditions
        </Link>{" "}
        and the{" "}
        <Link href="/legal" className="font-semibold text-brand hover:underline">
          Legal page
        </Link>
        .
      </p>
    </LegalLayout>
  );
}
