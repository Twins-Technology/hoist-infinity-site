import fs from "fs"
import path from "path"
import { cities as staticCities, type City } from "./cities"
import { seedSiteSettings } from "./data-seeds"
import { defaultSiteSettings, type SiteSettings } from "./site-settings-schema"

const DATA_FILE = path.join(process.cwd(), "public", "data", "site-settings.json")

function ensureDataFile() {
  const dir = path.dirname(DATA_FILE)
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true })
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(seedSiteSettings, null, 2), "utf-8")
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
  const fallbackCities = (seedSiteSettings.cities?.length ? seedSiteSettings.cities : staticCities).map((city) =>
    mergeCityWithDefaults(city, staticCities.find((fallback) => fallback.slug === city.slug) ?? city),
  )

  return {
    contactHeroImage: next.contactHeroImage || seedSiteSettings.contactHeroImage || defaultSiteSettings.contactHeroImage,
    contactPhone: next.contactPhone || seedSiteSettings.contactPhone || defaultSiteSettings.contactPhone,
    contactEmail: next.contactEmail || seedSiteSettings.contactEmail || defaultSiteSettings.contactEmail,
    whatsappNumber: next.whatsappNumber || seedSiteSettings.whatsappNumber || defaultSiteSettings.whatsappNumber,
    cities: fallbackCities.map((fallback) => {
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
      return writeSiteSettings(seedSiteSettings)
    }

    return normalizeSettings(JSON.parse(raw) as Partial<SiteSettings>)
  } catch {
    return writeSiteSettings(seedSiteSettings)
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
