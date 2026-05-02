import fs from "fs"
import path from "path"
import { seedProjects } from "./data-seeds"
import {
  type Project,
  withProjectGallery,
  withProjectGalleryList,
} from "./projects"

const DATA_FILE = path.join(process.cwd(), "public", "data", "projects.json")

function ensureDataFile() {
  const dir = path.dirname(DATA_FILE)
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true })
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(
      DATA_FILE,
      JSON.stringify(withProjectGalleryList(seedProjects), null, 2),
      "utf-8"
    )
  }
}

export function readProjects(): Project[] {
  ensureDataFile()
  try {
    const raw = fs.readFileSync(DATA_FILE, "utf-8").trim()

    if (!raw) {
      writeProjects(seedProjects)
      return withProjectGalleryList(seedProjects)
    }

    return withProjectGalleryList(JSON.parse(raw) as Project[])
  } catch {
    writeProjects(seedProjects)
    return withProjectGalleryList(seedProjects)
  }
}

export function writeProjects(projects: Project[]): void {
  ensureDataFile()
  fs.writeFileSync(
    DATA_FILE,
    JSON.stringify(withProjectGalleryList(projects), null, 2),
    "utf-8"
  )
}

export function readProjectBySlug(slug: string): Project | undefined {
  return readProjects().find((project) => project.slug === slug)
}

export function readProjectsByCity(city: string): Project[] {
  return readProjects().filter((project) => project.city === city)
}

export function readProjectsByService(serviceSlug: string): Project[] {
  return readProjects().filter((project) => project.serviceSlug === serviceSlug)
}

export function normalizeProject(project: Project): Project {
  return withProjectGallery(project)
}
