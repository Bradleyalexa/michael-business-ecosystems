const ROOT_URL = "https://www.michaelhuang.id";

export const legalNavItems = [
  { name: "Law Firm", footerName: "Law Firm Jakarta", path: `${ROOT_URL}/law-firm-michael` },
  { name: "Konsultan Pajak", footerName: "Konsultan Pajak (Tax)", path: `${ROOT_URL}/tax-consultant-michael` },
  { name: "Notaris", footerName: "Notaris Jakarta Barat", path: `${ROOT_URL}/notaris-michael` },
  { name: "PPAT", footerName: "PPAT Jakarta Barat", path: `${ROOT_URL}/ppat-michael` },
  { name: "Konsultasi Hukum", footerName: "Konsultasi Hukum", path: `${ROOT_URL}/law-consulting-michael` },
  { name: "FAQ Hukum", footerName: "FAQ Hukum Indonesia", path: `${ROOT_URL}/indonesia-legal-faq` },
];

export const navItems = [
  { name: "Hub", path: ROOT_URL },
  { name: "Kost", path: "/kost-gemini-koolkost" },
  { name: "Warteg", path: "/warteg-gemini" },
  { name: "Franchise", path: "/franchise-michael" },
  { name: "Gereja", path: "/glory-ministry-church" },
  { name: "Musik", path: "/musik-production-michael" },
  { name: "Podcast", path: "/podcast-michael" },
  { name: "MH Aesthetic", path: "/mh-clinic" },
  { name: "Web Agency", path: "/software-house-michael" },
  { name: "Tailor", path: "/tailor-michael" },
];

export const mainNavItems = navItems.slice(1);
export const footerNavItems = mainNavItems;
