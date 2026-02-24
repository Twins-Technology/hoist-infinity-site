export type Locale = "ar" | "en"

export const locales: Locale[] = ["ar", "en"]
export const defaultLocale: Locale = "ar"

const dictionaries = {
  ar: () => import("@/lib/dictionaries/ar.json").then((m) => m.default),
  en: () => import("@/lib/dictionaries/en.json").then((m) => m.default),
}

export async function getDictionary(locale: Locale) {
  return dictionaries[locale]()
}

export function getDirection(locale: Locale): "rtl" | "ltr" {
  return locale === "ar" ? "rtl" : "ltr"
}

export function getAlternateLocale(locale: Locale): Locale {
  return locale === "ar" ? "en" : "ar"
}
