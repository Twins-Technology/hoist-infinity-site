"use client"

import { AdminUploadButton } from "@/components/admin/upload-button"
import { Block, EditorHeader, LocalizedFields, TextField, useHomepageEditor } from "@/components/admin/homepage-editor-helpers"

export default function AdminHomepageCertificatesPage() {
  const { form, setForm, save, saving, message, error } = useHomepageEditor()

  if (!form) {
    return <div className="max-w-6xl mx-auto h-40 rounded-2xl border border-gray-100 bg-white animate-pulse" />
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <EditorHeader
        title="Certificates Slider"
        description="Homepage certificate slider content and cards."
        saving={saving}
        onSave={save}
      />

      {(message || error) && (
        <div className={`rounded-2xl border px-4 py-3 text-sm ${error ? "border-red-200 bg-red-50 text-red-600" : "border-emerald-200 bg-emerald-50 text-emerald-700"}`}>
          {error || message}
        </div>
      )}

      <Block title="Slider Header" description="Top content and autoplay speed.">
        <LocalizedFields
          label="Badge"
          value={form.certificates.badge}
          onChange={(value) => setForm({ ...form, certificates: { ...form.certificates, badge: value } })}
        />
        <LocalizedFields
          label="Title"
          value={form.certificates.title}
          onChange={(value) => setForm({ ...form, certificates: { ...form.certificates, title: value } })}
        />
        <LocalizedFields
          label="Description"
          value={form.certificates.description}
          onChange={(value) => setForm({ ...form, certificates: { ...form.certificates, description: value } })}
          textarea
        />
        <div className="grid gap-4 lg:grid-cols-2">
          <LocalizedFields
            label="Card Badge"
            value={form.certificates.certBadge}
            onChange={(value) => setForm({ ...form, certificates: { ...form.certificates, certBadge: value } })}
          />
          <LocalizedFields
            label="Verified Label"
            value={form.certificates.verifiedLabel}
            onChange={(value) => setForm({ ...form, certificates: { ...form.certificates, verifiedLabel: value } })}
          />
        </div>
        <TextField
          label="Autoplay Speed (ms)"
          type="number"
          value={form.certificates.autoPlayMs}
          onChange={(value) => setForm({ ...form, certificates: { ...form.certificates, autoPlayMs: Number(value || 0) } })}
        />
      </Block>

      <Block title="Certificate Cards" description="Edit all cards shown inside the slider.">
        {form.certificates.cards.map((card, index) => (
          <div key={index} className="rounded-2xl border border-gray-200 p-5">
            <TextField
              label="Image Path"
              value={card.src}
              onChange={(value) =>
                setForm({
                  ...form,
                  certificates: {
                    ...form.certificates,
                    cards: form.certificates.cards.map((entry, entryIndex) =>
                      entryIndex === index ? { ...entry, src: value } : entry,
                    ),
                  },
                })
              }
            />
            <div className="mt-3">
              <AdminUploadButton
                folder="certificates"
                accept="image/*"
                label="Upload Certificate Image"
                onUploaded={([path]) =>
                  setForm({
                    ...form,
                    certificates: {
                      ...form.certificates,
                      cards: form.certificates.cards.map((entry, entryIndex) =>
                        entryIndex === index ? { ...entry, src: path } : entry,
                      ),
                    },
                  })
                }
              />
            </div>
            <div className="mt-4 space-y-4">
              <LocalizedFields
                label={`Certificate ${index + 1} Title`}
                value={card.title}
                onChange={(value) =>
                  setForm({
                    ...form,
                    certificates: {
                      ...form.certificates,
                      cards: form.certificates.cards.map((entry, entryIndex) =>
                        entryIndex === index ? { ...entry, title: value } : entry,
                      ),
                    },
                  })
                }
              />
              <LocalizedFields
                label={`Certificate ${index + 1} Description`}
                value={card.subtitle}
                onChange={(value) =>
                  setForm({
                    ...form,
                    certificates: {
                      ...form.certificates,
                      cards: form.certificates.cards.map((entry, entryIndex) =>
                        entryIndex === index ? { ...entry, subtitle: value } : entry,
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
