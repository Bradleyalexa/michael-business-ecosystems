"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Scissors,
  ArrowRight,
  Phone,
  CheckCircle2,
  ChevronDown,
  Home,
  ExternalLink,
} from "lucide-react";
import {
  ROOT_SITE_URL,
  TAILOR_WHATSAPP_URL,
  seoConfig,
} from "@/config/seo-config";
import {
  tailorServices,
  homeServiceSteps,
  tailorHighlights,
  tailorFaqs,
  legalRootLinks,
  ecosystemRootLinks,
} from "@/constants/tailor";

export function TailorLandingPage() {
  const [formData, setFormData] = useState({
    name: "",
    suitType: "Jas Bisnis & Eksekutif",
    area: "",
  });

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Halo MH Bespoke Tailor, saya ${formData.name} ingin booking home service ukur & custom ${formData.suitType} di area ${formData.area || "Jakarta"}.`;
    const url = `https://wa.me/${seoConfig.whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;
    window.open(url, "_blank");
  };

  return (
    <div className="pb-20">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-44 md:pb-28 overflow-hidden bg-background">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 left-1/4 w-96 h-96 bg-gold/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gold/5 rounded-full blur-[140px]" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ y: 24 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7 space-y-6"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold/10 border border-gold/30 text-gold text-xs font-bold uppercase tracking-wider">
                <Home className="w-3.5 h-3.5" />
                Private Home Service Tailor • Jakarta & Jabodetabek
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold leading-tight text-foreground">
                Pembuatan & Custom Jas Pria{" "}
                <span className="text-gradient-gold">Langsung di Rumah Anda</span>
              </h1>

              <p className="text-muted-foreground text-base md:text-lg leading-relaxed max-w-2xl">
                Tampil berwibawa tanpa repot keluar rumah atau terjebak macet.
                Master tailor kami datang langsung ke rumah atau kantor Anda
                membawa katalog bahan premium, pengukuran presisi, hingga sesi
                fitting pribadi.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a
                  href={TAILOR_WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-gradient-gold text-primary-foreground font-bold rounded-xl text-sm hover:shadow-[0_0_25px_rgba(212,175,55,0.45)] transition-all"
                >
                  Booking Jadwal Home Service <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="#booking-form"
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 border border-border hover:border-gold/50 text-foreground font-semibold rounded-xl text-sm transition-all"
                >
                  <Scissors className="w-4 h-4 text-gold" /> Isi Form Konsultasi
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-5"
            >
              <div className="relative rounded-3xl overflow-hidden border border-gold/30 shadow-2xl aspect-[4/5] bg-card">
                <img
                  src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=1000"
                  alt="Custom Jas Pria Bespoke Home Service"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="text-gold text-xs font-bold uppercase tracking-widest mb-1">
                    MH Bespoke Tailor
                  </p>
                  <p className="text-foreground font-display text-lg font-bold">
                    Tailored to Your Exact Posture
                  </p>
                  <p className="text-muted-foreground text-xs mt-1">
                    Wedding Suit • Executive Business Suit • Tuxedo • Blazer
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Home Service Highlights */}
      <section className="py-14 md:py-20 bg-card border-y border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {tailorHighlights.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="p-6 rounded-2xl bg-background border border-border/50 hover:border-gold/35 transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6 text-gold" />
                </div>
                <h2 className="font-display font-bold text-lg mb-2">
                  {item.title}
                </h2>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
            <span className="inline-block px-3.5 py-1 rounded-full bg-gold/10 border border-gold/30 text-gold text-xs font-bold uppercase tracking-widest mb-3">
              Koleksi & Layanan
            </span>
            <h2 className="text-2xl md:text-4xl font-display font-bold mb-3">
              Pilihan Custom Jas Pria
            </h2>
            <p className="text-muted-foreground text-sm md:text-base">
              Setiap jas dirancang sesuai karakter, acara, dan kenyamanan postur
              Anda.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tailorServices.map((service, i) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="p-6 md:p-7 rounded-2xl bg-card border border-border/50 hover:border-gold/35 hover:shadow-lg transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  <service.icon className="w-6 h-6 text-gold" />
                </div>
                <h3 className="text-lg md:text-xl font-display font-bold mb-2.5">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {service.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4-Step Home Service Process */}
      <section className="py-16 md:py-24 bg-card border-y border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
            <h2 className="text-2xl md:text-4xl font-display font-bold mb-3">
              Alur Layanan Home Service
            </h2>
            <p className="text-muted-foreground text-sm md:text-base">
              Proses praktis dan personal dalam 4 langkah mudah tanpa perlu
              datang ke butik.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {homeServiceSteps.map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 rounded-2xl bg-background border border-border/60 relative"
              >
                <span className="font-display text-4xl font-bold text-gold/30 block mb-3">
                  {item.step}
                </span>
                <h3 className="font-display font-bold text-lg mb-2">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Form Section */}
      <section id="booking-form" className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-2xl md:text-4xl font-display font-bold mb-4">
                Jadwalkan Kunjungan Tailor ke Lokasi Anda
              </h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Cukup isi form singkat di samping atau hubungi WhatsApp kami.
                Tim tailor akan segera mengonfirmasi jadwal kunjungan ukur badan
                dan membawa sampel bahan pilihan Anda.
              </p>

              <ul className="space-y-3 mb-8">
                {[
                  "Kunjungan langsung ke rumah, apartemen, atau kantor",
                  "Konsultasi pemilihan bahan, warna & potongan sesuai acara",
                  "Tersedia pemesanan satuan maupun grup/perusahaan",
                ].map((point) => (
                  <li
                    key={point}
                    className="flex items-center gap-3 text-sm md:text-base text-foreground"
                  >
                    <CheckCircle2 className="w-5 h-5 text-gold shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={TAILOR_WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-gold text-primary-foreground font-bold rounded-xl text-sm hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] transition-all"
                >
                  Chat WhatsApp Sekarang <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href={`tel:${seoConfig.phone}`}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-border hover:border-gold/50 text-foreground font-semibold rounded-xl text-sm transition-all"
                >
                  <Phone className="w-4 h-4" /> Hubungi Kami
                </a>
              </div>
            </div>

            <div className="glass-panel-gold rounded-3xl p-6 md:p-10">
              <h3 className="text-xl font-display font-bold mb-5">
                Form Booking Home Service
              </h3>
              <form className="space-y-4" onSubmit={handleBookingSubmit}>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted-foreground">
                    Nama Lengkap
                  </label>
                  <input
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="Masukkan Nama Anda"
                    className="w-full bg-background/50 border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-gold transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted-foreground">
                    Jenis Jas yang Dibutuhkan
                  </label>
                  <select
                    value={formData.suitType}
                    onChange={(e) =>
                      setFormData({ ...formData, suitType: e.target.value })
                    }
                    className="w-full bg-background/50 border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-gold transition-colors text-foreground"
                  >
                    <option>Jas Bisnis & Eksekutif</option>
                    <option>Jas Pernikahan & Groom Suit</option>
                    <option>Tuxedo & Formal Black Tie</option>
                    <option>Blazer & Smart Casual</option>
                    <option>Jas Keluarga / Korporasi (Grup)</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted-foreground">
                    Area / Lokasi Kunjungan
                  </label>
                  <input
                    required
                    value={formData.area}
                    onChange={(e) =>
                      setFormData({ ...formData, area: e.target.value })
                    }
                    placeholder="Contoh: Jakarta Barat / PIK / Sudirman / BSD"
                    className="w-full bg-background/50 border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-gold transition-colors"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full mt-2 bg-gradient-gold text-primary-foreground font-bold py-4 rounded-xl hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] transition-all active:scale-[0.98]"
                >
                  Kirim Jadwal via WhatsApp
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 md:py-24 bg-card border-y border-border/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-4xl font-display font-bold mb-3">
              Pertanyaan Seputar Custom Jas Home Service
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto text-sm md:text-base">
              Informasi lengkap mengenai proses pengukuran, estimasi pengerjaan,
              dan area layanan kami.
            </p>
          </div>
          <div className="space-y-3">
            {tailorFaqs.map((faq, i) => (
              <details
                key={i}
                className="bg-background border border-border/50 rounded-2xl overflow-hidden hover:border-gold/30 transition-colors group"
                name="tailor-faq"
              >
                <summary className="flex items-center justify-between p-5 md:p-6 text-left gap-4 cursor-pointer list-none marker:hidden">
                  <span className="font-semibold text-base md:text-lg text-foreground">
                    {faq.q}
                  </span>
                  <ChevronDown className="w-5 h-5 text-gold shrink-0 transition-transform duration-300 group-open:rotate-180" />
                </summary>
                <div className="px-5 md:px-6 pb-6 text-muted-foreground text-sm md:text-base leading-relaxed border-t border-border/10 pt-4">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Ecosystem Links pointing to root michaelhuang.id */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <h2 className="font-display text-xl sm:text-2xl text-foreground">
            Layanan Lainnya di Michael Huang Ecosystem
          </h2>
          <a
            href={ROOT_SITE_URL}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold hover:underline"
          >
            Kunjungi michaelhuang.id <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
        <div className="flex flex-wrap gap-2">
          {[...legalRootLinks, ...ecosystemRootLinks].map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="px-3 py-1.5 text-sm rounded-lg border border-border bg-card text-muted-foreground hover:text-gold hover:border-gold/50 transition-colors"
            >
              {item.name}
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
