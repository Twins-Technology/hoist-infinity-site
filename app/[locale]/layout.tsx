import { notFound } from "next/navigation"
import { locales, isLocale, getDictionary, getDirection } from "@/lib/i18n"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { FloatingCta } from "@/components/floating-cta"

export const dynamicParams = false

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

  if (!isLocale(locale)) {
    notFound()
  }

  const dict = await getDictionary(locale)
  const dir = getDirection(locale)

  return (
    <>
      <div
        dir={dir}
        lang={locale}
        className={`${locale === "ar" ? "font-arabic" : "font-sans"} antialiased bg-background text-foreground`}
      >
        <Header locale={locale} dict={dict} />
        <main>{children}</main>
        <Footer locale={locale} dict={dict} />
        <FloatingCta locale={locale} />
      </div>
    </>
  )
}
