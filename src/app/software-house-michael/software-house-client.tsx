"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Code2,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Phone,
  ChevronDown,
} from "lucide-react";
import { PageHero } from "@/features/home/components/page-hero";
import { RelatedServices } from "@/shared/components/related-services";
import { TestimonialCarousel } from "@/shared/components/testimonial-carousel";
import { PartnerCards } from "@/shared/components/partner-cards";
import { ArticleCards } from "@/shared/components/article-cards";
import { googleReviews } from "@/features/home/constants/reviews";
import { softwareHouseArticles } from "@/app/constants/software-house-articles";
import {
  softwareHouseHero,
  softwareHouseServices,
  softwareHousePartners,
  softwareHouseHighlights,
  softwareHouseContacts,
  softwareHouseFaqs,
  softwareHouseMapEmbedUrl,
} from "@/app/constants/software-house";
import {
  SOFTWARE_HOUSE_WHATSAPP_URL,
  WHATSAPP_PHONE,
} from "@/app/constants/links";

export function SoftwareHouseClientPage() {
  const [formData, setFormData] = useState({
    name: "",
    projectType: "Website Company Profile & SEO",
  });

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Halo Tim Software House & Web Agency, saya ${formData.name} ingin berdiskusi mengenai proyek ${formData.projectType}.`;
    const whatsappUrl = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(
      message
    )}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <div className="pb-24">
      <PageHero
        title={softwareHouseHero.title}
        subtitle={softwareHouseHero.subtitle}
        align={softwareHouseHero.align}
      />

      {/* Overview Section */}
      <section className="py-12 md:py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-card border border-border/50 rounded-3xl p-6 md:p-12 flex flex-col lg:flex-row gap-8 items-center shadow-lg">
            <div className="flex-1 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/10 border border-gold/30 text-gold text-xs md:text-sm font-bold uppercase tracking-wider">
                <Code2 className="w-4 h-4" /> Digital & Technology Ecosystem
              </div>
              <h2 className="text-2xl md:text-4xl font-display font-bold leading-tight">
                Bangun Produk Digital yang Cepat, Modern, & Siap Berkembang
              </h2>
              <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
                Sebagai bagian dari ekosistem bisnis Dr. Michael, divisi{" "}
                <strong>Software House & Web Agency</strong> membantu bisnis,
                UMKM, maupun korporasi menghadirkan website premium dan aplikasi
                kustom yang dirancang untuk performa, skalabilitas, dan hasil
                bisnis nyata.
              </p>
            </div>
            <div className="flex-1 w-full grid grid-cols-1 gap-4">
              {softwareHouseHighlights.map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-4 bg-background/50 p-4 rounded-xl border border-border/50"
                >
                  <ShieldCheck className="w-6 h-6 text-gold shrink-0" />
                  <span className="font-semibold text-sm md:text-base">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Partner Spotlight */}
      <PartnerCards
        eyebrow="Leadership & Partner"
        title="Partner Kami"
        subtitle="Kolaborasi visi bisnis strategis dan eksekusi engineering modern untuk hasil digital kelas atas."
        partners={softwareHousePartners}
        className="py-12 md:py-20 bg-card border-y border-border/50"
      />

      {/* Services Grid */}
      <section className="py-12 md:py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-4xl font-display font-bold mb-3">
              Layanan Pengembangan Digital
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-sm md:text-base">
              Mulai dari website company profile hingga sistem web kustom
              berskala enterprise.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {softwareHouseServices.map((service, i) => (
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

      {/* Consultation Form & CTA */}
      <section className="py-12 md:py-24 bg-card border-y border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-2xl md:text-4xl font-display font-bold mb-4">
                Diskusikan Proyek Digital Anda
              </h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Ceritakan kebutuhan website, sistem aplikasi, atau redesign
                digital bisnis Anda. Tim kami siap membantu dari tahap
                perencanaan hingga peluncuran.
              </p>

              <ul className="space-y-3 mb-8">
                {[
                  "Konsultasi kebutuhan & arsitektur sistem",
                  "Desain eksklusif & performa cepat (Core Web Vitals)",
                  "Dukungan maintenance dan pengembangan berkelanjutan",
                ].map((item, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-3 text-sm md:text-base text-foreground"
                  >
                    <CheckCircle2 className="w-5 h-5 text-gold shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="space-y-3 mb-8">
                {softwareHouseContacts.map((contact, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm">
                    <contact.icon className="w-4 h-4 text-gold shrink-0" />
                    <span className="text-muted-foreground">
                      {contact.text}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={SOFTWARE_HOUSE_WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-gold text-primary-foreground font-bold rounded-xl text-sm hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] transition-all"
                >
                  Konsultasi via WhatsApp <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href={`tel:+${WHATSAPP_PHONE}`}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-border hover:border-gold/50 text-foreground font-semibold rounded-xl text-sm transition-all"
                >
                  <Phone className="w-4 h-4" /> Hubungi Kami
                </a>
              </div>
            </div>

            <div className="glass-panel-gold rounded-3xl p-6 md:p-10">
              <h3 className="text-xl font-display font-bold mb-5">
                Mulai Konsultasi Proyek
              </h3>
              <form className="space-y-4" onSubmit={handleFormSubmit}>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted-foreground">
                    Nama / Brand
                  </label>
                  <input
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="Masukkan Nama atau Nama Bisnis Anda"
                    className="w-full bg-background/50 border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-gold transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted-foreground">
                    Jenis Proyek Digital
                  </label>
                  <select
                    value={formData.projectType}
                    onChange={(e) =>
                      setFormData({ ...formData, projectType: e.target.value })
                    }
                    className="w-full bg-background/50 border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-gold transition-colors text-foreground"
                  >
                    <option>Website Company Profile & SEO</option>
                    <option>Custom Web Application / Dashboard</option>
                    <option>E-Commerce & Payment Integration</option>
                    <option>UI/UX Design & Website Redesign</option>
                    <option>Technical SEO & Maintenance</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="w-full mt-2 bg-gradient-gold text-primary-foreground font-bold py-4 rounded-xl hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] transition-all active:scale-[0.98]"
                >
                  Kirim Brief via WhatsApp
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-12 md:py-20 bg-background">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-4xl font-display font-bold mb-8 text-center">
            Komitmen Kualitas Ekosistem Michael Huang
          </h2>
          <TestimonialCarousel items={googleReviews} />
        </div>
      </section>

      {/* Location Map */}
      <section className="py-12 bg-card border-y border-border/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-display font-bold mb-2">
              Lokasi Kantor Kami
            </h2>
            <p className="text-muted-foreground text-sm">
              Ruko Mutiara Taman Palem Blok C8 No 23-26, Cengkareng Timur,
              Jakarta Barat
            </p>
          </div>
          <div className="h-[320px] md:h-[400px] rounded-2xl overflow-hidden border border-border/50 shadow-xl">
            <iframe
              title="Peta Lokasi Software House & Web Agency"
              src={softwareHouseMapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-4xl font-display font-bold mb-3">
              FAQ Software House & Web Agency
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto text-sm md:text-base">
              Informasi seputar layanan pengembangan website, aplikasi kustom,
              dan proses kerja sama kami.
            </p>
          </div>
          <div className="space-y-3">
            {softwareHouseFaqs.map((faq, i) => (
              <details
                key={i}
                className="bg-card border border-border/50 rounded-2xl overflow-hidden hover:border-gold/30 transition-colors group"
                name="software-faq"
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

      <ArticleCards
        articles={softwareHouseArticles}
        basePath="/software-house-michael"
        title="Artikel Web Agency & Teknologi"
      />

      <RelatedServices currentPath="/software-house-michael" />
    </div>
  );
}
