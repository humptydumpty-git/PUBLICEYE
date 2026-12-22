import type { MetadataRoute } from "next";
import { SITE } from "@/lib/data";

/**
 * Installable-app manifest. Deliberately minimal: a news site on a phone
 * should feel native (standalone, brand colours) without an app store.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE.name} — ${SITE.tagline}`,
    short_name: "Public Eye",
    description:
      "Independent, accountable Ghana news: politics, business, sports, entertainment and opinion.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#E30613",
    icons: [
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
