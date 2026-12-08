import type { Metadata } from "next";
import { TailorLandingPage } from "./tailor-client";
import { generateOGMetadata, seoConfig } from "@/config/seo-config";
import {
  generateBreadcrumbSchema,
  generateFAQSchema,
} from "@/lib/structured-data";
import { StructuredData } from "@/shared/components/StructuredData";
import { tailorFaqs } from "@/app/constants/tailor";

export const metadata: Metadata = {
  title: "MH Bespoke Tailor | Jasa Home Service Custom Jas Pria Jakarta",
  description:
    "Jasa home service pembuatan dan custom jas pria bespoke di Jakarta & Jabodetabek. Tailor datang langsung ke rumah atau kantor Anda untuk ukur badan, pemilihan bahan premium, hingga fitting.",
  keywords: [
    "jasa custom jas pria jakarta",
    "home service jahit jas pria",
    "tailor panggilan jakarta",
    "bespoke suit jakarta",
    "jahit jas pernikahan jakarta",
    "custom jas bisnis pria",
    "MH Bespoke Tailor",
  ],
  openGraph: generateOGMetadata(
    "MH Bespoke Tailor | Jasa Home Service Custom Jas Pria Jakarta",
    "Jasa home service pembuatan dan custom jas pria bespoke di Jakarta & Jabodetabek.",
    `${seoConfig.siteUrl}/og-image.png`,
    `${seoConfig.siteUrl}/tailor-michael`
  ),
  alternates: {
    canonical: `${seoConfig.siteUrl}/tailor-michael`,
  },
};

export default function TailorPage() {
  const faqSchema = generateFAQSchema(
    tailorFaqs,
    `${seoConfig.siteUrl}/tailor-michael`
  );

  return (
    <>
      <StructuredData data={faqSchema} />
      <StructuredData
        data={generateBreadcrumbSchema([
          { name: "Beranda", url: `${seoConfig.siteUrl}/` },
          { name: "MH Bespoke Tailor", url: `${seoConfig.siteUrl}/tailor-michael` },
        ])}
      />
      <TailorLandingPage />
    </>
  );
}
