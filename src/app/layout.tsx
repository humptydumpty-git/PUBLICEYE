import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BreakingTicker from "@/components/BreakingTicker";
import { SITE } from "@/lib/data";
import { AuthProvider } from "@/lib/auth";

export const metadata: Metadata = {
  title: {
    default: `${SITE.name} — ${SITE.tagline}`,
    template: `%s | ${SITE.name}`,
  },
  description:
    "The Public Eye Media — watching what matters. Independent, accountable Ghana news: politics, business, sports, entertainment and opinion.",
  metadataBase: new URL(`https://${SITE.domain}`),
  openGraph: {
    title: `${SITE.name} — ${SITE.tagline}`,
    description: "Independent, accountable Ghana news.",
    type: "website",
  },
};

// Structured data for search engines (Google News / Discover eligibility)
const siteLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "NewsMediaOrganization",
      "@id": `https://${SITE.domain}/#organization`,
      name: SITE.name,
      url: `https://${SITE.domain}`,
      logo: {
        "@type": "ImageObject",
        url: `https://${SITE.domain}/icon.svg`,
      },
      sameAs: [`https://${SITE.domain}`],
      description: SITE.taglineAlt,
    },
    {
      "@type": "WebSite",
      "@id": `https://${SITE.domain}/#website`,
      url: `https://${SITE.domain}`,
      name: SITE.name,
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: `https://${SITE.domain}/search?q={search_term_string}`,
        },
        "query-input": "required name=search_term_string",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white font-sans text-ink antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteLd) }}
        />
        <AuthProvider>
          <Navbar />
          <BreakingTicker />
          <main>{children}</main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
