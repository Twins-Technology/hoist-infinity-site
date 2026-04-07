import { Award, Shield, MapPin, Headphones } from "lucide-react"
import type { ResolvedHomepageSettings } from "@/lib/data/homepage-settings-schema"

interface WhyChooseUsProps {
  dict: Record<string, any>
  content?: ResolvedHomepageSettings["whyChooseUs"]
}

const items = [
  { icon: Award, titleKey: "why1Title", descKey: "why1Desc" },
  { icon: Shield, titleKey: "why2Title", descKey: "why2Desc" },
  { icon: MapPin, titleKey: "why3Title", descKey: "why3Desc" },
  { icon: Headphones, titleKey: "why4Title", descKey: "why4Desc" },
]

export function WhyChooseUs({ dict, content }: WhyChooseUsProps) {
  const itemsContent = content?.items ?? items.map((item) => ({
    title: dict.about[item.titleKey],
    description: dict.about[item.descKey],
  }))

  return (
    <section className="py-20 bg-background">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground lg:text-4xl text-balance">
            {content?.title ?? dict.about.whyTitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, index) => {
            const Icon = item.icon
            const currentItem = itemsContent[index]
            return (
              <div key={item.titleKey} className="flex flex-col items-center text-center gap-4 p-6">
                <div className="flex items-center justify-center w-16 h-16 rounded-full bg-accent/10">
                  <Icon className="w-8 h-8 text-accent" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">
                  {currentItem?.title ?? dict.about[item.titleKey]}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {currentItem?.description ?? dict.about[item.descKey]}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
