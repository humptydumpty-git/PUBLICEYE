import type { Metadata } from "next";
import { SITE } from "./data";

/** Absolute URL for a site-relative path, e.g. absoluteUrl("/article/x"). */
export function absoluteUrl(path: string): string {
  return `https://${SITE.domain}${path.startsWith("/") ? path : `/${path}`}`;
}

export const DEFAULT_OG_IMAGE = "/images/accra-clean-transport-plan-2027.jpg";

/**
 * Shared per-page SEO metadata: canonical URL, Open Graph and Twitter cards
 * with sensible defaults, so every public page is shareable and indexable
 * without repeating the boilerplate. Page-specific values override.
 */
export function pageMetadata({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
  type = "website",
}: {
  title: string;
  description: string;
  /** Site-relative path, e.g. "/category/ghana". */
  path: string;
  image?: string;
  type?: "website" | "article";
}): Metadata {
  const url = absoluteUrl(path);
  const ogImage = image.startsWith("http")
    ? image
    : absoluteUrl(image);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE.name,
      locale: "en_GH",
      type,
      images: [{ url: ogImage, width: 1200, height: 750, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}
