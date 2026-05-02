"use client"

import Link from "next/link"
import { ArrowRight, Eye, FilePenLine, Image as ImageIcon, Layers3 } from "lucide-react"

const sections = [
  {
    title: "Overview Section",
    description: "Edit the company overview block, image, satisfaction badge, and the three supporting cards.",
    href: "/admin/homepage/overview",
    icon: ImageIcon,
  },
  {
    title: "Why Choose Us",
    description: "Update the differentiators shown in the about-related content and homepage cards.",
    href: "/admin/homepage/why-choose-us",
    icon: Layers3,
  },
]

export default function AdminAboutPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <div className="rounded-3xl border border-gray-200 bg-white p-7 shadow-sm">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#b5b835]/25 bg-[#b5b835]/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#8a8c1a]">
              <FilePenLine className="h-3.5 w-3.5" />
              About Content
            </div>
            <h1 className="mt-4 text-2xl font-bold text-gray-900">About Page Editor</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-500">
              This page groups the admin tools used for the public About experience. Use the section links below to edit the existing content blocks.
            </p>
          </div>

          <Link
            href="/en/about"
            target="_blank"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-700 transition-colors hover:border-[#b5b835]/40 hover:text-[#8a8c1a]"
          >
            <Eye className="h-4 w-4" />
            Preview About Page
          </Link>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {sections.map((section) => {
          const Icon = section.icon
          return (
            <Link
              key={section.href}
              href={section.href}
              className="group rounded-3xl border border-gray-200 bg-white p-6 shadow-sm transition-all hover:border-[#b5b835]/40 hover:shadow-md"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#b5b835]/10 text-[#8a8c1a] transition-colors group-hover:bg-[#b5b835] group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <h2 className="text-lg font-semibold text-gray-900">{section.title}</h2>
                  <p className="mt-2 text-sm leading-6 text-gray-500">{section.description}</p>
                </div>
              </div>
              <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#8a8c1a]">
                Open editor
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
