import { NextResponse } from "next/server"
import { readCategories } from "@/lib/data/products-store"

export async function GET() {
  try {
    const categories = readCategories()
    const totalCategories = categories.length
    const totalSubCategories = categories.reduce((acc, c) => acc + c.subCategories.length, 0)
    const totalProducts = categories.reduce(
      (acc, c) => acc + c.subCategories.reduce((a, s) => a + s.products.length, 0),
      0
    )
    return NextResponse.json({ totalCategories, totalSubCategories, totalProducts })
  } catch {
    return NextResponse.json({ error: "Failed to read stats" }, { status: 500 })
  }
}
