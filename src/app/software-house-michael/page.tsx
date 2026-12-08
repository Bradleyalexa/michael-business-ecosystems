import type { Metadata } from "next";
import { SoftwareHouseClientPage } from "./software-house-client";
import { generateOGMetadata, seoConfig } from "@/config/seo-config";
import {
  generateSoftwareHouseSchema,
  generateBreadcrumbSchema,
  generateFAQSchema,
} from "@/lib/structured-data";
import { StructuredData } from "@/shared/components/StructuredData";
import { softwareHouseFaqs } from "@/app/constants/software-house";

export const metadata: Metadata = {
  title: "Software House & Web Agency Jakarta | Partner Alexander | Dr. Michael Ecosystem",
  description:
    "Layanan Software House & Web Agency profesional di Jakarta bersama Partner Alexander. Jasa pembuatan website company profile, custom web app, e-commerce, UI/UX, dan Technical SEO.",
  keywords: [
    "software house jakarta",
    "web agency jakarta",
    "jasa pembuatan website jakarta",
    "jasa pembuatan aplikasi web",
    "web developer jakarta barat",
    "custom web application indonesia",
    "jasa website company profile",
    "technical seo agency jakarta",
    "software house michael huang",
    "web agency alexander",
  ],
  openGraph: generateOGMetadata(
    "Software House & Web Agency Jakarta | Partner Alexander | Dr. Michael Ecosystem",
    "Layanan Software House & Web Agency profesional di Jakarta bersama Partner Alexander. Jasa pembuatan website, aplikasi web kustom, e-commerce, dan Technical SEO.",
    `${seoConfig.siteUrl}/og-image.png`,
    `${seoConfig.siteUrl}/software-house-michael`
  ),
  alternates: {
    canonical: `${seoConfig.siteUrl}/software-house-michael`,
  },
};

export default function SoftwareHousePage() {
  const schema = generateSoftwareHouseSchema();
  const faqSchema = generateFAQSchema(
    softwareHouseFaqs,
    `${seoConfig.siteUrl}/software-house-michael`
  );

  return (
    <>
      <StructuredData data={schema} />
      <StructuredData data={faqSchema} />
      <StructuredData
        data={generateBreadcrumbSchema([
          { name: "Beranda", url: `${seoConfig.siteUrl}/` },
          {
            name: "Software House & Web Agency",
            url: `${seoConfig.siteUrl}/software-house-michael`,
          },
        ])}
      />
      <SoftwareHouseClientPage />
    </>
  );
}
