import Link from "next/link"
import { ArrowLeft, ArrowRight, MapPin } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import type { Locale } from "@/lib/i18n"
import { cities } from "@/lib/data/cities"

interface CityCardsProps {
  locale: Locale
  dict: Record<string, any>
}

export function CityCards({ locale, dict }: CityCardsProps) {
  const Arrow = locale === "ar" ? ArrowLeft : ArrowRight

  return (
    <section className="py-20 bg-muted/50">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground lg:text-4xl text-balance">
            {dict.cities.title}
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            {dict.cities.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {cities.map((city) => {
            const name = locale === "ar" ? city.nameAr : city.nameEn

            return (
              <Link key={city.slug} href={`/${locale}/city/${city.slug}`}>
                <Card className="group h-full border-border hover:border-accent/50 hover:shadow-lg transition-all duration-300">
                  <CardContent className="p-6 flex flex-col items-center text-center">
                    <div className="flex items-center justify-center w-14 h-14 rounded-full bg-accent/10 mb-4 group-hover:bg-accent/20 transition-colors">
                      <MapPin className="w-7 h-7 text-accent" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">{name}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
                      {locale === "ar" ? city.descriptionAr : city.descriptionEn}
                    </p>
                    <div className="mt-4 flex items-center gap-1 text-sm font-medium text-accent">
                      {dict.cities.viewCity}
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
