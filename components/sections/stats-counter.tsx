"use client"

import { useRef, useEffect, useState } from "react"
import { cities } from "@/lib/data/cities"
import type { ResolvedHomepageSettings } from "@/lib/data/homepage-settings-schema"

interface StatsCounterProps {
  locale?: string
  dict: Record<string, any>
  content?: ResolvedHomepageSettings["stats"]
}

function useCountUp(target: number, duration = 2000) {
  const [count, setCount] = useState(0)
  const [started, setStarted] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true)
        }
      },
      { threshold: 0.3 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [started])

  useEffect(() => {
    if (!started) return
    let start = 0
    const step = target / (duration / 16)
    const timer = setInterval(() => {
      start += step
      if (start >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 16)
    return () => clearInterval(timer)
  }, [started, target, duration])

  return { count, ref }
}

function StatItem({
  value,
  suffix,
  label,
}: {
  value: number
  suffix?: string
  label: string
}) {
  const { count, ref } = useCountUp(value)

  return (
    <div ref={ref} className="flex flex-col items-center gap-2 p-6">
      <span className="text-4xl font-bold text-accent lg:text-5xl">
        {count}
        {suffix && <span className="text-3xl lg:text-4xl">{suffix}</span>}
      </span>
      <span className="text-sm font-medium text-foreground/70">{label}</span>
    </div>
  )
}

export function StatsCounter({ dict, content }: StatsCounterProps) {
  const stats = content?.items ?? [
    { value: 15, suffix: "+", label: dict.stats.years },
    { value: 500, suffix: "+", label: dict.stats.projects },
    { value: 200, suffix: "+", label: dict.stats.clients },
    { value: cities.length, suffix: "", label: dict.stats.cities },
  ]

  return (
    <section className="py-16 bg-card border-y border-border">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((stat) => (
            <StatItem key={stat.label} {...stat} />
          ))}
        </div>
      </div>
    </section>
  )
}
