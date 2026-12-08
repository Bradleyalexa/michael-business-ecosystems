import { MetadataRoute } from "next";
import { seoConfig } from "@/config/seo-config";
import { latestDate, parseIndoDate } from "@/app/utils/parse-date";
import { churchArticles } from "@/app/constants/church-articles";
import { kostArticles } from "@/app/constants/kost-articles";
import { musicArticles } from "@/app/constants/music-articles";
import { podcastArticles } from "@/app/constants/podcast-articles";
import { softwareHouseArticles } from "@/app/constants/software-house-articles";

const articleSections = [
  { base: "/glory-ministry-church", articles: churchArticles },
  { base: "/kost-gemini-koolkost", articles: kostArticles },
  { base: "/musik-production-michael", articles: musicArticles },
  { base: "/podcast-michael", articles: podcastArticles },
  { base: "/software-house-michael", articles: softwareHouseArticles },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = seoConfig.siteUrl;

  const routes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date("2026-12-08"),
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/tailor-michael`,
      lastModified: new Date("2026-12-08"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/kost-gemini-koolkost`,
      lastModified: new Date("2026-12-08"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/warteg-gemini`,
      lastModified: new Date("2026-12-08"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/franchise-michael`,
      lastModified: new Date("2026-12-08"),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/glory-ministry-church`,
      lastModified: new Date("2026-12-08"),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/musik-production-michael`,
      lastModified: new Date("2026-12-08"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/podcast-michael`,
      lastModified: new Date("2026-12-08"),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/mh-clinic`,
      lastModified: new Date("2026-12-08"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/software-house-michael`,
      lastModified: new Date("2026-12-08"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];

  const articleRoutes = articleSections.flatMap(({ base, articles }) => [
    {
      url: `${baseUrl}${base}/artikel`,
      lastModified: latestDate(articles),
      changeFrequency: "weekly" as const,
      priority: 0.6,
    },
    ...articles.map((article) => ({
      url: `${baseUrl}${base}/artikel/${article.slug}`,
      lastModified: parseIndoDate(article.date),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ]);

  return [...routes, ...articleRoutes];
}
