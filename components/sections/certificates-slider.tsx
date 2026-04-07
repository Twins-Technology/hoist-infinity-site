"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { ArrowUpLeft, Award, BadgeCheck } from "lucide-react"
import type { Locale } from "@/lib/i18n"
import {
  type CarouselApi,
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import type { ResolvedHomepageSettings } from "@/lib/data/homepage-settings-schema"

interface CertificatesSliderProps {
  locale: Locale
  dict: Record<string, any>
  className?: string
  content?: ResolvedHomepageSettings["certificates"]
}

export function CertificatesSlider({ locale, dict, className = "mt-12", content }: CertificatesSliderProps) {
  const [api, setApi] = useState<CarouselApi>()
  const [current, setCurrent] = useState(0)

  const certificates = content?.cards ?? [
    {
      src: "/images/certificates/certificate-01.webp",
      title: dict.certificatesSlider.card1Title,
      subtitle: dict.certificatesSlider.card1Subtitle,
    },
    {
      src: "/images/certificates/certificate-02.webp",
      title: dict.certificatesSlider.card2Title,
      subtitle: dict.certificatesSlider.card2Subtitle,
    },
    {
      src: "/images/certificates/certificate-03.webp",
      title: dict.certificatesSlider.card3Title,
      subtitle: dict.certificatesSlider.card3Subtitle,
    },
    {
      src: "/images/certificates/certificate-04.webp",
      title: dict.certificatesSlider.card4Title,
      subtitle: dict.certificatesSlider.card4Subtitle,
    },
    {
      src: "/images/certificates/certificate-05.webp",
      title: dict.certificatesSlider.card5Title,
      subtitle: dict.certificatesSlider.card5Subtitle,
    },
  ]

  useEffect(() => {
    if (!api) return

    const updateCurrent = () => {
      setCurrent(api.selectedScrollSnap())
    }

    updateCurrent()
    api.on("select", updateCurrent)
    api.on("reInit", updateCurrent)

    return () => {
      api.off("select", updateCurrent)
    }
  }, [api])

  useEffect(() => {
    if (!api) return

    const interval = window.setInterval(() => {
      api.scrollNext()
    }, content?.autoPlayMs ?? 3200)

    return () => window.clearInterval(interval)
  }, [api, content?.autoPlayMs])

  return (
    <div className={className}>
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.28em] text-accent">
          {content?.badge ?? dict.certificatesSlider.badge}
        </p>
        <h3 className="mt-4 text-2xl font-bold text-foreground lg:text-3xl">
          {content?.title ?? dict.certificatesSlider.title}
        </h3>
        <p className="mt-4 text-base leading-8 text-muted-foreground">
          {content?.description ?? dict.certificatesSlider.description}
        </p>
      </div>

      <div className="relative mt-10 rounded-[2rem] border border-border/70 bg-[linear-gradient(180deg,rgba(2,83,71,0.03),rgba(255,255,255,0.96))] p-4 shadow-[0_26px_80px_-45px_rgba(15,23,42,0.45)] sm:p-5">
        <Carousel
          setApi={setApi}
          opts={{
            loop: true,
            align: "start",
            direction: locale === "ar" ? "rtl" : "ltr",
            slidesToScroll: 1,
            dragFree: false,
            skipSnaps: false,
            duration: 30,
          }}
          className="px-2 sm:px-4"
        >
          <CarouselContent className="-ml-5">
            {certificates.map((certificate) => (
              <CarouselItem
                key={certificate.src}
                className="pl-5 sm:basis-1/2 xl:basis-1/3"
              >
                <a
                  href={certificate.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block h-full"
                >
                  <article className="flex h-full flex-col overflow-hidden rounded-[1.6rem] border border-white/70 bg-white shadow-[0_20px_60px_-38px_rgba(15,23,42,0.45)] transition-transform duration-300 group-hover:-translate-y-1">
                    <div className="relative aspect-[4/5] overflow-hidden bg-secondary">
                      <Image
                        src={certificate.src}
                        alt={certificate.title}
                        fill
                        className="object-cover transition duration-500 group-hover:scale-[1.03]"
                      />
                      <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4">
                        <span className="inline-flex items-center gap-2 rounded-full border border-white/60 bg-white/92 px-3 py-1 text-[11px] font-semibold text-primary shadow-sm backdrop-blur">
                          <Award className="h-3.5 w-3.5 text-accent" />
                          {content?.certBadge ?? dict.certificatesSlider.certBadge}
                        </span>
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/60 bg-primary/85 text-primary-foreground shadow-sm">
                          <ArrowUpLeft className="h-4 w-4" />
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col space-y-3 p-5" dir={locale === "ar" ? "rtl" : "ltr"}>
                      <div className="flex items-center gap-2 text-accent">
                        <BadgeCheck className="h-4 w-4" />
                        <span className="text-xs font-semibold uppercase tracking-[0.2em]">
                          {content?.verifiedLabel ?? dict.certificatesSlider.verifiedLabel}
                        </span>
                      </div>
                      <h4 className="text-lg font-bold text-foreground">{certificate.title}</h4>
                      <p className="text-sm leading-7 text-muted-foreground">
                        {certificate.subtitle}
                      </p>
                    </div>
                  </article>
                </a>
              </CarouselItem>
            ))}
          </CarouselContent>

          <CarouselPrevious className="left-1 top-[42%] h-11 w-11 border-white/80 bg-white/92 text-primary shadow-lg hover:bg-accent hover:text-primary disabled:opacity-35" />
          <CarouselNext className="right-1 top-[42%] h-11 w-11 border-white/80 bg-white/92 text-primary shadow-lg hover:bg-accent hover:text-primary disabled:opacity-35" />
        </Carousel>

        <div className="mt-8 flex justify-center gap-2">
          {certificates.map((certificate, index) => (
            <button
              key={certificate.src}
              type="button"
              onClick={() => api?.scrollTo(index)}
              className={`h-2.5 rounded-full transition-all ${
                current === index
                  ? "w-8 bg-accent"
                  : "w-2.5 bg-primary/20 hover:bg-primary/35"
              }`}
              aria-label={`${content?.certBadge ?? dict.certificatesSlider.certBadge} ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
