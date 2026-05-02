import cabinViewerSeed from "../../public/data/cabin-viewer.json"
import homepageSettingsSeed from "../../public/data/homepage-settings.json"
import productsSeed from "../../public/data/products.json"
import projectsSeed from "../../public/data/projects.json"
import servicesSeed from "../../public/data/services.json"
import siteSettingsSeed from "../../public/data/site-settings.json"
import type { CabinViewerSettings } from "./cabin-viewer-schema"
import type { HomepageSettings } from "./homepage-settings-schema"
import type { MainCategory } from "./products"
import type { Project } from "./projects"
import type { Service } from "./services"
import type { SiteSettings } from "./site-settings-schema"

export const seedCabinViewerSettings = cabinViewerSeed as CabinViewerSettings
export const seedHomepageSettings = homepageSettingsSeed as HomepageSettings
export const seedProducts = productsSeed as MainCategory[]
export const seedProjects = projectsSeed as Project[]
export const seedServices = servicesSeed as Service[]
export const seedSiteSettings = siteSettingsSeed as SiteSettings
