"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import useSWR from "swr"
import { Building2, CheckCircle2, ImageIcon, MapPinned, Save } from "lucide-react"
import { AdminUploadButton } from "@/components/admin/upload-button"
import type { SiteSettings } from "@/lib/data/site-settings-schema"

const fetcher = (url: string) => fetch(url).then((r) => r.json())

function Field({
  label,
  value,
  onChange,
  textarea = false,
  type = "text",
}: {
  label: string
  value: string | number
  onChange: (value: string) => void
  textarea?: boolean
  type?: string
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-xs font-medium text-gray-500">{label}</span>
      {textarea ? (
        <textarea
          rows={3}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="rounded-xl border border-gray-200 px-3 py-2.5 text-sm focus:border-[#b5b835] focus:outline-none focus:ring-2 focus:ring-[#b5b835]/30"
        />
      ) : (
        <input
          type={type}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="rounded-xl border border-gray-200 px-3 py-2.5 text-sm focus:border-[#b5b835] focus:outline-none focus:ring-2 focus:ring-[#b5b835]/30"
        />
      )}
    </label>
  )
}

export default function AdminSettingsPage() {
  const { data, mutate } = useSWR<SiteSettings>("/api/admin/settings", fetcher)
  const [form, setForm] = useState<SiteSettings | null>(null)
  const [saving, setSaving] = useState(false)
  const [status, setStatus] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (data) setForm(data)
  }, [data])

  async function saveSettings() {
    if (!form) return
    setSaving(true)
    setStatus(null)
    setError(null)

    const response = await fetch("/api/admin/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    })

    const result = await response.json()
    setSaving(false)

    if (!response.ok) {
      setError(result.error || "Failed to save settings")
      return
    }

    setForm(result)
    mutate(result, false)
    setStatus("Settings saved successfully.")
  }

  if (!form) {
    return <div className="max-w-6xl mx-auto h-40 rounded-2xl bg-white border border-gray-100 animate-pulse" />
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage contact page visuals, branch details, maps, and city page content.
          </p>
        </div>
        <button
          onClick={saveSettings}
          disabled={saving}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#b5b835] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#9fa120] disabled:opacity-60"
        >
          <Save className="h-4 w-4" />
          {saving ? "Saving..." : "Save Settings"}
        </button>
      </div>

      {(status || error) && (
        <div
          className={`rounded-2xl border px-4 py-3 text-sm ${
            error
              ? "border-red-200 bg-red-50 text-red-600"
              : "border-emerald-200 bg-emerald-50 text-emerald-700"
          }`}
        >
          {error || status}
        </div>
      )}

      <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#b5b83515] text-[#8a8c1a]">
            <ImageIcon className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Contact Page</h2>
            <p className="text-sm text-gray-500">Side image and global communication details.</p>
          </div>
        </div>

        <div className="mt-6 grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field
              label="Contact Hero Image"
              value={form.contactHeroImage}
              onChange={(value) => setForm({ ...form, contactHeroImage: value })}
            />
            <div className="sm:col-span-2">
              <AdminUploadButton
                folder="contact"
                accept="image/*"
                label="Upload Contact Image"
                onUploaded={([path]) => setForm({ ...form, contactHeroImage: path })}
              />
            </div>
            <Field
              label="Main Contact Phone"
              value={form.contactPhone}
              onChange={(value) => setForm({ ...form, contactPhone: value })}
            />
            <Field
              label="Main Contact Email"
              value={form.contactEmail}
              onChange={(value) => setForm({ ...form, contactEmail: value })}
            />
            <Field
              label="WhatsApp Number"
              value={form.whatsappNumber}
              onChange={(value) => setForm({ ...form, whatsappNumber: value.replace(/[^\d]/g, "") })}
            />
          </div>

          <div className="overflow-hidden rounded-[1.5rem] border border-gray-200 bg-gray-50">
            <div className="relative aspect-[5/4]">
              <Image
                src={form.contactHeroImage || "/images/hero-elevator.jpg"}
                alt="Contact page preview"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-100 text-slate-700">
            <Building2 className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Branches & City Pages</h2>
            <p className="text-sm text-gray-500">
              Edit branch descriptions, addresses, phones, map links, and homepage map positions.
            </p>
          </div>
        </div>

        <div className="mt-6 space-y-6">
          {form.cities.map((city, index) => (
            <div key={city.slug} className="rounded-[1.5rem] border border-gray-200 p-5">
              <div className="flex flex-col gap-3 border-b border-gray-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-lg font-semibold text-gray-900">{city.nameEn}</p>
                  <p className="text-sm text-gray-500">{city.slug}</p>
                </div>
                <label className="inline-flex items-center gap-2 rounded-full bg-[#b5b83510] px-4 py-2 text-sm font-medium text-[#8a8c1a]">
                  <input
                    type="radio"
                    name="headquarters"
                    checked={city.isHeadquarters}
                    onChange={() =>
                      setForm({
                        ...form,
                        cities: form.cities.map((item, itemIndex) => ({
                          ...item,
                          isHeadquarters: itemIndex === index,
                        })),
                      })
                    }
                  />
                  Headquarters
                </label>
              </div>

              <div className="mt-5 grid gap-4 lg:grid-cols-2">
                <Field
                  label="Name (EN)"
                  value={city.nameEn}
                  onChange={(value) =>
                    setForm({
                      ...form,
                      cities: form.cities.map((item, itemIndex) =>
                        itemIndex === index ? { ...item, nameEn: value } : item
                      ),
                    })
                  }
                />
                <Field
                  label="Name (AR)"
                  value={city.nameAr}
                  onChange={(value) =>
                    setForm({
                      ...form,
                      cities: form.cities.map((item, itemIndex) =>
                        itemIndex === index ? { ...item, nameAr: value } : item
                      ),
                    })
                  }
                />
                <Field
                  label="Phone"
                  value={city.phone}
                  onChange={(value) =>
                    setForm({
                      ...form,
                      cities: form.cities.map((item, itemIndex) =>
                        itemIndex === index ? { ...item, phone: value } : item
                      ),
                    })
                  }
                />
                <Field
                  label="Google Maps URL"
                  value={city.mapUrl}
                  onChange={(value) =>
                    setForm({
                      ...form,
                      cities: form.cities.map((item, itemIndex) =>
                        itemIndex === index ? { ...item, mapUrl: value } : item
                      ),
                    })
                  }
                />
                <Field
                  label="Address (EN)"
                  value={city.addressEn}
                  onChange={(value) =>
                    setForm({
                      ...form,
                      cities: form.cities.map((item, itemIndex) =>
                        itemIndex === index ? { ...item, addressEn: value } : item
                      ),
                    })
                  }
                />
                <Field
                  label="Address (AR)"
                  value={city.addressAr}
                  onChange={(value) =>
                    setForm({
                      ...form,
                      cities: form.cities.map((item, itemIndex) =>
                        itemIndex === index ? { ...item, addressAr: value } : item
                      ),
                    })
                  }
                />
                <Field
                  label="Region (EN)"
                  value={city.regionEn}
                  onChange={(value) =>
                    setForm({
                      ...form,
                      cities: form.cities.map((item, itemIndex) =>
                        itemIndex === index ? { ...item, regionEn: value } : item
                      ),
                    })
                  }
                />
                <Field
                  label="Region (AR)"
                  value={city.regionAr}
                  onChange={(value) =>
                    setForm({
                      ...form,
                      cities: form.cities.map((item, itemIndex) =>
                        itemIndex === index ? { ...item, regionAr: value } : item
                      ),
                    })
                  }
                />
                <Field
                  label="Working Hours (EN)"
                  value={city.hoursEn}
                  onChange={(value) =>
                    setForm({
                      ...form,
                      cities: form.cities.map((item, itemIndex) =>
                        itemIndex === index ? { ...item, hoursEn: value } : item
                      ),
                    })
                  }
                />
                <Field
                  label="Working Hours (AR)"
                  value={city.hoursAr}
                  onChange={(value) =>
                    setForm({
                      ...form,
                      cities: form.cities.map((item, itemIndex) =>
                        itemIndex === index ? { ...item, hoursAr: value } : item
                      ),
                    })
                  }
                />
                <Field
                  label="Map Position X (%)"
                  type="number"
                  value={city.mapPosition.x}
                  onChange={(value) =>
                    setForm({
                      ...form,
                      cities: form.cities.map((item, itemIndex) =>
                        itemIndex === index
                          ? { ...item, mapPosition: { ...item.mapPosition, x: Number(value || 0) } }
                          : item
                      ),
                    })
                  }
                />
                <Field
                  label="Map Position Y (%)"
                  type="number"
                  value={city.mapPosition.y}
                  onChange={(value) =>
                    setForm({
                      ...form,
                      cities: form.cities.map((item, itemIndex) =>
                        itemIndex === index
                          ? { ...item, mapPosition: { ...item.mapPosition, y: Number(value || 0) } }
                          : item
                      ),
                    })
                  }
                />
              </div>

              <div className="mt-4 grid gap-4 lg:grid-cols-2">
                <Field
                  label="Description (EN)"
                  value={city.descriptionEn}
                  onChange={(value) =>
                    setForm({
                      ...form,
                      cities: form.cities.map((item, itemIndex) =>
                        itemIndex === index ? { ...item, descriptionEn: value } : item
                      ),
                    })
                  }
                  textarea
                />
                <Field
                  label="Description (AR)"
                  value={city.descriptionAr}
                  onChange={(value) =>
                    setForm({
                      ...form,
                      cities: form.cities.map((item, itemIndex) =>
                        itemIndex === index ? { ...item, descriptionAr: value } : item
                      ),
                    })
                  }
                  textarea
                />
              </div>

              <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-xs font-medium text-emerald-700">
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>City details, city page content, and branch map use these values.</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
            <MapPinned className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-gray-900">How It Works</h2>
            <p className="text-sm text-gray-500">
              Branch data updates the homepage map, city cards, city detail pages, and contact page branch cards.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
