import type { MetadataRoute } from "next";
import { componentsData } from "@/data/components-data";

const BASE_URL = "https://angkor-ui.toolskh.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const locales = ["km", "en"] as const;
  const componentSlugs = Object.keys(componentsData);

  const staticPaths = [
    { path: "", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/docs", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/docs/installation", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/docs/cli", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/playground", priority: 0.85, changeFrequency: "weekly" as const },
    { path: "/templates", priority: 0.9, changeFrequency: "weekly" as const },
  ];

  const entries: MetadataRoute.Sitemap = [];

  for (const item of staticPaths) {
    for (const locale of locales) {
      entries.push({
        url: `${BASE_URL}/${locale}${item.path}`,
        lastModified: now,
        changeFrequency: item.changeFrequency,
        priority: item.priority,
        alternates: {
          languages: {
            km: `${BASE_URL}/km${item.path}`,
            en: `${BASE_URL}/en${item.path}`,
          },
        },
      });
    }
  }

  for (const slug of componentSlugs) {
    for (const locale of locales) {
      entries.push({
        url: `${BASE_URL}/${locale}/docs/components/${slug}`,
        lastModified: now,
        changeFrequency: "weekly",
        priority: 0.8,
        alternates: {
          languages: {
            km: `${BASE_URL}/km/docs/components/${slug}`,
            en: `${BASE_URL}/en/docs/components/${slug}`,
          },
        },
      });
    }
  }

  return entries;
}
