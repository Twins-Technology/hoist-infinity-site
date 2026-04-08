import Image from "next/image"
import { Eye, HeartHandshake, Target } from "lucide-react"
import type { Locale } from "@/lib/i18n"
import type { ResolvedHomepageSettings } from "@/lib/data/homepage-settings-schema"

interface CompanyOverviewProps {
  locale: Locale
  dict: Record<string, any>
  content?: ResolvedHomepageSettings["overview"]
}

const itemIcons = [Eye, Target, HeartHandshake]
const itemAccentClasses = [
  "bg-emerald-100 text-emerald-900",
  "bg-accent/20 text-primary",
  "bg-secondary text-primary",
]

export function CompanyOverview({ locale, dict, content }: CompanyOverviewProps) {
  const items = content?.items ?? [
    {
      title: dict.aboutBlock.visionTitle,
      description: dict.aboutBlock.visionDesc,
    },
    {
      title: dict.aboutBlock.missionTitle,
      description: dict.aboutBlock.missionDesc,
    },
    {
      title: dict.aboutBlock.valuesTitle,
      description: dict.aboutBlock.valuesDesc,
    },
  ]

  return (
    <section className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-stretch lg:gap-16">
          <div className="order-2 lg:order-1 lg:flex">
            <div className="relative pb-8 sm:pb-10 lg:h-full lg:w-full lg:pb-0">
              <div className="relative overflow-hidden rounded-[2rem] border border-border/80 bg-secondary/50 p-3 shadow-[0_28px_80px_-40px_rgba(15,23,42,0.45)] lg:h-full">
                <div className="relative aspect-[5/4] overflow-hidden rounded-[1.6rem] bg-secondary lg:h-full lg:aspect-auto">
                  <Image
                    src={content?.imageSrc ?? "/images/hero-elevator.jpg"}
                    alt={content?.imageAlt ?? dict.aboutBlock.imageAlt}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/30 via-transparent to-transparent" />
                </div>

                <div className="absolute left-6 top-6 flex items-center gap-3 rounded-2xl bg-primary/85 px-3 py-2 text-primary-foreground shadow-lg backdrop-blur">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/12 ring-1 ring-white/15">
                    <Image
                      src="/images/logo.png"
                      alt="Hoist Infinity"
                      width={28}
                      height={28}
                      className="h-7 w-7 object-contain"
                    />
                  </div>
                  <div>
                    <p className="text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-accent/90">
                      {content?.badge ?? dict.aboutBlock.badge}
                    </p>
                    <p className="mt-1 text-xs text-primary-foreground/75">
                      {content?.imageTagline ?? (locale === "ar" ? " حلول تكنولوجيا المستقبل" : "Integrated vertical solutions")}
                    </p>
                  </div>
                </div>
              </div>

              <div className="absolute bottom-0 right-4 rounded-[1.7rem] bg-primary px-6 py-5 text-primary-foreground shadow-[0_24px_60px_-30px_rgba(3,89,74,0.95)] sm:right-6 sm:px-8 lg:bottom-6">
                <p className="text-4xl font-extrabold leading-none text-white">
                  {content?.satisfactionValue ?? dict.aboutBlock.satisfactionValue}
                </p>
                <p className="mt-3 text-sm font-medium text-primary-foreground/80">
                  {content?.satisfactionLabel ?? dict.aboutBlock.satisfactionLabel}
                </p>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-accent">
              {content?.badge ?? dict.aboutBlock.badge}
            </p>
            <h2
              className={`mt-4 text-xl font-extrabold leading-tight text-foreground md:text-2xl ${
                locale === "ar"
                  ? "lg:text-[1.35rem] xl:text-[1.55rem] lg:whitespace-nowrap"
                  : "lg:text-[1.5rem] xl:text-[1.75rem]"
              }`}
            >
              {content?.title ?? dict.aboutBlock.title}
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-9 text-muted-foreground">
              {content?.description ?? dict.aboutBlock.description}
            </p>

            <div className="mt-10 space-y-4">
              {items.map((item, index) => {
                const Icon = itemIcons[index]
                const accentClass = itemAccentClasses[index]

                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-4 rounded-[1.75rem] border border-border/70 bg-white/90 p-5 shadow-[0_18px_50px_-42px_rgba(15,23,42,0.5)]"
                  >
                    <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${accentClass}`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-2xl font-bold text-foreground">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-lg leading-8 text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
