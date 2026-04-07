import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ArrowRight, MapPin, Calendar } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { type Locale, getDictionary } from "@/lib/i18n"
import { cities } from "@/lib/data/cities"
import { readServices, getServiceTitle } from "@/lib/data/services-store"
import { readProjects } from "@/lib/data/projects-store"
import { CtaBanner } from "@/components/sections/cta-banner"

export const dynamic = "force-dynamic"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const dict = await getDictionary(locale as Locale)

  return {
    title: dict.meta.projectsTitle,
    description:
      locale === "ar"
        ? "اكتشف مشاريع هويست إنفينيتي في المصاعد والسلالم المتحركة وأنظمة الأمان في الرياض وجدة والدمام والقصيم"
        : "Discover Hoist Infinity elevator, escalator, and security system projects in Riyadh, Jeddah, Dammam, and Qassim",
    alternates: {
      canonical: `https://hoist-t.com/${locale}/projects`,
      languages: {
        ar: "https://hoist-t.com/ar/projects",
        en: "https://hoist-t.com/en/projects",
      },
    },
  }
}

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const dict = await getDictionary(locale as Locale)
  const Arrow = locale === "ar" ? ArrowLeft : ArrowRight
  const projects = readProjects()
  const services = readServices()

  return (
    <>
      {/* Page Header */}
      <section className="bg-primary pt-32 pb-16">
        <div className="mx-auto max-w-7xl px-4 lg:px-8 text-center">
          <h1 className="text-4xl font-bold text-primary-foreground lg:text-5xl text-balance">
            {dict.projects.title}
          </h1>
          <p className="mt-4 text-lg text-primary-foreground/70 max-w-2xl mx-auto text-pretty">
            {dict.projects.subtitle}
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-background">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => {
              const title = locale === "ar" ? project.titleAr : project.titleEn
              const summary = locale === "ar" ? project.summaryAr : project.summaryEn
              const cityData = cities.find((c) => c.slug === project.city)
              const cityName = cityData
                ? locale === "ar"
                  ? cityData.nameAr
                  : cityData.nameEn
                : project.city
              const serviceData = services.find((s) => s.slug === project.serviceSlug)
              const serviceName = serviceData
                ? getServiceTitle(serviceData, locale)
                : project.serviceSlug

              return (
                <Link key={project.slug} href={`/${locale}/projects/${project.slug}`}>
                  <Card className="group h-full border-border hover:border-accent/50 hover:shadow-lg transition-all duration-300 overflow-hidden">
                    <div className="h-48 bg-muted relative overflow-hidden">
                      <Image
                        src={project.image}
                        alt={title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-primary/65 via-primary/20 to-transparent" />
                      <div className="absolute bottom-3 start-3 inline-flex items-center gap-1 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-foreground shadow-sm">
                        <MapPin className="w-3 h-3 text-accent" />
                        {cityName}
                      </div>
                    </div>
                    <CardContent className="p-6 flex flex-col">
                      <h2 className="text-lg font-semibold text-foreground mb-2 line-clamp-2">
                        {title}
                      </h2>
                      <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2 mb-4">
                        {summary}
                      </p>
                      <div className="flex flex-wrap gap-3 text-xs text-muted-foreground mb-4">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {locale === "ar" ? project.durationAr : project.durationEn}
                        </span>
                      </div>
                      <span className="inline-block px-3 py-1 text-xs font-medium bg-accent/10 text-accent rounded-full w-fit mb-4">
                        {serviceName}
                      </span>
                      <div className="flex items-center gap-1 text-sm font-medium text-accent mt-auto">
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

      <CtaBanner locale={locale as Locale} dict={dict} />
    </>
  )
}
