import { NextResponse } from "next/server"
import { readConfig, writeConfig } from "@/lib/data/site-config-store"

export async function GET() {
  try {
    const config = readConfig()
    return NextResponse.json(config)
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to read config" },
      { status: 500 }
    )
  }
}

export async function PUT(request: Request) {
  try {
    const config = await request.json()
    writeConfig(config)
    return NextResponse.json(config)
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to write config" },
      { status: 500 }
    )
  }
}
