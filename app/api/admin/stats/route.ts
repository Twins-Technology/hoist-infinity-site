import { NextRequest, NextResponse } from "next/server"
import { requireAdminAuth } from "@/lib/admin-auth"
import { readCategories } from "@/lib/data/products-store"
import { readProjects } from "@/lib/data/projects-store"
import { readServices } from "@/lib/data/services-store"

export async function GET(req: NextRequest) {
  const authResponse = await requireAdminAuth(req)
  if (authResponse) return authResponse

  try {
    const categories = readCategories()
    const totalCategories = categories.length
    const totalSubCategories = categories.reduce((acc, c) => acc + c.subCategories.length, 0)
    const totalProducts = categories.reduce(
      (acc, c) => acc + c.subCategories.reduce((a, s) => a + s.products.length, 0),
      0
    )
    const totalServices = readServices().length
    const totalProjects = readProjects().length
    return NextResponse.json({
      totalCategories,
      totalSubCategories,
      totalProducts,
      totalProjects,
      totalServices,
    })
  } catch {
    return NextResponse.json({ error: "Failed to read stats" }, { status: 500 })
  }
}
