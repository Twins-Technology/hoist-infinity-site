"use client"

import { useEffect, useState } from "react"
import useSWR from "swr"
import Image from "next/image"
import { AdminUploadButton } from "@/components/admin/upload-button"
import {
  Plus,
  Pencil,
  Trash2,
  X,
  MapPin,
  Images,
  BriefcaseBusiness,
  ArrowUp,
  ArrowDown,
  Star,
} from "lucide-react"
import type { Project } from "@/lib/data/projects"
import type { Service } from "@/lib/data/services"
import { cities } from "@/lib/data/cities"

const fetcher = (url: string) => fetch(url).then((r) => r.json())

function InlineField({
  label,
  value,
  onChange,
  textarea,
  rows = 2,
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
  options,
}: {
  label: string
  value: string
  onChange: (value: string) => void
  options: Array<{ value: string; label: string }>
}) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs font-medium text-gray-500">{label}</label>
      <select
        className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm focus:border-[#b5b835] focus:outline-none focus:ring-2 focus:ring-[#b5b835]/40"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {options.map((option) => (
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

const cityOptions = cities.map((city) => ({
  value: city.slug,
  label: `${city.nameEn} / ${city.nameAr}`,
}))

function emptyProject(defaultServiceSlug = ""): Project {
  return {
    slug: "",
    titleAr: "",
    titleEn: "",
    summaryAr: "",
    summaryEn: "",
    clientAr: "",
    clientEn: "",
    city: "riyadh",
    serviceSlug: defaultServiceSlug,
    durationAr: "",
    durationEn: "",
    challengeAr: "",
    challengeEn: "",
    solutionAr: "",
    solutionEn: "",
    resultsAr: "",
    resultsEn: "",
    image: "",
    gallery: [],
    galleryLayout: "featured-grid",
  }
}

function normalizeSlug(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
}

function getExtraGallery(project: Project): string[] {
  return (project.gallery ?? []).filter((image) => image && image !== project.image)
}

function galleryTextToArray(value: string): string[] {
  return Array.from(
    new Set(
      value
        .split(/\r?\n/)
        .map((item) => item.trim())
        .filter(Boolean)
    )
  )
}

function galleryWithMain(project: Project): string[] {
  return Array.from(
    new Set(
      [project.image, ...(project.gallery ?? [])].filter(
        (image): image is string => typeof image === "string" && image.trim().length > 0
      )
    )
  )
}

function reorderGallery(project: Project, fromIndex: number, toIndex: number): Project {
  const items = [...galleryWithMain(project)]
  if (fromIndex < 0 || toIndex < 0 || fromIndex >= items.length || toIndex >= items.length) {
    return project
  }

  const [moved] = items.splice(fromIndex, 1)
  items.splice(toIndex, 0, moved)

  return {
    ...project,
    image: items[0] ?? project.image,
    gallery: items.slice(1),
  }
}

function removeGalleryImage(project: Project, imageToRemove: string): Project {
  const items = galleryWithMain(project).filter((image) => image !== imageToRemove)
  const nextMain = items[0] ?? ""

  return {
    ...project,
    image: nextMain,
    gallery: items.slice(1),
  }
}

function setMainGalleryImage(project: Project, nextMain: string): Project {
  const items = galleryWithMain(project).filter((image) => image !== nextMain)
  return {
    ...project,
    image: nextMain,
    gallery: items,
  }
}

function GalleryPreview({
  project,
  onChange,
}: {
  project: Project
  onChange: (project: Project) => void
}) {
  const items = galleryWithMain(project)

  if (items.length === 0) return null

  return (
    <div className="space-y-2">
      <p className="text-xs font-medium text-gray-500">Gallery Order & Preview</p>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {items.map((item, index) => (
          <div
            key={`${item}-${index}`}
            className="rounded-xl border border-gray-200 bg-gray-50 p-3"
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
              <Image src={item} alt={`Preview ${index + 1}`} fill className="object-cover" />
              {index === 0 && (
                <span className="absolute start-2 top-2 rounded-full bg-black/70 px-2 py-1 text-[10px] font-medium text-white">
                  Main
                </span>
              )}
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => onChange(reorderGallery(project, index, index - 1))}
                disabled={index === 0}
                className="inline-flex items-center gap-1 rounded-lg border border-gray-200 px-2.5 py-1.5 text-xs font-medium text-gray-600 transition-colors hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ArrowUp className="h-3.5 w-3.5" />
                Up
              </button>
              <button
                type="button"
                onClick={() => onChange(reorderGallery(project, index, index + 1))}
                disabled={index === items.length - 1}
                className="inline-flex items-center gap-1 rounded-lg border border-gray-200 px-2.5 py-1.5 text-xs font-medium text-gray-600 transition-colors hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ArrowDown className="h-3.5 w-3.5" />
                Down
              </button>
              <button
                type="button"
                onClick={() => onChange(setMainGalleryImage(project, item))}
                disabled={index === 0}
                className="inline-flex items-center gap-1 rounded-lg border border-amber-200 px-2.5 py-1.5 text-xs font-medium text-amber-700 transition-colors hover:bg-amber-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Star className="h-3.5 w-3.5" />
                Set as Main
              </button>
              <button
                type="button"
                onClick={() => onChange(removeGalleryImage(project, item))}
                disabled={items.length === 1}
                className="inline-flex items-center gap-1 rounded-lg border border-red-200 px-2.5 py-1.5 text-xs font-medium text-red-600 transition-colors hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function ProjectModal({
  title,
  form,
  serviceOptions,
  onChange,
  onClose,
  onSubmit,
  submitting,
  submitLabel,
}: {
  title: string
  form: Project
  serviceOptions: Array<{ value: string; label: string }>
  onChange: (project: Project) => void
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
            onChange={(value) => onChange({ ...form, slug: normalizeSlug(value) })}
          />
          <SelectField
            label="City"
            value={form.city}
            onChange={(value) => onChange({ ...form, city: value as Project["city"] })}
            options={cityOptions}
          />
          <SelectField
            label="Service"
            value={form.serviceSlug}
            onChange={(value) => onChange({ ...form, serviceSlug: value })}
            options={serviceOptions}
          />
          <InlineField
            label="Main Image Path"
            value={form.image}
            onChange={(value) => onChange({ ...form, image: value })}
          />
          <div className="md:col-span-2 xl:col-span-4">
            <AdminUploadButton
              folder="projects"
              accept="image/*"
              label="Upload Main Image"
              onUploaded={([path]) => onChange({ ...form, image: path })}
            />
          </div>
          <SelectField
            label="Gallery Layout"
            value={form.galleryLayout ?? "featured-grid"}
            onChange={(value) =>
              onChange({
                ...form,
                galleryLayout: value as Project["galleryLayout"],
              })
            }
            options={[
              { value: "featured-grid", label: "Featured Grid" },
              { value: "uniform-grid", label: "Uniform Grid" },
              { value: "stacked", label: "Stacked Layout" },
            ]}
          />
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
            label="Client (EN)"
            value={form.clientEn}
            onChange={(value) => onChange({ ...form, clientEn: value })}
          />
          <InlineField
            label="Client (AR)"
            value={form.clientAr}
            onChange={(value) => onChange({ ...form, clientAr: value })}
          />
          <InlineField
            label="Duration (EN)"
            value={form.durationEn}
            onChange={(value) => onChange({ ...form, durationEn: value })}
          />
          <InlineField
            label="Duration (AR)"
            value={form.durationAr}
            onChange={(value) => onChange({ ...form, durationAr: value })}
          />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <InlineField
            label="Summary (EN)"
            value={form.summaryEn}
            onChange={(value) => onChange({ ...form, summaryEn: value })}
            textarea
            rows={3}
          />
          <InlineField
            label="Summary (AR)"
            value={form.summaryAr}
            onChange={(value) => onChange({ ...form, summaryAr: value })}
            textarea
            rows={3}
          />
          <InlineField
            label="Challenge (EN)"
            value={form.challengeEn}
            onChange={(value) => onChange({ ...form, challengeEn: value })}
            textarea
            rows={4}
          />
          <InlineField
            label="Challenge (AR)"
            value={form.challengeAr}
            onChange={(value) => onChange({ ...form, challengeAr: value })}
            textarea
            rows={4}
          />
          <InlineField
            label="Solution (EN)"
            value={form.solutionEn}
            onChange={(value) => onChange({ ...form, solutionEn: value })}
            textarea
            rows={4}
          />
          <InlineField
            label="Solution (AR)"
            value={form.solutionAr}
            onChange={(value) => onChange({ ...form, solutionAr: value })}
            textarea
            rows={4}
          />
          <InlineField
            label="Results (EN)"
            value={form.resultsEn}
            onChange={(value) => onChange({ ...form, resultsEn: value })}
            textarea
            rows={4}
          />
          <InlineField
            label="Results (AR)"
            value={form.resultsAr}
            onChange={(value) => onChange({ ...form, resultsAr: value })}
            textarea
            rows={4}
          />
        </div>

        <InlineField
          label="Gallery Image Paths"
          value={getExtraGallery(form).join("\n")}
          onChange={(value) => onChange({ ...form, gallery: galleryTextToArray(value) })}
          textarea
          rows={5}
        />
        <AdminUploadButton
          folder="projects"
          accept="image/*"
          label="Upload Gallery Images"
          multiple
          onUploaded={(paths) =>
            onChange({
              ...form,
              gallery: Array.from(new Set([...getExtraGallery(form), ...paths])),
            })
          }
        />

        <p className="-mt-2 text-xs text-gray-400">
          Upload multiple images, then reorder them below. The first image is used as the main project cover.
        </p>

        <GalleryPreview project={form} onChange={onChange} />

        <div className="flex justify-end gap-3 pt-2">
          <button
            onClick={onClose}
            className="rounded-lg border border-gray-200 px-4 py-2 text-sm transition-colors hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            onClick={onSubmit}
            disabled={submitting || !form.slug || !form.titleEn || !form.image}
            className="rounded-lg bg-[#b5b835] px-4 py-2 text-sm text-white transition-colors hover:bg-[#9fa120] disabled:opacity-60"
          >
            {submitting ? "Saving..." : submitLabel}
          </button>
        </div>
      </div>
    </Modal>
  )
}

function ProjectRow({
  project,
  serviceOptions,
  onRefresh,
}: {
  project: Project
  serviceOptions: Array<{ value: string; label: string }>
  onRefresh: () => void
}) {
  const [editOpen, setEditOpen] = useState(false)
  const [form, setForm] = useState<Project>(project)
  const [saving, setSaving] = useState(false)

  const cityLabel = cityOptions.find((option) => option.value === project.city)?.label ?? project.city
  const serviceLabel =
    serviceOptions.find((option) => option.value === project.serviceSlug)?.label ?? project.serviceSlug
  const galleryCount = 1 + getExtraGallery(project).length

  async function save() {
    setSaving(true)
    await fetch(`/api/admin/projects/${encodeURIComponent(project.slug)}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    })
    setSaving(false)
    setEditOpen(false)
    onRefresh()
  }

  async function del() {
    if (!confirm(`Delete project "${project.titleEn}"?`)) return
    await fetch(`/api/admin/projects/${encodeURIComponent(project.slug)}`, {
      method: "DELETE",
    })
    onRefresh()
  }

  return (
    <>
      <div className="group flex items-center gap-4 rounded-2xl border border-gray-100 bg-white p-4 transition-colors hover:border-gray-200">
        <div className="relative h-16 w-20 flex-shrink-0 overflow-hidden rounded-xl border border-gray-100 bg-gray-50">
          {project.image ? (
            <Image src={project.image} alt={project.titleEn} fill className="object-cover" />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-xs text-gray-300">No img</div>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <p className="truncate text-sm font-semibold text-gray-900">{project.titleEn}</p>
            <span className="rounded-full bg-[#b5b83515] px-2 py-0.5 text-[11px] font-medium text-[#8a8c1a]">
              {project.slug}
            </span>
          </div>
          <p className="truncate text-xs text-gray-400">{project.titleAr}</p>
          <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-gray-500">
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 text-[#b5b835]" />
              {cityLabel}
            </span>
            <span className="inline-flex items-center gap-1">
              <BriefcaseBusiness className="h-3.5 w-3.5 text-slate-500" />
              {serviceLabel}
            </span>
            <span className="inline-flex items-center gap-1">
              <Images className="h-3.5 w-3.5 text-[#0f5f4f]" />
              {galleryCount} images
            </span>
          </div>
        </div>

        <div className="flex gap-1.5 opacity-0 transition-opacity group-hover:opacity-100">
          <button
            onClick={() => {
              setForm(project)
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

      {editOpen && (
        <ProjectModal
          title={`Edit: ${project.titleEn}`}
          form={form}
          serviceOptions={serviceOptions}
          onChange={setForm}
          onClose={() => setEditOpen(false)}
          onSubmit={save}
          submitting={saving}
          submitLabel="Save Changes"
        />
      )}
    </>
  )
}

export default function ProjectsAdminPage() {
  const { data: projects, mutate } = useSWR<Project[]>("/api/admin/projects", fetcher)
  const { data: services } = useSWR<Service[]>("/api/admin/services", fetcher)
  const serviceOptions = (services ?? []).map((service) => ({
    value: service.slug,
    label: `${service.titleEn} / ${service.titleAr}`,
  }))
  const defaultServiceSlug = serviceOptions[0]?.value ?? ""
  const [addOpen, setAddOpen] = useState(false)
  const [newProject, setNewProject] = useState<Project>(emptyProject())
  const [adding, setAdding] = useState(false)

  useEffect(() => {
    if (!defaultServiceSlug) return
    if (newProject.serviceSlug) return
    setNewProject((current) => ({ ...current, serviceSlug: defaultServiceSlug }))
  }, [defaultServiceSlug, newProject.serviceSlug])

  async function addProject() {
    setAdding(true)
    await fetch("/api/admin/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newProject),
    })
    setAdding(false)
    setAddOpen(false)
    setNewProject(emptyProject(defaultServiceSlug))
    mutate()
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Projects</h1>
          <p className="mt-0.5 text-sm text-gray-500">
            Manage project details, main image, and the gallery shown inside each project page.
          </p>
        </div>
        <button
          onClick={() => setAddOpen(true)}
          className="inline-flex items-center gap-2 rounded-lg bg-[#b5b835] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#9fa120]"
        >
          <Plus className="h-4 w-4" /> Add Project
        </button>
      </div>

      {!projects ? (
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <div key={index} className="h-24 animate-pulse rounded-2xl border border-gray-100 bg-white" />
          ))}
        </div>
      ) : projects.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gray-200 bg-white px-6 py-16 text-center">
          <p className="text-sm text-gray-400">No projects added yet.</p>
          <button onClick={() => setAddOpen(true)} className="mt-3 text-sm font-medium text-[#b5b835] hover:underline">
            Add the first project
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {projects.map((project) => (
            <ProjectRow key={project.slug} project={project} serviceOptions={serviceOptions} onRefresh={mutate} />
          ))}
        </div>
      )}

      <div className="rounded-xl border border-[#b5b83530] bg-[#b5b83508] px-5 py-4 text-sm text-[#7a7b10]">
        <strong>Note:</strong> Projects are saved to{" "}
        <code className="rounded bg-[#b5b83515] px-1 py-0.5 text-xs">public/data/projects.json</code>.
        The detail page gallery is built from the main image plus the gallery images you enter here.
      </div>

      {addOpen && (
        <ProjectModal
          title="Add Project"
          form={newProject}
          serviceOptions={serviceOptions}
          onChange={setNewProject}
          onClose={() => setAddOpen(false)}
          onSubmit={addProject}
          submitting={adding}
          submitLabel="Add Project"
        />
      )}
    </div>
  )
}
