import type { Metadata } from "next"
import { type Locale, getDictionary } from "@/lib/i18n"
import { Hero } from "@/components/sections/hero"
import { StatsCounter } from "@/components/sections/stats-counter"
import { CompanyOverview } from "@/components/sections/company-overview"
import { ServicesGrid } from "@/components/sections/services-grid"
import { ProjectsShowcase } from "@/components/sections/projects-showcase"
import { ClientsSlider } from "@/components/sections/clients-slider"
import { WhyChooseUs } from "@/components/sections/why-choose-us"
import { CertificatesSlider } from "@/components/sections/certificates-slider"
import { CityCards } from "@/components/sections/city-cards"
import { CtaBanner } from "@/components/sections/cta-banner"
import { Faq, getFaqItems } from "@/components/sections/faq"
import { BranchesMap } from "@/components/sections/branches-map"
import { HomeBeforeFooterBanner } from "@/components/sections/home-before-footer-banner"
import { JsonLd, getOrganizationSchema, getFaqSchema } from "@/components/seo/json-ld"
import { SectionReveal } from "@/components/ui/section-reveal"
import { readManagedCities } from "@/lib/data/site-settings-store"
import { resolveHomepageSettings, type HomepageSectionId } from "@/lib/data/homepage-settings-schema"
import { readHomepageSettings } from "@/lib/data/homepage-settings-store"

export const dynamic = "force-dynamic"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const dict = await getDictionary(locale as Locale)

  return {
    title: dict.meta.homeTitle,
    description: dict.meta.siteDescription,
    alternates: {
      canonical: `https://hoist-t.com/${locale}`,
      languages: {
        ar: "https://hoist-t.com/ar",
        en: "https://hoist-t.com/en",
      },
    },
    openGraph: {
      title: dict.meta.homeTitle,
      description: dict.meta.siteDescription,
      url: `https://hoist-t.com/${locale}`,
    },
  }
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const dict = await getDictionary(locale as Locale)
  const cities = readManagedCities()
  const homepageSettings = resolveHomepageSettings(readHomepageSettings(), locale as Locale)

  const getRevealVariant = (sectionId: HomepageSectionId) => {
    if (sectionId === "clients" || sectionId === "projects" || sectionId === "certificates") {
      return "panel" as const
    }

    return "lift" as const
  }

  const renderSection = (sectionId: HomepageSectionId) => {
    switch (sectionId) {
      case "hero":
        return <Hero locale={locale as Locale} dict={dict} content={homepageSettings.hero} />
      case "stats":
        return <StatsCounter dict={dict} content={homepageSettings.stats} />
      case "services":
        return <ServicesGrid locale={locale as Locale} dict={dict} content={homepageSettings.sections.services} />
      case "projects":
        return <ProjectsShowcase locale={locale as Locale} dict={dict} content={homepageSettings.sections.projects} />
      case "clients":
        return (
          <section className="bg-background py-20 lg:py-24">
            <div className="mx-auto max-w-7xl px-4 lg:px-8">
              <ClientsSlider locale={locale as Locale} className="" content={homepageSettings.clients} />
            </div>
          </section>
        )
      case "overview":
        return <CompanyOverview locale={locale as Locale} dict={dict} content={homepageSettings.overview} />
      case "whyChooseUs":
        return <WhyChooseUs dict={dict} content={homepageSettings.whyChooseUs} />
      case "certificates":
        return (
          <section className="bg-background py-20 lg:py-24">
            <div className="mx-auto max-w-7xl px-4 lg:px-8">
              <CertificatesSlider
                locale={locale as Locale}
                dict={dict}
                className=""
                content={homepageSettings.certificates}
              />
            </div>
          </section>
        )
      case "cities":
        return (
          <CityCards
            locale={locale as Locale}
            dict={dict}
            cities={cities}
            content={homepageSettings.sections.cities}
          />
        )
      case "cta":
        return <CtaBanner locale={locale as Locale} dict={dict} content={homepageSettings.sections.cta} />
      case "faq":
        return <Faq dict={dict} content={homepageSettings.sections.faq} />
      case "branches":
        return (
          <BranchesMap
            locale={locale as Locale}
            dict={dict}
            cities={cities}
            content={homepageSettings.sections.branches}
          />
        )
    }
  }

  return (
    <>
      <JsonLd data={getOrganizationSchema(locale)} />
      <JsonLd data={getFaqSchema(getFaqItems(dict, homepageSettings.sections.faq))} />
      {homepageSettings.sectionOrder.map((sectionId, index) => {
        const nextSection = homepageSettings.sectionOrder[index + 1]
        const previousSection = homepageSettings.sectionOrder[index - 1]
        const revealDelay = Math.min(index * 70, 280)
        const isCtaFaqPair =
          (sectionId === "cta" && nextSection === "faq") ||
          (sectionId === "faq" && nextSection === "cta")
        const isSecondInCtaFaqPair =
          (sectionId === "cta" && previousSection === "faq") ||
          (sectionId === "faq" && previousSection === "cta")

        if (isSecondInCtaFaqPair) {
          return null
        }

        if (isCtaFaqPair) {
          const pairOrder: HomepageSectionId[] = [sectionId, nextSection]
          return (
            <SectionReveal
              key={`${sectionId}-${nextSection}`}
              delay={revealDelay}
              variant="panel"
            >
              <section className="bg-background py-20 lg:py-24">
                <div className="mx-auto max-w-7xl px-4 lg:px-8">
                  <div className="grid items-stretch gap-6 lg:grid-cols-[0.92fr_1.08fr]">
                    {pairOrder.map((pairSection, pairIndex) => (
                      <SectionReveal
                        key={pairSection}
                        className="h-full"
                        delay={revealDelay + pairIndex * 110}
                        variant="soft"
                      >
                        {pairSection === "cta" ? (
                          <CtaBanner
                            locale={locale as Locale}
                            dict={dict}
                            content={homepageSettings.sections.cta}
                            layout="split"
                          />
                        ) : (
                          <Faq dict={dict} content={homepageSettings.sections.faq} layout="split" />
                        )}
                      </SectionReveal>
                    ))}
                  </div>
                </div>
              </section>
            </SectionReveal>
          )
        }

        const section = renderSection(sectionId)
        if (sectionId === "hero") {
          return <div key={sectionId}>{section}</div>
        }

        if (sectionId === "projects" || sectionId === "clients") {
          return <div key={sectionId}>{section}</div>
        }

        if (sectionId === "branches") {
          return [
            <SectionReveal
              key="home-banner-before-branches"
              delay={Math.max(revealDelay - 40, 0)}
              variant="panel"
            >
              <HomeBeforeFooterBanner locale={locale as Locale} />
            </SectionReveal>,
            <SectionReveal
              key={sectionId}
              delay={revealDelay}
              variant={getRevealVariant(sectionId)}
            >
              {section}
            </SectionReveal>,
          ]
        }

        return (
          <SectionReveal
            key={sectionId}
            delay={revealDelay}
            variant={getRevealVariant(sectionId)}
          >
            {section}
          </SectionReveal>
        )
      })}
    </>
  )
}
