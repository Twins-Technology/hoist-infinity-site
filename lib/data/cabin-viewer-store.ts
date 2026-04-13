import fs from "fs"
import path from "path"
import {
  defaultCabinViewerSettings,
  type CabinViewerModel,
  type CabinViewerSettings,
  type LocalizedText,
} from "./cabin-viewer-schema"

const DATA_FILE = path.join(process.cwd(), "public", "data", "cabin-viewer.json")

function ensureDataFile() {
  const dir = path.dirname(DATA_FILE)
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true })
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(defaultCabinViewerSettings, null, 2), "utf-8")
  }
}

function normalizeLocalizedText(
  input: Partial<LocalizedText> | null | undefined,
  fallback: LocalizedText
): LocalizedText {
  return {
    ar: typeof input?.ar === "string" ? input.ar : fallback.ar,
    en: typeof input?.en === "string" ? input.en : fallback.en,
  }
}

function normalizeModelId(value: string | undefined, index: number) {
  const normalized = (value ?? "")
    .toLowerCase()
    .replace(/[^a-z0-9-_]/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")

  return normalized || `cabin-${index + 1}`
}

function normalizeAccent(value: string | undefined, fallback: string) {
  return /^#(?:[0-9a-f]{3}){1,2}$/i.test(value ?? "") ? (value as string) : fallback
}

function normalizeModel(
  input: Partial<CabinViewerModel> | null | undefined,
  index: number
): CabinViewerModel {
  const fallbackTitle = {
    ar: `كابينة ${index + 1}`,
    en: `Cabin ${index + 1}`,
  }

  return {
    id: normalizeModelId(input?.id, index),
    title: normalizeLocalizedText(input?.title, fallbackTitle),
    description: normalizeLocalizedText(input?.description, {
      ar: "صف وصفًا مختصرًا لهذا النموذج ليساعد المستخدم على اختيار الكابينة المناسبة.",
      en: "Add a short description for this model to help visitors understand the cabin design.",
    }),
    src: typeof input?.src === "string" ? input.src : "",
    poster: typeof input?.poster === "string" ? input.poster : "",
    accent: normalizeAccent(input?.accent, "#B5B835"),
  }
}

function dedupeModels(models: CabinViewerModel[]) {
  const seen = new Set<string>()

  return models.filter((model) => {
    if (seen.has(model.id)) {
      return false
    }

    seen.add(model.id)
    return true
  })
}

function clampNumber(value: number | undefined, fallback: number, min: number, max: number) {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    return fallback
  }

  return Math.min(max, Math.max(min, value))
}

function normalizeSettings(input: Partial<CabinViewerSettings> | null | undefined): CabinViewerSettings {
  const next = input ?? {}
  const incomingModels = Array.isArray(next.models) ? next.models : []
  const models = dedupeModels(incomingModels.map((model, index) => normalizeModel(model, index)))
  const defaultModelId =
    typeof next.defaultModelId === "string" && models.some((model) => model.id === next.defaultModelId)
      ? next.defaultModelId
      : (models[0]?.id ?? "")

  return {
    eyebrow: normalizeLocalizedText(next.eyebrow, defaultCabinViewerSettings.eyebrow),
    title: normalizeLocalizedText(next.title, defaultCabinViewerSettings.title),
    subtitle: normalizeLocalizedText(next.subtitle, defaultCabinViewerSettings.subtitle),
    splashTitle: normalizeLocalizedText(next.splashTitle, defaultCabinViewerSettings.splashTitle),
    splashSubtitle: normalizeLocalizedText(next.splashSubtitle, defaultCabinViewerSettings.splashSubtitle),
    emptyTitle: normalizeLocalizedText(next.emptyTitle, defaultCabinViewerSettings.emptyTitle),
    emptySubtitle: normalizeLocalizedText(next.emptySubtitle, defaultCabinViewerSettings.emptySubtitle),
    defaultModelId,
    autoRotate: typeof next.autoRotate === "boolean" ? next.autoRotate : defaultCabinViewerSettings.autoRotate,
    cameraControls:
      typeof next.cameraControls === "boolean"
        ? next.cameraControls
        : defaultCabinViewerSettings.cameraControls,
    exposure: clampNumber(next.exposure, defaultCabinViewerSettings.exposure, 0.4, 2.4),
    shadowIntensity: clampNumber(
      next.shadowIntensity,
      defaultCabinViewerSettings.shadowIntensity,
      0,
      2
    ),
    models,
  }
}

export function readCabinViewerSettings(): CabinViewerSettings {
  ensureDataFile()

  try {
    const raw = fs.readFileSync(DATA_FILE, "utf-8").trim()

    if (!raw) {
      return writeCabinViewerSettings(defaultCabinViewerSettings)
    }

    return normalizeSettings(JSON.parse(raw) as Partial<CabinViewerSettings>)
  } catch {
    return writeCabinViewerSettings(defaultCabinViewerSettings)
  }
}

export function writeCabinViewerSettings(settings: CabinViewerSettings): CabinViewerSettings {
  ensureDataFile()
  const normalized = normalizeSettings(settings)
  fs.writeFileSync(DATA_FILE, JSON.stringify(normalized, null, 2), "utf-8")
  return normalized
}
