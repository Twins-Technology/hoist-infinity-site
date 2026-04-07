import { NextRequest, NextResponse } from "next/server"
import { requireAdminAuth } from "@/lib/admin-auth"
import { normalizeProject, readProjects, writeProjects } from "@/lib/data/projects-store"

type Params = { params: Promise<{ slug: string }> }

export async function GET(req: NextRequest, { params }: Params) {
  const authResponse = await requireAdminAuth(req)
  if (authResponse) return authResponse

  const { slug } = await params
  const project = readProjects().find((item) => item.slug === slug)
  if (!project) return NextResponse.json({ error: "Not found" }, { status: 404 })
  return NextResponse.json(project)
}

export async function PUT(req: NextRequest, { params }: Params) {
  const authResponse = await requireAdminAuth(req)
  if (authResponse) return authResponse

  const { slug } = await params

  try {
    const body = await req.json()
    const projects = readProjects()
    const index = projects.findIndex((project) => project.slug === slug)
    if (index === -1) return NextResponse.json({ error: "Not found" }, { status: 404 })

    const nextSlug = typeof body.slug === "string" && body.slug.length > 0 ? body.slug : slug
    if (nextSlug !== slug && projects.some((project) => project.slug === nextSlug)) {
      return NextResponse.json({ error: "Project slug already exists" }, { status: 409 })
    }

    projects[index] = normalizeProject({
      ...projects[index],
      ...body,
      slug: nextSlug,
    })

    writeProjects(projects)
    return NextResponse.json(projects[index])
  } catch {
    return NextResponse.json({ error: "Failed to update project" }, { status: 500 })
  }
}

export async function DELETE(req: NextRequest, { params }: Params) {
  const authResponse = await requireAdminAuth(req)
  if (authResponse) return authResponse

  const { slug } = await params
  const projects = readProjects()
  const filtered = projects.filter((project) => project.slug !== slug)
  if (filtered.length === projects.length) {
    return NextResponse.json({ error: "Not found" }, { status: 404 })
  }

  writeProjects(filtered)
  return NextResponse.json({ success: true })
}
