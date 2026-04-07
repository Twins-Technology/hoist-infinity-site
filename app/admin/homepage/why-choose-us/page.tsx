"use client"

import { Block, EditorHeader, LocalizedFields, useHomepageEditor } from "@/components/admin/homepage-editor-helpers"

export default function AdminHomepageWhyPage() {
  const { form, setForm, save, saving, message, error } = useHomepageEditor()

  if (!form) {
    return <div className="max-w-6xl mx-auto h-40 rounded-2xl border border-gray-100 bg-white animate-pulse" />
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <EditorHeader
        title="Why Choose Us"
        description="Homepage differentiators and their descriptions."
        saving={saving}
        onSave={save}
      />

      {(message || error) && (
        <div className={`rounded-2xl border px-4 py-3 text-sm ${error ? "border-red-200 bg-red-50 text-red-600" : "border-emerald-200 bg-emerald-50 text-emerald-700"}`}>
          {error || message}
        </div>
      )}

      <Block title="Section Title">
        <LocalizedFields
          label="Main Title"
          value={form.whyChooseUs.title}
          onChange={(value) => setForm({ ...form, whyChooseUs: { ...form.whyChooseUs, title: value } })}
        />
      </Block>

      <Block title="Reason Cards" description="These four cards appear on the homepage.">
        {form.whyChooseUs.items.map((item, index) => (
          <div key={index} className="rounded-2xl border border-gray-200 p-5">
            <LocalizedFields
              label={`Reason ${index + 1} Title`}
              value={item.title}
              onChange={(value) =>
                setForm({
                  ...form,
                  whyChooseUs: {
                    ...form.whyChooseUs,
                    items: form.whyChooseUs.items.map((entry, entryIndex) =>
                      entryIndex === index ? { ...entry, title: value } : entry,
                    ),
                  },
                })
              }
            />
            <div className="mt-4">
              <LocalizedFields
                label={`Reason ${index + 1} Description`}
                value={item.description}
                onChange={(value) =>
                  setForm({
                    ...form,
                    whyChooseUs: {
                      ...form.whyChooseUs,
                      items: form.whyChooseUs.items.map((entry, entryIndex) =>
                        entryIndex === index ? { ...entry, description: value } : entry,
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
