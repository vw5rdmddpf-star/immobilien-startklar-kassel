import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { articles } from "@/content/articles";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    { path: "", priority: 1 },
    { path: "/immobilien-check", priority: 0.9 },
    { path: "/eigenkapitalrechner", priority: 0.9 },
    { path: "/finanzierungswissen", priority: 0.8 },
    { path: "/ratgeber", priority: 0.8 },
    { path: "/termin", priority: 0.7 },
    { path: "/ueber-das-projekt", priority: 0.5 },
    { path: "/kontakt", priority: 0.5 },
    { path: "/impressum", priority: 0.2 },
    { path: "/datenschutz", priority: 0.2 },
  ];
  return [
    ...staticPages.map((p) => ({ url: `${site.url}${p.path}`, changeFrequency: "monthly" as const, priority: p.priority })),
    ...articles.map((a) => ({ url: `${site.url}/ratgeber/${a.slug}`, lastModified: a.updated, changeFrequency: "yearly" as const, priority: 0.7 })),
  ];
}
