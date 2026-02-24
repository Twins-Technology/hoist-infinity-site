import type { Metadata } from "next"
import { type Locale, getDictionary } from "@/lib/i18n"
import { Hero } from "@/components/sections/hero"
import { StatsCounter } from "@/components/sections/stats-counter"
import { ServicesGrid } from "@/components/sections/services-grid"
import { ProjectsShowcase } from "@/components/sections/projects-showcase"
import { WhyChooseUs } from "@/components/sections/why-choose-us"
import { CityCards } from "@/components/sections/city-cards"
import { CtaBanner } from "@/components/sections/cta-banner"
import { Faq, getFaqItems } from "@/components/sections/faq"
import { JsonLd, getOrganizationSchema, getFaqSchema } from "@/components/seo/json-ld"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const dict = await getDictionary(locale as Locale)

  return {
    title: dict.meta.homeTitle,
    description: dict.meta.siteDescription,
    alternates: {
      canonical: `https://hoist-t.com/${locale}`,
      languages: {
        ar: "https://hoist-t.com/ar",
        en: "https://hoist-t.com/en",
      },
    },
    openGraph: {
      title: dict.meta.homeTitle,
      description: dict.meta.siteDescription,
      url: `https://hoist-t.com/${locale}`,
    },
  }
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const dict = await getDictionary(locale as Locale)

  return (
    <>
      <JsonLd data={getOrganizationSchema(locale)} />
      <JsonLd data={getFaqSchema(getFaqItems(dict))} />
      <Hero locale={locale as Locale} dict={dict} />
      <StatsCounter dict={dict} />
      <ServicesGrid locale={locale as Locale} dict={dict} />
      <ProjectsShowcase locale={locale as Locale} dict={dict} />
      <WhyChooseUs dict={dict} />
      <CityCards locale={locale as Locale} dict={dict} />
      <CtaBanner locale={locale as Locale} dict={dict} />
      <Faq dict={dict} />
    </>
  )
}
