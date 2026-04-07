import { NextRequest, NextResponse } from "next/server"
import { requireAdminAuth } from "@/lib/admin-auth"
import { readSiteSettings, writeSiteSettings } from "@/lib/data/site-settings-store"
import type { SiteSettings } from "@/lib/data/site-settings-schema"

export async function GET(req: NextRequest) {
  const authResponse = await requireAdminAuth(req)
  if (authResponse) return authResponse

  try {
    return NextResponse.json(readSiteSettings())
  } catch {
    return NextResponse.json({ error: "Failed to read settings" }, { status: 500 })
  }
}

export async function PUT(req: NextRequest) {
  const authResponse = await requireAdminAuth(req)
  if (authResponse) return authResponse

  try {
    const body = (await req.json()) as SiteSettings
    if (!body.contactHeroImage || !body.contactEmail || !body.contactPhone) {
      return NextResponse.json(
        { error: "contactHeroImage, contactEmail and contactPhone are required" },
        { status: 400 }
      )
    }

    if (!Array.isArray(body.cities) || body.cities.length === 0) {
      return NextResponse.json({ error: "At least one city is required" }, { status: 400 })
    }

    const headquartersCount = body.cities.filter((city) => city.isHeadquarters).length
    if (headquartersCount !== 1) {
      return NextResponse.json(
        { error: "Exactly one branch must be marked as headquarters" },
        { status: 400 }
      )
    }

    return NextResponse.json(writeSiteSettings(body))
  } catch {
    return NextResponse.json({ error: "Failed to update settings" }, { status: 500 })
  }
}
