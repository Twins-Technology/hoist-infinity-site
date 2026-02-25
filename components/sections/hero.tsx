'use client'

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Phone, ArrowLeft, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Locale } from "@/lib/i18n"

interface HeroProps {
  locale: Locale
  dict: Record<string, any>
}

interface Slide {
  image: string
  title: string
  subtitle: string
}

export function Hero({ locale, dict }: HeroProps) {
  const [currentSlide, setCurrentSlide] = useState(0)
  const Arrow = locale === "ar" ? ArrowLeft : ArrowRight

  const slides: Slide[] = [
    {
      image: "/images/hero-elevator.jpg",
      title: locale === "ar" 
        ? "توريد وتركيب المصاعد الحديثة"
        : "Modern Elevator Solutions",
      subtitle: locale === "ar"
        ? "مصاعد عالية الأداء لجميع أنواع المباني السكنية والتجارية"
        : "High-performance elevators for all residential and commercial buildings",
    },
    {
      image: "/images/hero-escalator.jpg",
      title: locale === "ar"
        ? "السلالم المتحركة الذكية"
        : "Smart Escalator Systems",
      subtitle: locale === "ar"
        ? "سلالم متحركة موفرة للطاقة للمولات والفنادق والمحطات"
        : "Energy-efficient escalators for malls, hotels, and transit stations",
    },
    {
      image: "/images/hero-security.jpg",
      title: locale === "ar"
        ? "أنظمة الأمان المتكاملة"
        : "Integrated Security Systems",
      subtitle: locale === "ar"
        ? "التحكم بالوصول والمراقبة والإنذار الذكية"
        : "Access control, surveillance, and smart alarm systems",
    },
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000) // Change slide every 5 seconds
    return () => clearInterval(interval)
  }, [slides.length])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Carousel Container */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
        >
          {/* Background Image */}
          <Image
            src={slide.image}
            alt=""
            fill
            className="object-cover"
            priority={index === currentSlide}
          />
          <div className="absolute inset-0 bg-primary/75" />
        </div>
      ))}

      {/* Grid Pattern Overlay */}
      <div
        className="absolute inset-0 opacity-[0.04] z-[5]"
        style={{
          backgroundImage: "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-32 lg:px-8 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-primary-foreground sm:text-5xl lg:text-6xl xl:text-7xl text-balance leading-tight transition-all duration-500">
          {slides[currentSlide].title}
        </h1>
        <p className="mt-6 mx-auto max-w-2xl text-lg text-primary-foreground/70 leading-relaxed text-pretty transition-all duration-500">
          {slides[currentSlide].subtitle}
        </p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            asChild
            size="lg"
            className="bg-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/40 font-semibold text-base px-8 py-6 border border-primary-foreground/20"
          >
            <Link href={`/${locale}/quote`}>
              {dict.hero.cta1}
              <Arrow className="w-4 h-4 ms-2" />
            </Link>
          </Button>
          <Button
            asChild
            size="lg"
            className="bg-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/40 font-semibold text-base px-8 py-6 border border-primary-foreground/20"
          >
            <a href="tel:+966110000000">
              <Phone className="w-4 h-4 me-2" />
              {dict.hero.cta2}
            </a>
          </Button>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-primary-foreground/20 hover:bg-primary-foreground/30 transition-colors"
        aria-label="Previous slide"
      >
        <ArrowLeft className="w-6 h-6 text-primary-foreground" />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-primary-foreground/20 hover:bg-primary-foreground/30 transition-colors"
        aria-label="Next slide"
      >
        <ArrowRight className="w-6 h-6 text-primary-foreground" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-2.5 h-2.5 rounded-full transition-all ${
              index === currentSlide
                ? "bg-accent w-8"
                : "bg-primary-foreground/50 hover:bg-primary-foreground/70"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  )
}
