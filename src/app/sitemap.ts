import type { MetadataRoute } from "next";
import { seoConfig } from "@/config/seo-config";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: seoConfig.siteUrl,
      lastModified: new Date("2026-12-05"),
      changeFrequency: "weekly",
      priority: 1.0,
    },
  ];
}
