"use client"

import Image from "next/image"
import { useMemo, useState, type CSSProperties, type MouseEvent } from "react"
import type { Locale } from "@/lib/i18n"
import { cn } from "@/lib/utils"

interface HomeBeforeFooterBannerProps {
  locale: Locale
}

const MAX_TILT = 7

export function HomeBeforeFooterBanner({ locale }: HomeBeforeFooterBannerProps) {
  const [isPinned, setIsPinned] = useState(false)
  const [isPressed, setIsPressed] = useState(false)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  const interactionLabel =
    locale === "ar"
      ? "حرّك المؤشر أو اضغط لتفعيل حركة العرض"
      : "Move the mouse over the image or click to trigger animation"

  const transformStyle = useMemo<CSSProperties>(() => {
    const scale = isPressed ? 0.992 : isPinned ? 1.02 : 1

    return {
      transform: `perspective(1400px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(${scale})`,
    }
  }, [isPinned, isPressed, tilt.x, tilt.y])

  const handleMouseMove = (event: MouseEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width
    const y = (event.clientY - rect.top) / rect.height
    const rotateY = (x - 0.5) * (MAX_TILT * 2)
    const rotateX = (0.5 - y) * (MAX_TILT * 2)

    setTilt({ x: rotateX, y: rotateY })
  }

  const resetTilt = () => setTilt({ x: 0, y: 0 })

  return (
    <section className="bg-background pb-20 lg:pb-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="rounded-[2rem] border border-border/70 bg-gradient-to-br from-secondary/65 via-background to-secondary/25 p-4 shadow-[0_32px_90px_-55px_rgba(7,42,36,0.7)] sm:p-6">
          <button
            type="button"
            onClick={() => setIsPinned((prev) => !prev)}
            onMouseMove={handleMouseMove}
            onMouseLeave={() => {
              resetTilt()
              setIsPressed(false)
            }}
            onMouseDown={() => setIsPressed(true)}
            onMouseUp={() => setIsPressed(false)}
            onBlur={() => {
              resetTilt()
              setIsPressed(false)
            }}
            className="group block w-full rounded-[1.5rem] text-left outline-none focus-visible:ring-2 focus-visible:ring-primary/60 focus-visible:ring-offset-4 focus-visible:ring-offset-background"
            aria-label={interactionLabel}
          >
            <div
              style={transformStyle}
              className={cn(
                "relative overflow-hidden rounded-[1.5rem] border border-border/80 transition-transform duration-500 ease-out will-change-transform",
                isPinned ? "shadow-[0_30px_70px_-30px_rgba(2,96,83,0.55)]" : "shadow-[0_24px_56px_-38px_rgba(15,23,42,0.45)]",
              )}
            >
              <div className="relative aspect-[16/7] w-full">
                <Image
                  src="/images/homepage/home-before-footer-banner.png"
                  alt={locale === "ar" ? "بانر حلول هويست إنفينيتي" : "Hoist Infinity elevator solutions banner"}
                  fill
                  priority={false}
                  className={cn(
                    "object-cover object-center transition-transform duration-700 ease-out",
                    isPinned ? "scale-[1.03]" : "scale-100 group-hover:scale-[1.015]",
                  )}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-primary/18 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-80" />
                <div
                  className={cn(
                    "pointer-events-none absolute -inset-x-20 -top-24 h-56 rotate-12 bg-white/20 blur-2xl transition-all duration-700",
                    isPinned ? "translate-x-24 opacity-75" : "-translate-x-40 opacity-0 group-hover:translate-x-24 group-hover:opacity-75",
                  )}
                />
              </div>
            </div>
          </button>

          <p className="mt-4 text-center text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
            {interactionLabel}
          </p>
        </div>
      </div>
    </section>
  )
}
