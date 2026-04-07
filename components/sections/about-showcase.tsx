import Image from "next/image"
import Link from "next/link"
import { ArrowUpLeft, Building2, Settings2, ShieldCheck, Wrench } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Locale } from "@/lib/i18n"

interface AboutShowcaseProps {
  locale: Locale
  dict: Record<string, any>
}

const featureIcons = [Building2, ShieldCheck, Settings2, Wrench]
const galleryIcons = [Building2, Settings2, ShieldCheck, Wrench]
const galleryImages = [
  {
    src: "/images/hero-elevator.jpg",
    position: "object-[52%_38%]",
  },
  {
    src: "/images/hero-escalator.jpg",
    position: "object-[50%_42%]",
  },
  {
    src: "/images/hero-security.jpg",
    position: "object-[52%_40%]",
  },
  {
    src: "/images/hero-elevator.jpg",
    position: "object-[50%_62%]",
  },
]

export function AboutShowcase({ locale, dict }: AboutShowcaseProps) {
  const features = [
    {
      title: dict.aboutShowcase.item1Title,
      description: dict.aboutShowcase.item1Desc,
    },
    {
      title: dict.aboutShowcase.item2Title,
      description: dict.aboutShowcase.item2Desc,
    },
    {
      title: dict.aboutShowcase.item3Title,
      description: dict.aboutShowcase.item3Desc,
    },
    {
      title: dict.aboutShowcase.item4Title,
      description: dict.aboutShowcase.item4Desc,
    },
  ]

  const galleryItems = [
    {
      title: dict.aboutShowcase.gallery1Title,
      description: dict.aboutShowcase.gallery1Desc,
    },
    {
      title: dict.aboutShowcase.gallery2Title,
      description: dict.aboutShowcase.gallery2Desc,
    },
    {
      title: dict.aboutShowcase.gallery3Title,
      description: dict.aboutShowcase.gallery3Desc,
    },
    {
      title: dict.aboutShowcase.gallery4Title,
      description: dict.aboutShowcase.gallery4Desc,
    },
  ]

  return (
    <section className="bg-secondary/35 py-10 sm:py-16 lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:gap-16 lg:grid-cols-[0.92fr_1.08fr] lg:gap-20 lg:px-8">
        <div className="space-y-10 self-center">
          <div className="space-y-4">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-accent">
              {dict.aboutShowcase.badge}
            </p>
            <h2 className="text-2xl font-semibold text-foreground md:text-3xl lg:text-4xl">
              {dict.aboutShowcase.title}
            </h2>
            <p className="text-lg leading-8 text-muted-foreground">
              {dict.aboutShowcase.description}
            </p>
          </div>

          <ul className="space-y-7">
            {features.map((item, index) => {
              const Icon = featureIcons[index]

              return (
                <li key={item.title} className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-primary/20 text-primary">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="space-y-2">
                    <h3 className="text-lg font-medium text-foreground">{item.title}</h3>
                    <p className="text-muted-foreground leading-7">{item.description}</p>
                  </div>
                </li>
              )
            })}
          </ul>

          <Button asChild size="lg" className="rounded-xl text-base">
            <Link href={`/${locale}/contact`}>
              {dict.aboutShowcase.button}
              <ArrowUpLeft className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="flex flex-col justify-center gap-5">
            {galleryItems.slice(0, 2).map((item, index) => {
              const Icon = galleryIcons[index]
              const image = galleryImages[index]

              return (
                <div
                  key={item.title}
                  className={`group relative overflow-hidden rounded-[1.5rem] border border-white/40 bg-primary/5 shadow-[0_20px_60px_-35px_rgba(15,23,42,0.45)] ${
                    index === 0 ? "aspect-[4/5]" : "aspect-[5/4]"
                  }`}
                >
                  <Image
                    src={image.src}
                    alt={item.title}
                    fill
                    className={`object-cover transition duration-500 group-hover:scale-105 ${image.position}`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/35 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 space-y-3 p-5 text-white">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/35 bg-white/10 backdrop-blur">
                      <Icon className="h-5 w-5" />
                    </span>
                    <p className="text-lg font-semibold leading-snug">{item.title}</p>
                    <p className="text-sm leading-6 text-white/80">{item.description}</p>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="flex flex-col justify-center gap-5 sm:pt-10">
            {galleryItems.slice(2).map((item, index) => {
              const imageIndex = index + 2
              const Icon = galleryIcons[imageIndex]
              const image = galleryImages[imageIndex]

              return (
                <div
                  key={item.title}
                  className={`group relative overflow-hidden rounded-[1.5rem] border border-white/40 bg-primary/5 shadow-[0_20px_60px_-35px_rgba(15,23,42,0.45)] ${
                    index === 0 ? "aspect-[5/4]" : "aspect-[4/5]"
                  }`}
                >
                  <Image
                    src={image.src}
                    alt={item.title}
                    fill
                    className={`object-cover transition duration-500 group-hover:scale-105 ${image.position}`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/35 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 space-y-3 p-5 text-white">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/35 bg-white/10 backdrop-blur">
                      <Icon className="h-5 w-5" />
                    </span>
                    <p className="text-lg font-semibold leading-snug">{item.title}</p>
                    <p className="text-sm leading-6 text-white/80">{item.description}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
