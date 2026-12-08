import type { Metadata } from "next";
import { ClinicClientPage } from "./clinic-client";
import { generateOGMetadata, seoConfig } from "@/config/seo-config";
import { generateClinicSchema, generateBreadcrumbSchema, generateFAQSchema } from "@/lib/structured-data";
import { StructuredData } from "@/shared/components/StructuredData";
import { clinicFaqs } from "@/app/constants/clinic";

export const metadata: Metadata = {
  title: "MH Aesthetic Clinic | Klinik Kecantikan Premium Jakarta Barat — Coming Soon 2027",
  description:
    "MH Aesthetic Clinic (Klinik Kecantikan) — Klinik Estetika & Kecantikan Premium dari Dr. Michael di Cengkareng, Jakarta Barat. Menghadirkan perawatan kulit, laser rejuvenation, anti-aging & facial glow. Coming Soon 2027!",
  keywords: [
    "MH Aesthetic Clinic",
    "MH Aestetic Clinic",
    "MH Clinic",
    "MH Aesthetic Clinic kecantikan",
    "klinik kecantikan jakarta barat",
    "klinik estetika jakarta barat",
    "klinik kecantikan cengkareng",
    "klinik kecantikan taman palem",
    "perawatan wajah jakarta barat",
    "laser rejuvenation jakarta barat",
    "anti aging jakarta barat",
    "facial glow jakarta barat",
    "klinik kecantikan dr michael",
  ],
  openGraph: generateOGMetadata(
    "MH Aesthetic Clinic | Klinik Kecantikan Premium Jakarta Barat — Coming Soon 2027",
    "MH Aesthetic Clinic (Klinik Kecantikan) — Klinik Estetika & Kecantikan Premium dari Dr. Michael di Cengkareng, Jakarta Barat. Coming Soon 2027!",
    `${seoConfig.siteUrl}/og-image.png`,
    `${seoConfig.siteUrl}/mh-clinic`
  ),
  alternates: {
    canonical: `${seoConfig.siteUrl}/mh-clinic`,
  },
};

export default function ClinicPage() {
  const schema = generateClinicSchema();
  const faqSchema = generateFAQSchema(
    clinicFaqs,
    `${seoConfig.siteUrl}/mh-clinic`
  );

  return (
    <>
      <StructuredData data={schema} />
      <StructuredData data={faqSchema} />
      <StructuredData data={generateBreadcrumbSchema([
        { name: "Beranda", url: "https://www.michaelhuang.id/" },
        { name: "MH Aesthetic Clinic", url: "https://www.michaelhuang.id/mh-clinic" }
      ])} />
      <ClinicClientPage />
    </>
  );
}
