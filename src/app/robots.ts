import type { MetadataRoute } from "next";
import { SITE } from "@/lib/data";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // Private, account and duplicate-content areas. The search page is
        // also marked noindex in its metadata; /api/* is never indexable.
        disallow: [
          "/api/",
          "/pe-access",
          "/account",
          "/change-password",
          "/setup",
          "/pe-secure-desk",
          "/search",
        ],
      },
    ],
    sitemap: `https://${SITE.domain}/sitemap.xml`,
  };
}
