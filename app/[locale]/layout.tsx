import { Geist } from "next/font/google"
import { IBM_Plex_Sans_Arabic } from "next/font/google"
import { Cairo } from "next/font/google"
import { notFound } from "next/navigation"
import { type Locale, locales, getDictionary, getDirection } from "@/lib/i18n"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { FloatingCta } from "@/components/floating-cta"

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
})

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-ibm-arabic",
})

const cairo = Cairo({
  subsets: ["arabic"],
  variable: "--font-cairo",
})

export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params

  if (!locales.includes(locale as Locale)) {
    notFound()
  }

  const dict = await getDictionary(locale as Locale)
  const dir = getDirection(locale as Locale)

  return (
    <>
      <div className={`${geist.variable} ${cairo.variable} ${ibmPlexArabic.variable} ${locale === "ar" ? "font-arabic" : "font-sans"} antialiased bg-background text-foreground`}>
        <Header locale={locale as Locale} dict={dict} />
        <main>{children}</main>
        <Footer locale={locale as Locale} dict={dict} />
        <FloatingCta locale={locale as Locale} />
      </div>
    </>
  )
}
