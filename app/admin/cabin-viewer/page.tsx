/* eslint-disable @next/next/no-img-element */
"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import useSWR from "swr"
import {
  ArrowDown,
  ArrowUp,
  Box,
  ExternalLink,
  ImageIcon,
  Plus,
  Save,
  SlidersHorizontal,
  Trash2,
  Upload,
} from "lucide-react"
import { AdminUploadButton } from "@/components/admin/upload-button"
import type {
  CabinViewerModel,
  CabinViewerSettings,
  LocalizedText,
} from "@/lib/data/cabin-viewer-schema"

const fetcher = (url: string) => fetch(url).then((response) => response.json())

function Field({
  label,
  value,
  onChange,
  textarea = false,
  type = "text",
  placeholder,
}: {
  label: string
  value: string | number
  onChange: (value: string) => void
  textarea?: boolean
  type?: string
  placeholder?: string
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-xs font-medium text-gray-500">{label}</span>
      {textarea ? (
        <textarea
          rows={4}
          value={value}
          placeholder={placeholder}
          onChange={(event) => onChange(event.target.value)}
          className="rounded-xl border border-gray-200 px-3 py-2.5 text-sm focus:border-[#b5b835] focus:outline-none focus:ring-2 focus:ring-[#b5b835]/30"
        />
      ) : (
        <input
          type={type}
          value={value}
          placeholder={placeholder}
          onChange={(event) => onChange(event.target.value)}
          className="rounded-xl border border-gray-200 px-3 py-2.5 text-sm focus:border-[#b5b835] focus:outline-none focus:ring-2 focus:ring-[#b5b835]/30"
        />
      )}
    </label>
  )
}

function LocalizedFields({
  label,
  value,
  onChange,
  textarea = false,
  placeholders,
}: {
  label: string
  value: LocalizedText
  onChange: (value: LocalizedText) => void
  textarea?: boolean
  placeholders?: Partial<LocalizedText>
}) {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Field
        label={`${label} (EN)`}
        value={value.en}
        textarea={textarea}
        placeholder={placeholders?.en}
        onChange={(nextValue) => onChange({ ...value, en: nextValue })}
      />
      <Field
        label={`${label} (AR)`}
        value={value.ar}
        textarea={textarea}
        placeholder={placeholders?.ar}
        onChange={(nextValue) => onChange({ ...value, ar: nextValue })}
      />
    </div>
  )
}

function createEmptyModel(index: number): CabinViewerModel {
  return {
    id: `cabin-${index}`,
    title: {
      ar: `كابينة ${index}`,
      en: `Cabin ${index}`,
    },
    description: {
      ar: "",
      en: "",
    },
    src: "",
    poster: "",
    accent: "#B5B835",
  }
}

function pickModelSource(paths: string[]) {
  return (
    paths.find((path) => path.endsWith(".glb")) ??
    paths.find((path) => path.endsWith(".gltf")) ??
    paths[0] ??
    ""
  )
}

export default function AdminCabinViewerPage() {
  const { data, mutate } = useSWR<CabinViewerSettings>("/api/admin/cabin-viewer", fetcher)
  const [form, setForm] = useState<CabinViewerSettings | null>(null)
  const [saving, setSaving] = useState(false)
  const [status, setStatus] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (data) {
      setForm(data)
    }
  }, [data])

  async function saveSettings() {
    if (!form) return

    setSaving(true)
    setStatus(null)
    setError(null)

    const response = await fetch("/api/admin/cabin-viewer", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    })

    const result = await response.json()
    setSaving(false)

    if (!response.ok) {
      setError(result.error || "Failed to save cabin viewer settings")
      return
    }

    setForm(result)
    mutate(result, false)
    setStatus("3D cabin viewer settings saved successfully.")
  }

  if (!form) {
    return <div className="h-40 rounded-2xl border border-gray-100 bg-white animate-pulse" />
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">3D Cabin Viewer</h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage full-screen cabin models, splash copy, runtime defaults, and upload paths for the public 3D viewer.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/ar/3d-cabin"
            target="_blank"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-700 transition-colors hover:border-[#b5b835]/40 hover:text-[#8a8c1a]"
          >
            <ExternalLink className="h-4 w-4" />
            Open Arabic Viewer
          </Link>
          <Link
            href="/en/3d-cabin"
            target="_blank"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-700 transition-colors hover:border-[#b5b835]/40 hover:text-[#8a8c1a]"
          >
            <ExternalLink className="h-4 w-4" />
            Open English Viewer
          </Link>
          <button
            onClick={saveSettings}
            disabled={saving}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#b5b835] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#9fa120] disabled:opacity-60"
          >
            <Save className="h-4 w-4" />
            {saving ? "Saving..." : "Save Viewer"}
          </button>
        </div>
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
            <Box className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Viewer Copy</h2>
            <p className="text-sm text-gray-500">
              Public-facing text shown inside the immersive viewer and loading splash.
            </p>
          </div>
        </div>

        <div className="mt-6 space-y-5">
          <LocalizedFields
            label="Eyebrow"
            value={form.eyebrow}
            onChange={(value) => setForm({ ...form, eyebrow: value })}
          />
          <LocalizedFields
            label="Hero Title"
            value={form.title}
            onChange={(value) => setForm({ ...form, title: value })}
          />
          <LocalizedFields
            label="Hero Subtitle"
            value={form.subtitle}
            textarea
            onChange={(value) => setForm({ ...form, subtitle: value })}
          />
          <LocalizedFields
            label="Splash Title"
            value={form.splashTitle}
            onChange={(value) => setForm({ ...form, splashTitle: value })}
          />
          <LocalizedFields
            label="Splash Subtitle"
            value={form.splashSubtitle}
            textarea
            onChange={(value) => setForm({ ...form, splashSubtitle: value })}
          />
          <LocalizedFields
            label="Empty State Title"
            value={form.emptyTitle}
            onChange={(value) => setForm({ ...form, emptyTitle: value })}
          />
          <LocalizedFields
            label="Empty State Subtitle"
            value={form.emptySubtitle}
            textarea
            onChange={(value) => setForm({ ...form, emptySubtitle: value })}
          />
        </div>
      </section>

      <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-100 text-slate-700">
            <SlidersHorizontal className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Runtime Defaults</h2>
            <p className="text-sm text-gray-500">
              Set the initial camera behavior and rendering defaults used when the viewer opens.
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <label className="flex items-center justify-between rounded-2xl border border-gray-200 px-4 py-3 text-sm font-medium text-gray-700">
            <span>Auto rotate models on launch</span>
            <input
              type="checkbox"
              checked={form.autoRotate}
              onChange={(event) => setForm({ ...form, autoRotate: event.target.checked })}
              className="h-4 w-4 rounded border-gray-300 text-[#b5b835] focus:ring-[#b5b835]"
            />
          </label>
          <label className="flex items-center justify-between rounded-2xl border border-gray-200 px-4 py-3 text-sm font-medium text-gray-700">
            <span>Enable camera controls</span>
            <input
              type="checkbox"
              checked={form.cameraControls}
              onChange={(event) => setForm({ ...form, cameraControls: event.target.checked })}
              className="h-4 w-4 rounded border-gray-300 text-[#b5b835] focus:ring-[#b5b835]"
            />
          </label>
          <Field
            label="Exposure"
            type="number"
            value={form.exposure}
            onChange={(value) => setForm({ ...form, exposure: Number(value || 0) })}
          />
          <Field
            label="Shadow Intensity"
            type="number"
            value={form.shadowIntensity}
            onChange={(value) => setForm({ ...form, shadowIntensity: Number(value || 0) })}
          />
          <label className="flex flex-col gap-1.5 lg:col-span-2">
            <span className="text-xs font-medium text-gray-500">Default Model</span>
            <select
              value={form.defaultModelId}
              onChange={(event) => setForm({ ...form, defaultModelId: event.target.value })}
              className="rounded-xl border border-gray-200 px-3 py-2.5 text-sm focus:border-[#b5b835] focus:outline-none focus:ring-2 focus:ring-[#b5b835]/30"
            >
              <option value="">First uploaded model</option>
              {form.models.map((model) => (
                <option key={model.id} value={model.id}>
                  {model.title.en || model.id}
                </option>
              ))}
            </select>
          </label>
        </div>
      </section>

      <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
              <Upload className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Model Library</h2>
              <p className="text-sm text-gray-500">
                Add cabin files, poster images, colors, and localized descriptions shown in the viewer rail.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setForm({ ...form, models: [...form.models, createEmptyModel(form.models.length + 1)] })}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#b5b835]/30 bg-[#b5b83510] px-4 py-2.5 text-sm font-semibold text-[#8a8c1a] transition-colors hover:bg-[#b5b83518]"
          >
            <Plus className="h-4 w-4" />
            Add Cabin Model
          </button>
        </div>

        <div className="mt-4 rounded-2xl border border-dashed border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-500">
          Upload `GLB` or `GLTF` files here. If you use a `.gltf` package, upload the `.gltf` file together with its `.bin`
          and texture files in the same batch so the relative paths stay valid.
        </div>

        <div className="mt-6 space-y-6">
          {form.models.length === 0 ? (
            <div className="rounded-[1.5rem] border border-dashed border-gray-200 bg-gray-50 px-5 py-8 text-center text-sm text-gray-500">
              No cabin models configured yet. Add one to activate the public viewer.
            </div>
          ) : null}

          {form.models.map((model, index) => (
            <div key={`${model.id}-${index}`} className="rounded-[1.5rem] border border-gray-200 p-5">
              <div className="flex flex-col gap-3 border-b border-gray-100 pb-4 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <p className="text-lg font-semibold text-gray-900">{model.title.en || `Cabin ${index + 1}`}</p>
                  <p className="text-sm text-gray-500">{model.id}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (index === 0) return
                      const nextModels = [...form.models]
                      ;[nextModels[index - 1], nextModels[index]] = [nextModels[index], nextModels[index - 1]]
                      setForm({ ...form, models: nextModels })
                    }}
                    className="inline-flex items-center gap-2 rounded-xl border border-gray-200 px-3 py-2 text-sm font-semibold text-gray-600 transition-colors hover:border-gray-300 hover:text-gray-900"
                  >
                    <ArrowUp className="h-4 w-4" />
                    Move Up
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (index === form.models.length - 1) return
                      const nextModels = [...form.models]
                      ;[nextModels[index], nextModels[index + 1]] = [nextModels[index + 1], nextModels[index]]
                      setForm({ ...form, models: nextModels })
                    }}
                    className="inline-flex items-center gap-2 rounded-xl border border-gray-200 px-3 py-2 text-sm font-semibold text-gray-600 transition-colors hover:border-gray-300 hover:text-gray-900"
                  >
                    <ArrowDown className="h-4 w-4" />
                    Move Down
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const nextModels = form.models.filter((_, itemIndex) => itemIndex !== index)
                      const nextDefault =
                        form.defaultModelId === model.id ? (nextModels[0]?.id ?? "") : form.defaultModelId
                      setForm({ ...form, models: nextModels, defaultModelId: nextDefault })
                    }}
                    className="inline-flex items-center gap-2 rounded-xl border border-red-200 px-3 py-2 text-sm font-semibold text-red-600 transition-colors hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" />
                    Remove
                  </button>
                </div>
              </div>

              <div className="mt-5 grid gap-4 lg:grid-cols-2">
                <Field
                  label="Model ID"
                  value={model.id}
                  placeholder="cabin-royal-brass"
                  onChange={(value) => {
                    const nextModels = [...form.models]
                    nextModels[index] = { ...model, id: value }
                    const nextDefault = form.defaultModelId === model.id ? value : form.defaultModelId
                    setForm({ ...form, models: nextModels, defaultModelId: nextDefault })
                  }}
                />
                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-medium text-gray-500">Accent Color</span>
                  <div className="flex items-center gap-3 rounded-xl border border-gray-200 px-3 py-2.5">
                    <input
                      type="color"
                      value={model.accent}
                      onChange={(event) => {
                        const nextModels = [...form.models]
                        nextModels[index] = { ...model, accent: event.target.value }
                        setForm({ ...form, models: nextModels })
                      }}
                      className="h-8 w-10 rounded border border-gray-200 bg-transparent"
                    />
                    <input
                      type="text"
                      value={model.accent}
                      onChange={(event) => {
                        const nextModels = [...form.models]
                        nextModels[index] = { ...model, accent: event.target.value }
                        setForm({ ...form, models: nextModels })
                      }}
                      className="min-w-0 flex-1 border-0 bg-transparent p-0 text-sm text-gray-700 focus:outline-none"
                    />
                  </div>
                </label>
              </div>

              <div className="mt-4 space-y-4">
                <LocalizedFields
                  label="Model Title"
                  value={model.title}
                  onChange={(value) => {
                    const nextModels = [...form.models]
                    nextModels[index] = { ...model, title: value }
                    setForm({ ...form, models: nextModels })
                  }}
                />
                <LocalizedFields
                  label="Model Description"
                  value={model.description}
                  textarea
                  onChange={(value) => {
                    const nextModels = [...form.models]
                    nextModels[index] = { ...model, description: value }
                    setForm({ ...form, models: nextModels })
                  }}
                />
              </div>

              <div className="mt-4 grid gap-4 xl:grid-cols-[1.05fr_0.95fr]">
                <div className="space-y-4">
                  <Field
                    label="Model Source Path"
                    value={model.src}
                    placeholder="/uploads/cabin-viewer/your-cabin.glb"
                    onChange={(value) => {
                      const nextModels = [...form.models]
                      nextModels[index] = { ...model, src: value }
                      setForm({ ...form, models: nextModels })
                    }}
                  />
                  <div className="flex flex-wrap gap-3">
                    <AdminUploadButton
                      folder="cabin-viewer"
                      multiple
                      accept=".glb,.gltf,.bin,.png,.jpg,.jpeg,.webp"
                      label="Upload 3D Files"
                      onUploaded={(paths) => {
                        const nextModels = [...form.models]
                        nextModels[index] = { ...model, src: pickModelSource(paths) }
                        setForm({ ...form, models: nextModels })
                      }}
                    />
                    {model.src ? (
                      <Link
                        href={model.src}
                        target="_blank"
                        className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-600 transition-colors hover:border-gray-300 hover:text-gray-900"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Open Model File
                      </Link>
                    ) : null}
                  </div>
                </div>

                <div className="space-y-4">
                  <Field
                    label="Poster Image"
                    value={model.poster}
                    placeholder="/uploads/cabin-viewer/cabin-poster.jpg"
                    onChange={(value) => {
                      const nextModels = [...form.models]
                      nextModels[index] = { ...model, poster: value }
                      setForm({ ...form, models: nextModels })
                    }}
                  />
                  <div className="flex flex-wrap gap-3">
                    <AdminUploadButton
                      folder="cabin-viewer"
                      accept="image/*"
                      label="Upload Poster"
                      onUploaded={(paths) => {
                        const nextModels = [...form.models]
                        nextModels[index] = { ...model, poster: paths[0] ?? "" }
                        setForm({ ...form, models: nextModels })
                      }}
                    />
                    {model.poster ? (
                      <Link
                        href={model.poster}
                        target="_blank"
                        className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-600 transition-colors hover:border-gray-300 hover:text-gray-900"
                      >
                        <ImageIcon className="h-3.5 w-3.5" />
                        Open Poster
                      </Link>
                    ) : null}
                  </div>
                  <div className="flex min-h-[190px] items-center justify-center overflow-hidden rounded-[1.5rem] border border-dashed border-gray-200 bg-gray-50">
                    {model.poster ? (
                      <img
                        src={model.poster}
                        alt={model.title.en || model.id}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex flex-col items-center gap-2 px-5 py-10 text-center text-sm text-gray-400">
                        <ImageIcon className="h-6 w-6" />
                        <span>Poster preview appears here after upload.</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-3 rounded-2xl bg-gray-50 px-4 py-3 text-xs text-gray-500">
                <span>Files are stored under `public/uploads/cabin-viewer`.</span>
                <span>Use a direct path such as `/uploads/cabin-viewer/your-file.glb`.</span>
                <button
                  type="button"
                  onClick={() => setForm({ ...form, defaultModelId: model.id })}
                  className={`rounded-full px-3 py-1 font-semibold transition-colors ${
                    form.defaultModelId === model.id
                      ? "bg-[#b5b835] text-white"
                      : "bg-white text-[#8a8c1a] ring-1 ring-[#b5b835]/20 hover:bg-[#b5b83510]"
                  }`}
                >
                  {form.defaultModelId === model.id ? "Default Model" : "Set as Default"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
