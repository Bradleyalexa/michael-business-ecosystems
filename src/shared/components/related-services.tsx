"use client";

import Link from "next/link";

const ROOT_URL = "https://www.michaelhuang.id";

const allServices = [
  { label: "Law Firm", href: `${ROOT_URL}/law-firm-michael` },
  { label: "Konsultan Pajak", href: `${ROOT_URL}/tax-consultant-michael` },
  { label: "Notaris", href: `${ROOT_URL}/notaris-michael` },
  { label: "PPAT", href: `${ROOT_URL}/ppat-michael` },
  { label: "Konsultasi Hukum", href: `${ROOT_URL}/law-consulting-michael` },
  { label: "FAQ Hukum", href: `${ROOT_URL}/indonesia-legal-faq` },
  { label: "Kost Premium", href: "/kost-gemini-koolkost" },
  { label: "Warteg Gemini", href: "/warteg-gemini" },
  { label: "Franchise", href: "/franchise-michael" },
  { label: "Gereja", href: "/glory-ministry-church" },
  { label: "Music Production", href: "/musik-production-michael" },
  { label: "Podcast", href: "/podcast-michael" },
  { label: "MH Aesthetic Clinic", href: "/mh-clinic" },
  { label: "Software House & Web Agency", href: "/software-house-michael" },
  { label: "MH Bespoke Tailor", href: "/tailor-michael" },
];

export function RelatedServices({ currentPath }: { currentPath: string }) {
  const links = allServices.filter((s) => s.href !== currentPath);

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      <h2 className="font-display text-xl sm:text-2xl text-foreground mb-4">
        Layanan Lainnya
      </h2>
      <div className="flex flex-wrap gap-2">
        {links.map((item) =>
          item.href.startsWith("http") ? (
            <a
              key={item.href}
              href={item.href}
              className="px-3 py-1.5 text-sm rounded-lg border border-border bg-card text-muted-foreground hover:text-gold hover:border-gold/50 transition-colors"
            >
              {item.label}
            </a>
          ) : (
            <Link
              key={item.href}
              href={item.href}
              className="px-3 py-1.5 text-sm rounded-lg border border-border bg-card text-muted-foreground hover:text-gold hover:border-gold/50 transition-colors"
            >
              {item.label}
            </Link>
          )
        )}
      </div>
    </section>
  );
}
