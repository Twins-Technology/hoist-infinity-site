"use client"

import { AdminUploadButton } from "@/components/admin/upload-button"
import { Block, EditorHeader, LocalizedFields, TextField, useHomepageEditor } from "@/components/admin/homepage-editor-helpers"

export default function AdminHomepageOverviewPage() {
  const { form, setForm, save, saving, message, error } = useHomepageEditor()

  if (!form) {
    return <div className="max-w-6xl mx-auto h-40 rounded-2xl border border-gray-100 bg-white animate-pulse" />
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <EditorHeader
        title="Overview Section"
        description="Company overview block and image content."
        saving={saving}
        onSave={save}
      />

      {(message || error) && (
        <div className={`rounded-2xl border px-4 py-3 text-sm ${error ? "border-red-200 bg-red-50 text-red-600" : "border-emerald-200 bg-emerald-50 text-emerald-700"}`}>
          {error || message}
        </div>
      )}

      <Block title="Main Content" description="Overview image, main copy, and satisfaction block.">
        <TextField
          label="Image Path"
          value={form.overview.imageSrc}
          onChange={(value) => setForm({ ...form, overview: { ...form.overview, imageSrc: value } })}
        />
        <AdminUploadButton
          folder="overview"
          accept="image/*"
          label="Upload Overview Image"
          onUploaded={([path]) => setForm({ ...form, overview: { ...form.overview, imageSrc: path } })}
        />
        <LocalizedFields
          label="Image Alt"
          value={form.overview.imageAlt}
          onChange={(value) => setForm({ ...form, overview: { ...form.overview, imageAlt: value } })}
        />
        <LocalizedFields
          label="Badge"
          value={form.overview.badge}
          onChange={(value) => setForm({ ...form, overview: { ...form.overview, badge: value } })}
        />
        <LocalizedFields
          label="Image Tagline"
          value={form.overview.imageTagline}
          onChange={(value) => setForm({ ...form, overview: { ...form.overview, imageTagline: value } })}
        />
        <LocalizedFields
          label="Title"
          value={form.overview.title}
          onChange={(value) => setForm({ ...form, overview: { ...form.overview, title: value } })}
        />
        <LocalizedFields
          label="Description"
          value={form.overview.description}
          onChange={(value) => setForm({ ...form, overview: { ...form.overview, description: value } })}
          textarea
        />
        <div className="grid gap-4 lg:grid-cols-2">
          <TextField
            label="Satisfaction Value"
            value={form.overview.satisfactionValue}
            onChange={(value) => setForm({ ...form, overview: { ...form.overview, satisfactionValue: value } })}
          />
          <LocalizedFields
            label="Satisfaction Label"
            value={form.overview.satisfactionLabel}
            onChange={(value) => setForm({ ...form, overview: { ...form.overview, satisfactionLabel: value } })}
          />
        </div>
      </Block>

      <Block title="Overview Cards" description="The three text cards shown next to the image.">
        {form.overview.items.map((item, index) => (
          <div key={index} className="rounded-2xl border border-gray-200 p-5">
            <LocalizedFields
              label={`Card ${index + 1} Title`}
              value={item.title}
              onChange={(value) =>
                setForm({
                  ...form,
                  overview: {
                    ...form.overview,
                    items: form.overview.items.map((entry, entryIndex) =>
                      entryIndex === index ? { ...entry, title: value } : entry,
                    ),
                  },
                })
              }
            />
            <div className="mt-4">
              <LocalizedFields
                label={`Card ${index + 1} Description`}
                value={item.description}
                onChange={(value) =>
                  setForm({
                    ...form,
                    overview: {
                      ...form.overview,
                      items: form.overview.items.map((entry, entryIndex) =>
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
