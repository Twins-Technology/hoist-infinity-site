import type { Metadata } from "next"
import { LegalDocument } from "@/components/sections/legal-document"
import { type Locale, getDictionary } from "@/lib/i18n"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const dict = await getDictionary(locale as Locale)

  return {
    title: `${dict.footer.terms} | ${dict.meta.siteName}`,
    description: dict.legal.terms.subtitle,
    alternates: {
      canonical: `https://hoist-t.com/${locale}/terms-and-conditions`,
      languages: {
        ar: "https://hoist-t.com/ar/terms-and-conditions",
        en: "https://hoist-t.com/en/terms-and-conditions",
      },
    },
  }
}

export default async function TermsAndConditionsPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const dict = await getDictionary(locale as Locale)

  return <LegalDocument locale={locale as Locale} dict={dict} page="terms" />
}
