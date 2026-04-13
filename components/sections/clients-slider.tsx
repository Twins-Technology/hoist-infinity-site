"use client"

import { useEffect, useState, type CSSProperties } from "react"
import Image from "next/image"
import { BriefcaseBusiness } from "lucide-react"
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

interface ClientsSliderProps {
  locale: Locale
  className?: string
  content: ResolvedHomepageSettings["clients"]
}

export function ClientsSlider({ locale, className = "mt-12", content }: ClientsSliderProps) {
  const [api, setApi] = useState<CarouselApi>()
  const [current, setCurrent] = useState(0)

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
    }, content.autoPlayMs)

    return () => window.clearInterval(interval)
  }, [api, content.autoPlayMs])

  return (
    <div className={className}>
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.28em] text-accent">{content.badge}</p>
        <h3 className="mt-4 text-3xl font-black tracking-tight text-foreground sm:text-4xl">
          {content.title}
        </h3>
        <p className="mt-4 text-base leading-8 text-muted-foreground sm:text-lg">{content.description}</p>
      </div>

      <div className="relative mt-10">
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
          className="mx-10 sm:mx-12"
        >
          <CarouselContent className="-ml-5">
            {content.cards.map((client, index) => {
              const accentStyles = {
                borderColor: `${client.accent}26`,
                backgroundColor: `${client.accent}14`,
                color: client.accent,
              } satisfies CSSProperties
              const badgeStyles = {
                borderColor: `${client.accent}30`,
                background: `linear-gradient(180deg, rgba(255,255,255,0.96), ${client.accent}10)`,
                color: client.accent,
              } satisfies CSSProperties
              const logoPanelStyles = {
                background: `radial-gradient(circle at top, ${client.accent}14, rgba(255,255,255,0) 64%), linear-gradient(180deg, rgba(255,255,255,0.98), rgba(247,244,228,0.96))`,
                borderColor: `${client.accent}24`,
              } satisfies CSSProperties

              return (
                <CarouselItem
                  key={`${client.name}-${index}`}
                  className="pl-5 sm:basis-1/2 xl:basis-1/3 2xl:basis-1/4"
                >
                  <article
                    className="group relative flex h-full min-h-[204px] flex-col bg-transparent px-1 py-2 transition-transform duration-300 hover:-translate-y-1 sm:min-h-[220px]"
                    dir={locale === "ar" ? "rtl" : "ltr"}
                  >
                    <div className="relative flex flex-1 flex-col">
                      <div className="flex items-center justify-between gap-3 pb-3">
                        <div
                          className="inline-flex min-h-9 items-center gap-2 rounded-full border px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] backdrop-blur-sm"
                          style={badgeStyles}
                        >
                          <BriefcaseBusiness className="h-3.5 w-3.5" />
                          {client.sector}
                        </div>

                        <div
                          className="h-3.5 w-3.5 rounded-full border border-white/60 shadow-[0_0_0_6px_rgba(255,255,255,0.72)]"
                          style={{ backgroundColor: client.accent }}
                        />
                      </div>

                      <div className="relative flex flex-1 items-center justify-center py-3 sm:py-4">
                        <div
                          className="absolute inset-0 rounded-[1.55rem] border shadow-[0_18px_46px_-34px_rgba(15,23,42,0.34),inset_0_1px_0_rgba(255,255,255,0.88)] transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_26px_60px_-34px_rgba(15,23,42,0.4),inset_0_1px_0_rgba(255,255,255,0.92)]"
                          style={logoPanelStyles}
                        />

                        {client.logoSrc ? (
                          <div className="relative z-10 h-[88px] w-full overflow-hidden px-5 sm:h-[98px]">
                            <Image src={client.logoSrc} alt={client.name} fill className="object-contain" />
                          </div>
                        ) : (
                          <div
                            className="relative z-10 inline-flex h-[88px] w-full items-center justify-center rounded-[1.2rem] border px-4 text-lg font-black tracking-[0.2em] shadow-sm sm:h-[98px] sm:text-xl"
                            style={accentStyles}
                          >
                            {client.mark}
                          </div>
                        )}
                      </div>

                      <div className="mt-auto pt-4 text-center">
                        <span className="block text-lg font-black leading-snug tracking-[-0.02em] text-foreground">
                          {client.name}
                        </span>
                      </div>
                    </div>
                  </article>
                </CarouselItem>
              )
            })}
          </CarouselContent>

          <CarouselPrevious className="left-0 top-[43%] h-11 w-11 border-[#e6dfc5] bg-white/96 text-primary shadow-[0_18px_40px_-24px_rgba(15,23,42,0.3)] hover:border-accent/50 hover:bg-white hover:text-accent disabled:opacity-35" />
          <CarouselNext className="right-0 top-[43%] h-11 w-11 border-[#e6dfc5] bg-white/96 text-primary shadow-[0_18px_40px_-24px_rgba(15,23,42,0.3)] hover:border-accent/50 hover:bg-white hover:text-accent disabled:opacity-35" />
        </Carousel>

        <div className="mt-6 flex justify-center gap-2">
          {content.cards.map((client, index) => (
            <button
              key={`${client.name}-dot-${index}`}
              type="button"
              onClick={() => api?.scrollTo(index)}
              className={`h-2.5 rounded-full transition-all ${
                current === index ? "w-8 bg-accent" : "w-2.5 bg-primary/20 hover:bg-primary/35"
              }`}
              aria-label={`${content.title} ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
