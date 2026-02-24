import Link from "next/link"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Locale } from "@/lib/i18n"

interface CtaBannerProps {
  locale: Locale
  dict: Record<string, any>
}

export function CtaBanner({ locale, dict }: CtaBannerProps) {
  const Arrow = locale === "ar" ? ArrowLeft : ArrowRight

  return (
    <section className="py-20 bg-accent">
      <div className="mx-auto max-w-7xl px-4 lg:px-8 text-center">
        <h2 className="text-3xl font-bold text-accent-foreground lg:text-4xl text-balance">
          {dict.cta.title}
        </h2>
        <p className="mt-4 text-lg text-accent-foreground/80 max-w-2xl mx-auto text-pretty">
          {dict.cta.subtitle}
        </p>
        <Button
          asChild
          size="lg"
          className="mt-8 bg-primary text-primary-foreground hover:bg-primary/90 font-semibold text-base px-8 py-6"
        >
          <Link href={`/${locale}/quote`}>
            {dict.cta.button}
            <Arrow className="w-4 h-4 ms-2" />
          </Link>
        </Button>
      </div>
    </section>
  )
}
