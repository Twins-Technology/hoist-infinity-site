import Image from "next/image"
import Link from "next/link"
import { Phone, ArrowLeft, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Locale } from "@/lib/i18n"

interface HeroProps {
  locale: Locale
  dict: Record<string, any>
}

export function Hero({ locale, dict }: HeroProps) {
  const Arrow = locale === "ar" ? ArrowLeft : ArrowRight

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <Image
        src="/images/hero-crane.jpg"
        alt=""
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-primary/80" />
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(ellipse at 30% 50%, oklch(0.35 0.04 250 / 0.8), transparent 70%), radial-gradient(ellipse at 80% 20%, oklch(0.75 0.16 65 / 0.15), transparent 50%)",
        }}
      />
      {/* Grid Pattern Overlay */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-32 lg:px-8 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-primary-foreground sm:text-5xl lg:text-6xl xl:text-7xl text-balance leading-tight">
          {dict.hero.title}
        </h1>
        <p className="mt-6 mx-auto max-w-2xl text-lg text-primary-foreground/70 leading-relaxed text-pretty">
          {dict.hero.subtitle}
        </p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            asChild
            size="lg"
            className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold text-base px-8 py-6"
          >
            <Link href={`/${locale}/quote`}>
              {dict.hero.cta1}
              <Arrow className="w-4 h-4 ms-2" />
            </Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 font-semibold text-base px-8 py-6"
          >
            <a href="tel:+966110000000">
              <Phone className="w-4 h-4 me-2" />
              {dict.hero.cta2}
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
