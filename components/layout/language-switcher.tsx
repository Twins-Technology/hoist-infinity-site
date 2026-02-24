"use client"

import { usePathname } from "next/navigation"
import Link from "next/link"
import { Globe } from "lucide-react"
import type { Locale } from "@/lib/i18n"
import { getAlternateLocale } from "@/lib/i18n"

interface LanguageSwitcherProps {
  locale: Locale
  label: string
}

export function LanguageSwitcher({ locale, label }: LanguageSwitcherProps) {
  const pathname = usePathname()
  const altLocale = getAlternateLocale(locale)

  // Replace current locale in path
  const newPath = pathname.replace(`/${locale}`, `/${altLocale}`)

  return (
    <Link
      href={newPath}
      className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-foreground/70 hover:text-foreground border border-border rounded-md hover:bg-muted transition-colors"
      hrefLang={altLocale}
    >
      <Globe className="w-4 h-4" />
      {label}
    </Link>
  )
}
