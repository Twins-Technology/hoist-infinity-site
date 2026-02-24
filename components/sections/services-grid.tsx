import Link from "next/link"
import { ArrowLeft, ArrowRight, Container, Building2, Anchor, Truck, Settings, Wrench } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import type { Locale } from "@/lib/i18n"
import { services } from "@/lib/data/services"

const iconMap: Record<string, React.ElementType> = {
  crane: Container,
  building: Building2,
  anchor: Anchor,
  truck: Truck,
  settings: Settings,
  wrench: Wrench,
}

interface ServicesGridProps {
  locale: Locale
  dict: Record<string, any>
}

export function ServicesGrid({ locale, dict }: ServicesGridProps) {
  const Arrow = locale === "ar" ? ArrowLeft : ArrowRight

  return (
    <section className="py-20 bg-background">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground lg:text-4xl text-balance">
            {dict.services.title}
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            {dict.services.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = iconMap[service.icon] || Settings
            const title = locale === "ar" ? service.titleAr : service.titleEn
            const desc = locale === "ar" ? service.descriptionAr : service.descriptionEn

            return (
              <Link key={service.slug} href={`/${locale}/services/${service.slug}`}>
                <Card className="group h-full border-border hover:border-accent/50 hover:shadow-lg transition-all duration-300">
                  <CardContent className="p-6 flex flex-col h-full">
                    <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-accent/10 mb-4 group-hover:bg-accent/20 transition-colors">
                      <Icon className="w-6 h-6 text-accent" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">{title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                      {desc}
                    </p>
                    <div className="mt-4 flex items-center gap-1 text-sm font-medium text-accent">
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
  )
}
