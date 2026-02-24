import type { Metadata } from "next"
import { Phone, Mail, MapPin } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { type Locale, getDictionary } from "@/lib/i18n"
import { cities } from "@/lib/data/cities"
import { ContactForm } from "@/components/forms/contact-form"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const dict = await getDictionary(locale as Locale)

  return {
    title: dict.meta.contactTitle,
    description:
      locale === "ar"
        ? "تواصل مع هويست - مكاتبنا في الرياض وجدة والدمام - هاتف، بريد إلكتروني، واتساب"
        : "Contact Hoist - our offices in Riyadh, Jeddah, Dammam - phone, email, WhatsApp",
    alternates: {
      canonical: `https://hoist-t.com/${locale}/contact`,
      languages: {
        ar: "https://hoist-t.com/ar/contact",
        en: "https://hoist-t.com/en/contact",
      },
    },
  }
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const dict = await getDictionary(locale as Locale)

  return (
    <>
      {/* Page Header */}
      <section className="bg-primary pt-32 pb-16">
        <div className="mx-auto max-w-7xl px-4 lg:px-8 text-center">
          <h1 className="text-4xl font-bold text-primary-foreground lg:text-5xl text-balance">
            {dict.contact.title}
          </h1>
          <p className="mt-4 text-lg text-primary-foreground/70 max-w-2xl mx-auto text-pretty">
            {dict.contact.subtitle}
          </p>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-5">
            {/* Contact Form */}
            <div className="lg:col-span-3">
              <Card>
                <CardContent className="p-8">
                  <h2 className="text-2xl font-bold text-foreground mb-6">
                    {dict.contact.formTitle}
                  </h2>
                  <ContactForm locale={locale as Locale} dict={dict} />
                </CardContent>
              </Card>
            </div>

            {/* Office Info */}
            <div className="lg:col-span-2 flex flex-col gap-6">
              <h2 className="text-2xl font-bold text-foreground">
                {dict.contact.officeTitle}
              </h2>
              {cities.map((city) => {
                const name = locale === "ar" ? city.nameAr : city.nameEn
                const address = locale === "ar" ? city.addressAr : city.addressEn

                return (
                  <Card key={city.slug}>
                    <CardContent className="p-6">
                      <h3 className="font-semibold text-foreground text-lg mb-4">{name}</h3>
                      <div className="flex flex-col gap-3 text-sm text-muted-foreground">
                        <div className="flex items-start gap-3">
                          <MapPin className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                          <span>{address}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <Phone className="w-4 h-4 text-accent shrink-0" />
                          <a
                            href={`tel:${city.phone}`}
                            className="hover:text-accent transition-colors"
                            dir="ltr"
                          >
                            {city.phone}
                          </a>
                        </div>
                        <div className="flex items-center gap-3">
                          <Mail className="w-4 h-4 text-accent shrink-0" />
                          <a
                            href="mailto:info@hoist-t.com"
                            className="hover:text-accent transition-colors"
                          >
                            info@hoist-t.com
                          </a>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
