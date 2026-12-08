export const ROOT_SITE_URL = "https://www.michaelhuang.id";

export const seoConfig = {
  siteName: "Michael Huang Business Ecosystem | Properti, Kuliner, Digital, Estetika & Bespoke Tailor",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://business.michaelhuang.id",
  rootSiteUrl: ROOT_SITE_URL,
  description:
    "Ekosistem bisnis terpadu Dr. Michael di Jakarta Barat — Kost Premium, Warteg Gemini, Franchise, Glory Ministry Church, Music Production, Podcast, MH Aesthetic Clinic, Software House & Web Agency, dan MH Bespoke Tailor.",
  social: {
    twitter: "@michaelhuang",
    linkedIn: "https://www.linkedin.com/in/michaelshstmkn/",
    facebook: "https://facebook.com/michaelhuangofficial",
    youtube: "https://www.youtube.com/@michaelhuangofficial2022",
  },
  author: {
    name: "Dr. Michael, S.H., S.T., M.Kn., M.Th., Ph.D.",
    email: "contact@michaelhuang.id",
  },
  reviewData: {
    ratingValue: "5.0",
    reviewCount: "691",
    bestRating: "5",
    worstRating: "1",
  },
  organization: {
    name: "Michael Huang Business Ecosystem",
    logo: "https://business.michaelhuang.id/images/mich-logo-transparent.png",
    url: "https://business.michaelhuang.id",
    sameAs: [
      "https://www.michaelhuang.id",
      "https://facebook.com/michaelhuangofficial",
      "https://www.youtube.com/@michaelhuangofficial2022",
    ],
  },
  primaryKeywords: [
    "Michael Huang Business Ecosystem",
    "MH Bespoke Tailor",
    "Jasa Custom Jas Pria Jakarta",
    "Home Service Jahit Jas Pria",
    "Kost Gemini Taman Palem",
    "KoolKost Meruya",
    "Warteg Gemini",
    "Franchise Warteg Gemini",
    "Glory Ministry Church",
    "MH Music Production",
    "Podcast Michael Huang",
    "MH Aesthetic Clinic",
    "Software House Jakarta",
    "Web Agency Jakarta",
  ] as const,
  verification: {
    google: "iyBFpyUPLalkQuyv8chODEcQTA2eWa-gZcV1Hph5UVc",
  },
  gtmId: "GTM-5FKJ4C6J",
  type: "Organization",
} as const;

export function generateOGMetadata(
  title: string,
  description: string,
  image?: string,
  url?: string
) {
  return {
    title,
    description,
    url: url || seoConfig.siteUrl,
    siteName: seoConfig.siteName,
    images: [
      {
        url: image || `${seoConfig.siteUrl}/og-image.png`,
        width: 1200,
        height: 630,
        alt: title,
      },
    ],
    type: "website" as const,
  };
}

export function generateTwitterMetadata(title: string, description: string) {
  return {
    card: "summary_large_image" as const,
    title,
    description,
    creator: seoConfig.social.twitter,
  };
}
