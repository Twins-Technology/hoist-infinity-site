// GET    /api/admin/categories/[catId]  – get one category
// PUT    /api/admin/categories/[catId]  – replace one category
// DELETE /api/admin/categories/[catId]  – delete one category

import { NextRequest, NextResponse } from "next/server"
import { requireAdminAuth } from "@/lib/admin-auth"
import { readCategories, writeCategories } from "@/lib/data/products-store"

type Params = { params: Promise<{ catId: string }> }

export async function GET(req: NextRequest, { params }: Params) {
  const authResponse = await requireAdminAuth(req)
  if (authResponse) return authResponse

  const { catId } = await params
  const categories = readCategories()
  const cat = categories.find((c) => c.id === catId)
  if (!cat) return NextResponse.json({ error: "Not found" }, { status: 404 })
  return NextResponse.json(cat)
}

export async function PUT(req: NextRequest, { params }: Params) {
  const authResponse = await requireAdminAuth(req)
  if (authResponse) return authResponse

  const { catId } = await params
  try {
    const body = await req.json()
    const categories = readCategories()
    const idx = categories.findIndex((c) => c.id === catId)
    if (idx === -1) return NextResponse.json({ error: "Not found" }, { status: 404 })
    categories[idx] = { ...categories[idx], ...body, id: catId }
    writeCategories(categories)
    return NextResponse.json(categories[idx])
  } catch {
    return NextResponse.json({ error: "Failed to update" }, { status: 500 })
  }
}

export async function DELETE(req: NextRequest, { params }: Params) {
  const authResponse = await requireAdminAuth(req)
  if (authResponse) return authResponse

  const { catId } = await params
  const categories = readCategories()
  const filtered = categories.filter((c) => c.id !== catId)
  if (filtered.length === categories.length)
    return NextResponse.json({ error: "Not found" }, { status: 404 })
  writeCategories(filtered)
  return NextResponse.json({ success: true })
}
