"use client"

import { ArrowDown, ArrowUp, RotateCcw } from "lucide-react"
import {
  Block,
  EditorHeader,
  useHomepageEditor,
} from "@/components/admin/homepage-editor-helpers"
import {
  defaultHomepageSectionOrder,
  type HomepageSectionId,
} from "@/lib/data/homepage-settings-schema"

const sectionMeta: Record<HomepageSectionId, { title: string; description: string }> = {
  hero: {
    title: "Hero Section",
    description: "Main hero slider with video, images, headline, and CTA buttons.",
  },
  stats: {
    title: "Stats Section",
    description: "Counters row with years, projects, clients, and covered cities.",
  },
  services: {
    title: "Services Section",
    description: "Homepage services block and its cards.",
  },
  projects: {
    title: "Projects Section",
    description: "Featured projects shown on the homepage.",
  },
  clients: {
    title: "Clients Slider",
    description: "Customer showcase carousel with branded cards or logos.",
  },
  overview: {
    title: "Company Overview",
    description: "Overview block with image, badge, and vision/mission/value cards.",
  },
  whyChooseUs: {
    title: "Why Choose Us",
    description: "Reasons and differentiators block.",
  },
  certificates: {
    title: "Certificates Slider",
    description: "Certificates carousel section.",
  },
  cities: {
    title: "Cities Section",
    description: "City coverage cards section.",
  },
  cta: {
    title: "CTA Banner",
    description: "Call-to-action banner before the bottom sections.",
  },
  faq: {
    title: "FAQ Section",
    description: "Frequently asked questions block.",
  },
  branches: {
    title: "Branches Map",
    description: "Branches map and branch information block.",
  },
}

function moveItem(
  items: HomepageSectionId[],
  fromIndex: number,
  toIndex: number,
): HomepageSectionId[] {
  if (toIndex < 0 || toIndex >= items.length) return items
  const next = [...items]
  const [moved] = next.splice(fromIndex, 1)
  next.splice(toIndex, 0, moved)
  return next
}

export default function AdminHomepageOrderPage() {
  const { form, setForm, save, saving, message, error } = useHomepageEditor()

  if (!form) {
    return <div className="mx-auto h-40 max-w-5xl animate-pulse rounded-2xl border border-gray-100 bg-white" />
  }

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <EditorHeader
        title="Homepage Block Order"
        description="Control the display order of all homepage blocks. Changes are reflected immediately on the homepage."
        saving={saving}
        onSave={save}
      />

      {(message || error) && (
        <div
          className={`rounded-2xl border px-4 py-3 text-sm ${
            error
              ? "border-red-200 bg-red-50 text-red-600"
              : "border-emerald-200 bg-emerald-50 text-emerald-700"
          }`}
        >
          {error || message}
        </div>
      )}

      <Block
        title="Arrange Blocks"
        description="Use the arrows to move each block up or down. The list order here is the same order used on the homepage."
      >
        <div className="space-y-3">
          {form.sectionOrder.map((sectionId, index) => {
            const item = sectionMeta[sectionId]
            return (
              <div
                key={sectionId}
                className="flex items-center gap-4 rounded-2xl border border-gray-200 bg-gray-50/70 px-4 py-4"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#b5b83515] text-sm font-bold text-[#8a8c1a]">
                  {index + 1}
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-gray-900">{item.title}</p>
                  <p className="mt-1 text-xs leading-6 text-gray-500">{item.description}</p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() =>
                      setForm({
                        ...form,
                        sectionOrder: moveItem(form.sectionOrder, index, index - 1),
                      })
                    }
                    disabled={index === 0}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-600 transition-colors hover:border-[#b5b835] hover:text-[#8a8c1a] disabled:cursor-not-allowed disabled:opacity-40"
                    aria-label={`Move ${item.title} up`}
                  >
                    <ArrowUp className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() =>
                      setForm({
                        ...form,
                        sectionOrder: moveItem(form.sectionOrder, index, index + 1),
                      })
                    }
                    disabled={index === form.sectionOrder.length - 1}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-600 transition-colors hover:border-[#b5b835] hover:text-[#8a8c1a] disabled:cursor-not-allowed disabled:opacity-40"
                    aria-label={`Move ${item.title} down`}
                  >
                    <ArrowDown className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )
          })}
        </div>

        <div className="flex justify-end">
          <button
            onClick={() => setForm({ ...form, sectionOrder: [...defaultHomepageSectionOrder] })}
            className="inline-flex items-center gap-2 rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-50"
          >
            <RotateCcw className="h-4 w-4" />
            Reset Default Order
          </button>
        </div>
      </Block>
    </div>
  )
}
