import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ArrowRight, MapPin } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ProjectsTeamBanner } from "@/components/sections/projects-team-banner"
import type { Locale } from "@/lib/i18n"
import { readProjects } from "@/lib/data/projects-store"
import type { ResolvedHomepageSettings } from "@/lib/data/homepage-settings-schema"

interface ProjectsShowcaseProps {
  locale: Locale
  dict: Record<string, any>
  content?: ResolvedHomepageSettings["sections"]["projects"]
}

export function ProjectsShowcase({ locale, dict, content }: ProjectsShowcaseProps) {
  const Arrow = locale === "ar" ? ArrowLeft : ArrowRight
  const featured = readProjects().slice(0, 3)
  const teamLineText = "we elevating the future with Our Expertise Engineers"
  const teamImageAlt =
    locale === "ar"
      ? "فريق هويست إنفينيتي الهندسي في الموقع"
      : "Hoist Infinity engineers on site"

  const cityNames: Record<string, Record<string, string>> = {
    riyadh: { ar: "الرياض", en: "Riyadh" },
    jeddah: { ar: "جدة", en: "Jeddah" },
    dammam: { ar: "الدمام", en: "Dammam" },
    qassim: { ar: "القصيم", en: "Qassim" },
  }

  return (
    <section className="py-20 bg-muted/50">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground lg:text-4xl text-balance">
            {content?.title ?? dict.projects.title}
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            {content?.subtitle ?? dict.projects.subtitle}
          </p>
        </div>

        <div className="mb-10">
          <ProjectsTeamBanner alt={teamImageAlt} lineText={teamLineText} />
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((project) => {
            const title = locale === "ar" ? project.titleAr : project.titleEn
            const summary = locale === "ar" ? project.summaryAr : project.summaryEn
            const cityName = cityNames[project.city]?.[locale] || project.city

            return (
              <Link key={project.slug} href={`/${locale}/projects/${project.slug}`}>
                <Card className="group h-full overflow-hidden border-border hover:border-accent/50 hover:shadow-lg transition-all duration-300">
                  <div className="h-48 bg-primary/10 relative overflow-hidden">
                    <Image
                      src={project.image}
                      alt={title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute bottom-3 start-3 flex items-center gap-1 bg-card/90 backdrop-blur-sm px-2 py-1 rounded text-xs font-medium text-foreground">
                      <MapPin className="w-3 h-3 text-accent" />
                      {cityName}
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold text-foreground mb-2">{title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
                      {summary}
                    </p>
                    <div className="mt-4 flex items-center gap-1 text-sm font-medium text-accent">
                      {content?.viewProject ?? dict.projects.viewProject}
                      <Arrow className="w-4 h-4 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            )
          })}
        </div>

        <div className="mt-10 text-center">
          <Button asChild variant="outline" size="lg" className="font-semibold">
            <Link href={`/${locale}/projects`}>
              {content?.allProjects ?? dict.projects.allProjects}
              <Arrow className="w-4 h-4 ms-2" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
