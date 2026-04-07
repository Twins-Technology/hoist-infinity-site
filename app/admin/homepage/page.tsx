import Link from "next/link"
import { ArrowRight, ArrowUpDown, Award, BarChart3, Building2, Layers3, LayoutTemplate, ShieldCheck, SlidersHorizontal } from "lucide-react"

const cards = [
  {
    title: "Hero Section",
    description: "Slides, video/image sources, CTA buttons, and call number.",
    href: "/admin/homepage/hero",
    icon: LayoutTemplate,
  },
  {
    title: "Stats Section",
    description: "Counters, labels, values, and suffixes for the homepage statistics row.",
    href: "/admin/homepage/stats",
    icon: BarChart3,
  },
  {
    title: "Overview Section",
    description: "Company overview block content, image, tagline, satisfaction badge, and three cards.",
    href: "/admin/homepage/overview",
    icon: Layers3,
  },
  {
    title: "Why Choose Us",
    description: "Main title and the four homepage reasons with their descriptions.",
    href: "/admin/homepage/why-choose-us",
    icon: ShieldCheck,
  },
  {
    title: "Certificates Slider",
    description: "Homepage certificates slider heading, autoplay speed, and all certificate cards.",
    href: "/admin/homepage/certificates",
    icon: Award,
  },
  {
    title: "Clients Slider",
    description: "Client showcase heading, autoplay speed, and all client cards/logos.",
    href: "/admin/homepage/clients",
    icon: Building2,
  },
  {
    title: "Block Order",
    description: "Arrange the display order of hero, stats, sections, FAQ, map, and other homepage blocks.",
    href: "/admin/homepage/order",
    icon: ArrowUpDown,
  },
  {
    title: "Other Home Sections",
    description: "Services, projects, cities, branches, CTA, and FAQ section texts for the homepage.",
    href: "/admin/homepage/sections",
    icon: SlidersHorizontal,
  },
]

export default function AdminHomepagePage() {
  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Homepage Settings</h1>
        <p className="mt-1 text-sm text-gray-500">
          Manage homepage content by section using separate admin pages.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {cards.map((card) => {
          const Icon = card.icon
          return (
            <Link
              key={card.href}
              href={card.href}
              className="group rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition-all hover:border-[#b5b835]/40 hover:shadow-md"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#b5b83515] text-[#8a8c1a]">
                <Icon className="h-5 w-5" />
              </div>
              <h2 className="mt-5 text-lg font-semibold text-gray-900">{card.title}</h2>
              <p className="mt-2 text-sm leading-7 text-gray-500">{card.description}</p>
              <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#8a8c1a]">
                Open settings
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
