import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft, ArrowRight, MapPin, Calendar, Briefcase } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { type Locale, getDictionary } from "@/lib/i18n"
import { projects } from "@/lib/data/projects"
import { cities } from "@/lib/data/cities"
import { services, getServiceTitle } from "@/lib/data/services"
import { CtaBanner } from "@/components/sections/cta-banner"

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
        ? "اكتشف مشاريع هويست المنجزة في الرياض وجدة والدمام - رافعات، رفع ثقيل، نقل، تركيب"
        : "Discover Hoist completed projects in Riyadh, Jeddah, and Dammam - cranes, heavy lifting, transport, installation",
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
                      <div className="absolute inset-0 bg-primary/10 group-hover:bg-primary/20 transition-colors flex items-center justify-center">
                        <Briefcase className="w-12 h-12 text-primary/30" />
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
                          <MapPin className="w-3 h-3" />
                          {cityName}
                        </span>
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
