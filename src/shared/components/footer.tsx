import Link from "next/link";
import Image from "next/image";
import { Phone, MessageCircle, MapPin } from "lucide-react";
import {
  legalNavItems,
  footerNavItems as otherNavItems,
} from "@/shared/constants/nav";
import { WEBSITE_LOGO_PATH } from "@/app/constants/links";

export function Footer() {
  return (
    <footer className="bg-card border-t border-border mt-auto relative overflow-hidden">
      {/* Subtle gold glow at top of footer */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-[1px] bg-gradient-to-r from-transparent via-gold/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {/* Brand Section */}
          <div className="col-span-2">
            <a href="https://www.michaelhuang.id" className="flex items-center gap-2 mb-5">
              <div className="w-8 h-8 rounded-sm overflow-hidden border border-gold/30 bg-card">
                <Image
                  src={WEBSITE_LOGO_PATH}
                  alt="Dr. Michael, S.H., S.T., M.Kn., M.Th., Ph.D. logo"
                  width={32}
                  height={32}
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="font-display font-bold text-lg tracking-widest">
                MICHAEL <span className="text-gold">HUANG</span>
              </span>
            </a>
            <p className="text-muted-foreground mb-4 max-w-sm text-sm">
              One Stop Solution — Satu nama, semua solusi. Ekosistem terintegrasi yang menyatukan layanan hukum, konsultan pajak, notaris & PPAT, software house, bisnis, hunian, kuliner, ibadah, musik, dan podcast.
            </p>
          </div>

          {/* Services Section */}
          <div>
            <h4 className="font-display font-semibold mb-4 text-foreground text-sm">
              Layanan Hukum
            </h4>
            <ul className="space-y-2 mb-6">
              {legalNavItems.map((item) => (
                <li key={item.path}>
                  <Link
                    href={item.path}
                    className="text-muted-foreground hover:text-gold transition-colors text-sm font-medium"
                  >
                    {item.footerName || item.name}
                  </Link>
                </li>
              ))}
            </ul>
            <h4 className="font-display font-semibold mb-4 text-foreground text-sm">
              Layanan Lainnya
            </h4>
            <ul className="space-y-2">
              {otherNavItems.map((item) => (
                <li key={item.path}>
                  <Link
                    href={item.path}
                    className="text-muted-foreground hover:text-gold transition-colors text-sm"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Section */}
          <div>
            <h4 className="font-display font-semibold mb-4 text-foreground text-sm">
              Kantor & Kontak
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
                contact@michaelhuang.id
              </li>
              <li className="flex items-start gap-3 mt-2">
                <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-gold shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <span>
                  Ruko Mutiara Taman Palem C8/23-26, Cengkareng Timur, Jakarta Barat 11730
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="mt-10 pt-8 border-t border-border/50 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Michael Huang Ecosystem. Hak cipta dilindungi.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-gold transition-colors">
              Kebijakan Privasi
            </a>
            <a href="#" className="hover:text-gold transition-colors">
              Syarat & Ketentuan
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
