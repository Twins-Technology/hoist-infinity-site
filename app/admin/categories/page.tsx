"use client"

import { useState } from "react"
import useSWR from "swr"
import { Plus, Pencil, Trash2, ChevronDown, ChevronRight, Layers, X, Check } from "lucide-react"
import { AdminUploadButton } from "@/components/admin/upload-button"
import type { MainCategory, SubCategory } from "@/lib/data/products"

const fetcher = (url: string) => fetch(url).then((r) => r.json())

// ── Inline editable field ──────────────────────────────────────────────────
function InlineField({
  label,
  value,
  onChange,
}: {
  label: string
  value: string
  onChange: (v: string) => void
}) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs font-medium text-gray-500">{label}</label>
      <input
        className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#b5b835]/40 focus:border-[#b5b835]"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  )
}

// ── Modal shell ────────────────────────────────────────────────────────────
function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 px-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h3 className="text-base font-semibold text-gray-900">{title}</h3>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-gray-100 transition-colors">
            <X className="w-4 h-4 text-gray-500" />
          </button>
        </div>
        <div className="px-6 py-5">{children}</div>
      </div>
    </div>
  )
}

// ── SubCategory row ─────────────────────────────────────────────────────────
function SubCategoryRow({
  catId,
  sub,
  onRefresh,
}: {
  catId: string
  sub: SubCategory
  onRefresh: () => void
}) {
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState({ nameEn: sub.nameEn, nameAr: sub.nameAr, icon: sub.icon, image: sub.image ?? "" })
  const [saving, setSaving] = useState(false)

  async function save() {
    setSaving(true)
    await fetch(`/api/admin/categories/${catId}/subcategories/${sub.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    })
    setSaving(false)
    setEditing(false)
    onRefresh()
  }

  async function del() {
    if (!confirm(`Delete sub-category "${sub.nameEn}"? This will also delete all its products.`)) return
    await fetch(`/api/admin/categories/${catId}/subcategories/${sub.id}`, { method: "DELETE" })
    onRefresh()
  }

  return (
    <div className="flex items-center gap-3 py-2 px-3 rounded-lg hover:bg-gray-50 group">
      <Layers className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
      {editing ? (
        <>
          <input
            className="flex-1 border border-gray-200 rounded px-2 py-1 text-sm focus:outline-none focus:ring-1 focus:ring-[#b5b835]"
            value={form.nameEn}
            onChange={(e) => setForm({ ...form, nameEn: e.target.value })}
            placeholder="Name (EN)"
          />
          <input
            className="flex-1 border border-gray-200 rounded px-2 py-1 text-sm focus:outline-none focus:ring-1 focus:ring-[#b5b835]"
            value={form.nameAr}
            onChange={(e) => setForm({ ...form, nameAr: e.target.value })}
            placeholder="Name (AR)"
          />
          <input
            className="flex-1 border border-gray-200 rounded px-2 py-1 text-sm focus:outline-none focus:ring-1 focus:ring-[#b5b835]"
            value={form.image}
            onChange={(e) => setForm({ ...form, image: e.target.value })}
            placeholder="Image path (/images/...png)"
          />
          <AdminUploadButton
            folder="categories"
            accept="image/*"
            label="Upload"
            onUploaded={([path]) => setForm({ ...form, image: path })}
          />
          <button onClick={save} disabled={saving} className="p-1.5 rounded-lg bg-[#b5b835] text-white hover:bg-[#9fa120] transition-colors">
            <Check className="w-3.5 h-3.5" />
          </button>
          <button onClick={() => setEditing(false)} className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors">
            <X className="w-3.5 h-3.5 text-gray-500" />
          </button>
        </>
      ) : (
        <>
          <span className="flex-1 text-sm text-gray-700">{sub.nameEn}</span>
          <span className="text-xs text-gray-400">{sub.nameAr}</span>
          <span className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full ml-1">{sub.products.length} products</span>
          <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <button onClick={() => setEditing(true)} className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors">
              <Pencil className="w-3.5 h-3.5 text-gray-500" />
            </button>
            <button onClick={del} className="p-1.5 rounded-lg hover:bg-red-50 transition-colors">
              <Trash2 className="w-3.5 h-3.5 text-red-400" />
            </button>
          </div>
        </>
      )}
    </div>
  )
}

// ── Category card ───────────────────────────────────────────────────────────
function CategoryCard({
  cat,
  onRefresh,
}: {
  cat: MainCategory
  onRefresh: () => void
}) {
  const [expanded, setExpanded] = useState(false)
  const [editMode, setEditMode] = useState(false)
  const [form, setForm] = useState({
    nameEn: cat.nameEn,
    nameAr: cat.nameAr,
    descriptionEn: cat.descriptionEn,
    descriptionAr: cat.descriptionAr,
    image: cat.image ?? "",
  })
  const [saving, setSaving] = useState(false)
  const [addSubOpen, setAddSubOpen] = useState(false)
  const [newSub, setNewSub] = useState({ id: "", nameEn: "", nameAr: "", icon: "package", image: "" })
  const [addingPub, setAddingPub] = useState(false)

  async function saveCategory() {
    setSaving(true)
    await fetch(`/api/admin/categories/${cat.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    })
    setSaving(false)
    setEditMode(false)
    onRefresh()
  }

  async function deleteCategory() {
    if (!confirm(`Delete category "${cat.nameEn}" and ALL its sub-categories and products?`)) return
    await fetch(`/api/admin/categories/${cat.id}`, { method: "DELETE" })
    onRefresh()
  }

  async function addSubCategory() {
    if (!newSub.id || !newSub.nameEn) return
    setAddingPub(true)
    await fetch(`/api/admin/categories/${cat.id}/subcategories`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newSub),
    })
    setAddingPub(false)
    setAddSubOpen(false)
    setNewSub({ id: "", nameEn: "", nameAr: "", icon: "package", image: "" })
    onRefresh()
  }

  return (
    <>
      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        {/* Card Header */}
        <div className="flex items-center gap-3 px-5 py-4">
          <button
            onClick={() => setExpanded(!expanded)}
            className="flex items-center gap-2 flex-1 min-w-0 text-left"
          >
            {expanded ? (
              <ChevronDown className="w-4 h-4 text-gray-400 flex-shrink-0" />
            ) : (
              <ChevronRight className="w-4 h-4 text-gray-400 flex-shrink-0" />
            )}
            <div className="min-w-0">
              <p className="text-sm font-semibold text-gray-900 truncate">{cat.nameEn}</p>
              <p className="text-xs text-gray-400 truncate">{cat.nameAr} &middot; {cat.subCategories.length} sub-categories</p>
            </div>
          </button>
          <button
            onClick={() => setEditMode(true)}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <Pencil className="w-3.5 h-3.5 text-gray-500" />
          </button>
          <button
            onClick={deleteCategory}
            className="p-2 rounded-lg hover:bg-red-50 transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5 text-red-400" />
          </button>
        </div>

        {/* Sub categories */}
        {expanded && (
          <div className="border-t border-gray-50 px-5 py-3 space-y-0.5">
            {cat.subCategories.length === 0 && (
              <p className="text-xs text-gray-400 py-2">No sub-categories yet.</p>
            )}
            {cat.subCategories.map((sub) => (
              <SubCategoryRow key={sub.id} catId={cat.id} sub={sub} onRefresh={onRefresh} />
            ))}
            <button
              onClick={() => setAddSubOpen(true)}
              className="flex items-center gap-2 mt-2 px-3 py-2 text-xs font-medium text-[#b5b835] hover:bg-[#b5b83510] rounded-lg transition-colors w-full"
            >
              <Plus className="w-3.5 h-3.5" /> Add Sub-Category
            </button>
          </div>
        )}
      </div>

      {/* Edit Category Modal */}
      {editMode && (
        <Modal title={`Edit: ${cat.nameEn}`} onClose={() => setEditMode(false)}>
          <div className="space-y-4">
            <InlineField label="Name (EN)" value={form.nameEn} onChange={(v) => setForm({ ...form, nameEn: v })} />
            <InlineField label="Name (AR)" value={form.nameAr} onChange={(v) => setForm({ ...form, nameAr: v })} />
            <InlineField label="Description (EN)" value={form.descriptionEn} onChange={(v) => setForm({ ...form, descriptionEn: v })} />
            <InlineField label="Description (AR)" value={form.descriptionAr} onChange={(v) => setForm({ ...form, descriptionAr: v })} />
            <InlineField label="Image path (/images/...png)" value={form.image} onChange={(v) => setForm({ ...form, image: v })} />
            <AdminUploadButton
              folder="categories"
              accept="image/*"
              label="Upload Category Image"
              onUploaded={([path]) => setForm({ ...form, image: path })}
            />
            <div className="flex justify-end gap-3 pt-2">
              <button onClick={() => setEditMode(false)} className="px-4 py-2 text-sm rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">Cancel</button>
              <button onClick={saveCategory} disabled={saving} className="px-4 py-2 text-sm rounded-lg bg-[#b5b835] text-white hover:bg-[#9fa120] transition-colors disabled:opacity-60">
                {saving ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </div>
        </Modal>
      )}

      {/* Add Sub-Category Modal */}
      {addSubOpen && (
        <Modal title="Add Sub-Category" onClose={() => setAddSubOpen(false)}>
          <div className="space-y-4">
            <InlineField label="ID (slug, e.g. elevator-machines)" value={newSub.id} onChange={(v) => setNewSub({ ...newSub, id: v.toLowerCase().replace(/\s+/g, "-") })} />
            <InlineField label="Name (EN)" value={newSub.nameEn} onChange={(v) => setNewSub({ ...newSub, nameEn: v })} />
            <InlineField label="Name (AR)" value={newSub.nameAr} onChange={(v) => setNewSub({ ...newSub, nameAr: v })} />
            <InlineField label="Image path (/images/...png)" value={newSub.image} onChange={(v) => setNewSub({ ...newSub, image: v })} />
            <AdminUploadButton
              folder="categories"
              accept="image/*"
              label="Upload Sub-Category Image"
              onUploaded={([path]) => setNewSub({ ...newSub, image: path })}
            />
            <InlineField label="Icon name (lucide icon slug)" value={newSub.icon} onChange={(v) => setNewSub({ ...newSub, icon: v })} />
            <div className="flex justify-end gap-3 pt-2">
              <button onClick={() => setAddSubOpen(false)} className="px-4 py-2 text-sm rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">Cancel</button>
              <button onClick={addSubCategory} disabled={addingPub || !newSub.id || !newSub.nameEn} className="px-4 py-2 text-sm rounded-lg bg-[#b5b835] text-white hover:bg-[#9fa120] transition-colors disabled:opacity-60">
                {addingPub ? "Adding..." : "Add Sub-Category"}
              </button>
            </div>
          </div>
        </Modal>
      )}
    </>
  )
}

// ── Page ────────────────────────────────────────────────────────────────────
export default function CategoriesPage() {
  const { data: categories, mutate } = useSWR<MainCategory[]>("/api/admin/categories", fetcher)
  const [addOpen, setAddOpen] = useState(false)
  const [newCat, setNewCat] = useState({
    id: "",
    nameEn: "",
    nameAr: "",
    descriptionEn: "",
    descriptionAr: "",
    color: "from-blue-500 to-blue-700",
    iconName: "package",
    image: "",
  })
  const [adding, setAdding] = useState(false)

  async function addCategory() {
    if (!newCat.id || !newCat.nameEn) return
    setAdding(true)
    await fetch("/api/admin/categories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...newCat, subCategories: [] }),
    })
    setAdding(false)
    setAddOpen(false)
    setNewCat({
      id: "",
      nameEn: "",
      nameAr: "",
      descriptionEn: "",
      descriptionAr: "",
      color: "from-blue-500 to-blue-700",
      iconName: "package",
      image: "",
    })
    mutate()
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Categories</h1>
          <p className="text-sm text-gray-500 mt-0.5">Manage main and sub-categories</p>
        </div>
        <button
          onClick={() => setAddOpen(true)}
          className="flex items-center gap-2 px-4 py-2 bg-[#b5b835] text-white rounded-lg text-sm font-medium hover:bg-[#9fa120] transition-colors"
        >
          <Plus className="w-4 h-4" /> Add Category
        </button>
      </div>

      {/* List */}
      <div className="space-y-3">
        {!categories && (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white rounded-xl border border-gray-100 h-16 animate-pulse" />
            ))}
          </div>
        )}
        {categories?.map((cat) => (
          <CategoryCard key={cat.id} cat={cat} onRefresh={mutate} />
        ))}
      </div>

      {/* Add Category Modal */}
      {addOpen && (
        <Modal title="Add Main Category" onClose={() => setAddOpen(false)}>
          <div className="space-y-4">
            <InlineField label="ID (slug)" value={newCat.id} onChange={(v) => setNewCat({ ...newCat, id: v.toLowerCase().replace(/\s+/g, "-") })} />
            <InlineField label="Name (EN)" value={newCat.nameEn} onChange={(v) => setNewCat({ ...newCat, nameEn: v })} />
            <InlineField label="Name (AR)" value={newCat.nameAr} onChange={(v) => setNewCat({ ...newCat, nameAr: v })} />
            <InlineField label="Description (EN)" value={newCat.descriptionEn} onChange={(v) => setNewCat({ ...newCat, descriptionEn: v })} />
            <InlineField label="Description (AR)" value={newCat.descriptionAr} onChange={(v) => setNewCat({ ...newCat, descriptionAr: v })} />
            <InlineField label="Image path (/images/...png)" value={newCat.image} onChange={(v) => setNewCat({ ...newCat, image: v })} />
            <AdminUploadButton
              folder="categories"
              accept="image/*"
              label="Upload Category Image"
              onUploaded={([path]) => setNewCat({ ...newCat, image: path })}
            />
            <div className="flex justify-end gap-3 pt-2">
              <button onClick={() => setAddOpen(false)} className="px-4 py-2 text-sm rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">Cancel</button>
              <button onClick={addCategory} disabled={adding || !newCat.id || !newCat.nameEn} className="px-4 py-2 text-sm rounded-lg bg-[#b5b835] text-white hover:bg-[#9fa120] transition-colors disabled:opacity-60">
                {adding ? "Adding..." : "Add Category"}
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  )
}
