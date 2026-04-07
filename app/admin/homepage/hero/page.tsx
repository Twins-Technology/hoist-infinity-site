"use client"

import { Plus, Trash2 } from "lucide-react"
import { AdminUploadButton } from "@/components/admin/upload-button"
import { Block, EditorHeader, LocalizedFields, TextField, useHomepageEditor } from "@/components/admin/homepage-editor-helpers"

export default function AdminHomepageHeroPage() {
  const { form, setForm, save, saving, message, error } = useHomepageEditor()

  if (!form) {
    return <div className="max-w-6xl mx-auto h-40 rounded-2xl border border-gray-100 bg-white animate-pulse" />
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <EditorHeader
        title="Hero Section"
        description="Slides, video/image sources, CTA buttons, and call number."
        saving={saving}
        onSave={save}
      />

      {(message || error) && (
        <div className={`rounded-2xl border px-4 py-3 text-sm ${error ? "border-red-200 bg-red-50 text-red-600" : "border-emerald-200 bg-emerald-50 text-emerald-700"}`}>
          {error || message}
        </div>
      )}

      <Block title="Hero Actions" description="Primary and secondary CTAs shown on the hero.">
        <LocalizedFields
          label="Primary CTA"
          value={form.hero.ctaPrimary}
          onChange={(value) => setForm({ ...form, hero: { ...form.hero, ctaPrimary: value } })}
        />
        <LocalizedFields
          label="Secondary CTA"
          value={form.hero.ctaSecondary}
          onChange={(value) => setForm({ ...form, hero: { ...form.hero, ctaSecondary: value } })}
        />
        <TextField
          label="Call Number"
          value={form.hero.phoneNumber}
          onChange={(value) => setForm({ ...form, hero: { ...form.hero, phoneNumber: value } })}
        />
      </Block>

      <Block title="Slides" description="Edit each hero slide and its media source.">
        <div className="flex justify-end">
          <button
            type="button"
            onClick={() =>
              setForm({
                ...form,
                hero: {
                  ...form.hero,
                  slides: [
                    ...form.hero.slides,
                    {
                      type: "image",
                      src: "/images/hero-elevator.jpg",
                      title: {
                        ar: `سلايد رئيسي ${form.hero.slides.length + 1}`,
                        en: `Hero Slide ${form.hero.slides.length + 1}`,
                      },
                      subtitle: {
                        ar: "أضف وصفاً مخصصاً لهذا السلايد.",
                        en: "Add a custom subtitle for this slide.",
                      },
                    },
                  ],
                },
              })
            }
            className="inline-flex items-center gap-2 rounded-xl bg-[#b5b835] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#9fa120]"
          >
            <Plus className="h-4 w-4" />
            Add Slide
          </button>
        </div>

        {form.hero.slides.map((slide, index) => (
          <div key={index} className="rounded-2xl border border-gray-200 p-5">
            <div className="mb-4 flex items-center justify-between gap-4">
              <div>
                <h3 className="text-sm font-semibold text-gray-900">Slide {index + 1}</h3>
                <p className="mt-1 text-xs text-gray-500">Manage media, type, and text for this hero slide.</p>
              </div>
              <button
                type="button"
                onClick={() =>
                  setForm({
                    ...form,
                    hero: {
                      ...form.hero,
                      slides: form.hero.slides.filter((_, itemIndex) => itemIndex !== index),
                    },
                  })
                }
                disabled={form.hero.slides.length === 1}
                className="inline-flex items-center gap-2 rounded-xl border border-red-200 px-3 py-2 text-sm font-semibold text-red-600 transition-colors hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Trash2 className="h-4 w-4" />
                Remove
              </button>
            </div>

            <div className="grid gap-4 lg:grid-cols-2">
              <TextField
                label="Media Path"
                value={slide.src}
                onChange={(value) =>
                  setForm({
                    ...form,
                    hero: {
                      ...form.hero,
                      slides: form.hero.slides.map((item, itemIndex) =>
                        itemIndex === index ? { ...item, src: value } : item,
                      ),
                    },
                  })
                }
              />
              <div className="lg:self-end">
                <AdminUploadButton
                  folder="hero"
                  accept="image/*,video/mp4,video/webm,video/quicktime"
                  label="Upload Media"
                  onUploaded={([path]) =>
                    setForm({
                      ...form,
                      hero: {
                        ...form.hero,
                        slides: form.hero.slides.map((item, itemIndex) =>
                          itemIndex === index ? { ...item, src: path } : item,
                        ),
                      },
                    })
                  }
                />
              </div>
              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-medium text-gray-500">Slide Type</span>
                <select
                  value={slide.type}
                  onChange={(event) =>
                    setForm({
                      ...form,
                      hero: {
                        ...form.hero,
                        slides: form.hero.slides.map((item, itemIndex) =>
                          itemIndex === index ? { ...item, type: event.target.value as "image" | "video" } : item,
                        ),
                      },
                    })
                  }
                  className="rounded-xl border border-gray-200 px-3 py-2.5 text-sm focus:border-[#b5b835] focus:outline-none focus:ring-2 focus:ring-[#b5b835]/30"
                >
                  <option value="image">Image</option>
                  <option value="video">Video</option>
                </select>
              </label>
            </div>
            <div className="mt-4 space-y-4">
              <LocalizedFields
                label={`Slide ${index + 1} Title`}
                value={slide.title}
                onChange={(value) =>
                  setForm({
                    ...form,
                    hero: {
                      ...form.hero,
                      slides: form.hero.slides.map((item, itemIndex) =>
                        itemIndex === index ? { ...item, title: value } : item,
                      ),
                    },
                  })
                }
              />
              <LocalizedFields
                label={`Slide ${index + 1} Subtitle`}
                value={slide.subtitle}
                onChange={(value) =>
                  setForm({
                    ...form,
                    hero: {
                      ...form.hero,
                      slides: form.hero.slides.map((item, itemIndex) =>
                        itemIndex === index ? { ...item, subtitle: value } : item,
                      ),
                    },
                  })
                }
                textarea
              />
            </div>
          </div>
        ))}
      </Block>
    </div>
  )
}
