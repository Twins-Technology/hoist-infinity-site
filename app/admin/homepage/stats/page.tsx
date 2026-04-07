"use client"

import { Block, EditorHeader, LocalizedFields, TextField, useHomepageEditor } from "@/components/admin/homepage-editor-helpers"

export default function AdminHomepageStatsPage() {
  const { form, setForm, save, saving, message, error } = useHomepageEditor()

  if (!form) {
    return <div className="max-w-6xl mx-auto h-40 rounded-2xl border border-gray-100 bg-white animate-pulse" />
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <EditorHeader
        title="Stats Section"
        description="Counters and labels shown below the hero."
        saving={saving}
        onSave={save}
      />

      {(message || error) && (
        <div className={`rounded-2xl border px-4 py-3 text-sm ${error ? "border-red-200 bg-red-50 text-red-600" : "border-emerald-200 bg-emerald-50 text-emerald-700"}`}>
          {error || message}
        </div>
      )}

      <Block title="Counters" description="Edit values, suffixes, and bilingual labels for each counter.">
        {form.stats.items.map((item, index) => (
          <div key={index} className="rounded-2xl border border-gray-200 p-5">
            <div className="grid gap-4 lg:grid-cols-2">
              <TextField
                label="Value"
                type="number"
                value={item.value}
                onChange={(value) =>
                  setForm({
                    ...form,
                    stats: {
                      items: form.stats.items.map((entry, entryIndex) =>
                        entryIndex === index ? { ...entry, value: Number(value || 0) } : entry,
                      ),
                    },
                  })
                }
              />
              <TextField
                label="Suffix"
                value={item.suffix}
                onChange={(value) =>
                  setForm({
                    ...form,
                    stats: {
                      items: form.stats.items.map((entry, entryIndex) =>
                        entryIndex === index ? { ...entry, suffix: value } : entry,
                      ),
                    },
                  })
                }
              />
            </div>
            <div className="mt-4">
              <LocalizedFields
                label="Label"
                value={item.label}
                onChange={(value) =>
                  setForm({
                    ...form,
                    stats: {
                      items: form.stats.items.map((entry, entryIndex) =>
                        entryIndex === index ? { ...entry, label: value } : entry,
                      ),
                    },
                  })
                }
              />
            </div>
          </div>
        ))}
      </Block>
    </div>
  )
}
