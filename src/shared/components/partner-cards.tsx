"use client";

import { ShieldCheck } from "lucide-react";

export interface PartnerItem {
  name: string;
  role: string;
  spec: string;
  image?: string;
  badge?: string;
  credentialDetail?: string;
}

interface PartnerCardsProps {
  title?: string;
  subtitle?: string;
  eyebrow?: string;
  partners: PartnerItem[];
  className?: string;
}

export function PartnerCards({
  title = "Partner Kami",
  subtitle,
  eyebrow,
  partners,
  className = "py-12 md:py-24 bg-background",
}: PartnerCardsProps) {
  const gridClass =
    partners.length === 2
      ? "grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto"
      : "grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto";

  return (
    <section className={className}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {eyebrow && (
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-gold/30 bg-gold/5 text-gold text-xs font-bold uppercase tracking-wider mb-3">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>{eyebrow}</span>
          </div>
        )}
        <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
          {title}
        </h2>
        {subtitle && (
          <p className="text-muted-foreground max-w-2xl mx-auto mb-12">
            {subtitle}
          </p>
        )}

        <div className={gridClass}>
          {partners.map((partner, i) => (
            <div
              key={`${partner.name}-${i}`}
              className="group relative overflow-hidden rounded-2xl aspect-[3/4] border border-border/50 bg-card shadow-lg"
            >
              {partner.image ? (
                <img
                  src={partner.image}
                  alt={partner.name}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-slate-900 via-card to-gold/10 flex flex-col items-center justify-center p-6">
                  <div className="w-24 h-24 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center mb-16">
                    <span className="font-display text-3xl font-bold text-gold">
                      {partner.name
                        .split(" ")
                        .slice(0, 2)
                        .map((part) => part[0])
                        .join("")}
                    </span>
                  </div>
                </div>
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent opacity-95" />

              <div className="absolute bottom-0 left-0 w-full p-6 md:p-7 text-left">
                <p className="text-gold font-semibold text-sm mb-1">
                  {partner.spec}
                </p>
                <h3 className="text-xl md:text-2xl font-display font-bold text-foreground leading-snug">
                  {partner.name}
                </h3>
                <p className="text-muted-foreground text-sm mt-1">
                  {partner.role}
                </p>

                {partner.badge && (
                  <div className="mt-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-gold/10 border border-gold/30 text-gold text-xs font-medium">
                    <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                    <span>{partner.badge}</span>
                  </div>
                )}

                {partner.credentialDetail && (
                  <p className="mt-2 text-xs text-muted-foreground/90 leading-relaxed">
                    {partner.credentialDetail}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
