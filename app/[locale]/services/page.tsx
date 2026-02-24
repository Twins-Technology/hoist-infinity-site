import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft, ArrowRight, Container, Building2, Anchor, Truck, Settings, Wrench } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { type Locale, getDictionary } from "@/lib/i18n"
import { services } from "@/lib/data/services"
import { CtaBanner } from "@/components/sections/cta-banner"

const iconMap: Record<string, React.ElementType> = {
  crane: Container,
  building: Building2,
  anchor: Anchor,
  truck: Truck,
  settings: Settings,
  wrench: Wrench,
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
        ? "خدمات هويست الشاملة: تأجير رافعات، رفع ثقيل، نقل معدات، تركيب، صيانة وفحص في السعودية"
        : "Hoist comprehensive services: crane rental, heavy lifting, equipment transport, installation, maintenance and inspection in Saudi Arabia",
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
                  <Card className="group h-full border-border hover:border-accent/50 hover:shadow-lg transition-all duration-300">
                    <CardContent className="p-8 flex flex-col h-full">
                      <div className="flex items-center justify-center w-14 h-14 rounded-lg bg-accent/10 mb-5 group-hover:bg-accent/20 transition-colors">
                        <Icon className="w-7 h-7 text-accent" />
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
