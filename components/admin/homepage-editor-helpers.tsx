"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import useSWR from "swr"
import { ArrowLeft, Save } from "lucide-react"
import type { HomepageSettings, LocalizedText } from "@/lib/data/homepage-settings-schema"

const fetcher = (url: string) => fetch(url).then((response) => response.json())

export function TextField({
  label,
  value,
  onChange,
  type = "text",
  textarea = false,
}: {
  label: string
  value: string | number
  onChange: (value: string) => void
  type?: string
  textarea?: boolean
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

export function LocalizedFields({
  label,
  value,
  onChange,
  textarea = false,
}: {
  label: string
  value: LocalizedText
  onChange: (value: LocalizedText) => void
  textarea?: boolean
}) {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <TextField label={`${label} (AR)`} value={value.ar} onChange={(next) => onChange({ ...value, ar: next })} textarea={textarea} />
      <TextField label={`${label} (EN)`} value={value.en} onChange={(next) => onChange({ ...value, en: next })} textarea={textarea} />
    </div>
  )
}

export function Block({
  title,
  description,
  children,
}: {
  title: string
  description?: string
  children: React.ReactNode
}) {
  return (
    <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
      {description && <p className="mt-1 text-sm text-gray-500">{description}</p>}
      <div className="mt-5 space-y-5">{children}</div>
    </section>
  )
}

export function useHomepageEditor() {
  const { data, mutate } = useSWR<HomepageSettings>("/api/admin/homepage-settings", fetcher)
  const [form, setForm] = useState<HomepageSettings | null>(null)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (data) setForm(data)
  }, [data])

  async function save() {
    if (!form) return
    setSaving(true)
    setMessage(null)
    setError(null)

    const response = await fetch("/api/admin/homepage-settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    })

    const result = await response.json()
    setSaving(false)

    if (!response.ok) {
      setError(result.error || "Failed to save homepage settings")
      return
    }

    setForm(result)
    mutate(result, false)
    setMessage("Homepage settings saved successfully.")
  }

  return { form, setForm, save, saving, message, error }
}

export function EditorHeader({ title, description, saving, onSave }: { title: string; description: string; saving: boolean; onSave: () => void }) {
  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      <div>
        <Link href="/admin/homepage" className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-gray-700">
          <ArrowLeft className="h-4 w-4" />
          Back to Homepage Settings
        </Link>
        <h1 className="mt-3 text-2xl font-bold text-gray-900">{title}</h1>
        <p className="mt-1 text-sm text-gray-500">{description}</p>
      </div>
      <button
        onClick={onSave}
        disabled={saving}
        className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#b5b835] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#9fa120] disabled:opacity-60"
      >
        <Save className="h-4 w-4" />
        {saving ? "Saving..." : "Save Changes"}
      </button>
    </div>
  )
}
