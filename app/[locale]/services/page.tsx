import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpDown,
  Building2,
  RefreshCw,
  Settings,
  ShieldCheck,
  Wrench,
  Zap,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { type Locale, getDictionary } from "@/lib/i18n"
import { readServices } from "@/lib/data/services-store"
import { CtaBanner } from "@/components/sections/cta-banner"

export const dynamic = "force-dynamic"

const iconMap: Record<string, React.ElementType> = {
  building: Building2,
  stairs: ArrowUpDown,
  wrench: Wrench,
  zap: Zap,
  refresh: RefreshCw,
  check: ShieldCheck,
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const dict = await getDictionary(locale as Locale)

  return {
    title: dict.meta.servicesTitle,
    description:
      locale === "ar"
        ? "خدمات هويست إنفينيتي للمصاعد والسلالم المتحركة وأنظمة التيار المنخفض والأمان في السعودية"
        : "Hoist Infinity elevator, escalator, low-current, and security system services in Saudi Arabia",
    alternates: {
      canonical: `https://hoist-t.com/${locale}/services`,
      languages: {
        ar: "https://hoist-t.com/ar/services",
        en: "https://hoist-t.com/en/services",
      },
    },
  }
}

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const dict = await getDictionary(locale as Locale)
  const Arrow = locale === "ar" ? ArrowLeft : ArrowRight
  const services = readServices()

  return (
    <>
      {/* Page Header */}
      <section className="bg-primary pt-32 pb-16">
        <div className="mx-auto max-w-7xl px-4 lg:px-8 text-center">
          <h1 className="text-4xl font-bold text-primary-foreground lg:text-5xl text-balance">
            {dict.services.title}
          </h1>
          <p className="mt-4 text-lg text-primary-foreground/70 max-w-2xl mx-auto text-pretty">
            {dict.services.subtitle}
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-background">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = iconMap[service.icon] || Settings
              const title = locale === "ar" ? service.titleAr : service.titleEn
              const desc = locale === "ar" ? service.descriptionAr : service.descriptionEn
              const overview = locale === "ar" ? service.overviewAr : service.overviewEn

              return (
                <Link key={service.slug} href={`/${locale}/services/${service.slug}`}>
                  <Card className="group h-full overflow-hidden border-border hover:border-accent/50 hover:shadow-lg transition-all duration-300">
                    <CardContent className="p-8 flex flex-col h-full">
                      <div className="relative mb-6 h-52 overflow-hidden rounded-2xl bg-muted">
                        <Image
                          src={service.image}
                          alt={title}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-primary/75 via-primary/15 to-transparent" />
                        <div className="absolute start-4 top-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/92 text-accent shadow-sm backdrop-blur-sm">
                          <Icon className="h-6 w-6" />
                        </div>
                      </div>
                      <h2 className="text-xl font-semibold text-foreground mb-3">{title}</h2>
                      <p className="text-sm text-muted-foreground leading-relaxed flex-1 line-clamp-3">
                        {overview}
                      </p>
                      <div className="mt-6 flex items-center gap-1 text-sm font-medium text-accent">
                        {dict.services.learnMore}
                        <Arrow className="w-4 h-4 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      <CtaBanner locale={locale as Locale} dict={dict} />
    </>
  )
}
