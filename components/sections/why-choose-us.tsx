import { Award, Shield, MapPin, Headphones } from "lucide-react"

interface WhyChooseUsProps {
  dict: Record<string, any>
}

const items = [
  { icon: Award, titleKey: "why1Title", descKey: "why1Desc" },
  { icon: Shield, titleKey: "why2Title", descKey: "why2Desc" },
  { icon: MapPin, titleKey: "why3Title", descKey: "why3Desc" },
  { icon: Headphones, titleKey: "why4Title", descKey: "why4Desc" },
]

export function WhyChooseUs({ dict }: WhyChooseUsProps) {
  return (
    <section className="py-20 bg-background">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground lg:text-4xl text-balance">
            {dict.about.whyTitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => {
            const Icon = item.icon
            return (
              <div key={item.titleKey} className="flex flex-col items-center text-center gap-4 p-6">
                <div className="flex items-center justify-center w-16 h-16 rounded-full bg-accent/10">
                  <Icon className="w-8 h-8 text-accent" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">
                  {dict.about[item.titleKey]}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {dict.about[item.descKey]}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
