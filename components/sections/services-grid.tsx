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
import type { Locale } from "@/lib/i18n"
import { readServices } from "@/lib/data/services-store"
import type { ResolvedHomepageSettings } from "@/lib/data/homepage-settings-schema"

const iconMap: Record<string, React.ElementType> = {
  building: Building2,
  stairs: ArrowUpDown,
  wrench: Wrench,
  zap: Zap,
  refresh: RefreshCw,
  check: ShieldCheck,
}

interface ServicesGridProps {
  locale: Locale
  dict: Record<string, any>
  content?: ResolvedHomepageSettings["sections"]["services"]
}

export function ServicesGrid({ locale, dict, content }: ServicesGridProps) {
  const Arrow = locale === "ar" ? ArrowLeft : ArrowRight
  const services = readServices()

  return (
    <section className="py-20 bg-background">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground lg:text-4xl text-balance">
            {content?.title ?? dict.services.title}
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            {content?.subtitle ?? dict.services.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = iconMap[service.icon] || Settings
            const title = locale === "ar" ? service.titleAr : service.titleEn
            const desc = locale === "ar" ? service.descriptionAr : service.descriptionEn

            return (
              <Link key={service.slug} href={`/${locale}/services/${service.slug}`}>
                <Card className="group h-full overflow-hidden border-border hover:border-accent/50 hover:shadow-lg transition-all duration-300">
                  <CardContent className="p-6 flex flex-col h-full">
                    <div className="relative mb-5 h-44 overflow-hidden rounded-2xl bg-muted">
                      <Image
                        src={service.image}
                        alt={title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-primary/15 to-transparent" />
                      <div className="absolute start-3 top-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-white/92 text-accent shadow-sm backdrop-blur-sm">
                        <Icon className="h-5 w-5" />
                      </div>
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">{title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed flex-1 line-clamp-3">
                      {desc}
                    </p>
                    <div className="mt-4 flex items-center gap-1 text-sm font-medium text-accent">
                      {content?.learnMore ?? dict.services.learnMore}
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
