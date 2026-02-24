"use client"

import { Phone, MessageCircle } from "lucide-react"
import type { Locale } from "@/lib/i18n"
import { trackWhatsAppClick, trackPhoneClick } from "@/lib/analytics"

interface FloatingCtaProps {
  locale: Locale
}

export function FloatingCta({ locale }: FloatingCtaProps) {
  return (
    <div className="fixed bottom-6 z-50 flex flex-col gap-3 end-6">
      <a
        href="https://wa.me/966110000000"
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackWhatsAppClick()}
        className="flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-lg hover:shadow-xl hover:scale-105 transition-all"
        aria-label={locale === "ar" ? "تواصل عبر واتساب" : "Chat on WhatsApp"}
      >
        <MessageCircle className="w-6 h-6" />
      </a>
      <a
        href="tel:+966110000000"
        onClick={() => trackPhoneClick()}
        className="flex items-center justify-center w-14 h-14 rounded-full bg-accent text-accent-foreground shadow-lg hover:shadow-xl hover:scale-105 transition-all"
        aria-label={locale === "ar" ? "اتصل بنا" : "Call us"}
      >
        <Phone className="w-6 h-6" />
      </a>
    </div>
  )
}
