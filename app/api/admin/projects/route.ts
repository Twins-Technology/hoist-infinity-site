import { NextRequest, NextResponse } from "next/server"
import { requireAdminAuth } from "@/lib/admin-auth"
import { readProjects, writeProjects, normalizeProject } from "@/lib/data/projects-store"
import type { Project } from "@/lib/data/projects"

export async function GET(req: NextRequest) {
  const authResponse = await requireAdminAuth(req)
  if (authResponse) return authResponse

  try {
    return NextResponse.json(readProjects())
  } catch {
    return NextResponse.json({ error: "Failed to read projects" }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  const authResponse = await requireAdminAuth(req)
  if (authResponse) return authResponse

  try {
    const body = normalizeProject((await req.json()) as Project)
    if (!body.slug || !body.titleEn) {
      return NextResponse.json({ error: "slug and titleEn are required" }, { status: 400 })
    }

    const projects = readProjects()
    if (projects.some((project) => project.slug === body.slug)) {
      return NextResponse.json({ error: "Project slug already exists" }, { status: 409 })
    }

    projects.push(body)
    writeProjects(projects)
    return NextResponse.json(body, { status: 201 })
  } catch {
    return NextResponse.json({ error: "Failed to create project" }, { status: 500 })
  }
}
