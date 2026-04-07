// GET  /api/admin/categories/[catId]/subcategories/[subId]/products
// POST /api/admin/categories/[catId]/subcategories/[subId]/products

import { NextRequest, NextResponse } from "next/server"
import { requireAdminAuth } from "@/lib/admin-auth"
import { readCategories, writeCategories } from "@/lib/data/products-store"
import type { Product } from "@/lib/data/products"

type Params = { params: Promise<{ catId: string; subId: string }> }

export async function GET(req: NextRequest, { params }: Params) {
  const authResponse = await requireAdminAuth(req)
  if (authResponse) return authResponse

  const { catId, subId } = await params
  const categories = readCategories()
  const cat = categories.find((c) => c.id === catId)
  if (!cat) return NextResponse.json({ error: "Category not found" }, { status: 404 })
  const sub = cat.subCategories.find((s) => s.id === subId)
  if (!sub) return NextResponse.json({ error: "SubCategory not found" }, { status: 404 })
  return NextResponse.json(sub.products)
}

export async function POST(req: NextRequest, { params }: Params) {
  const authResponse = await requireAdminAuth(req)
  if (authResponse) return authResponse

  const { catId, subId } = await params
  try {
    const body: Product = await req.json()
    if (!body.id || !body.nameEn) {
      return NextResponse.json({ error: "id and nameEn are required" }, { status: 400 })
    }
    const categories = readCategories()
    const cat = categories.find((c) => c.id === catId)
    if (!cat) return NextResponse.json({ error: "Category not found" }, { status: 404 })
    const sub = cat.subCategories.find((s) => s.id === subId)
    if (!sub) return NextResponse.json({ error: "SubCategory not found" }, { status: 404 })
    if (sub.products.find((p) => p.id === body.id)) {
      return NextResponse.json({ error: "Product id already exists" }, { status: 409 })
    }
    body.specifications = body.specifications ?? []
    sub.products.push(body)
    writeCategories(categories)
    return NextResponse.json(body, { status: 201 })
  } catch {
    return NextResponse.json({ error: "Failed to create product" }, { status: 500 })
  }
}
