import fs from "fs"
import path from "path"
import { seedServices } from "./data-seeds"
import type { Service } from "./services"

const DATA_FILE = path.join(process.cwd(), "public", "data", "services.json")

function ensureDataFile() {
  const dir = path.dirname(DATA_FILE)
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true })
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(seedServices, null, 2), "utf-8")
  }
}

function slugify(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
}

function normalizeList(input: unknown): string[] {
  if (Array.isArray(input)) {
    return input.map((item) => String(item).trim()).filter(Boolean)
  }

  if (typeof input === "string") {
    return input
      .split(/\r?\n/)
      .map((item) => item.trim())
      .filter(Boolean)
  }

  return []
}

export function normalizeService(service: Partial<Service>): Service {
  return {
    slug: slugify(service.slug ?? service.titleEn ?? ""),
    icon: service.icon ?? "building",
    image: service.image ?? "",
    titleAr: service.titleAr ?? "",
    titleEn: service.titleEn ?? "",
    descriptionAr: service.descriptionAr ?? "",
    descriptionEn: service.descriptionEn ?? "",
    overviewAr: service.overviewAr ?? "",
    overviewEn: service.overviewEn ?? "",
    capabilitiesAr: normalizeList(service.capabilitiesAr),
    capabilitiesEn: normalizeList(service.capabilitiesEn),
    safetyAr: service.safetyAr ?? "",
    safetyEn: service.safetyEn ?? "",
  }
}

export function readServices(): Service[] {
  ensureDataFile()
  try {
    const raw = fs.readFileSync(DATA_FILE, "utf-8").trim()

    if (!raw) {
      writeServices(seedServices)
      return seedServices.map((service) => normalizeService(service))
    }

    const parsed = JSON.parse(raw) as Partial<Service>[]
    if (!Array.isArray(parsed)) {
      writeServices(seedServices)
      return seedServices.map((service) => normalizeService(service))
    }

    return parsed.map((service) => normalizeService(service))
  } catch {
    writeServices(seedServices)
    return seedServices.map((service) => normalizeService(service))
  }
}

export function writeServices(services: Service[]): Service[] {
  ensureDataFile()
  const normalized = services.map((service) => normalizeService(service))
  fs.writeFileSync(DATA_FILE, JSON.stringify(normalized, null, 2), "utf-8")
  return normalized
}

export function readServiceBySlug(slug: string): Service | undefined {
  return readServices().find((service) => service.slug === slug)
}

export function getServiceTitle(service: Service, locale: string): string {
  return locale === "ar" ? service.titleAr : service.titleEn
}

export function getServiceDescription(service: Service, locale: string): string {
  return locale === "ar" ? service.descriptionAr : service.descriptionEn
}
