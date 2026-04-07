// PUT    /api/admin/categories/[catId]/subcategories/[subId]
// DELETE /api/admin/categories/[catId]/subcategories/[subId]

import { NextRequest, NextResponse } from "next/server"
import { requireAdminAuth } from "@/lib/admin-auth"
import { readCategories, writeCategories } from "@/lib/data/products-store"

type Params = { params: Promise<{ catId: string; subId: string }> }

export async function PUT(req: NextRequest, { params }: Params) {
  const authResponse = await requireAdminAuth(req)
  if (authResponse) return authResponse

  const { catId, subId } = await params
  try {
    const body = await req.json()
    const categories = readCategories()
    const cat = categories.find((c) => c.id === catId)
    if (!cat) return NextResponse.json({ error: "Category not found" }, { status: 404 })
    const idx = cat.subCategories.findIndex((s) => s.id === subId)
    if (idx === -1) return NextResponse.json({ error: "SubCategory not found" }, { status: 404 })
    cat.subCategories[idx] = { ...cat.subCategories[idx], ...body, id: subId }
    writeCategories(categories)
    return NextResponse.json(cat.subCategories[idx])
  } catch {
    return NextResponse.json({ error: "Failed to update" }, { status: 500 })
  }
}

export async function DELETE(req: NextRequest, { params }: Params) {
  const authResponse = await requireAdminAuth(req)
  if (authResponse) return authResponse

  const { catId, subId } = await params
  const categories = readCategories()
  const cat = categories.find((c) => c.id === catId)
  if (!cat) return NextResponse.json({ error: "Category not found" }, { status: 404 })
  const before = cat.subCategories.length
  cat.subCategories = cat.subCategories.filter((s) => s.id !== subId)
  if (cat.subCategories.length === before)
    return NextResponse.json({ error: "SubCategory not found" }, { status: 404 })
  writeCategories(categories)
  return NextResponse.json({ success: true })
}
