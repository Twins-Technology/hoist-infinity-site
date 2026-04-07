import { cities, type City } from "./cities"

export interface SiteSettings {
  contactHeroImage: string
  contactPhone: string
  contactEmail: string
  whatsappNumber: string
  cities: City[]
}

export const defaultSiteSettings: SiteSettings = {
  contactHeroImage: "/images/hero-elevator.jpg",
  contactPhone: "+966 11 000 0000",
  contactEmail: "info@hoist-t.com",
  whatsappNumber: "966110000000",
  cities,
}
