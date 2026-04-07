"use client"

import { useState } from "react"
import useSWR from "swr"
import Image from "next/image"
import { Plus, Pencil, Trash2, X, Upload, ShieldCheck } from "lucide-react"
import { AdminUploadButton } from "@/components/admin/upload-button"
import type { Service } from "@/lib/data/services"

const fetcher = (url: string) => fetch(url).then((response) => response.json())

const iconOptions = [
  { value: "building", label: "Building" },
  { value: "stairs", label: "Stairs" },
  { value: "wrench", label: "Wrench" },
  { value: "zap", label: "Zap" },
  { value: "refresh", label: "Refresh" },
  { value: "check", label: "Check" },
]

function emptyService(): Service {
  return {
    slug: "",
    icon: "building",
    image: "",
    titleAr: "",
    titleEn: "",
    descriptionAr: "",
    descriptionEn: "",
    overviewAr: "",
    overviewEn: "",
    capabilitiesAr: [],
    capabilitiesEn: [],
    safetyAr: "",
    safetyEn: "",
  }
}

function slugify(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
}

function listToText(value: string[]) {
  return value.join("\n")
}

function textToList(value: string) {
  return value
    .split(/\r?\n/)
    .map((item) => item.trim())
    .filter(Boolean)
}

function InlineField({
  label,
  value,
  onChange,
  textarea,
  rows = 3,
}: {
  label: string
  value: string
  onChange: (value: string) => void
  textarea?: boolean
  rows?: number
}) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs font-medium text-gray-500">{label}</label>
      {textarea ? (
        <textarea
          rows={rows}
          className="resize-none rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-[#b5b835] focus:outline-none focus:ring-2 focus:ring-[#b5b835]/40"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      ) : (
        <input
          className="rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-[#b5b835] focus:outline-none focus:ring-2 focus:ring-[#b5b835]/40"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
    </div>
  )
}

function SelectField({
  label,
  value,
  onChange,
}: {
  label: string
  value: string
  onChange: (value: string) => void
}) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs font-medium text-gray-500">{label}</label>
      <select
        className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm focus:border-[#b5b835] focus:outline-none focus:ring-2 focus:ring-[#b5b835]/40"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {iconOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  )
}

function Modal({
  title,
  onClose,
  children,
}: {
  title: string
  onClose: () => void
  children: React.ReactNode
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/30 px-4 py-8">
      <div className="w-full max-w-5xl rounded-2xl bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
          <h3 className="text-base font-semibold text-gray-900">{title}</h3>
          <button onClick={onClose} className="rounded-lg p-1 transition-colors hover:bg-gray-100">
            <X className="h-4 w-4 text-gray-500" />
          </button>
        </div>
        <div className="px-6 py-5">{children}</div>
      </div>
    </div>
  )
}

function ServiceModal({
  title,
  form,
  onChange,
  onClose,
  onSubmit,
  submitting,
  submitLabel,
}: {
  title: string
  form: Service
  onChange: (service: Service) => void
  onClose: () => void
  onSubmit: () => void
  submitting: boolean
  submitLabel: string
}) {
  return (
    <Modal title={title} onClose={onClose}>
      <div className="space-y-5">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <InlineField
            label="Slug"
            value={form.slug}
            onChange={(value) => onChange({ ...form, slug: slugify(value) })}
          />
          <SelectField label="Icon" value={form.icon} onChange={(value) => onChange({ ...form, icon: value })} />
          <InlineField
            label="Image Path"
            value={form.image}
            onChange={(value) => onChange({ ...form, image: value })}
          />
          <div className="xl:self-end">
            <AdminUploadButton
              folder="services"
              accept="image/*"
              label="Upload Service Image"
              onUploaded={([path]) => onChange({ ...form, image: path })}
            />
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <InlineField
            label="Title (EN)"
            value={form.titleEn}
            onChange={(value) => onChange({ ...form, titleEn: value })}
          />
          <InlineField
            label="Title (AR)"
            value={form.titleAr}
            onChange={(value) => onChange({ ...form, titleAr: value })}
          />
          <InlineField
            label="Description (EN)"
            value={form.descriptionEn}
            onChange={(value) => onChange({ ...form, descriptionEn: value })}
            textarea
          />
          <InlineField
            label="Description (AR)"
            value={form.descriptionAr}
            onChange={(value) => onChange({ ...form, descriptionAr: value })}
            textarea
          />
          <InlineField
            label="Overview (EN)"
            value={form.overviewEn}
            onChange={(value) => onChange({ ...form, overviewEn: value })}
            textarea
            rows={5}
          />
          <InlineField
            label="Overview (AR)"
            value={form.overviewAr}
            onChange={(value) => onChange({ ...form, overviewAr: value })}
            textarea
            rows={5}
          />
          <InlineField
            label="Capabilities (EN)"
            value={listToText(form.capabilitiesEn)}
            onChange={(value) => onChange({ ...form, capabilitiesEn: textToList(value) })}
            textarea
            rows={6}
          />
          <InlineField
            label="Capabilities (AR)"
            value={listToText(form.capabilitiesAr)}
            onChange={(value) => onChange({ ...form, capabilitiesAr: textToList(value) })}
            textarea
            rows={6}
          />
          <InlineField
            label="Safety (EN)"
            value={form.safetyEn}
            onChange={(value) => onChange({ ...form, safetyEn: value })}
            textarea
            rows={4}
          />
          <InlineField
            label="Safety (AR)"
            value={form.safetyAr}
            onChange={(value) => onChange({ ...form, safetyAr: value })}
            textarea
            rows={4}
          />
        </div>

        {form.image ? (
          <div className="space-y-2">
            <p className="text-xs font-medium text-gray-500">Image Preview</p>
            <div className="relative h-52 overflow-hidden rounded-2xl border border-gray-200 bg-gray-50">
              <Image src={form.image} alt={form.titleEn || "Service preview"} fill className="object-cover" />
            </div>
          </div>
        ) : null}

        <p className="-mt-1 text-xs text-gray-400">
          Add one capability per line. New services will appear automatically on the homepage, services page, quote form,
          projects, city pages, footer, and sitemap.
        </p>

        <div className="flex justify-end gap-3 pt-2">
          <button
            onClick={onClose}
            className="rounded-lg border border-gray-200 px-4 py-2 text-sm transition-colors hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            onClick={onSubmit}
            disabled={submitting || !form.slug || !form.titleEn}
            className="rounded-lg bg-[#b5b835] px-4 py-2 text-sm text-white transition-colors hover:bg-[#9fa120] disabled:opacity-60"
          >
            {submitting ? "Saving..." : submitLabel}
          </button>
        </div>
      </div>
    </Modal>
  )
}

function ServiceRow({
  service,
  onRefresh,
}: {
  service: Service
  onRefresh: () => void
}) {
  const [editOpen, setEditOpen] = useState(false)
  const [form, setForm] = useState<Service>(service)
  const [saving, setSaving] = useState(false)

  async function save() {
    setSaving(true)
    await fetch(`/api/admin/services/${encodeURIComponent(service.slug)}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    })
    setSaving(false)
    setEditOpen(false)
    onRefresh()
  }

  async function del() {
    if (!confirm(`Delete service "${service.titleEn}"?`)) return
    await fetch(`/api/admin/services/${encodeURIComponent(service.slug)}`, {
      method: "DELETE",
    })
    onRefresh()
  }

  return (
    <>
      <div className="group flex items-center gap-4 rounded-2xl border border-gray-100 bg-white p-4 transition-colors hover:border-gray-200">
        <div className="relative h-16 w-20 flex-shrink-0 overflow-hidden rounded-xl border border-gray-100 bg-gray-50">
          {service.image ? (
            <Image src={service.image} alt={service.titleEn} fill className="object-cover" />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-xs text-gray-300">
              <Upload className="h-4 w-4" />
            </div>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <p className="truncate text-sm font-semibold text-gray-900">{service.titleEn}</p>
            <span className="rounded-full bg-[#b5b83515] px-2 py-0.5 text-[11px] font-medium text-[#8a8c1a]">
              {service.slug}
            </span>
          </div>
          <p className="truncate text-xs text-gray-400">{service.titleAr}</p>
          <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-gray-500">
            <span>Icon: {service.icon}</span>
            <span>{service.capabilitiesEn.length} capabilities</span>
            <span className="inline-flex items-center gap-1">
              <ShieldCheck className="h-3.5 w-3.5 text-[#0f5f4f]" />
              {service.image ? "Image added" : "No image"}
            </span>
          </div>
        </div>

        <div className="flex gap-1.5 opacity-0 transition-opacity group-hover:opacity-100">
          <button
            onClick={() => {
              setForm(service)
              setEditOpen(true)
            }}
            className="rounded-lg p-2 transition-colors hover:bg-gray-100"
          >
            <Pencil className="h-3.5 w-3.5 text-gray-500" />
          </button>
          <button onClick={del} className="rounded-lg p-2 transition-colors hover:bg-red-50">
            <Trash2 className="h-3.5 w-3.5 text-red-400" />
          </button>
        </div>
      </div>

      {editOpen ? (
        <ServiceModal
          title={`Edit: ${service.titleEn}`}
          form={form}
          onChange={setForm}
          onClose={() => setEditOpen(false)}
          onSubmit={save}
          submitting={saving}
          submitLabel="Save Changes"
        />
      ) : null}
    </>
  )
}

export default function ServicesAdminPage() {
  const { data: services, mutate } = useSWR<Service[]>("/api/admin/services", fetcher)
  const [addOpen, setAddOpen] = useState(false)
  const [newService, setNewService] = useState<Service>(emptyService())
  const [adding, setAdding] = useState(false)

  async function addService() {
    setAdding(true)
    await fetch("/api/admin/services", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newService),
    })
    setAdding(false)
    setAddOpen(false)
    setNewService(emptyService())
    mutate()
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Services</h1>
          <p className="mt-0.5 text-sm text-gray-500">
            Add, edit, or remove service pages and service cards used across the website.
          </p>
        </div>
        <button
          onClick={() => setAddOpen(true)}
          className="inline-flex items-center gap-2 rounded-lg bg-[#b5b835] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#9fa120]"
        >
          <Plus className="h-4 w-4" /> Add Service
        </button>
      </div>

      {!services ? (
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <div key={index} className="h-24 animate-pulse rounded-2xl border border-gray-100 bg-white" />
          ))}
        </div>
      ) : services.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gray-200 bg-white px-6 py-16 text-center">
          <p className="text-sm text-gray-400">No services added yet.</p>
          <button onClick={() => setAddOpen(true)} className="mt-3 text-sm font-medium text-[#b5b835] hover:underline">
            Add the first service
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {services.map((service) => (
            <ServiceRow key={service.slug} service={service} onRefresh={mutate} />
          ))}
        </div>
      )}

      <div className="rounded-xl border border-[#b5b83530] bg-[#b5b83508] px-5 py-4 text-sm text-[#7a7b10]">
        <strong>Note:</strong> Services are saved to{" "}
        <code className="rounded bg-[#b5b83515] px-1 py-0.5 text-xs">public/data/services.json</code> and reused
        across the homepage, all service pages, quote form, footer, city pages, and project labels.
      </div>

      {addOpen ? (
        <ServiceModal
          title="Add Service"
          form={newService}
          onChange={setNewService}
          onClose={() => setAddOpen(false)}
          onSubmit={addService}
          submitting={adding}
          submitLabel="Add Service"
        />
      ) : null}
    </div>
  )
}
