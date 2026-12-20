import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/content/site";
import { PAGES } from "@/lib/nav";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(); // build time
  const base = SITE_CONFIG.siteUrl;
  return [
    ...PAGES.map((p) => ({
      url: `${base}${p.href}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: p.href === "/" ? 1 : 0.7,
    })),
    ...SITE_CONFIG.courses.map((c) => ({
      url: `${base}/courses/${c.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
