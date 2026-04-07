// GET  /api/admin/categories        – list all main categories
// POST /api/admin/categories        – add a main category

import { NextRequest, NextResponse } from "next/server"
import { requireAdminAuth } from "@/lib/admin-auth"
import { readCategories, writeCategories } from "@/lib/data/products-store"
import type { MainCategory } from "@/lib/data/products"

export async function GET(req: NextRequest) {
  const authResponse = await requireAdminAuth(req)
  if (authResponse) return authResponse

  try {
    const categories = readCategories()
    return NextResponse.json(categories)
  } catch (e) {
    return NextResponse.json({ error: "Failed to read categories" }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  const authResponse = await requireAdminAuth(req)
  if (authResponse) return authResponse

  try {
    const body: MainCategory = await req.json()
    if (!body.id || !body.nameEn) {
      return NextResponse.json({ error: "id and nameEn are required" }, { status: 400 })
    }
    const categories = readCategories()
    if (categories.find((c) => c.id === body.id)) {
      return NextResponse.json({ error: "Category id already exists" }, { status: 409 })
    }
    body.subCategories = body.subCategories ?? []
    categories.push(body)
    writeCategories(categories)
    return NextResponse.json(body, { status: 201 })
  } catch (e) {
    return NextResponse.json({ error: "Failed to create category" }, { status: 500 })
  }
}
