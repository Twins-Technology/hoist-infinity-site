import type { Metadata } from "next"
import { Award, Container as CraneIcon, Globe, Headphones, ShieldCheck, Target, Eye } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { type Locale, getDictionary } from "@/lib/i18n"
import { AboutShowcase } from "@/components/sections/about-showcase"
import { AboutTeamHighlight } from "@/components/sections/about-team-highlight"
import { CertificatesSlider } from "@/components/sections/certificates-slider"
import { StatsCounter } from "@/components/sections/stats-counter"
import { CtaBanner } from "@/components/sections/cta-banner"
import { SectionReveal } from "@/components/ui/section-reveal"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const dict = await getDictionary(locale as Locale)

  return {
    title: dict.meta.aboutTitle,
    description:
      locale === "ar"
        ? "تعرف على هويست إنفينيتي - شريككم الموثوق في المصاعد والسلالم المتحركة وأنظمة البناء"
        : "Learn about Hoist Infinity - your trusted partner in elevators, escalators, and building systems",
    alternates: {
      canonical: `https://hoist-t.com/${locale}/about`,
      languages: {
        ar: "https://hoist-t.com/ar/about",
        en: "https://hoist-t.com/en/about",
      },
    },
  }
}

const whyIcons = [Award, CraneIcon, Globe, Headphones]

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const dict = await getDictionary(locale as Locale)

  const whyItems = [
    { title: dict.about.why1Title, desc: dict.about.why1Desc },
    { title: dict.about.why2Title, desc: dict.about.why2Desc },
    { title: dict.about.why3Title, desc: dict.about.why3Desc },
    { title: dict.about.why4Title, desc: dict.about.why4Desc },
  ]

  return (
    <>
      {/* Page Header */}
      <section className="bg-primary pt-32 pb-16">
        <SectionReveal variant="soft" className="mx-auto max-w-7xl px-4 text-center lg:px-8">
          <h1 className="text-4xl font-bold text-primary-foreground lg:text-5xl text-balance">
            {dict.about.title}
          </h1>
          <p className="mt-4 text-lg text-primary-foreground/70 max-w-2xl mx-auto text-pretty">
            {dict.about.subtitle}
          </p>
        </SectionReveal>
      </section>

      <SectionReveal delay={40} variant="panel">
        <AboutShowcase locale={locale as Locale} dict={dict} />
      </SectionReveal>
      <SectionReveal delay={90} variant="panel">
        <AboutTeamHighlight locale={locale as Locale} />
      </SectionReveal>

      {/* Our Story */}
      <SectionReveal delay={120} variant="lift">
        <section className="py-20 bg-background">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-2 items-center">
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-6">{dict.about.storyTitle}</h2>
                <p className="text-muted-foreground leading-relaxed text-lg">{dict.about.story}</p>
              </div>
              <div className="grid grid-cols-2 gap-6">
                <Card className="bg-primary text-primary-foreground">
                  <CardContent className="p-6 text-center">
                    <Target className="w-8 h-8 mx-auto mb-3 text-accent" />
                    <h3 className="font-bold text-lg mb-2">{dict.about.missionTitle}</h3>
                    <p className="text-primary-foreground/70 text-sm leading-relaxed">
                      {dict.about.mission}
                    </p>
                  </CardContent>
                </Card>
                <Card className="bg-primary text-primary-foreground">
                  <CardContent className="p-6 text-center">
                    <Eye className="w-8 h-8 mx-auto mb-3 text-accent" />
                    <h3 className="font-bold text-lg mb-2">{dict.about.visionTitle}</h3>
                    <p className="text-primary-foreground/70 text-sm leading-relaxed">
                      {dict.about.vision}
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </SectionReveal>

      {/* Stats */}
      <SectionReveal delay={150} variant="soft">
        <StatsCounter locale={locale as Locale} dict={dict} />
      </SectionReveal>

      {/* Certifications */}
      <SectionReveal delay={180} variant="panel">
        <section className="py-20 bg-background">
          <div className="mx-auto max-w-7xl px-4 lg:px-8 text-center">
            <ShieldCheck className="w-12 h-12 text-accent mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-foreground mb-4">{dict.about.certTitle}</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg leading-relaxed">
              {dict.about.certDesc}
            </p>
            <div className="mt-8 flex justify-center gap-6 flex-wrap">
              {["ISO 9001:2015", "OSHA Compliant", "Saudi GOSI"].map((cert) => (
                <span
                  key={cert}
                  className="px-6 py-3 bg-accent/10 text-accent font-medium rounded-full text-sm"
                >
                  {cert}
                </span>
              ))}
            </div>

            <CertificatesSlider locale={locale as Locale} dict={dict} />
          </div>
        </section>
      </SectionReveal>

      {/* Why Choose Us */}
      <SectionReveal delay={210} variant="lift">
        <section className="py-20 bg-secondary">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <h2 className="text-3xl font-bold text-foreground text-center mb-12">
              {dict.about.whyTitle}
            </h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {whyItems.map((item, i) => {
                const Icon = whyIcons[i]
                return (
                  <Card key={i} className="border-border hover:border-accent/30 transition-colors">
                    <CardContent className="p-6 text-center">
                      <div className="flex items-center justify-center w-12 h-12 rounded-full bg-accent/10 mx-auto mb-4">
                        <Icon className="w-6 h-6 text-accent" />
                      </div>
                      <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        </section>
      </SectionReveal>

      <SectionReveal delay={240} variant="panel">
        <CtaBanner locale={locale as Locale} dict={dict} />
      </SectionReveal>
    </>
  )
}
