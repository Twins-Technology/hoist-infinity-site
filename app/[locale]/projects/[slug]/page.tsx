import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowRight, MapPin, Calendar, Briefcase, CheckCircle2 } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { type Locale, getDictionary, locales } from "@/lib/i18n"
import { cities } from "@/lib/data/cities"
import { readServices, getServiceTitle } from "@/lib/data/services-store"
import { readProjectBySlug, readProjects } from "@/lib/data/projects-store"

export const dynamic = "force-dynamic"

export async function generateStaticParams() {
  const params: { locale: string; slug: string }[] = []
  const projects = readProjects()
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
  const project = readProjectBySlug(slug)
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
  const project = readProjectBySlug(slug)
  if (!project) notFound()

  const dict = await getDictionary(locale as Locale)
  const services = readServices()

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
  const galleryImages = project.gallery ?? [project.image]
  const galleryLayout = project.galleryLayout ?? "featured-grid"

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
          <div className="mb-12 overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
            <div className="relative h-[260px] sm:h-[360px] lg:h-[460px]">
              <Image
                src={project.image}
                alt={title}
                fill
                priority
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-primary/10 to-transparent" />
              <div className="absolute bottom-6 start-6 end-6 flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-sm font-medium text-foreground shadow-sm">
                  <MapPin className="w-4 h-4 text-accent" />
                  {cityName}
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-sm font-medium text-foreground shadow-sm">
                  <Calendar className="w-4 h-4 text-accent" />
                  {duration}
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-sm font-medium text-foreground shadow-sm">
                  <CheckCircle2 className="w-4 h-4 text-accent" />
                  {serviceName}
                </span>
              </div>
            </div>
          </div>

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

          <div className="mb-12">
            <div className="mb-5 flex items-center justify-between gap-4">
              <h2 className="text-2xl font-bold text-foreground">
                {dict.projects.gallery}
              </h2>
              <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
                {galleryImages.length} {locale === "ar" ? "صور" : "images"}
              </span>
            </div>
            {galleryLayout === "uniform-grid" ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {galleryImages.map((image, index) => (
                  <div
                    key={`${image}-${index}`}
                    className="relative min-h-[240px] overflow-hidden rounded-2xl border border-border bg-muted shadow-sm"
                  >
                    <Image
                      src={image}
                      alt={`${title} ${index + 1}`}
                      fill
                      className="object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                ))}
              </div>
            ) : galleryLayout === "stacked" ? (
              <div className="space-y-4">
                {galleryImages[0] ? (
                  <div className="relative min-h-[280px] overflow-hidden rounded-3xl border border-border bg-muted shadow-sm sm:min-h-[360px]">
                    <Image
                      src={galleryImages[0]}
                      alt={`${title} 1`}
                      fill
                      className="object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                ) : null}
                {galleryImages.length > 1 ? (
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {galleryImages.slice(1).map((image, index) => (
                      <div
                        key={`${image}-${index + 1}`}
                        className="relative min-h-[220px] overflow-hidden rounded-2xl border border-border bg-muted shadow-sm"
                      >
                        <Image
                          src={image}
                          alt={`${title} ${index + 2}`}
                          fill
                          className="object-cover transition-transform duration-500 hover:scale-105"
                        />
                      </div>
                    ))}
                  </div>
                ) : null}
              </div>
            ) : (
              <div className="grid auto-rows-[220px] grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {galleryImages.map((image, index) => (
                  <div
                    key={`${image}-${index}`}
                    className={
                      galleryImages.length > 1 && index === 0
                        ? "md:col-span-2 lg:col-span-2 lg:row-span-2"
                        : ""
                    }
                  >
                    <div className="relative h-full min-h-[220px] overflow-hidden rounded-2xl border border-border bg-muted shadow-sm">
                      <Image
                        src={image}
                        alt={`${title} ${index + 1}`}
                        fill
                        className="object-cover transition-transform duration-500 hover:scale-105"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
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
