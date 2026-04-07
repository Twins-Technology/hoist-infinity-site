import { Building2, Landmark, Scale, ShieldCheck } from "lucide-react"
import type { Locale } from "@/lib/i18n"

interface LegalDocumentProps {
  locale: Locale
  dict: Record<string, any>
  page: "privacy" | "terms"
}

const metaIcons = [Building2, Landmark, Scale, ShieldCheck]

export function LegalDocument({ locale, dict, page }: LegalDocumentProps) {
  const content = dict.legal[page]

  const metaItems = [
    {
      label: dict.legal.companyLabel,
      value: dict.legal.companyName,
    },
    {
      label: dict.legal.unifiedNumberLabel,
      value: dict.legal.unifiedNumber,
    },
    {
      label: dict.legal.jurisdictionLabel,
      value: dict.legal.jurisdiction,
    },
    {
      label: dict.legal.updatedLabel,
      value: dict.legal.updatedAt,
    },
  ]

  return (
    <section className="bg-secondary/35 py-14 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
          <div className="space-y-8">
            <div className="rounded-[2rem] border border-border/70 bg-white p-8 shadow-[0_24px_80px_-50px_rgba(15,23,42,0.45)] lg:p-10">
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-accent">
                {dict.meta.siteName}
              </p>
              <h1 className="mt-4 text-3xl font-bold text-foreground lg:text-5xl">
                {content.title}
              </h1>
              <p className="mt-5 max-w-3xl text-lg leading-8 text-muted-foreground">
                {content.subtitle}
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {metaItems.map((item, index) => {
                  const Icon = metaIcons[index]

                  return (
                    <div
                      key={item.label}
                      className="rounded-[1.5rem] border border-border/70 bg-secondary/45 p-4"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/8 text-primary">
                          <Icon className="h-5 w-5" />
                        </span>
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                            {item.label}
                          </p>
                          <p className="mt-1 text-sm font-semibold text-foreground">{item.value}</p>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="rounded-[2rem] border border-border/70 bg-white p-8 shadow-[0_24px_80px_-50px_rgba(15,23,42,0.45)] lg:p-10">
              <div className="space-y-10">
                {content.sections.map((section: any, index: number) => (
                  <div
                    key={section.title}
                    className={index === content.sections.length - 1 ? "" : "border-b border-border/70 pb-10"}
                  >
                    <h2 className="text-2xl font-bold text-foreground">{section.title}</h2>
                    {section.paragraphs?.map((paragraph: string) => (
                      <p
                        key={paragraph}
                        className="mt-4 text-base leading-8 text-muted-foreground"
                      >
                        {paragraph}
                      </p>
                    ))}
                    {section.bullets?.length ? (
                      <ul className="mt-5 space-y-3">
                        {section.bullets.map((bullet: string) => (
                          <li
                            key={bullet}
                            className="flex gap-3 text-base leading-8 text-muted-foreground"
                          >
                            <span className="mt-3 h-2 w-2 shrink-0 rounded-full bg-accent" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="lg:sticky lg:top-28">
            <div className="space-y-6 rounded-[2rem] border border-border/70 bg-white p-6 shadow-[0_24px_80px_-50px_rgba(15,23,42,0.45)]">
              <div className="flex justify-center">
                <div className="relative flex h-48 w-48 items-center justify-center rounded-full border-2 border-accent/45 bg-accent/10 text-center text-primary shadow-[0_24px_60px_-35px_rgba(181,184,53,0.65)] rotate-[-10deg]">
                  <div className="flex h-40 w-40 flex-col items-center justify-center rounded-full border border-dashed border-primary/25 px-6">
                    <p className="text-[0.68rem] font-semibold uppercase tracking-[0.28em]">
                      {dict.legal.stampTop}
                    </p>
                    <p className="mt-4 text-lg font-extrabold uppercase tracking-[0.12em]">
                      {dict.legal.companyName}
                    </p>
                    <p className="mt-3 text-sm font-bold">{dict.legal.unifiedNumber}</p>
                    <p className="mt-3 text-[0.68rem] font-semibold uppercase tracking-[0.24em]">
                      {dict.legal.stampBottom}
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-[1.5rem] border border-border/70 bg-secondary/45 p-5">
                <h3 className="text-lg font-bold text-foreground">{dict.legal.noteTitle}</h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{content.note}</p>
              </div>

              <div className="rounded-[1.5rem] border border-primary/10 bg-primary p-5 text-primary-foreground">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent/90">
                  {dict.legal.contactLabel}
                </p>
                <p className="mt-3 text-sm leading-7 text-primary-foreground/80">
                  {dict.legal.contactValue}
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
