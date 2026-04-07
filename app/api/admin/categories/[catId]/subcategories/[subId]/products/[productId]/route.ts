// PUT    /api/admin/categories/[catId]/subcategories/[subId]/products/[productId]
// DELETE /api/admin/categories/[catId]/subcategories/[subId]/products/[productId]

import { NextRequest, NextResponse } from "next/server"
import { requireAdminAuth } from "@/lib/admin-auth"
import { readCategories, writeCategories } from "@/lib/data/products-store"

type Params = { params: Promise<{ catId: string; subId: string; productId: string }> }

export async function GET(req: NextRequest, { params }: Params) {
  const authResponse = await requireAdminAuth(req)
  if (authResponse) return authResponse

  const { catId, subId, productId } = await params
  const categories = readCategories()
  const cat = categories.find((c) => c.id === catId)
  const sub = cat?.subCategories.find((s) => s.id === subId)
  const product = sub?.products.find((p) => p.id === productId)
  if (!product) return NextResponse.json({ error: "Not found" }, { status: 404 })
  return NextResponse.json(product)
}

export async function PUT(req: NextRequest, { params }: Params) {
  const authResponse = await requireAdminAuth(req)
  if (authResponse) return authResponse

  const { catId, subId, productId } = await params
  try {
    const body = await req.json()
    const categories = readCategories()
    const cat = categories.find((c) => c.id === catId)
    if (!cat) return NextResponse.json({ error: "Category not found" }, { status: 404 })
    const sub = cat.subCategories.find((s) => s.id === subId)
    if (!sub) return NextResponse.json({ error: "SubCategory not found" }, { status: 404 })
    const idx = sub.products.findIndex((p) => p.id === productId)
    if (idx === -1) return NextResponse.json({ error: "Product not found" }, { status: 404 })
    sub.products[idx] = { ...sub.products[idx], ...body, id: productId }
    writeCategories(categories)
    return NextResponse.json(sub.products[idx])
  } catch {
    return NextResponse.json({ error: "Failed to update product" }, { status: 500 })
  }
}

export async function DELETE(req: NextRequest, { params }: Params) {
  const authResponse = await requireAdminAuth(req)
  if (authResponse) return authResponse

  const { catId, subId, productId } = await params
  const categories = readCategories()
  const cat = categories.find((c) => c.id === catId)
  if (!cat) return NextResponse.json({ error: "Category not found" }, { status: 404 })
  const sub = cat.subCategories.find((s) => s.id === subId)
  if (!sub) return NextResponse.json({ error: "SubCategory not found" }, { status: 404 })
  const before = sub.products.length
  sub.products = sub.products.filter((p) => p.id !== productId)
  if (sub.products.length === before)
    return NextResponse.json({ error: "Product not found" }, { status: 404 })
  writeCategories(categories)
  return NextResponse.json({ success: true })
}
