import type { Metadata } from "next";
import { AllArticlesPage } from "@/shared/components/all-articles-page";
import { softwareHouseArticles } from "@/app/constants/software-house-articles";
import { seoConfig } from "@/config/seo-config";

export const metadata: Metadata = {
  title: "Semua Artikel Software House & Web Agency | Michael Huang Ecosystem",
  description:
    "Kumpulan artikel dan wawasan seputar website bisnis, integrasi teknologi, transformasi digital, dan strategi pengembangan web untuk perusahaan.",
  alternates: {
    canonical: `${seoConfig.siteUrl}/software-house-michael/artikel`,
  },
};

export default function SoftwareHouseAllArticlesPage() {
  return (
    <AllArticlesPage
      articles={softwareHouseArticles}
      basePath="/software-house-michael"
      title="Semua Artikel Web Agency & Teknologi"
      description="Wawasan praktis seputar pentingnya website bisnis, integrasi teknologi, dan strategi digital untuk pertumbuhan perusahaan."
      breadcrumbLabel="Software House & Web Agency"
      backLabel="Kembali ke Software House & Web Agency"
      sectionLabel="Software House & Web Agency"
    />
  );
}
