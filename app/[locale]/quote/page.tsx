import type { Metadata } from "next"
import { CheckCircle2, Clock, MessageSquare, DollarSign } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { type Locale, getDictionary } from "@/lib/i18n"
import { QuoteForm } from "@/components/forms/quote-form"
import { readServices } from "@/lib/data/services-store"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const dict = await getDictionary(locale as Locale)

  return {
    title: dict.meta.quoteTitle,
    description:
      locale === "ar"
        ? "اطلب عرض سعر مخصص من هويست إنفينيتي لخدمات المصاعد والسلالم المتحركة وأنظمة الأمان"
        : "Request a custom quote from Hoist Infinity for elevator, escalator, and security system services",
    alternates: {
      canonical: `https://hoist-t.com/${locale}/quote`,
      languages: {
        ar: "https://hoist-t.com/ar/quote",
        en: "https://hoist-t.com/en/quote",
      },
    },
  }
}

const whyIcons = [CheckCircle2, Clock, MessageSquare, DollarSign]

export default async function QuotePage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const dict = await getDictionary(locale as Locale)
  const services = readServices()

  const whyItems = [dict.quote.why1, dict.quote.why2, dict.quote.why3, dict.quote.why4]

  return (
    <>
      {/* Page Header */}
      <section className="bg-primary pt-32 pb-16">
        <div className="mx-auto max-w-7xl px-4 lg:px-8 text-center">
          <h1 className="text-4xl font-bold text-primary-foreground lg:text-5xl text-balance">
            {dict.quote.title}
          </h1>
          <p className="mt-4 text-lg text-primary-foreground/70 max-w-2xl mx-auto text-pretty">
            {dict.quote.subtitle}
          </p>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-5">
            {/* Quote Form */}
            <div className="lg:col-span-3">
              <Card>
                <CardContent className="p-8">
                  <QuoteForm locale={locale as Locale} dict={dict} services={services} />
                </CardContent>
              </Card>
            </div>

            {/* Why sidebar */}
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-foreground mb-6">
                {dict.quote.whyTitle}
              </h2>
              <div className="flex flex-col gap-4">
                {whyItems.map((item, i) => {
                  const Icon = whyIcons[i]
                  return (
                    <Card key={i}>
                      <CardContent className="p-5 flex items-center gap-4">
                        <div className="flex items-center justify-center w-10 h-10 rounded-full bg-accent/10 shrink-0">
                          <Icon className="w-5 h-5 text-accent" />
                        </div>
                        <p className="text-sm font-medium text-foreground">{item}</p>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>

              {/* Direct Contact */}
              <Card className="mt-6 bg-primary text-primary-foreground">
                <CardContent className="p-6 text-center">
                  <h3 className="font-bold text-lg mb-2">
                    {locale === "ar" ? "تفضل بالاتصال المباشر" : "Prefer to call directly?"}
                  </h3>
                  <a
                    href="tel:+966110000000"
                    className="text-accent font-bold text-xl hover:underline"
                    dir="ltr"
                  >
                    +966 11 000 0000
                  </a>
                  <p className="text-primary-foreground/60 text-sm mt-2">
                    {locale === "ar" ? "متاحون على مدار الساعة" : "Available 24/7"}
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
