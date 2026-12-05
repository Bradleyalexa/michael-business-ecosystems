import Image from "next/image";
import { Phone, MessageCircle, MapPin } from "lucide-react";
import { ROOT_SITE_URL, seoConfig } from "@/config/seo-config";
import { legalRootLinks, ecosystemRootLinks } from "@/constants/tailor";

export function Footer() {
  return (
    <footer className="bg-card border-t border-border mt-auto relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-[1px] bg-gradient-to-r from-transparent via-gold/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {/* Brand Section -> links to root michaelhuang.id */}
          <div className="col-span-2">
            <a href={ROOT_SITE_URL} className="flex items-center gap-2 mb-5 w-fit">
              <div className="w-8 h-8 rounded-sm overflow-hidden border border-gold/30 bg-card">
                <Image
                  src="/images/logo-mich-thumb.webp"
                  alt="Michael Huang Logo"
                  width={32}
                  height={32}
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="font-display font-bold text-lg tracking-widest">
                MICHAEL <span className="text-gold">HUANG</span>
              </span>
            </a>
            <p className="text-muted-foreground mb-4 max-w-sm text-sm leading-relaxed">
              MH Bespoke Tailor — Jasa home service pembuatan dan custom jas pria
              berpotongan presisi. Bagian dari{" "}
              <a
                href={ROOT_SITE_URL}
                className="text-gold hover:underline font-medium"
              >
                Michael Huang Ecosystem
              </a>
              .
            </p>
          </div>

          {/* Ecosystem Links -> all point to root michaelhuang.id */}
          <div>
            <h4 className="font-display font-semibold mb-4 text-foreground text-sm">
              Layanan Hukum
            </h4>
            <ul className="space-y-2 mb-6">
              {legalRootLinks.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-muted-foreground hover:text-gold transition-colors text-sm font-medium"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
            <h4 className="font-display font-semibold mb-4 text-foreground text-sm">
              Ekosistem Lainnya
            </h4>
            <ul className="space-y-2">
              {ecosystemRootLinks.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-muted-foreground hover:text-gold transition-colors text-sm"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Section */}
          <div>
            <h4 className="font-display font-semibold mb-4 text-foreground text-sm">
              Kontak & Home Service
            </h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-gold shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                +62 811 8889 6097
              </li>
              <li className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-gold shrink-0">
                  <MessageCircle className="w-4 h-4" />
                </div>
                {seoConfig.email}
              </li>
              <li className="flex items-start gap-3 mt-2">
                <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-gold shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <span>
                  Home Service Jakarta & Jabodetabek — Ruko Mutiara Taman Palem
                  C8/23-26, Jakarta Barat 11730
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-border/50 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p>
            © {new Date().getFullYear()} MH Bespoke Tailor •{" "}
            <a href={ROOT_SITE_URL} className="hover:text-gold transition-colors">
              michaelhuang.id
            </a>
          </p>
          <a
            href={ROOT_SITE_URL}
            className="text-gold hover:underline font-medium"
          >
            Jelajahi Semua Layanan di michaelhuang.id →
          </a>
        </div>
      </div>
    </footer>
  );
}
