import { notFound } from "next/navigation"
import { type Locale, locales, getDictionary, getDirection } from "@/lib/i18n"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { FloatingCta } from "@/components/floating-cta"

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
      <div
        dir={dir}
        lang={locale}
        className={`${locale === "ar" ? "font-arabic" : "font-sans"} antialiased bg-background text-foreground`}
      >
        <Header locale={locale as Locale} dict={dict} />
        <main>{children}</main>
        <Footer locale={locale as Locale} dict={dict} />
        <FloatingCta locale={locale as Locale} />
      </div>
    </>
  )
}
