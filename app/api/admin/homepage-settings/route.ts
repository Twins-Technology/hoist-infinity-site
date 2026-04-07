import { NextRequest, NextResponse } from "next/server"
import { requireAdminAuth } from "@/lib/admin-auth"
import { readHomepageSettings, writeHomepageSettings } from "@/lib/data/homepage-settings-store"
import type { HomepageSettings } from "@/lib/data/homepage-settings-schema"

export async function GET(req: NextRequest) {
  const authResponse = await requireAdminAuth(req)
  if (authResponse) return authResponse

  try {
    return NextResponse.json(readHomepageSettings())
  } catch {
    return NextResponse.json({ error: "Failed to read homepage settings" }, { status: 500 })
  }
}

export async function PUT(req: NextRequest) {
  const authResponse = await requireAdminAuth(req)
  if (authResponse) return authResponse

  try {
    const body = (await req.json()) as HomepageSettings
    return NextResponse.json(writeHomepageSettings(body))
  } catch {
    return NextResponse.json({ error: "Failed to update homepage settings" }, { status: 500 })
  }
}
