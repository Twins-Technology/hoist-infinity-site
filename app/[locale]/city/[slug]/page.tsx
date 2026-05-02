import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowRight, Phone, MapPin, Mail, Briefcase, Calendar } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { type Locale, getDictionary, locales } from "@/lib/i18n"
import { cities, getCityEmbedMapUrl, getCityMapHref } from "@/lib/data/cities"
import { getManagedCityBySlug, readSiteSettings } from "@/lib/data/site-settings-store"
import { readServices } from "@/lib/data/services-store"
import { readProjectsByCity } from "@/lib/data/projects-store"
import { CtaBanner } from "@/components/sections/cta-banner"
import { BranchLocationMap } from "@/components/sections/branch-location-map"

export const dynamic = "force-dynamic"

export async function generateStaticParams() {
  const params: { locale: string; slug: string }[] = []
  for (const locale of locales) {
    for (const city of cities) {
      params.push({ locale, slug: city.slug })
    }
  }
  return params
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}): Promise<Metadata> {
  const { locale, slug } = await params
  const city = getManagedCityBySlug(slug)
  if (!city) return { title: "Not Found" }
  const dict = await getDictionary(locale as Locale)

  const cityName = locale === "ar" ? city.nameAr : city.nameEn

  return {
    title:
      locale === "ar"
        ? `حلول المصاعد والسلالم وأنظمة الأمان في ${cityName} | هويست إنفينيتي`
        : `Elevator, Escalator & Security Solutions in ${cityName} | Hoist Infinity`,
    description:
      locale === "ar" ? city.descriptionAr : city.descriptionEn,
    alternates: {
      canonical: `https://hoist-t.com/${locale}/city/${slug}`,
      languages: {
        ar: `https://hoist-t.com/ar/city/${slug}`,
        en: `https://hoist-t.com/en/city/${slug}`,
      },
    },
  }
}

export default async function CityPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}) {
  const { locale, slug } = await params
  const settings = readSiteSettings()
  const city = settings.cities.find((item) => item.slug === slug)
  if (!city) notFound()

  const dict = await getDictionary(locale as Locale)
  const Arrow = locale === "ar" ? ArrowLeft : ArrowRight
  const services = readServices()

  const cityName = locale === "ar" ? city.nameAr : city.nameEn
  const cityDesc = locale === "ar" ? city.descriptionAr : city.descriptionEn
  const address = locale === "ar" ? city.addressAr : city.addressEn
  const cityProjects = readProjectsByCity(slug)
  const cityRegion = locale === "ar" ? city.regionAr : city.regionEn
  const cityHours = locale === "ar" ? city.hoursAr : city.hoursEn
  const cityMapTitle = `${dict.contact.mapLabel} ${cityName}`

  return (
    <>
      {/* Header */}
      <section className="bg-primary pt-32 pb-16">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <h1 className="text-4xl font-bold text-primary-foreground lg:text-5xl text-balance">
            {dict.cities.servicesIn} {cityName}
          </h1>
          <p className="mt-4 text-lg text-primary-foreground/70 max-w-3xl text-pretty">
            {cityDesc}
          </p>
        </div>
      </section>

      {/* Services Available */}
      <section className="py-20 bg-background">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <h2 className="text-2xl font-bold text-foreground mb-8">
            {dict.cities.servicesIn} {cityName}
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const title = locale === "ar" ? service.titleAr : service.titleEn
              const desc = locale === "ar" ? service.descriptionAr : service.descriptionEn

              return (
                <Link key={service.slug} href={`/${locale}/services/${service.slug}`}>
                  <Card className="group h-full border-border hover:border-accent/50 hover:shadow-lg transition-all duration-300">
                    <CardContent className="p-6">
                      <h3 className="text-lg font-semibold text-foreground mb-2">{title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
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

      {/* Projects in this City */}
      {cityProjects.length > 0 && (
        <section className="py-20 bg-secondary">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <h2 className="text-2xl font-bold text-foreground mb-8">
              {dict.cities.projectsIn} {cityName}
            </h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {cityProjects.map((project) => {
                const title = locale === "ar" ? project.titleAr : project.titleEn
                const summary = locale === "ar" ? project.summaryAr : project.summaryEn

                return (
                  <Link key={project.slug} href={`/${locale}/projects/${project.slug}`}>
                    <Card className="group h-full border-border hover:border-accent/50 hover:shadow-lg transition-all duration-300">
                      <CardContent className="p-6">
                        <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                          <Calendar className="w-3 h-3" />
                          {locale === "ar" ? project.durationAr : project.durationEn}
                        </div>
                        <h3 className="text-lg font-semibold text-foreground mb-2">{title}</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
                          {summary}
                        </p>
                        <div className="mt-4 flex items-center gap-1 text-sm font-medium text-accent">
                          {dict.projects.viewProject}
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
      )}

      {/* Contact Info */}
      <section className="py-20 bg-background">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <h2 className="text-2xl font-bold text-foreground mb-8">
            {dict.cities.contactIn} {cityName}
          </h2>
          <div className="grid gap-8 xl:grid-cols-[0.95fr_1.05fr]">
            <Card className="h-full">
              <CardContent className="p-8">
              <div className="flex flex-col gap-4 text-muted-foreground">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-accent mt-0.5 shrink-0" />
                    <span>{address}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-accent shrink-0" />
                    <a href={`tel:${city.phone}`} className="hover:text-accent transition-colors" dir="ltr">
                      {city.phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-accent shrink-0" />
                    <a href={`mailto:${settings.contactEmail}`} className="hover:text-accent transition-colors">
                      {settings.contactEmail}
                    </a>
                  </div>
                  <div className="flex items-start gap-3">
                    <Briefcase className="w-5 h-5 text-accent mt-0.5 shrink-0" />
                    <span>{cityRegion}</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-accent mt-0.5 shrink-0" />
                    <span>{cityHours}</span>
                  </div>
                </div>
                <div className="mt-6 flex gap-3 flex-wrap">
                  <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90">
                    <Link href={`/${locale}/quote`}>{dict.cta.button}</Link>
                  </Button>
                  <Button asChild variant="outline">
                    <a href={`https://wa.me/${settings.whatsappNumber}`} target="_blank" rel="noopener noreferrer">
                      {dict.contact.whatsapp}
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>

            <BranchLocationMap
              locale={locale as Locale}
              title={cityMapTitle}
              subtitle={address}
              embedUrl={getCityEmbedMapUrl(city)}
              mapUrl={getCityMapHref(city)}
              actionLabel={dict.contact.openMap}
            />
          </div>
        </div>
      </section>

      <CtaBanner locale={locale as Locale} dict={dict} />
    </>
  )
}
