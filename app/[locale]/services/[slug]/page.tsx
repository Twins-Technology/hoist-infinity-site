import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpDown,
  Building2,
  CheckCircle2,
  MapPin,
  RefreshCw,
  Settings,
  Shield,
  ShieldCheck,
  Wrench,
  Zap,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { type Locale, getDictionary } from "@/lib/i18n"
import { readServiceBySlug, readServices } from "@/lib/data/services-store"
import { readProjectsByService } from "@/lib/data/projects-store"
import { JsonLd, getServiceSchema } from "@/components/seo/json-ld"

export const dynamic = "force-dynamic"

const iconMap: Record<string, React.ElementType> = {
  building: Building2,
  stairs: ArrowUpDown,
  wrench: Wrench,
  zap: Zap,
  refresh: RefreshCw,
  check: ShieldCheck,
}

export async function generateStaticParams() {
  const params: { locale: string; slug: string }[] = []
  const services = readServices()
  for (const locale of ["ar", "en"]) {
    for (const service of services) {
      params.push({ locale, slug: service.slug })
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
  const service = readServiceBySlug(slug)
  if (!service) return {}

  const title = locale === "ar" ? service.titleAr : service.titleEn
  const desc = locale === "ar" ? service.descriptionAr : service.descriptionEn

  return {
    title: `${locale === "ar" ? "هويست إنفينيتي" : "Hoist Infinity"} | ${title}`,
    description: desc,
    alternates: {
      canonical: `https://hoist-t.com/${locale}/services/${slug}`,
      languages: {
        ar: `https://hoist-t.com/ar/services/${slug}`,
        en: `https://hoist-t.com/en/services/${slug}`,
      },
    },
  }
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}) {
  const { locale, slug } = await params
  const service = readServiceBySlug(slug)
  if (!service) notFound()

  const dict = await getDictionary(locale as Locale)
  const Arrow = locale === "ar" ? ArrowLeft : ArrowRight
  const title = locale === "ar" ? service.titleAr : service.titleEn
  const overview = locale === "ar" ? service.overviewAr : service.overviewEn
  const capabilities = locale === "ar" ? service.capabilitiesAr : service.capabilitiesEn
  const safety = locale === "ar" ? service.safetyAr : service.safetyEn
  const relatedProjects = readProjectsByService(slug)
  const Icon = iconMap[service.icon] || Settings

  const cityNames: Record<string, Record<string, string>> = {
    riyadh: { ar: "الرياض", en: "Riyadh" },
    jeddah: { ar: "جدة", en: "Jeddah" },
    dammam: { ar: "الدمام", en: "Dammam" },
    qassim: { ar: "القصيم", en: "Qassim" },
  }

  return (
    <>
      <JsonLd data={getServiceSchema(locale, title, overview)} />

      {/* Hero */}
      <section className="bg-primary pt-32 pb-16">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <Link
            href={`/${locale}/services`}
            className="inline-flex items-center gap-1 text-sm text-primary-foreground/60 hover:text-primary-foreground mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
            {dict.services.allServices}
          </Link>
          <h1 className="text-4xl font-bold text-primary-foreground lg:text-5xl text-balance">
            {title}
          </h1>
          <p className="mt-4 text-lg text-primary-foreground/70 max-w-3xl text-pretty">
            {overview}
          </p>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-12">
              <div className="relative overflow-hidden rounded-[2rem] border border-border bg-muted shadow-sm">
                <div className="relative h-[260px] sm:h-[320px] lg:h-[360px]">
                  <Image
                    src={service.image}
                    alt={title}
                    fill
                    priority
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/75 via-primary/15 to-transparent" />
                  <div className="absolute start-5 top-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/92 text-accent shadow-sm backdrop-blur-sm">
                    <Icon className="h-7 w-7" />
                  </div>
                </div>
              </div>

              {/* Capabilities */}
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-6">
                  {dict.services.capabilities}
                </h2>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {capabilities.map((cap, i) => (
                    <div key={i} className="flex items-start gap-3 p-4 rounded-lg bg-muted/50">
                      <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                      <span className="text-sm text-foreground">{cap}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Safety */}
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-6">
                  {dict.services.safety}
                </h2>
                <div className="flex items-start gap-4 p-6 rounded-lg bg-accent/5 border border-accent/20">
                  <Shield className="w-8 h-8 text-accent shrink-0" />
                  <p className="text-foreground leading-relaxed">{safety}</p>
                </div>
              </div>

              {/* Related Projects */}
              {relatedProjects.length > 0 && (
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-6">
                    {dict.services.relatedProjects}
                  </h2>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {relatedProjects.map((project) => (
                      <Link key={project.slug} href={`/${locale}/projects/${project.slug}`}>
                        <Card className="group hover:border-accent/50 hover:shadow-md transition-all">
                          <CardContent className="p-5">
                            <h3 className="font-semibold text-foreground mb-1">
                              {locale === "ar" ? project.titleAr : project.titleEn}
                            </h3>
                            <div className="flex items-center gap-1 text-xs text-muted-foreground">
                              <MapPin className="w-3 h-3" />
                              {cityNames[project.city]?.[locale] || project.city}
                            </div>
                            <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
                              {locale === "ar" ? project.summaryAr : project.summaryEn}
                            </p>
                          </CardContent>
                        </Card>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar CTA */}
            <div>
              <div className="sticky top-24 p-6 rounded-xl bg-primary text-primary-foreground">
                <h3 className="text-lg font-bold mb-3">
                  {dict.services.requestQuote}
                </h3>
                <p className="text-sm text-primary-foreground/70 mb-6 leading-relaxed">
                  {locale === "ar"
                    ? "تواصل معنا اليوم للحصول على عرض سعر مخصص لمشروعك"
                    : "Contact us today to get a customized quote for your project"}
                </p>
                <Button
                  asChild
                  className="w-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold"
                >
                  <Link href={`/${locale}/quote`}>
                    {dict.nav.quote}
                    <Arrow className="w-4 h-4 ms-2" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
