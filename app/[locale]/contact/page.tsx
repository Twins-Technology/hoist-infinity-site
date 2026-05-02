import type { Metadata } from "next"
import Image from "next/image"
import { Phone, Mail, MapPin } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { type Locale, getDictionary } from "@/lib/i18n"
import { getCityEmbedMapUrl, getCityMapHref } from "@/lib/data/cities"
import { readSiteSettings } from "@/lib/data/site-settings-store"
import { ContactForm } from "@/components/forms/contact-form"
import { BranchLocationMap } from "@/components/sections/branch-location-map"
import { SectionReveal } from "@/components/ui/section-reveal"

export const dynamic = "force-dynamic"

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
        ? "تواصل مع هويست - مكاتبنا في الرياض وجدة والدمام والقصيم - هاتف، بريد إلكتروني، واتساب"
        : "Contact Hoist - our offices in Riyadh, Jeddah, Dammam, and Qassim - phone, email, WhatsApp",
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
  const settings = readSiteSettings()
  const cities = settings.cities

  return (
    <>
      {/* Page Header */}
      <section className="bg-primary pt-32 pb-16">
        <SectionReveal variant="soft" className="mx-auto max-w-7xl px-4 text-center lg:px-8">
          <h1 className="text-4xl font-bold text-primary-foreground lg:text-5xl text-balance">
            {dict.contact.title}
          </h1>
          <p className="mt-4 text-lg text-primary-foreground/70 max-w-2xl mx-auto text-pretty">
            {dict.contact.subtitle}
          </p>
        </SectionReveal>
      </section>

      <section className="py-20 bg-background">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid gap-8 xl:grid-cols-2">
            <SectionReveal className="h-full" delay={40} variant="panel">
              <Card className="h-full">
                <CardContent className="flex h-full flex-col p-8">
                  <h2 className="text-2xl font-bold text-foreground mb-6">
                    {dict.contact.formTitle}
                  </h2>
                  <ContactForm locale={locale as Locale} dict={dict} />
                </CardContent>
              </Card>
            </SectionReveal>

            <SectionReveal className="h-full" delay={140} variant="panel">
              <div className="relative h-full min-h-[760px] overflow-hidden rounded-[2rem] border border-border/70 bg-primary shadow-[0_30px_90px_-55px_rgba(15,23,42,0.5)]">
                <Image
                  src={settings.contactHeroImage}
                  alt={dict.contact.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-primary/20 via-primary/60 to-primary/90" />
                <div className="absolute inset-0 flex flex-col justify-between p-8 text-primary-foreground lg:p-10">
                  <div className="max-w-md">
                    <span className="inline-flex rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] backdrop-blur">
                      {dict.contact.officeTitle}
                    </span>
                    <h2 className="mt-6 text-3xl font-bold leading-tight lg:text-4xl">
                      {dict.contact.title}
                    </h2>
                    <p className="mt-4 text-base leading-8 text-primary-foreground/80 lg:text-lg">
                      {dict.contact.subtitle}
                    </p>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-[1.5rem] border border-white/20 bg-white/10 p-5 backdrop-blur">
                      <p className="text-sm font-semibold text-primary-foreground/90">
                        {dict.contact.phoneLabel}
                      </p>
                      <p className="mt-2 text-xl font-bold" dir="ltr">
                        {settings.contactPhone}
                      </p>
                    </div>
                    <div className="rounded-[1.5rem] border border-white/20 bg-white/10 p-5 backdrop-blur">
                      <p className="text-sm font-semibold text-primary-foreground/90">
                        {dict.contact.emailLabel}
                      </p>
                      <p className="mt-2 text-base font-semibold break-all">
                        {settings.contactEmail}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </SectionReveal>
          </div>

          <SectionReveal className="mt-16" delay={180} variant="lift">
            <h2 className="text-2xl font-bold text-foreground">
              {dict.contact.officeTitle}
            </h2>
            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              {cities.map((city) => {
                const name = locale === "ar" ? city.nameAr : city.nameEn
                const address = locale === "ar" ? city.addressAr : city.addressEn

                return (
                  <Card key={city.slug} className="overflow-hidden border-border/70 shadow-[0_22px_70px_-50px_rgba(15,23,42,0.45)]">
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
                            {settings.contactEmail}
                          </a>
                        </div>
                      </div>
                      <BranchLocationMap
                        locale={locale as Locale}
                        title={`${dict.contact.mapLabel} ${name}`}
                        subtitle={address}
                        embedUrl={getCityEmbedMapUrl(city)}
                        mapUrl={getCityMapHref(city)}
                        actionLabel={dict.contact.openMap}
                        className="mt-6"
                      />
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </SectionReveal>
        </div>
      </section>
    </>
  )
}
