import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowRight, MapPin, Calendar, Briefcase, CheckCircle2 } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { type Locale, getDictionary, locales } from "@/lib/i18n"
import { projects, getProjectBySlug } from "@/lib/data/projects"
import { cities } from "@/lib/data/cities"
import { services, getServiceTitle } from "@/lib/data/services"

export async function generateStaticParams() {
  const params: { locale: string; slug: string }[] = []
  for (const locale of locales) {
    for (const project of projects) {
      params.push({ locale, slug: project.slug })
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
  const project = getProjectBySlug(slug)
  if (!project) return { title: "Not Found" }

  const title = locale === "ar" ? project.titleAr : project.titleEn
  const description = locale === "ar" ? project.summaryAr : project.summaryEn

  return {
    title,
    description,
    alternates: {
      canonical: `https://hoist-t.com/${locale}/projects/${slug}`,
      languages: {
        ar: `https://hoist-t.com/ar/projects/${slug}`,
        en: `https://hoist-t.com/en/projects/${slug}`,
      },
    },
  }
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}) {
  const { locale, slug } = await params
  const project = getProjectBySlug(slug)
  if (!project) notFound()

  const dict = await getDictionary(locale as Locale)
  const Arrow = locale === "ar" ? ArrowLeft : ArrowRight

  const title = locale === "ar" ? project.titleAr : project.titleEn
  const summary = locale === "ar" ? project.summaryAr : project.summaryEn
  const client = locale === "ar" ? project.clientAr : project.clientEn
  const duration = locale === "ar" ? project.durationAr : project.durationEn
  const challenge = locale === "ar" ? project.challengeAr : project.challengeEn
  const solution = locale === "ar" ? project.solutionAr : project.solutionEn
  const results = locale === "ar" ? project.resultsAr : project.resultsEn

  const cityData = cities.find((c) => c.slug === project.city)
  const cityName = cityData
    ? locale === "ar"
      ? cityData.nameAr
      : cityData.nameEn
    : project.city
  const serviceData = services.find((s) => s.slug === project.serviceSlug)
  const serviceName = serviceData ? getServiceTitle(serviceData, locale) : project.serviceSlug

  return (
    <>
      {/* Header */}
      <section className="bg-primary pt-32 pb-16">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <Link
            href={`/${locale}/projects`}
            className="inline-flex items-center gap-1 text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors mb-6"
          >
            {locale === "ar" ? (
              <ArrowRight className="w-4 h-4" />
            ) : (
              <ArrowLeft className="w-4 h-4" />
            )}
            {dict.projects.allProjects}
          </Link>
          <h1 className="text-3xl font-bold text-primary-foreground lg:text-4xl text-balance">
            {title}
          </h1>
          <p className="mt-4 text-lg text-primary-foreground/70 max-w-3xl text-pretty">
            {summary}
          </p>
        </div>
      </section>

      {/* Project Info */}
      <section className="py-16 bg-background">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          {/* Meta Cards */}
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 mb-12">
            <Card>
              <CardContent className="p-5 text-center">
                <Briefcase className="w-5 h-5 text-accent mx-auto mb-2" />
                <p className="text-xs text-muted-foreground mb-1">{dict.projects.client}</p>
                <p className="font-semibold text-foreground text-sm">{client}</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-5 text-center">
                <MapPin className="w-5 h-5 text-accent mx-auto mb-2" />
                <p className="text-xs text-muted-foreground mb-1">{dict.projects.city}</p>
                <p className="font-semibold text-foreground text-sm">{cityName}</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-5 text-center">
                <Calendar className="w-5 h-5 text-accent mx-auto mb-2" />
                <p className="text-xs text-muted-foreground mb-1">{dict.projects.duration}</p>
                <p className="font-semibold text-foreground text-sm">{duration}</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-5 text-center">
                <CheckCircle2 className="w-5 h-5 text-accent mx-auto mb-2" />
                <p className="text-xs text-muted-foreground mb-1">{dict.projects.service}</p>
                <p className="font-semibold text-foreground text-sm">{serviceName}</p>
              </CardContent>
            </Card>
          </div>

          {/* Case Study Sections */}
          <div className="grid gap-8 lg:grid-cols-3">
            <Card className="border-amber-200/50">
              <CardContent className="p-8">
                <h2 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                  <span className="w-1 h-6 bg-accent rounded-full" />
                  {dict.projects.challenge}
                </h2>
                <p className="text-muted-foreground leading-relaxed">{challenge}</p>
              </CardContent>
            </Card>
            <Card className="border-blue-200/50">
              <CardContent className="p-8">
                <h2 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                  <span className="w-1 h-6 bg-primary rounded-full" />
                  {dict.projects.solution}
                </h2>
                <p className="text-muted-foreground leading-relaxed">{solution}</p>
              </CardContent>
            </Card>
            <Card className="border-green-200/50">
              <CardContent className="p-8">
                <h2 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                  <span className="w-1 h-6 bg-green-600 rounded-full" />
                  {dict.projects.results}
                </h2>
                <p className="text-muted-foreground leading-relaxed">{results}</p>
              </CardContent>
            </Card>
          </div>

          {/* CTA */}
          <div className="mt-12 text-center">
            <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
              <Link href={`/${locale}/quote`}>{dict.cta.button}</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
