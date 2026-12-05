export const ROOT_SITE_URL = "https://www.michaelhuang.id";

export const seoConfig = {
  siteName: "MH Bespoke Tailor | Jasa Home Service Custom Jas Pria Jakarta",
  shortName: "MH Bespoke Tailor",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://tailor.michaelhuang.id",
  rootSiteUrl: ROOT_SITE_URL,
  description:
    "Jasa home service pembuatan dan custom jas pria bespoke di Jakarta & Jabodetabek. Tailor datang langsung ke rumah atau kantor Anda untuk ukur badan, pemilihan bahan premium, hingga fitting jas pernikahan, bisnis & tuxedo.",
  phone: "+62-811-8889-6097",
  whatsappNumber: "6281188896097",
  email: "contact@michaelhuang.id",
  address: {
    street: "Ruko Mutiara Taman Palem Blok C8 No 23-26, Cengkareng Timur",
    city: "Jakarta Barat",
    region: "DKI Jakarta",
    postalCode: "11730",
    country: "ID",
  },
  primaryKeywords: [
    "jasa custom jas pria jakarta",
    "home service jahit jas pria",
    "tailor panggilan jakarta",
    "bespoke suit jakarta",
    "jahit jas pernikahan jakarta",
    "custom jas bisnis pria",
    "jasa pembuatan jas custom jakarta barat",
    "tailor jas panggilan ke rumah",
    "buat jas tuxedo custom",
    "MH Bespoke Tailor",
  ] as const,
} as const;

export const TAILOR_WHATSAPP_URL = `https://wa.me/${seoConfig.whatsappNumber}?text=${encodeURIComponent(
  "Halo MH Bespoke Tailor, saya ingin booking layanan home service ukur dan custom jas pria."
)}`;

export function generateOGMetadata(title: string, description: string) {
  return {
    title,
    description,
    url: seoConfig.siteUrl,
    siteName: seoConfig.siteName,
    images: [
      {
        url: `${seoConfig.siteUrl}/og-image.png`,
        width: 1200,
        height: 630,
        alt: title,
      },
    ],
    type: "website" as const,
  };
}
