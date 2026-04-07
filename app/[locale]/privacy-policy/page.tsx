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
    title: `${dict.footer.privacy} | ${dict.meta.siteName}`,
    description: dict.legal.privacy.subtitle,
    alternates: {
      canonical: `https://hoist-t.com/${locale}/privacy-policy`,
      languages: {
        ar: "https://hoist-t.com/ar/privacy-policy",
        en: "https://hoist-t.com/en/privacy-policy",
      },
    },
  }
}

export default async function PrivacyPolicyPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const dict = await getDictionary(locale as Locale)

  return <LegalDocument locale={locale as Locale} dict={dict} page="privacy" />
}
