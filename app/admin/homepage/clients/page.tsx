"use client"

import { Plus, Trash2 } from "lucide-react"
import { AdminUploadButton } from "@/components/admin/upload-button"
import { Block, EditorHeader, LocalizedFields, TextField, useHomepageEditor } from "@/components/admin/homepage-editor-helpers"

export default function AdminHomepageClientsPage() {
  const { form, setForm, save, saving, message, error } = useHomepageEditor()

  if (!form) {
    return <div className="mx-auto h-40 max-w-6xl animate-pulse rounded-2xl border border-gray-100 bg-white" />
  }

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <EditorHeader
        title="Clients Slider"
        description="Manage the homepage client showcase, autoplay timing, and each client card or logo."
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

      <Block title="Slider Header" description="Top content and autoplay speed for the clients section.">
        <LocalizedFields
          label="Badge"
          value={form.clients.badge}
          onChange={(value) => setForm({ ...form, clients: { ...form.clients, badge: value } })}
        />
        <LocalizedFields
          label="Title"
          value={form.clients.title}
          onChange={(value) => setForm({ ...form, clients: { ...form.clients, title: value } })}
        />
        <LocalizedFields
          label="Description"
          value={form.clients.description}
          onChange={(value) => setForm({ ...form, clients: { ...form.clients, description: value } })}
          textarea
        />
        <TextField
          label="Autoplay Speed (ms)"
          type="number"
          value={form.clients.autoPlayMs}
          onChange={(value) =>
            setForm({
              ...form,
              clients: {
                ...form.clients,
                autoPlayMs: Number(value || 0),
              },
            })
          }
        />
      </Block>

      <Block
        title="Client Cards"
        description="If Logo Image Path is empty, the slider will use the Mark as a styled text logo."
      >
        <div className="flex justify-end">
          <button
            type="button"
            onClick={() =>
              setForm({
                ...form,
                clients: {
                  ...form.clients,
                  cards: [
                    ...form.clients.cards,
                    {
                      name: {
                        ar: `عميل ${form.clients.cards.length + 1}`,
                        en: `Client ${form.clients.cards.length + 1}`,
                      },
                      sector: {
                        ar: "قطاع العميل",
                        en: "Client sector",
                      },
                      mark: `C${form.clients.cards.length + 1}`,
                      logoSrc: "",
                      accent: "#b5b835",
                    },
                  ],
                },
              })
            }
            className="inline-flex items-center gap-2 rounded-xl bg-[#b5b835] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#9fa120]"
          >
            <Plus className="h-4 w-4" />
            Add Client
          </button>
        </div>

        {form.clients.cards.map((card, index) => (
          <div key={index} className="rounded-2xl border border-gray-200 p-5">
            <div className="mb-4 flex items-center justify-between gap-4">
              <div>
                <h3 className="text-sm font-semibold text-gray-900">Client {index + 1}</h3>
                <p className="mt-1 text-xs text-gray-500">Manage logo, label, and sector for this client card.</p>
              </div>
              <button
                type="button"
                onClick={() =>
                  setForm({
                    ...form,
                    clients: {
                      ...form.clients,
                      cards: form.clients.cards.filter((_, entryIndex) => entryIndex !== index),
                    },
                  })
                }
                disabled={form.clients.cards.length === 1}
                className="inline-flex items-center gap-2 rounded-xl border border-red-200 px-3 py-2 text-sm font-semibold text-red-600 transition-colors hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Trash2 className="h-4 w-4" />
                Remove
              </button>
            </div>

            <div className="grid gap-4 lg:grid-cols-[1fr_180px_180px_180px]">
              <TextField
                label="Logo Image Path"
                value={card.logoSrc}
                onChange={(value) =>
                  setForm({
                    ...form,
                    clients: {
                      ...form.clients,
                      cards: form.clients.cards.map((entry, entryIndex) =>
                        entryIndex === index ? { ...entry, logoSrc: value } : entry,
                      ),
                    },
                  })
                }
              />
              <div className="lg:self-end">
                <AdminUploadButton
                  folder="clients"
                  accept="image/*"
                  label="Upload Logo"
                  onUploaded={([path]) =>
                    setForm({
                      ...form,
                      clients: {
                        ...form.clients,
                        cards: form.clients.cards.map((entry, entryIndex) =>
                          entryIndex === index ? { ...entry, logoSrc: path } : entry,
                        ),
                      },
                    })
                  }
                />
              </div>
              <TextField
                label="Mark"
                value={card.mark}
                onChange={(value) =>
                  setForm({
                    ...form,
                    clients: {
                      ...form.clients,
                      cards: form.clients.cards.map((entry, entryIndex) =>
                        entryIndex === index ? { ...entry, mark: value } : entry,
                      ),
                    },
                  })
                }
              />
              <TextField
                label="Accent Color"
                type="color"
                value={card.accent}
                onChange={(value) =>
                  setForm({
                    ...form,
                    clients: {
                      ...form.clients,
                      cards: form.clients.cards.map((entry, entryIndex) =>
                        entryIndex === index ? { ...entry, accent: value } : entry,
                      ),
                    },
                  })
                }
              />
            </div>

            <div className="mt-4 space-y-4">
              <LocalizedFields
                label={`Client ${index + 1} Name`}
                value={card.name}
                onChange={(value) =>
                  setForm({
                    ...form,
                    clients: {
                      ...form.clients,
                      cards: form.clients.cards.map((entry, entryIndex) =>
                        entryIndex === index ? { ...entry, name: value } : entry,
                      ),
                    },
                  })
                }
              />
              <LocalizedFields
                label={`Client ${index + 1} Sector`}
                value={card.sector}
                onChange={(value) =>
                  setForm({
                    ...form,
                    clients: {
                      ...form.clients,
                      cards: form.clients.cards.map((entry, entryIndex) =>
                        entryIndex === index ? { ...entry, sector: value } : entry,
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
