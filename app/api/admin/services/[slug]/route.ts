import { NextRequest, NextResponse } from "next/server"
import { requireAdminAuth } from "@/lib/admin-auth"
import { normalizeService, readServices, writeServices } from "@/lib/data/services-store"

type Params = { params: Promise<{ slug: string }> }

export async function GET(req: NextRequest, { params }: Params) {
  const authResponse = await requireAdminAuth(req)
  if (authResponse) return authResponse

  const { slug } = await params
  const service = readServices().find((item) => item.slug === slug)
  if (!service) return NextResponse.json({ error: "Not found" }, { status: 404 })
  return NextResponse.json(service)
}

export async function PUT(req: NextRequest, { params }: Params) {
  const authResponse = await requireAdminAuth(req)
  if (authResponse) return authResponse

  const { slug } = await params

  try {
    const body = await req.json()
    const services = readServices()
    const index = services.findIndex((service) => service.slug === slug)
    if (index === -1) return NextResponse.json({ error: "Not found" }, { status: 404 })

    const nextSlug = typeof body.slug === "string" && body.slug.length > 0 ? body.slug : slug
    if (nextSlug !== slug && services.some((service) => service.slug === nextSlug)) {
      return NextResponse.json({ error: "Service slug already exists" }, { status: 409 })
    }

    services[index] = normalizeService({
      ...services[index],
      ...body,
      slug: nextSlug,
    })

    writeServices(services)
    return NextResponse.json(services[index])
  } catch {
    return NextResponse.json({ error: "Failed to update service" }, { status: 500 })
  }
}

export async function DELETE(req: NextRequest, { params }: Params) {
  const authResponse = await requireAdminAuth(req)
  if (authResponse) return authResponse

  const { slug } = await params
  const services = readServices()
  const filtered = services.filter((service) => service.slug !== slug)
  if (filtered.length === services.length) {
    return NextResponse.json({ error: "Not found" }, { status: 404 })
  }

  writeServices(filtered)
  return NextResponse.json({ success: true })
}
