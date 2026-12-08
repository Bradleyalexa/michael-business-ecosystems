"use client";

import { ArticleDetailPage } from "@/shared/components/article-detail-page";
import type { Article } from "@/shared/components/article-cards";
import type { ArticleDetail } from "@/shared/types/article";
import { SOFTWARE_HOUSE_WHATSAPP_URL } from "@/app/constants/links";

interface SoftwareHouseArticleClientPageProps {
  article: ArticleDetail;
  relatedArticles: Article[];
}

export function SoftwareHouseArticleClientPage({
  article,
  relatedArticles,
}: SoftwareHouseArticleClientPageProps) {
  return (
    <ArticleDetailPage
      article={article}
      relatedArticles={relatedArticles}
      basePath="/software-house-michael"
      breadcrumbLabel="Software House & Web Agency"
      backLabel="Kembali ke Software House & Web Agency"
      cta={{
        title: "Siap membangun website atau sistem digital bisnis Anda?",
        subtitle:
          "Diskusikan kebutuhan website company profile, e-commerce, atau aplikasi web kustom bersama Partner Alexander dan tim kami.",
        buttonText: "Konsultasi Proyek Sekarang",
        href: SOFTWARE_HOUSE_WHATSAPP_URL,
      }}
    />
  );
}
