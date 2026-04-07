import Link from "next/link"
import { ArrowLeft, ArrowRight, Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Locale } from "@/lib/i18n"
import type { ResolvedHomepageSettings } from "@/lib/data/homepage-settings-schema"

interface CtaBannerProps {
  locale: Locale
  dict: Record<string, any>
  content?: ResolvedHomepageSettings["sections"]["cta"]
  layout?: "default" | "split"
}

export function CtaBanner({ locale, dict, content, layout = "default" }: CtaBannerProps) {
  const Arrow = locale === "ar" ? ArrowLeft : ArrowRight

  if (layout === "split") {
    return (
      <div className="flex h-full flex-col justify-center rounded-[2rem] bg-accent px-6 py-10 text-center lg:px-10 lg:py-12">
        <h2 className="text-3xl font-bold text-accent-foreground lg:text-4xl text-balance">
          {content?.title ?? dict.cta.title}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-accent-foreground/80 text-pretty">
          {content?.subtitle ?? dict.cta.subtitle}
        </p>
        <div className="mx-auto mt-8 flex w-full max-w-xl flex-col justify-center gap-3 sm:flex-row">
          <Button
            asChild
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold text-base px-8 py-6"
          >
            <Link href={`/${locale}/quote`}>
              {content?.button ?? dict.cta.button}
              <Arrow className="w-4 h-4 ms-2" />
            </Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-primary/20 bg-white/90 text-primary hover:bg-white font-semibold text-base px-8 py-6"
          >
            <a href="/api/company-profile" download>
              {dict.cta.catalogButton}
              <Download className="w-4 h-4 ms-2" />
            </a>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <section className="py-20 bg-accent">
      <div className="mx-auto max-w-7xl px-4 lg:px-8 text-center">
        <h2 className="text-3xl font-bold text-accent-foreground lg:text-4xl text-balance">
          {content?.title ?? dict.cta.title}
        </h2>
        <p className="mt-4 text-lg text-accent-foreground/80 max-w-2xl mx-auto text-pretty">
          {content?.subtitle ?? dict.cta.subtitle}
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button
            asChild
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold text-base px-8 py-6"
          >
            <Link href={`/${locale}/quote`}>
              {content?.button ?? dict.cta.button}
              <Arrow className="w-4 h-4 ms-2" />
            </Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-primary/20 bg-white/90 text-primary hover:bg-white font-semibold text-base px-8 py-6"
          >
            <a href="/api/company-profile" download>
              {dict.cta.catalogButton}
              <Download className="w-4 h-4 ms-2" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
