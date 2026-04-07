"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"

type RevealVariant = "lift" | "soft" | "panel"

interface SectionRevealProps {
  children: ReactNode
  className?: string
  delay?: number
  variant?: RevealVariant
}

export function SectionReveal({
  children,
  className,
  delay = 0,
  variant = "lift",
}: SectionRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setIsVisible(true)
        observer.disconnect()
      },
      {
        rootMargin: "0px 0px -12% 0px",
        threshold: 0.12,
      }
    )

    observer.observe(element)

    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={className}
      data-reveal={variant}
      data-visible={isVisible ? "true" : "false"}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}
