import type { MetadataRoute } from "next";
import { site } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  // Solange NEXT_PUBLIC_ALLOW_INDEXING nicht "true" ist (vor rechtlicher Freigabe), wird nichts indexiert.
  const allow = process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";
  return {
    rules: allow
      ? [{ userAgent: "*", allow: "/", disallow: ["/dashboard", "/api/", "/widerruf", "/lp/"] }]
      : [{ userAgent: "*", disallow: "/" }],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
