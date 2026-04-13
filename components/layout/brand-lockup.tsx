import type { CSSProperties } from "react"
import type { Locale } from "@/lib/i18n"
import { cn } from "@/lib/utils"

interface BrandLockupProps {
  locale: Locale
  logoHeight?: number
  variant?: "header" | "footer"
  className?: string
}

const variantTracking = {
  header: {
    english: "tracking-[0.06em] sm:tracking-[0.08em]",
    arabic: "tracking-[0.01em]",
  },
  footer: {
    english: "tracking-[0.04em] sm:tracking-[0.06em]",
    arabic: "tracking-[0.01em]",
  },
} as const

export function BrandLockup({
  locale,
  logoHeight = 48,
  variant = "header",
  className,
}: BrandLockupProps) {
  const isArabic = locale === "ar"
  const tracking = variantTracking[variant]
  const wordmarkWidth = logoHeight * 4
  const maxFontSize = variant === "header" ? logoHeight * 0.7 : logoHeight * 0.58
  const computedFontSize = isArabic
    ? Math.min(maxFontSize, wordmarkWidth / 8.4)
    : Math.min(maxFontSize, wordmarkWidth / 10.4)
  const finalFontSize = computedFontSize * 0.88
  const textStyle: CSSProperties = {
    height: `${logoHeight}px`,
    width: `${wordmarkWidth}px`,
    fontSize: `${finalFontSize}px`,
  }

  return (
    <span
      className={cn(
        "inline-flex shrink-0 select-none items-center whitespace-nowrap leading-none",
        isArabic ? "justify-end text-right" : "justify-start text-left",
        className,
      )}
      style={textStyle}
      aria-label={isArabic ? "هويست إنفينيتي" : "Hoist Infinity"}
    >
      {isArabic ? (
        <span
          dir="rtl"
          className={cn(
            "inline-block [font-family:var(--font-brand-ar)] font-bold",
            tracking.arabic,
          )}
        >
          <span className="text-[color:var(--brand-olive)]">هويست</span>{" "}
          <span className="text-[color:var(--brand-gray)]">إنفينيتي</span>
        </span>
      ) : (
        <span
          className={cn(
            "inline-block uppercase [font-family:var(--font-brand-en)] font-extrabold",
            tracking.english,
          )}
        >
          <span className="text-[color:var(--brand-olive)]">Hoist</span>{" "}
          <span className="text-[color:var(--brand-gray)]">Infinity</span>
        </span>
      )}
    </span>
  )
}
