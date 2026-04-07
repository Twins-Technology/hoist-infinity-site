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

      <div className="relative mt-10 overflow-hidden rounded-[2rem] border border-[#d8d3b0] bg-[radial-gradient(circle_at_top,rgba(181,184,53,0.16),transparent_32%),linear-gradient(180deg,rgba(255,255,255,0.95),rgba(248,246,235,0.98))] px-4 py-5 shadow-[0_28px_90px_-50px_rgba(17,24,39,0.45)] sm:px-6 lg:px-7">
        <div className="pointer-events-none absolute -left-10 top-10 h-40 w-40 rounded-full bg-accent/10 blur-3xl" />
        <div className="pointer-events-none absolute -right-14 bottom-6 h-44 w-44 rounded-full bg-primary/8 blur-3xl" />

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
          className="px-1 sm:px-2"
        >
          <CarouselContent className="-ml-5">
            {content.cards.map((client, index) => {
              const accentStyles = {
                borderColor: `${client.accent}26`,
                backgroundColor: `${client.accent}14`,
                color: client.accent,
              } satisfies CSSProperties

              return (
                <CarouselItem
                  key={`${client.name}-${index}`}
                  className="pl-5 sm:basis-1/2 xl:basis-1/3 2xl:basis-1/4"
                >
                  <article
                    className="group relative flex h-full min-h-[156px] flex-col overflow-hidden rounded-[1.75rem] border border-white/80 bg-white/95 p-4 shadow-[0_20px_70px_-45px_rgba(15,23,42,0.55)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_80px_-42px_rgba(15,23,42,0.58)] sm:min-h-[170px] sm:p-5"
                    dir={locale === "ar" ? "rtl" : "ltr"}
                  >
                    <div
                      className="absolute inset-x-0 top-0 h-1.5"
                      style={{ background: `linear-gradient(90deg, ${client.accent}, rgba(181,184,53,0.28))` }}
                    />

                    <div className="flex flex-1 flex-col gap-3">
                      <div className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-secondary/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                        <BriefcaseBusiness className="h-3.5 w-3.5 text-accent" />
                        {client.sector}
                      </div>

                      <div className="flex flex-1 items-center rounded-[1.35rem] border border-[#e3dec0] bg-[linear-gradient(180deg,rgba(255,255,255,1),rgba(247,244,228,0.96))] px-4 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]">
                        {client.logoSrc ? (
                          <div className="relative h-[72px] w-full overflow-hidden sm:h-[82px]">
                            <Image src={client.logoSrc} alt={client.name} fill className="object-contain" />
                          </div>
                        ) : (
                          <div
                            className="inline-flex h-[72px] w-full items-center justify-center rounded-[1.1rem] border px-4 text-lg font-black tracking-[0.2em] shadow-sm sm:h-[82px] sm:text-xl"
                            style={accentStyles}
                          >
                            {client.mark}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="mt-auto pt-3">
                      <div className="rounded-[1.2rem] border border-border/70 bg-[linear-gradient(180deg,rgba(248,246,235,0.94),rgba(255,255,255,0.96))] px-3 py-2 text-center">
                        <span className="text-sm font-black leading-tight text-foreground sm:text-base">
                          {client.name}
                        </span>
                      </div>
                    </div>
                  </article>
                </CarouselItem>
              )
            })}
          </CarouselContent>

          <CarouselPrevious className="left-0 top-[42%] h-11 w-11 border-white/80 bg-white/92 text-primary shadow-lg hover:bg-accent hover:text-primary disabled:opacity-35" />
          <CarouselNext className="right-0 top-[42%] h-11 w-11 border-white/80 bg-white/92 text-primary shadow-lg hover:bg-accent hover:text-primary disabled:opacity-35" />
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
