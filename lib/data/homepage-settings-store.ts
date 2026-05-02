import fs from "fs"
import path from "path"
import { seedHomepageSettings } from "./data-seeds"
import {
  defaultHomepageSettings,
  defaultHomepageSectionOrder,
  type HomepageClient,
  type HomepageSettings,
  type HomepageCertificate,
  type HomepageInfoItem,
  type HomepageSectionId,
  type HomepageSlide,
  type HomepageStat,
  type LocalizedText,
} from "./homepage-settings-schema"

const DATA_FILE = path.join(process.cwd(), "public", "data", "homepage-settings.json")
const homepageFallbackSettings = normalizeHomepageSettings(seedHomepageSettings)

function ensureDataFile() {
  const dir = path.dirname(DATA_FILE)
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true })
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(seedHomepageSettings, null, 2), "utf-8")
  }
}

function mergeLocalized(input: Partial<LocalizedText> | undefined, fallback: LocalizedText): LocalizedText {
  return {
    ar: input?.ar ?? fallback.ar,
    en: input?.en ?? fallback.en,
  }
}

function mergeInfoItem(input: Partial<HomepageInfoItem> | undefined, fallback: HomepageInfoItem): HomepageInfoItem {
  return {
    title: mergeLocalized(input?.title, fallback.title),
    description: mergeLocalized(input?.description, fallback.description),
  }
}

function mergeSlide(input: Partial<HomepageSlide> | undefined, fallback: HomepageSlide): HomepageSlide {
  return {
    type: input?.type === "video" ? "video" : input?.type === "image" ? "image" : fallback.type,
    src: input?.src ?? fallback.src,
    title: mergeLocalized(input?.title, fallback.title),
    subtitle: mergeLocalized(input?.subtitle, fallback.subtitle),
  }
}

function getHeroSlideFallback(index: number): HomepageSlide {
  return (
    seedHomepageSettings.hero.slides[index] ??
    defaultHomepageSettings.hero.slides[index] ?? {
      type: "image",
      src: "/images/hero-elevator.jpg",
      title: {
        ar: `سلايد رئيسي ${index + 1}`,
        en: `Hero Slide ${index + 1}`,
      },
      subtitle: {
        ar: "أضف وصفاً مخصصاً لهذا السلايد.",
        en: "Add a custom subtitle for this slide.",
      },
    }
  )
}

function normalizeHeroSlides(input: HomepageSlide[] | undefined): HomepageSlide[] {
  if (!Array.isArray(input) || input.length === 0) {
    return defaultHomepageSettings.hero.slides.map((slide, index) =>
      mergeSlide(slide, getHeroSlideFallback(index)),
    )
  }

  return input.map((slide, index) => mergeSlide(slide, getHeroSlideFallback(index)))
}

function mergeStat(input: Partial<HomepageStat> | undefined, fallback: HomepageStat): HomepageStat {
  return {
    value: typeof input?.value === "number" ? input.value : fallback.value,
    suffix: input?.suffix ?? fallback.suffix,
    label: mergeLocalized(input?.label, fallback.label),
  }
}

function mergeCertificate(
  input: Partial<HomepageCertificate> | undefined,
  fallback: HomepageCertificate,
): HomepageCertificate {
  return {
    src: input?.src ?? fallback.src,
    title: mergeLocalized(input?.title, fallback.title),
    subtitle: mergeLocalized(input?.subtitle, fallback.subtitle),
  }
}

function mergeClient(input: Partial<HomepageClient> | undefined, fallback: HomepageClient): HomepageClient {
  return {
    name: mergeLocalized(input?.name, fallback.name),
    sector: mergeLocalized(input?.sector, fallback.sector),
    mark: input?.mark ?? fallback.mark,
    logoSrc: input?.logoSrc ?? fallback.logoSrc,
    accent: input?.accent ?? fallback.accent,
  }
}

function getClientFallback(index: number): HomepageClient {
  return (
    seedHomepageSettings.clients.cards[index] ??
    defaultHomepageSettings.clients.cards[index] ?? {
      name: {
        ar: `عميل ${index + 1}`,
        en: `Client ${index + 1}`,
      },
      sector: {
        ar: "قطاع العميل",
        en: "Client sector",
      },
      mark: `C${index + 1}`,
      logoSrc: "",
      accent: "#b5b835",
    }
  )
}

function normalizeClientCards(input: HomepageClient[] | undefined): HomepageClient[] {
  if (!Array.isArray(input) || input.length === 0) {
    return defaultHomepageSettings.clients.cards.map((card, index) =>
      mergeClient(card, getClientFallback(index)),
    )
  }

  return input.map((card, index) => mergeClient(card, getClientFallback(index)))
}

function isHomepageSectionId(value: string): value is HomepageSectionId {
  return (defaultHomepageSectionOrder as string[]).includes(value)
}

function normalizeHomepageSectionOrder(input: HomepageSectionId[] | undefined): HomepageSectionId[] {
  const requested = Array.isArray(input) ? input.filter(isHomepageSectionId) : []
  const unique: HomepageSectionId[] = []

  for (const section of requested) {
    if (!unique.includes(section)) unique.push(section)
  }

  for (const section of defaultHomepageSectionOrder) {
    if (!unique.includes(section)) unique.push(section)
  }

  return unique
}

function normalizeHomepageSettings(input: Partial<HomepageSettings> | undefined): HomepageSettings {
  const next = input ?? {}

  return {
    sectionOrder: normalizeHomepageSectionOrder(next.sectionOrder),
    hero: {
      ctaPrimary: mergeLocalized(next.hero?.ctaPrimary, seedHomepageSettings.hero.ctaPrimary),
      ctaSecondary: mergeLocalized(next.hero?.ctaSecondary, seedHomepageSettings.hero.ctaSecondary),
      phoneNumber: next.hero?.phoneNumber ?? seedHomepageSettings.hero.phoneNumber,
      slides: normalizeHeroSlides(next.hero?.slides),
    },
    stats: {
      items: seedHomepageSettings.stats.items.map((item, index) =>
        mergeStat(next.stats?.items?.[index], item),
      ),
    },
    overview: {
      badge: mergeLocalized(next.overview?.badge, seedHomepageSettings.overview.badge),
      title: mergeLocalized(next.overview?.title, seedHomepageSettings.overview.title),
      description: mergeLocalized(next.overview?.description, seedHomepageSettings.overview.description),
      imageAlt: mergeLocalized(next.overview?.imageAlt, seedHomepageSettings.overview.imageAlt),
      imageSrc: next.overview?.imageSrc ?? seedHomepageSettings.overview.imageSrc,
      imageTagline: mergeLocalized(next.overview?.imageTagline, seedHomepageSettings.overview.imageTagline),
      satisfactionValue: next.overview?.satisfactionValue ?? seedHomepageSettings.overview.satisfactionValue,
      satisfactionLabel: mergeLocalized(
        next.overview?.satisfactionLabel,
        seedHomepageSettings.overview.satisfactionLabel,
      ),
      items: seedHomepageSettings.overview.items.map((item, index) =>
        mergeInfoItem(next.overview?.items?.[index], item),
      ),
    },
    whyChooseUs: {
      title: mergeLocalized(next.whyChooseUs?.title, seedHomepageSettings.whyChooseUs.title),
      items: seedHomepageSettings.whyChooseUs.items.map((item, index) =>
        mergeInfoItem(next.whyChooseUs?.items?.[index], item),
      ),
    },
    certificates: {
      badge: mergeLocalized(next.certificates?.badge, seedHomepageSettings.certificates.badge),
      title: mergeLocalized(next.certificates?.title, seedHomepageSettings.certificates.title),
      description: mergeLocalized(next.certificates?.description, seedHomepageSettings.certificates.description),
      certBadge: mergeLocalized(next.certificates?.certBadge, seedHomepageSettings.certificates.certBadge),
      verifiedLabel: mergeLocalized(
        next.certificates?.verifiedLabel,
        seedHomepageSettings.certificates.verifiedLabel,
      ),
      autoPlayMs:
        typeof next.certificates?.autoPlayMs === "number"
          ? next.certificates.autoPlayMs
          : seedHomepageSettings.certificates.autoPlayMs,
      cards: seedHomepageSettings.certificates.cards.map((card, index) =>
        mergeCertificate(next.certificates?.cards?.[index], card),
      ),
    },
    clients: {
      badge: mergeLocalized(next.clients?.badge, seedHomepageSettings.clients.badge),
      title: mergeLocalized(next.clients?.title, seedHomepageSettings.clients.title),
      description: mergeLocalized(next.clients?.description, seedHomepageSettings.clients.description),
      autoPlayMs:
        typeof next.clients?.autoPlayMs === "number"
          ? next.clients.autoPlayMs
          : seedHomepageSettings.clients.autoPlayMs,
      cards: normalizeClientCards(next.clients?.cards),
    },
    sections: {
      services: {
        title: mergeLocalized(next.sections?.services?.title, seedHomepageSettings.sections.services.title),
        subtitle: mergeLocalized(
          next.sections?.services?.subtitle,
          seedHomepageSettings.sections.services.subtitle,
        ),
        learnMore: mergeLocalized(
          next.sections?.services?.learnMore,
          seedHomepageSettings.sections.services.learnMore,
        ),
      },
      projects: {
        title: mergeLocalized(next.sections?.projects?.title, seedHomepageSettings.sections.projects.title),
        subtitle: mergeLocalized(
          next.sections?.projects?.subtitle,
          seedHomepageSettings.sections.projects.subtitle,
        ),
        viewProject: mergeLocalized(
          next.sections?.projects?.viewProject,
          seedHomepageSettings.sections.projects.viewProject,
        ),
        allProjects: mergeLocalized(
          next.sections?.projects?.allProjects,
          seedHomepageSettings.sections.projects.allProjects,
        ),
      },
      cities: {
        title: mergeLocalized(next.sections?.cities?.title, seedHomepageSettings.sections.cities.title),
        subtitle: mergeLocalized(
          next.sections?.cities?.subtitle,
          seedHomepageSettings.sections.cities.subtitle,
        ),
        viewCity: mergeLocalized(
          next.sections?.cities?.viewCity,
          seedHomepageSettings.sections.cities.viewCity,
        ),
      },
      branches: {
        title: mergeLocalized(next.sections?.branches?.title, seedHomepageSettings.sections.branches.title),
        subtitle: mergeLocalized(
          next.sections?.branches?.subtitle,
          seedHomepageSettings.sections.branches.subtitle,
        ),
        mapHint: mergeLocalized(
          next.sections?.branches?.mapHint,
          seedHomepageSettings.sections.branches.mapHint,
        ),
        mainBadge: mergeLocalized(
          next.sections?.branches?.mainBadge,
          seedHomepageSettings.sections.branches.mainBadge,
        ),
        branchBadge: mergeLocalized(
          next.sections?.branches?.branchBadge,
          seedHomepageSettings.sections.branches.branchBadge,
        ),
        regionLabel: mergeLocalized(
          next.sections?.branches?.regionLabel,
          seedHomepageSettings.sections.branches.regionLabel,
        ),
        hoursLabel: mergeLocalized(
          next.sections?.branches?.hoursLabel,
          seedHomepageSettings.sections.branches.hoursLabel,
        ),
        openMap: mergeLocalized(
          next.sections?.branches?.openMap,
          seedHomepageSettings.sections.branches.openMap,
        ),
      },
      cta: {
        title: mergeLocalized(next.sections?.cta?.title, seedHomepageSettings.sections.cta.title),
        subtitle: mergeLocalized(next.sections?.cta?.subtitle, seedHomepageSettings.sections.cta.subtitle),
        button: mergeLocalized(next.sections?.cta?.button, seedHomepageSettings.sections.cta.button),
      },
      faq: {
        title: mergeLocalized(next.sections?.faq?.title, seedHomepageSettings.sections.faq.title),
        subtitle: mergeLocalized(next.sections?.faq?.subtitle, seedHomepageSettings.sections.faq.subtitle),
        items: seedHomepageSettings.sections.faq.items.map((item, index) => ({
          question: mergeLocalized(next.sections?.faq?.items?.[index]?.question, item.question),
          answer: mergeLocalized(next.sections?.faq?.items?.[index]?.answer, item.answer),
        })),
      },
    },
  }
}

export function readHomepageSettings(): HomepageSettings {
  ensureDataFile()
  try {
    const raw = fs.readFileSync(DATA_FILE, "utf-8").trim()

    if (!raw) {
      return writeHomepageSettings(seedHomepageSettings)
    }

    return normalizeHomepageSettings(JSON.parse(raw) as Partial<HomepageSettings>)
  } catch {
    return writeHomepageSettings(seedHomepageSettings)
  }
}

export function writeHomepageSettings(settings: HomepageSettings): HomepageSettings {
  ensureDataFile()
  const normalized = normalizeHomepageSettings(settings)
  fs.writeFileSync(DATA_FILE, JSON.stringify(normalized, null, 2), "utf-8")
  return normalized
}
