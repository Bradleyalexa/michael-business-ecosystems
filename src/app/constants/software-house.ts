import {
  Globe,
  Code2,
  Smartphone,
  SearchCheck,
  Layers,
  ShieldCheck,
  Phone,
  Mail,
  MapPin,
  Clock,
} from "lucide-react";
import {
  GOOGLE_MAPS_EMBED_URL,
  WHATSAPP_PHONE,
  EMAIL_ADDRESS,
  LOCATION_ADDRESS,
} from "@/app/constants/links";

export const softwareHouseHero = {
  title: "Software House & Web Agency",
  subtitle:
    "Solusi pengembangan website, aplikasi web kustom, e-commerce, dan sistem bisnis untuk mempercepat transformasi digital perusahaan dan brand Anda.",
  align: "left" as const,
};

export const softwareHouseServices = [
  {
    icon: Globe,
    title: "Website Company Profile & Landing Page",
    desc: "Desain website modern, responsif, dan cepat dengan arsitektur SEO-ready untuk membangun kredibilitas brand dan konversi bisnis Anda.",
  },
  {
    icon: Code2,
    title: "Custom Web Application & Sistem Internal",
    desc: "Pengembangan aplikasi bisnis kustom seperti ERP ringan, CRM, sistem booking, dashboard manajemen, dan integrasi API sesuai alur kerja perusahaan.",
  },
  {
    icon: Smartphone,
    title: "E-Commerce & Integrasi Pembayaran",
    desc: "Toko online profesional dengan manajemen produk, checkout mulus, dan integrasi payment gateway lokal maupun internasional.",
  },
  {
    icon: SearchCheck,
    title: "Optimasi SEO & Performa Website",
    desc: "Optimasi kecepatan muat halaman, struktur metadata, sitemap, dan tampilan ramah mesin pencari agar website bisnis lebih mudah ditemukan di Google.",
  },
  {
    icon: Layers,
    title: "UI/UX Design & Prototyping",
    desc: "Perancangan antarmuka elegan dan ramah pengguna yang fokus pada pengalaman pelanggan serta identitas visual premium brand Anda.",
  },
  {
    icon: ShieldCheck,
    title: "Maintenance, Cloud Hosting & Security",
    desc: "Layanan pemeliharaan berkala, pemantauan performa, backup otomatis, dan dukungan teknis jangka panjang agar sistem selalu aman dan stabil.",
  },
];

import type { PartnerItem } from "@/shared/components/partner-cards";

export const softwareHousePartners: PartnerItem[] = [
  {
    name: "Dr. Michael, S.H., S.T., M.Kn., M.Th., Ph.D.",
    role: "Founder & Executive Partner",
    spec: "Ekosistem Bisnis & Strategi Korporasi",
    image: "/images/founder-michael.png",
  },
  {
    name: "Alexander Bradley",
    role: "Partner — Software House & Web Agency",
    spec: "Software Engineering, Web Design & Digital Product",
    image: "/images/partner-alexander.jpg",
  },
];

export const softwareHouseHighlights = [
  "Desain Modern, Cepat & Responsif di Semua Perangkat",
  "Dibangun dengan Standar Performa Tinggi & SEO-Friendly",
  "Didukung Ekosistem Bisnis & Legalitas Terintegrasi di Jakarta",
];

export const softwareHouseContacts = [
  { icon: Phone, text: `+${WHATSAPP_PHONE}` },
  { icon: Mail, text: EMAIL_ADDRESS },
  { icon: MapPin, text: LOCATION_ADDRESS },
  { icon: Clock, text: "Senin–Jumat, 09:00–18:00 WIB" },
];

export const softwareHouseFaqs = [
  {
    q: "Layanan apa saja yang disediakan oleh Software House & Web Agency ini?",
    a: "Kami melayani pembuatan website company profile, landing page konversi tinggi, web application kustom (dashboard, CRM, booking system), toko online (e-commerce), perancangan UI/UX, hingga optimasi Technical SEO dan pemeliharaan sistem.",
  },
  {
    q: "Siapa partner yang memimpin divisi Software House & Web Agency?",
    a: "Divisi Software House & Web Agency dalam ekosistem Michael Huang dipimpin bersama Partner Alexander, yang fokus pada arsitektur perangkat lunak, pengembangan web modern, dan solusi produk digital.",
  },
  {
    q: "Berapa lama waktu pengerjaan website atau aplikasi kustom?",
    a: "Untuk website company profile atau landing page profesional umumnya memerlukan waktu 1-2 minggu. Sedangkan untuk web application atau sistem bisnis kustom disesuaikan dengan ruang lingkup fitur dan kebutuhan integrasi.",
  },
  {
    q: "Apakah website yang dibuat sudah SEO-friendly dan mobile-responsive?",
    a: "Ya. Setiap website dibangun dengan standar modern yang responsif di semua perangkat (mobile, tablet, desktop), cepat diakses, serta dilengkapi konfigurasi Technical SEO seperti metadata, sitemap dinamis, dan Schema.org.",
  },
  {
    q: "Bagaimana cara memulai diskusi proyek digital bersama tim kami?",
    a: "Anda dapat langsung mengisi formulir singkat di halaman ini atau klik tombol WhatsApp untuk menjadwalkan sesi diskusi kebutuhan proyek, estimasi biaya, dan timeline pengerjaan bersama tim kami.",
  },
];

export const softwareHouseMapEmbedUrl = GOOGLE_MAPS_EMBED_URL;
