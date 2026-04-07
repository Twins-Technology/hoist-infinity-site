"use client"

import { useState } from "react"
import useSWR from "swr"
import Image from "next/image"
import { AdminUploadButton } from "@/components/admin/upload-button"
import { Plus, Pencil, Trash2, X, ChevronDown, Minus } from "lucide-react"
import type { MainCategory, Product, ProductSpecification } from "@/lib/data/products"

const fetcher = (url: string) => fetch(url).then((r) => r.json())

function InlineField({ label, value, onChange, textarea }: { label: string; value: string; onChange: (v: string) => void; textarea?: boolean }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs font-medium text-gray-500">{label}</label>
      {textarea ? (
        <textarea
          rows={2}
          className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#b5b835]/40 focus:border-[#b5b835] resize-none"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      ) : (
        <input
          className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#b5b835]/40 focus:border-[#b5b835]"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
    </div>
  )
}

function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/30 px-4 py-8 overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl">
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

const emptyProduct = (): Omit<Product, "id"> & { id: string } => ({
  id: "",
  nameEn: "",
  nameAr: "",
  brand: "",
  origin: "",
  descriptionEn: "",
  descriptionAr: "",
  image: "",
  specifications: [],
})

function SpecsEditor({
  specs,
  onChange,
}: {
  specs: ProductSpecification[]
  onChange: (s: ProductSpecification[]) => void
}) {
  function update(i: number, field: keyof ProductSpecification, val: string) {
    const next = specs.map((s, idx) => (idx === i ? { ...s, [field]: val } : s))
    onChange(next)
  }
  function add() {
    onChange([...specs, { labelEn: "", labelAr: "", value: "" }])
  }
  function remove(i: number) {
    onChange(specs.filter((_, idx) => idx !== i))
  }

  return (
    <div className="space-y-2">
      <label className="text-xs font-medium text-gray-500">Specifications</label>
      {specs.map((spec, i) => (
        <div key={i} className="flex gap-2 items-center">
          <input
            placeholder="Label EN"
            className="flex-1 border border-gray-200 rounded-lg px-2 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-[#b5b835]"
            value={spec.labelEn}
            onChange={(e) => update(i, "labelEn", e.target.value)}
          />
          <input
            placeholder="Label AR"
            className="flex-1 border border-gray-200 rounded-lg px-2 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-[#b5b835]"
            value={spec.labelAr}
            onChange={(e) => update(i, "labelAr", e.target.value)}
          />
          <input
            placeholder="Value"
            className="flex-1 border border-gray-200 rounded-lg px-2 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-[#b5b835]"
            value={spec.value}
            onChange={(e) => update(i, "value", e.target.value)}
          />
          <button onClick={() => remove(i)} className="p-1.5 rounded hover:bg-red-50 transition-colors flex-shrink-0">
            <Minus className="w-3.5 h-3.5 text-red-400" />
          </button>
        </div>
      ))}
      <button
        onClick={add}
        className="flex items-center gap-1.5 text-xs text-[#b5b835] hover:text-[#9fa120] font-medium transition-colors mt-1"
      >
        <Plus className="w-3.5 h-3.5" /> Add Specification
      </button>
    </div>
  )
}

function ProductRow({
  catId,
  subId,
  product,
  onRefresh,
}: {
  catId: string
  subId: string
  product: Product
  onRefresh: () => void
}) {
  const [editOpen, setEditOpen] = useState(false)
  const [form, setForm] = useState<Product>({ ...product })
  const [saving, setSaving] = useState(false)

  async function save() {
    setSaving(true)
    await fetch(`/api/admin/categories/${catId}/subcategories/${subId}/products/${product.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    })
    setSaving(false)
    setEditOpen(false)
    onRefresh()
  }

  async function del() {
    if (!confirm(`Delete product "${product.nameEn}"?`)) return
    await fetch(`/api/admin/categories/${catId}/subcategories/${subId}/products/${product.id}`, {
      method: "DELETE",
    })
    onRefresh()
  }

  return (
    <>
      <div className="flex items-center gap-4 p-4 rounded-xl border border-gray-100 bg-white hover:border-gray-200 transition-colors group">
        {/* Image */}
        <div className="w-14 h-14 rounded-lg overflow-hidden bg-gray-50 flex-shrink-0 border border-gray-100">
          {product.image ? (
            <Image src={product.image} alt={product.nameEn} width={56} height={56} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-300 text-xs">No img</div>
          )}
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-gray-900 truncate">{product.nameEn}</p>
          <p className="text-xs text-gray-400 truncate">{product.nameAr}</p>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-xs bg-[#b5b83515] text-[#8a8c1a] px-2 py-0.5 rounded-full font-medium">{product.brand}</span>
            <span className="text-xs text-gray-400">{product.origin}</span>
            <span className="text-xs text-gray-400">{product.specifications.length} specs</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
          <button onClick={() => { setForm({ ...product }); setEditOpen(true) }} className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
            <Pencil className="w-3.5 h-3.5 text-gray-500" />
          </button>
          <button onClick={del} className="p-2 rounded-lg hover:bg-red-50 transition-colors">
            <Trash2 className="w-3.5 h-3.5 text-red-400" />
          </button>
        </div>
      </div>

      {editOpen && (
        <Modal title={`Edit: ${product.nameEn}`} onClose={() => setEditOpen(false)}>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <InlineField label="Name (EN)" value={form.nameEn} onChange={(v) => setForm({ ...form, nameEn: v })} />
              <InlineField label="Name (AR)" value={form.nameAr} onChange={(v) => setForm({ ...form, nameAr: v })} />
              <InlineField label="Brand" value={form.brand} onChange={(v) => setForm({ ...form, brand: v })} />
              <InlineField label="Origin" value={form.origin} onChange={(v) => setForm({ ...form, origin: v })} />
            </div>
            <InlineField label="Description (EN)" value={form.descriptionEn} onChange={(v) => setForm({ ...form, descriptionEn: v })} textarea />
            <InlineField label="Description (AR)" value={form.descriptionAr} onChange={(v) => setForm({ ...form, descriptionAr: v })} textarea />
            <InlineField label="Image path (e.g. /images/products/foo.jpg)" value={form.image} onChange={(v) => setForm({ ...form, image: v })} />
            <AdminUploadButton
              folder="products"
              accept="image/*"
              label="Upload Product Image"
              onUploaded={([path]) => setForm({ ...form, image: path })}
            />
            <SpecsEditor specs={form.specifications} onChange={(s) => setForm({ ...form, specifications: s })} />
            <div className="flex justify-end gap-3 pt-2">
              <button onClick={() => setEditOpen(false)} className="px-4 py-2 text-sm rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">Cancel</button>
              <button onClick={save} disabled={saving} className="px-4 py-2 text-sm rounded-lg bg-[#b5b835] text-white hover:bg-[#9fa120] transition-colors disabled:opacity-60">
                {saving ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </div>
        </Modal>
      )}
    </>
  )
}

export default function ProductsPage() {
  const { data: categories, mutate } = useSWR<MainCategory[]>("/api/admin/categories", fetcher)

  const [selectedCat, setSelectedCat] = useState<string>("")
  const [selectedSub, setSelectedSub] = useState<string>("")
  const [addOpen, setAddOpen] = useState(false)
  const [newProduct, setNewProduct] = useState(emptyProduct())
  const [adding, setAdding] = useState(false)

  const currentCat = categories?.find((c) => c.id === selectedCat)
  const currentSub = currentCat?.subCategories.find((s) => s.id === selectedSub)
  const products = currentSub?.products ?? []

  async function addProduct() {
    if (!newProduct.id || !newProduct.nameEn || !selectedCat || !selectedSub) return
    setAdding(true)
    await fetch(`/api/admin/categories/${selectedCat}/subcategories/${selectedSub}/products`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newProduct),
    })
    setAdding(false)
    setAddOpen(false)
    setNewProduct(emptyProduct())
    mutate()
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Products</h1>
          <p className="text-sm text-gray-500 mt-0.5">Select a sub-category to manage its products</p>
        </div>
        {selectedSub && (
          <button
            onClick={() => setAddOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-[#b5b835] text-white rounded-lg text-sm font-medium hover:bg-[#9fa120] transition-colors"
          >
            <Plus className="w-4 h-4" /> Add Product
          </button>
        )}
      </div>

      {/* Selectors */}
      <div className="flex gap-3 flex-wrap">
        {/* Category selector */}
        <div className="relative">
          <select
            className="appearance-none border border-gray-200 rounded-lg pl-3 pr-8 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#b5b835]/40 bg-white cursor-pointer"
            value={selectedCat}
            onChange={(e) => { setSelectedCat(e.target.value); setSelectedSub("") }}
          >
            <option value="">Select Category</option>
            {categories?.map((c) => (
              <option key={c.id} value={c.id}>{c.nameEn}</option>
            ))}
          </select>
          <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400 pointer-events-none" />
        </div>

        {/* Sub-category selector */}
        {currentCat && (
          <div className="relative">
            <select
              className="appearance-none border border-gray-200 rounded-lg pl-3 pr-8 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#b5b835]/40 bg-white cursor-pointer"
              value={selectedSub}
              onChange={(e) => setSelectedSub(e.target.value)}
            >
              <option value="">Select Sub-Category</option>
              {currentCat.subCategories.map((s) => (
                <option key={s.id} value={s.id}>{s.nameEn}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400 pointer-events-none" />
          </div>
        )}
      </div>

      {/* Products List */}
      {!selectedSub ? (
        <div className="text-center py-16 text-gray-400">
          <p className="text-sm">Select a category and sub-category to view products.</p>
        </div>
      ) : products.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <p className="text-sm">No products in this sub-category yet.</p>
          <button onClick={() => setAddOpen(true)} className="mt-3 text-[#b5b835] text-sm font-medium hover:underline">
            Add the first product
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {products.map((p) => (
            <ProductRow
              key={p.id}
              catId={selectedCat}
              subId={selectedSub}
              product={p}
              onRefresh={mutate}
            />
          ))}
        </div>
      )}

      {/* Add Product Modal */}
      {addOpen && (
        <Modal title="Add Product" onClose={() => setAddOpen(false)}>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <InlineField label="ID (slug)" value={newProduct.id} onChange={(v) => setNewProduct({ ...newProduct, id: v.toLowerCase().replace(/\s+/g, "-") })} />
              <InlineField label="Brand" value={newProduct.brand} onChange={(v) => setNewProduct({ ...newProduct, brand: v })} />
              <InlineField label="Name (EN)" value={newProduct.nameEn} onChange={(v) => setNewProduct({ ...newProduct, nameEn: v })} />
              <InlineField label="Name (AR)" value={newProduct.nameAr} onChange={(v) => setNewProduct({ ...newProduct, nameAr: v })} />
              <InlineField label="Origin" value={newProduct.origin} onChange={(v) => setNewProduct({ ...newProduct, origin: v })} />
              <InlineField label="Image path" value={newProduct.image} onChange={(v) => setNewProduct({ ...newProduct, image: v })} />
            </div>
            <AdminUploadButton
              folder="products"
              accept="image/*"
              label="Upload Product Image"
              onUploaded={([path]) => setNewProduct({ ...newProduct, image: path })}
            />
            <InlineField label="Description (EN)" value={newProduct.descriptionEn} onChange={(v) => setNewProduct({ ...newProduct, descriptionEn: v })} textarea />
            <InlineField label="Description (AR)" value={newProduct.descriptionAr} onChange={(v) => setNewProduct({ ...newProduct, descriptionAr: v })} textarea />
            <SpecsEditor specs={newProduct.specifications} onChange={(s) => setNewProduct({ ...newProduct, specifications: s })} />
            <div className="flex justify-end gap-3 pt-2">
              <button onClick={() => setAddOpen(false)} className="px-4 py-2 text-sm rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">Cancel</button>
              <button
                onClick={addProduct}
                disabled={adding || !newProduct.id || !newProduct.nameEn}
                className="px-4 py-2 text-sm rounded-lg bg-[#b5b835] text-white hover:bg-[#9fa120] transition-colors disabled:opacity-60"
              >
                {adding ? "Adding..." : "Add Product"}
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  )
}
