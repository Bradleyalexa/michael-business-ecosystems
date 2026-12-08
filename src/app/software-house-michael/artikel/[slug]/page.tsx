import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SoftwareHouseArticleClientPage } from "./article-client";
import {
  softwareHouseArticleDetails,
  softwareHouseArticles,
} from "@/app/constants/software-house-articles";
import { seoConfig } from "@/config/seo-config";
import { ArticleStructuredData } from "@/shared/components/article-structured-data";

interface SoftwareHouseArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: SoftwareHouseArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = softwareHouseArticleDetails[slug];

  if (!article) {
    return {
      title: "Artikel Web Agency & Teknologi | Michael Huang Ecosystem",
      description:
        "Artikel dan wawasan digital dari tim Software House & Web Agency.",
    };
  }

  return {
    title: `${article.title} | Web Agency | Michael Huang`,
    description: article.subtitle,
    alternates: {
      canonical: `${seoConfig.siteUrl}/software-house-michael/artikel/${slug}`,
    },
  };
}

export async function generateStaticParams() {
  return softwareHouseArticles.map((article) => ({ slug: article.slug }));
}

export default async function SoftwareHouseArticlePage({
  params,
}: SoftwareHouseArticlePageProps) {
  const { slug } = await params;
  const article = softwareHouseArticleDetails[slug];

  if (!article) {
    notFound();
  }

  const relatedArticles = softwareHouseArticles
    .filter((item) => item.slug !== slug)
    .slice(0, 3);

  return (
    <>
      <ArticleStructuredData
        article={article}
        basePath="/software-house-michael"
        sectionLabel="Software House & Web Agency"
      />
      <SoftwareHouseArticleClientPage
        article={article}
        relatedArticles={relatedArticles}
      />
    </>
  );
}
