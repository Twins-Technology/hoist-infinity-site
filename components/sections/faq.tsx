import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import type { ResolvedHomepageSettings } from "@/lib/data/homepage-settings-schema"

interface FaqProps {
  dict: Record<string, any>
  content?: ResolvedHomepageSettings["sections"]["faq"]
  layout?: "default" | "split"
}

export function Faq({ dict, content, layout = "default" }: FaqProps) {
  const items = content?.items.map((item) => ({ q: item.question, a: item.answer })) ?? [
    { q: dict.faq.q1, a: dict.faq.a1 },
    { q: dict.faq.q2, a: dict.faq.a2 },
    { q: dict.faq.q3, a: dict.faq.a3 },
    { q: dict.faq.q4, a: dict.faq.a4 },
    { q: dict.faq.q5, a: dict.faq.a5 },
    { q: dict.faq.q6, a: dict.faq.a6 },
  ]

  if (layout === "split") {
    return (
      <div className="h-full rounded-[2rem] border border-border bg-card px-6 py-8 shadow-sm lg:px-8 lg:py-10">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold text-foreground lg:text-4xl text-balance">
            {content?.title ?? dict.faq.title}
          </h2>
          <p className="mt-4 text-lg text-muted-foreground text-pretty">
            {content?.subtitle ?? dict.faq.subtitle}
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full">
          {items.map((item, i) => (
            <AccordionItem key={i} value={`faq-${i}`}>
              <AccordionTrigger className="text-start text-base font-medium">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    )
  }

  return (
    <section className="py-20 bg-background">
      <div className="mx-auto max-w-3xl px-4 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground lg:text-4xl text-balance">
            {content?.title ?? dict.faq.title}
          </h2>
          <p className="mt-4 text-lg text-muted-foreground text-pretty">
            {content?.subtitle ?? dict.faq.subtitle}
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full">
          {items.map((item, i) => (
            <AccordionItem key={i} value={`faq-${i}`}>
              <AccordionTrigger className="text-start text-base font-medium">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}

export function getFaqItems(dict: Record<string, any>, content?: ResolvedHomepageSettings["sections"]["faq"]) {
  return content?.items ?? [
    { question: dict.faq.q1, answer: dict.faq.a1 },
    { question: dict.faq.q2, answer: dict.faq.a2 },
    { question: dict.faq.q3, answer: dict.faq.a3 },
    { question: dict.faq.q4, answer: dict.faq.a4 },
    { question: dict.faq.q5, answer: dict.faq.a5 },
    { question: dict.faq.q6, answer: dict.faq.a6 },
  ]
}
