"use client";

import { MessageCircle } from "lucide-react";
import { TAILOR_WHATSAPP_URL } from "@/config/seo-config";

export function WhatsAppButton() {
  return (
    <a
      href={TAILOR_WHATSAPP_URL}
      target="_blank"
      rel="noreferrer"
      aria-label="Booking Home Service Tailor via WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-3 rounded-full bg-green-600 hover:bg-green-700 text-white font-semibold text-sm shadow-2xl transition-all hover:scale-105"
    >
      <MessageCircle className="w-5 h-5" />
      <span className="hidden sm:inline">Booking Home Service</span>
    </a>
  );
}
