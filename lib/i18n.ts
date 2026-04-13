import arDictionary from "@/lib/dictionaries/ar.json"

export type Locale = "ar" | "en"

export const locales: Locale[] = ["ar", "en"]
export const defaultLocale: Locale = "ar"

type Dictionary = typeof arDictionary

const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  ar: () => import("@/lib/dictionaries/ar.json").then((m) => m.default),
  en: () => import("@/lib/dictionaries/en.json").then((m) => m.default),
}

export function isLocale(locale: string): locale is Locale {
  return locales.includes(locale as Locale)
}

export async function getDictionary(locale: string) {
  if (!isLocale(locale)) {
    throw new Error(`Unsupported locale: ${locale}`)
  }

  return dictionaries[locale]()
}

export function getDirection(locale: Locale): "rtl" | "ltr" {
  return locale === "ar" ? "rtl" : "ltr"
}

export function getAlternateLocale(locale: Locale): Locale {
  return locale === "ar" ? "en" : "ar"
}
