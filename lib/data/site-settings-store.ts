import fs from "fs"
import path from "path"
import { cities as staticCities, type City } from "./cities"
import { defaultSiteSettings, type SiteSettings } from "./site-settings-schema"

const DATA_FILE = path.join(process.cwd(), "public", "data", "site-settings.json")

function ensureDataFile() {
  const dir = path.dirname(DATA_FILE)
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true })
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(defaultSiteSettings, null, 2), "utf-8")
  }
}

function mergeCityWithDefaults(city: Partial<City> | undefined, fallback: City): City {
  return {
    ...fallback,
    ...city,
    mapPosition: {
      ...fallback.mapPosition,
      ...(city?.mapPosition ?? {}),
    },
  }
}

function normalizeSettings(input: Partial<SiteSettings> | null | undefined): SiteSettings {
  const next = input ?? {}
  const incomingCities = Array.isArray(next.cities) ? next.cities : []

  return {
    contactHeroImage: next.contactHeroImage || defaultSiteSettings.contactHeroImage,
    contactPhone: next.contactPhone || defaultSiteSettings.contactPhone,
    contactEmail: next.contactEmail || defaultSiteSettings.contactEmail,
    whatsappNumber: next.whatsappNumber || defaultSiteSettings.whatsappNumber,
    cities: staticCities.map((fallback) => {
      const match = incomingCities.find((city) => city.slug === fallback.slug)
      return mergeCityWithDefaults(match, fallback)
    }),
  }
}

export function readSiteSettings(): SiteSettings {
  ensureDataFile()
  try {
    const raw = fs.readFileSync(DATA_FILE, "utf-8").trim()

    if (!raw) {
      return writeSiteSettings(defaultSiteSettings)
    }

    return normalizeSettings(JSON.parse(raw) as Partial<SiteSettings>)
  } catch {
    return writeSiteSettings(defaultSiteSettings)
  }
}

export function writeSiteSettings(settings: SiteSettings): SiteSettings {
  ensureDataFile()
  const normalized = normalizeSettings(settings)
  fs.writeFileSync(DATA_FILE, JSON.stringify(normalized, null, 2), "utf-8")
  return normalized
}

export function readManagedCities(): City[] {
  return readSiteSettings().cities
}

export function getManagedCityBySlug(slug: string): City | undefined {
  return readManagedCities().find((city) => city.slug === slug)
}
