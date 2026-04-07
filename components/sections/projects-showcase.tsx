import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ArrowRight, MapPin } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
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
  const teamBadge = locale === "ar" ? "فريق التنفيذ" : "Field Team"
  const teamTitle = locale === "ar" ? "خبرة ميدانية تدفع كل مشروع إلى الإنجاز" : "Field expertise behind every completed project"
  const teamMobileLine =
    locale === "ar"
      ? "فريقنا الميداني على مدار 24 ساعة، 7 أيام بالأسبوع"
      : "Our field team, 24/7"
  const teamDescription =
    locale === "ar"
      ? "من المعاينة وحتى التسليم، يعمل فريقنا في الموقع بدقة عالية ومعايير سلامة صارمة لتنفيذ مشاريع المصاعد والسلالم والأنظمة بكفاءة موثوقة."
      : "From survey to handover, our on-site team delivers elevators, escalators, and systems with disciplined execution and strict safety standards."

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

        <div className="relative mb-10 overflow-hidden rounded-[2rem] border border-[#d8d3b0] bg-primary shadow-[0_28px_80px_-50px_rgba(15,23,42,0.55)]">
          <div className="relative h-[250px] sm:h-[320px] lg:h-[360px]">
            <Image
              src="/images/team-projects-photo.webp"
              alt={teamTitle}
              fill
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 1280px"
            />
            <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(15,31,28,0.18),rgba(15,31,28,0.45)_38%,rgba(15,31,28,0.82)_100%)]" />
          </div>

          <div className="relative border-t border-white/10 bg-white/95 p-4 lg:absolute lg:bottom-6 lg:left-6 lg:max-w-[24rem] lg:rounded-[1.25rem] lg:border lg:border-white/25 lg:bg-white/90 lg:p-4 lg:shadow-xl lg:backdrop-blur-md">
            <div className="lg:hidden">
              <p className="text-center text-sm font-black leading-7 text-primary">
                {teamMobileLine}
              </p>
            </div>

            <div className="hidden lg:block">
              <span className="inline-flex items-center rounded-full bg-accent/15 px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.16em] text-accent">
                {teamBadge}
              </span>
              <h3 className="mt-2.5 text-base font-black leading-tight text-primary sm:text-[17px] lg:whitespace-nowrap">
                {teamTitle}
              </h3>
              <p className="mt-2 text-xs leading-5 text-primary/75 sm:text-[13px]">
                {teamDescription}
              </p>
            </div>
          </div>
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
