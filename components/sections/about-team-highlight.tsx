import Image from "next/image"
import Link from "next/link"
import { BadgeCheck, HardHat, ShieldCheck, Wrench } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Locale } from "@/lib/i18n"

interface AboutTeamHighlightProps {
  locale: Locale
}

const featureIcons = [HardHat, ShieldCheck, Wrench]

export function AboutTeamHighlight({ locale }: AboutTeamHighlightProps) {
  const content =
    locale === "ar"
      ? {
          badge: "فريقنا الميداني",
          mobileLine: "فريقنا الميداني على مدار 24 ساعة، 7 أيام بالأسبوع",
          title: "كوادر تنفيذية تعمل في الموقع بمعايير عالية",
          description:
            "نعتمد على فريق فني ميداني يجمع بين الخبرة العملية والانضباط في التنفيذ، مع تركيز واضح على السلامة، جودة التركيب، وسرعة الاستجابة في كل مشروع.",
          floatingTitle: "جاهزون لكل مرحلة",
          floatingText: "من الرفع المساحي وحتى التسليم النهائي، يعمل الفريق بخطة تنفيذ واضحة وتنسيق مباشر داخل الموقع.",
          points: [
            "فنيون متخصصون في المصاعد والسلالم والأنظمة المساندة",
            "تطبيق صارم لاشتراطات السلامة والجودة في الموقع",
            "مرونة عالية في التنفيذ والتعامل مع تحديات المشاريع",
          ],
          cta: "تواصل مع الفريق",
          imageAlt: "فريق هويست إنفينيتي في الموقع",
          chips: ["تنفيذ ميداني", "سلامة", "جودة"],
        }
      : {
          badge: "Field Team",
          mobileLine: "Our field team, 24/7",
          title: "Execution crews working on-site with disciplined standards",
          description:
            "Our field teams combine practical experience with disciplined execution, focused on safety, installation quality, and fast response across every project stage.",
          floatingTitle: "Ready for every phase",
          floatingText:
            "From initial survey to final handover, the team operates with a clear execution plan and direct on-site coordination.",
          points: [
            "Specialized technicians for elevators, escalators, and supporting systems",
            "Strict application of safety and quality standards on-site",
            "High flexibility in execution and handling project challenges",
          ],
          cta: "Contact the Team",
          imageAlt: "Hoist Infinity field team on site",
          chips: ["Execution", "Safety", "Quality"],
        }

  return (
    <section className="bg-background py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
          <div className="order-2 lg:order-1">
            <div className="relative overflow-hidden rounded-[2rem] border border-[#d8d3b0] bg-primary shadow-[0_28px_80px_-46px_rgba(15,23,42,0.52)]">
              <div className="absolute left-4 top-4 z-10 hidden flex-wrap gap-2 sm:left-6 sm:top-6 md:flex">
                {content.chips.map((chip) => (
                  <span
                    key={chip}
                    className="rounded-full border border-white/20 bg-primary/70 px-3 py-1 text-[11px] font-semibold tracking-[0.18em] text-white/90 backdrop-blur-sm"
                  >
                    {chip}
                  </span>
                ))}
              </div>

              <div className="relative aspect-[16/11] sm:aspect-[16/10]">
                <Image
                  src="/images/team-projects-photo.webp"
                  alt={content.imageAlt}
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 900px"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,31,28,0.05),rgba(15,31,28,0.18)_45%,rgba(15,31,28,0.78)_100%)]" />
              </div>

              <div className="absolute inset-x-4 bottom-4 rounded-full border border-white/15 bg-white/92 px-4 py-3 shadow-xl backdrop-blur-md md:hidden">
                <p className="text-center text-xs font-bold leading-6 text-primary">
                  {content.mobileLine}
                </p>
              </div>

              <div className="absolute bottom-4 right-4 left-4 hidden rounded-[1.5rem] border border-white/15 bg-white/92 p-4 shadow-xl backdrop-blur-md md:block md:bottom-6 md:left-auto md:right-6 md:max-w-sm md:p-5">
                <div className="flex items-center gap-2 text-accent">
                  <BadgeCheck className="h-4 w-4" />
                  <span className="text-xs font-semibold tracking-[0.2em]">
                    {content.badge}
                  </span>
                </div>
                <h3 className="mt-3 text-lg font-black leading-tight text-primary">
                  {content.floatingTitle}
                </h3>
                <p className="mt-2 text-sm leading-7 text-primary/75">
                  {content.floatingText}
                </p>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-accent">
              {content.badge}
            </p>
            <h2 className="mt-4 text-3xl font-black leading-tight text-foreground lg:text-4xl">
              {content.title}
            </h2>
            <p className="mt-5 text-lg leading-9 text-muted-foreground">
              {content.description}
            </p>

            <div className="mt-8 space-y-3">
              {content.points.map((point, index) => {
                const Icon = featureIcons[index]
                return (
                  <div
                    key={point}
                    className="flex items-start gap-4 rounded-[1.35rem] border border-border/70 bg-secondary/45 px-4 py-4"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-accent/15 text-accent">
                      <Icon className="h-5 w-5" />
                    </div>
                    <p className="text-sm leading-7 text-foreground sm:text-base">{point}</p>
                  </div>
                )
              })}
            </div>

            <div className="mt-8">
              <Button asChild size="lg" className="rounded-xl text-base">
                <Link href={`/${locale}/contact`}>{content.cta}</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
