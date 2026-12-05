import { seoConfig } from "@/config/seo-config";
import { tailorFaqs } from "@/constants/tailor";

export function generateTailorBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${seoConfig.siteUrl}/#tailor`,
    name: seoConfig.shortName,
    description: seoConfig.description,
    url: seoConfig.siteUrl,
    telephone: seoConfig.phone,
    email: seoConfig.email,
    priceRange: "$$",
    image: `${seoConfig.siteUrl}/og-image.png`,
    address: {
      "@type": "PostalAddress",
      streetAddress: seoConfig.address.street,
      addressLocality: seoConfig.address.city,
      addressRegion: seoConfig.address.region,
      postalCode: seoConfig.address.postalCode,
      addressCountry: seoConfig.address.country,
    },
    areaServed: [
      { "@type": "City", name: "Jakarta" },
      { "@type": "AdministrativeArea", name: "Jakarta Barat" },
      { "@type": "AdministrativeArea", name: "Jakarta Selatan" },
      { "@type": "AdministrativeArea", name: "Jakarta Pusat" },
      { "@type": "AdministrativeArea", name: "Jakarta Utara" },
      { "@type": "AdministrativeArea", name: "Tangerang" },
    ],
    parentOrganization: {
      "@type": "Organization",
      name: "Michael Huang Ecosystem",
      url: seoConfig.rootSiteUrl,
    },
  };
}

export function generateFAQSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${seoConfig.siteUrl}/#faq`,
    mainEntity: tailorFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };
}
