// GET  /api/admin/categories/[catId]/subcategories
// POST /api/admin/categories/[catId]/subcategories

import { NextRequest, NextResponse } from "next/server"
import { requireAdminAuth } from "@/lib/admin-auth"
import { readCategories, writeCategories } from "@/lib/data/products-store"
import type { SubCategory } from "@/lib/data/products"

type Params = { params: Promise<{ catId: string }> }

export async function GET(req: NextRequest, { params }: Params) {
  const authResponse = await requireAdminAuth(req)
  if (authResponse) return authResponse

  const { catId } = await params
  const categories = readCategories()
  const cat = categories.find((c) => c.id === catId)
  if (!cat) return NextResponse.json({ error: "Category not found" }, { status: 404 })
  return NextResponse.json(cat.subCategories)
}

export async function POST(req: NextRequest, { params }: Params) {
  const authResponse = await requireAdminAuth(req)
  if (authResponse) return authResponse

  const { catId } = await params
  try {
    const body: SubCategory = await req.json()
    if (!body.id || !body.nameEn) {
      return NextResponse.json({ error: "id and nameEn are required" }, { status: 400 })
    }
    const categories = readCategories()
    const cat = categories.find((c) => c.id === catId)
    if (!cat) return NextResponse.json({ error: "Category not found" }, { status: 404 })
    if (cat.subCategories.find((s) => s.id === body.id)) {
      return NextResponse.json({ error: "SubCategory id already exists" }, { status: 409 })
    }
    body.products = body.products ?? []
    cat.subCategories.push(body)
    writeCategories(categories)
    return NextResponse.json(body, { status: 201 })
  } catch {
    return NextResponse.json({ error: "Failed to create sub-category" }, { status: 500 })
  }
}
