import type { MetadataRoute } from "next";

import { getSiteUrl } from "../constants/site.constants";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const siteUrl = getSiteUrl();

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/_next/", "/out/", "/docs/"],
    },
    sitemap: new URL("/sitemap.xml", siteUrl).toString(),
  };
}