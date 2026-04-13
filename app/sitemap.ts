import type { MetadataRoute } from "next"
import { locales } from "@/lib/i18n"
import { cities } from "@/lib/data/cities"
import { readServices } from "@/lib/data/services-store"
import { readProjects } from "@/lib/data/projects-store"

const BASE_URL = "https://hoist-t.com"

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = []
  const services = readServices()
  const projects = readProjects()

  // Static pages
  const staticPages = [
    "",
    "/services",
    "/3d-cabin",
    "/projects",
    "/about",
    "/contact",
    "/quote",
    "/privacy-policy",
    "/terms-and-conditions",
  ]

  for (const locale of locales) {
    for (const page of staticPages) {
      entries.push({
        url: `${BASE_URL}/${locale}${page}`,
        lastModified: new Date(),
        changeFrequency: page === "" ? "weekly" : "monthly",
        priority: page === "" ? 1.0 : 0.8,
        alternates: {
          languages: {
            ar: `${BASE_URL}/ar${page}`,
            en: `${BASE_URL}/en${page}`,
          },
        },
      })
    }
  }

  // Service pages
  for (const locale of locales) {
    for (const service of services) {
      entries.push({
        url: `${BASE_URL}/${locale}/services/${service.slug}`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.7,
        alternates: {
          languages: {
            ar: `${BASE_URL}/ar/services/${service.slug}`,
            en: `${BASE_URL}/en/services/${service.slug}`,
          },
        },
      })
    }
  }

  // Project pages
  for (const locale of locales) {
    for (const project of projects) {
      entries.push({
        url: `${BASE_URL}/${locale}/projects/${project.slug}`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.6,
        alternates: {
          languages: {
            ar: `${BASE_URL}/ar/projects/${project.slug}`,
            en: `${BASE_URL}/en/projects/${project.slug}`,
          },
        },
      })
    }
  }

  // City pages
  for (const locale of locales) {
    for (const city of cities) {
      entries.push({
        url: `${BASE_URL}/${locale}/city/${city.slug}`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.8,
        alternates: {
          languages: {
            ar: `${BASE_URL}/ar/city/${city.slug}`,
            en: `${BASE_URL}/en/city/${city.slug}`,
          },
        },
      })
    }
  }

  return entries
}
