import type { Metadata, Viewport } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BreakingTickerServer from "@/components/BreakingTickerServer";
import IdleSession from "@/components/IdleSession";
import { SITE } from "@/lib/data";
import { AuthProvider } from "@/lib/auth";

// Inter is self-hosted via @fontsource-variable/inter (imported in
// globals.css) — no render-blocking Google Fonts request, and the
// build does not depend on fonts.googleapis.com being reachable.

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // Lets content bleed under notches / rounded corners on phones.
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#111111" },
  ],
};

export const metadata: Metadata = {
  title: {
    default: `${SITE.name} — ${SITE.tagline}`,
    template: `%s | ${SITE.name}`,
  },
  description:
    "The Public Eye Media — watching what matters. Independent, accountable Ghana news: politics, business, sports, entertainment and opinion.",
  metadataBase: new URL(`https://${SITE.domain}`),
  applicationName: SITE.name,
  authors: [{ name: SITE.name, url: `https://${SITE.domain}` }],
  creator: SITE.name,
  category: "news",
  alternates: { canonical: `https://${SITE.domain}/` },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: `${SITE.name} — ${SITE.tagline}`,
    description:
      "Independent, accountable Ghana news: politics, business, sports, entertainment and opinion.",
    url: `https://${SITE.domain}/`,
    siteName: SITE.name,
    locale: "en_GH",
    type: "website",
    images: [
      {
        url: "/images/accra-clean-transport-plan-2027.jpg",
        width: 1200,
        height: 750,
        alt: `${SITE.name} — ${SITE.taglineAlt}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — ${SITE.tagline}`,
    description: "Independent, accountable Ghana news.",
    images: ["/images/accra-clean-transport-plan-2027.jpg"],
  },
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [{ url: "/icon.png", type: "image/png", sizes: "512x512" }],
    apple: [{ url: "/apple-icon.png", type: "image/png", sizes: "180x180" }],
    shortcut: [{ url: "/icon.png", type: "image/png" }],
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
      inLanguage: "en-GH",
      areaServed: "GH",
      logo: {
        "@type": "ImageObject",
        url: `https://${SITE.domain}/icon.png`,
        width: 512,
        height: 512,
      },
      sameAs: [`https://${SITE.domain}`],
      description: SITE.taglineAlt,
    },
    {
      "@type": "WebSite",
      "@id": `https://${SITE.domain}/#website`,
      url: `https://${SITE.domain}`,
      name: SITE.name,
      inLanguage: "en-GH",
      publisher: { "@id": `https://${SITE.domain}/#organization` },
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
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-brand focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>
        <AuthProvider>
          <IdleSession />
          <Navbar />
          <BreakingTickerServer />
          <main id="main-content">{children}</main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
