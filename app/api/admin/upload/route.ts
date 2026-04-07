import fs from "fs/promises"
import path from "path"
import { NextRequest, NextResponse } from "next/server"
import { requireAdminAuth } from "@/lib/admin-auth"

export const runtime = "nodejs"

const ALLOWED_EXTENSIONS = new Set([
  ".jpg",
  ".jpeg",
  ".png",
  ".webp",
  ".svg",
  ".gif",
  ".mp4",
  ".webm",
  ".mov",
  ".pdf",
  ".skp",
  ".glb",
  ".gltf",
  ".bin",
])

function sanitizeSegment(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9-_]/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "") || "misc"
}

function sanitizeBaseName(value: string) {
  return value
    .toLowerCase()
    .replace(/\.[^/.]+$/, "")
    .replace(/[^a-z0-9-_]/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 60) || "file"
}

export async function POST(request: NextRequest) {
  const authResponse = await requireAdminAuth(request)
  if (authResponse) return authResponse

  try {
    const formData = await request.formData()
    const folder = sanitizeSegment(String(formData.get("folder") ?? "misc"))
    const files = formData.getAll("files").filter((item): item is File => item instanceof File)

    if (files.length === 0) {
      return NextResponse.json({ error: "No files were uploaded" }, { status: 400 })
    }

    const uploadDir = path.join(process.cwd(), "public", "uploads", folder)
    await fs.mkdir(uploadDir, { recursive: true })

    const uploadedFiles: string[] = []

    for (const file of files) {
      const extension = path.extname(file.name).toLowerCase()

      if (!ALLOWED_EXTENSIONS.has(extension)) {
        return NextResponse.json(
          { error: `Unsupported file type: ${extension || "unknown"}` },
          { status: 400 },
        )
      }

      const fileName = `${Date.now()}-${crypto.randomUUID().slice(0, 8)}-${sanitizeBaseName(file.name)}${extension}`
      const filePath = path.join(uploadDir, fileName)
      const buffer = Buffer.from(await file.arrayBuffer())

      await fs.writeFile(filePath, buffer)
      uploadedFiles.push(`/uploads/${folder}/${fileName}`)
    }

    return NextResponse.json({ files: uploadedFiles })
  } catch {
    return NextResponse.json({ error: "Failed to upload files" }, { status: 500 })
  }
}
