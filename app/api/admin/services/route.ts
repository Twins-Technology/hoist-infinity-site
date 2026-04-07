import { NextRequest, NextResponse } from "next/server"
import { requireAdminAuth } from "@/lib/admin-auth"
import { normalizeService, readServices, writeServices } from "@/lib/data/services-store"
import type { Service } from "@/lib/data/services"

export async function GET(req: NextRequest) {
  const authResponse = await requireAdminAuth(req)
  if (authResponse) return authResponse

  try {
    return NextResponse.json(readServices())
  } catch {
    return NextResponse.json({ error: "Failed to read services" }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  const authResponse = await requireAdminAuth(req)
  if (authResponse) return authResponse

  try {
    const body = normalizeService((await req.json()) as Partial<Service>)
    if (!body.slug || !body.titleEn) {
      return NextResponse.json({ error: "slug and titleEn are required" }, { status: 400 })
    }

    const services = readServices()
    if (services.some((service) => service.slug === body.slug)) {
      return NextResponse.json({ error: "Service slug already exists" }, { status: 409 })
    }

    services.push(body)
    writeServices(services)
    return NextResponse.json(body, { status: 201 })
  } catch {
    return NextResponse.json({ error: "Failed to create service" }, { status: 500 })
  }
}
