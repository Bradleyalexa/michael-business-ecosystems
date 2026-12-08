import {
  Calculator,
  FileCheck2,
  ShieldCheck,
  TrendingUp,
  Scale,
  Briefcase,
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

export const taxConsultantHero = {
  title: "Michael, Anthony & Co. Tax Consultant",
  subtitle:
    "Konsultan Pajak berlisensi resmi Tingkat C di Jakarta. Solusi menyeluruh untuk kepatuhan pajak, perencanaan pajak strategis, pendampingan pemeriksaan, dan sengketa perpajakan korporasi maupun perorangan.",
  align: "left" as const,
};

export const taxConsultantServices = [
  {
    icon: FileCheck2,
    title: "Kepatuhan & Pelaporan SPT",
    desc: "Penyusunan dan pelaporan SPT Masa (PPh 21/23/25/4(2), PPN) serta SPT Tahunan Badan dan Orang Pribadi secara akurat dan tepat waktu.",
  },
  {
    icon: TrendingUp,
    title: "Perencanaan Pajak (Tax Planning)",
    desc: "Strategi efisiensi beban pajak yang sah dan sesuai ketentuan perundang-undangan perpajakan Indonesia untuk mendukung pertumbuhan bisnis.",
  },
  {
    icon: ShieldCheck,
    title: "Pendampingan Pemeriksaan Pajak",
    desc: "Representasi dan pendampingan profesional selama proses pemeriksaan pajak, SP2DK, hingga penyusunan tanggapan resmi kepada DJP.",
  },
  {
    icon: Scale,
    title: "Keberatan, Banding & Sengketa Pajak",
    desc: "Penanganan pengajuan keberatan, banding di Pengadilan Pajak, hingga peninjauan kembali oleh konsultan pajak berlisensi Tingkat C.",
  },
  {
    icon: Calculator,
    title: "Tax Review & Audit Internal Pajak",
    desc: "Peninjauan menyeluruh atas laporan keuangan dan kewajiban perpajakan perusahaan guna memitigasi risiko denda dan sanksi administrasi.",
  },
  {
    icon: Briefcase,
    title: "Konsultasi Pajak Korporasi & PMA",
    desc: "Advisory perpajakan untuk transaksi korporasi, restrukturisasi, merger & akuisisi, serta kepatuhan pajak lintas negara dan Transfer Pricing.",
  },
];

import type { PartnerItem } from "@/shared/components/partner-cards";

export const taxConsultantPartners: PartnerItem[] = [
  {
    name: "Dr. Michael, S.H., S.T., M.Kn., M.Th., Ph.D.",
    role: "Founder & Executive Partner",
    spec: "Hukum Bisnis, Korporasi & Notariat",
    image: "/images/founder-michael.png",
  },
  {
    name: "Anthony Sutanto, S.E., Ak., M.Ak., CA.",
    role: "Partner — Konsultan Pajak",
    spec: "Perpajakan Korporasi, Tax Planning & Sengketa Pajak",
    image: "/images/partner-anthony.jpg",
    badge: "Izin Praktik Tingkat C — KEP-213/IP.C/PJ/2015",
    credentialDetail:
      "Izin Praktik Konsultan Pajak Tingkat C berdasarkan Keputusan Direktur Jenderal Pajak Nomor: KEP-213/IP.C/PJ/2015",
  },
];

export const taxConsultantHighlights = [
  "Izin Praktik Konsultan Pajak Tingkat C Resmi DJP (KEP-213/IP.C/PJ/2015)",
  "Terintegrasi dengan Ekosistem Hukum (Law Firm, Notaris & PPAT)",
  "Kerahasiaan Data Keuangan & Kepatuhan Regulasi Terjamin",
];

export const taxConsultantContacts = [
  { icon: Phone, text: `+${WHATSAPP_PHONE}` },
  { icon: Mail, text: EMAIL_ADDRESS },
  { icon: MapPin, text: LOCATION_ADDRESS },
  { icon: Clock, text: "Senin–Jumat, 08:00–17:00 WIB" },
];

export const taxConsultantFaqs = [
  {
    q: "Apa keunggulan Konsultan Pajak berlisensi Tingkat C?",
    a: "Izin Praktik Konsultan Pajak Tingkat C merupakan tingkatan sertifikasi tertinggi dari Direktorat Jenderal Pajak (DJP) yang berwenang memberikan jasa konsultasi dan pendampingan perpajakan untuk seluruh jenis wajib pajak — termasuk Wajib Pajak Orang Pribadi, Badan (PT/CV), hingga perusahaan Penanaman Modal Asing (PMA) dan transaksi internasional.",
  },
  {
    q: "Siapa partner utama di Michael, Anthony & Co. Tax Consultant?",
    a: "Michael, Anthony & Co. Tax Consultant dipimpin bersama Partner Anthony Sutanto, S.E., Ak., M.Ak., CA., pemegang Izin Praktik Konsultan Pajak Tingkat C berdasarkan Keputusan Direktur Jenderal Pajak Nomor KEP-213/IP.C/PJ/2015.",
  },
  {
    q: "Apakah bisa mendampingi jika perusahaan menerima SP2DK atau surat pemeriksaan pajak?",
    a: "Ya. Kami menyediakan layanan pendampingan penuh mulai dari analisis surat SP2DK, penyiapan dokumen pembuktian, korespondensi dengan Kantor Pelayanan Pajak (KPP), hingga proses pemeriksaan, keberatan, dan banding pajak.",
  },
  {
    q: "Apakah layanan pajak ini terintegrasi dengan layanan Notaris dan Law Firm?",
    a: "Betul. Sebagai bagian dari ekosistem hukum Dr. Michael, layanan perpajakan kami terintegrasi erat dengan Notaris, PPAT, Law Firm, dan Legal Consulting sehingga aspek hukum dan pajak transaksi bisnis Anda terlindungi secara menyeluruh.",
  },
  {
    q: "Bagaimana cara menjadwalkan konsultasi perpajakan?",
    a: "Anda dapat langsung menghubungi kami melalui tombol WhatsApp atau formulir konsultasi di halaman ini untuk menjadwalkan sesi konsultasi rahasia, baik secara tatap muka di kantor Jakarta Barat maupun secara online.",
  },
];

export const taxConsultantMapEmbedUrl = GOOGLE_MAPS_EMBED_URL;
