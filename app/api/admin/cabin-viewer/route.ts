import { NextRequest, NextResponse } from "next/server"
import { requireAdminAuth } from "@/lib/admin-auth"
import {
  type CabinViewerSettings,
  type LocalizedText,
} from "@/lib/data/cabin-viewer-schema"
import {
  readCabinViewerSettings,
  writeCabinViewerSettings,
} from "@/lib/data/cabin-viewer-store"

function isLocalizedText(value: unknown): value is LocalizedText {
  return (
    typeof value === "object" &&
    value !== null &&
    typeof (value as LocalizedText).ar === "string" &&
    typeof (value as LocalizedText).en === "string"
  )
}

function isOptionalFilePath(value: string) {
  return value.length === 0 || value.startsWith("/") || value.startsWith("http://") || value.startsWith("https://")
}

export async function GET(req: NextRequest) {
  const authResponse = await requireAdminAuth(req)
  if (authResponse) return authResponse

  try {
    return NextResponse.json(readCabinViewerSettings())
  } catch {
    return NextResponse.json({ error: "Failed to read cabin viewer settings" }, { status: 500 })
  }
}

export async function PUT(req: NextRequest) {
  const authResponse = await requireAdminAuth(req)
  if (authResponse) return authResponse

  try {
    const body = (await req.json()) as CabinViewerSettings

    const localizedFields: Array<[string, unknown]> = [
      ["eyebrow", body.eyebrow],
      ["title", body.title],
      ["subtitle", body.subtitle],
      ["splashTitle", body.splashTitle],
      ["splashSubtitle", body.splashSubtitle],
      ["emptyTitle", body.emptyTitle],
      ["emptySubtitle", body.emptySubtitle],
    ]

    for (const [fieldName, value] of localizedFields) {
      if (!isLocalizedText(value)) {
        return NextResponse.json({ error: `${fieldName} must include Arabic and English values` }, { status: 400 })
      }
    }

    if (typeof body.autoRotate !== "boolean" || typeof body.cameraControls !== "boolean") {
      return NextResponse.json(
        { error: "autoRotate and cameraControls must be boolean values" },
        { status: 400 }
      )
    }

    if (
      typeof body.exposure !== "number" ||
      !Number.isFinite(body.exposure) ||
      typeof body.shadowIntensity !== "number" ||
      !Number.isFinite(body.shadowIntensity)
    ) {
      return NextResponse.json(
        { error: "exposure and shadowIntensity must be valid numeric values" },
        { status: 400 }
      )
    }

    if (!Array.isArray(body.models)) {
      return NextResponse.json({ error: "models must be an array" }, { status: 400 })
    }

    const ids = new Set<string>()

    for (const model of body.models) {
      if (!model || typeof model !== "object") {
        return NextResponse.json({ error: "Every model entry must be an object" }, { status: 400 })
      }

      if (typeof model.id !== "string" || !model.id.trim()) {
        return NextResponse.json({ error: "Each model needs a unique ID" }, { status: 400 })
      }

      if (ids.has(model.id)) {
        return NextResponse.json({ error: `Duplicate model ID detected: ${model.id}` }, { status: 400 })
      }

      ids.add(model.id)

      if (!isLocalizedText(model.title) || !isLocalizedText(model.description)) {
        return NextResponse.json(
          { error: `Model ${model.id} must include Arabic and English text values` },
          { status: 400 }
        )
      }

      if (typeof model.src !== "string" || !isOptionalFilePath(model.src)) {
        return NextResponse.json(
          { error: `Model ${model.id} needs a valid source path or URL` },
          { status: 400 }
        )
      }

      if (typeof model.poster !== "string" || !isOptionalFilePath(model.poster)) {
        return NextResponse.json(
          { error: `Model ${model.id} poster must be a valid path or URL` },
          { status: 400 }
        )
      }
    }

    if (body.defaultModelId && !ids.has(body.defaultModelId)) {
      return NextResponse.json(
        { error: "defaultModelId must match one of the configured models" },
        { status: 400 }
      )
    }

    return NextResponse.json(writeCabinViewerSettings(body))
  } catch {
    return NextResponse.json({ error: "Failed to update cabin viewer settings" }, { status: 500 })
  }
}
