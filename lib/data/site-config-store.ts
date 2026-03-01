import fs from "fs"
import path from "path"

export interface NavLink {
  labelEn: string
  labelAr: string
  href: string
}

export interface ContactInfo {
  phone: string
  email: string
  addressEn: string
  addressAr: string
}

export interface HeaderConfig {
  logoAlt: string
  brandNameEn: string
  brandNameAr: string
  navLinksEn: NavLink[]
  navLinksAr: NavLink[]
}

export interface FooterConfig {
  descriptionEn: string
  descriptionAr: string
  contactInfo: ContactInfo
  showServices: boolean
  socialLinks: Array<{ platform: string; url: string }>
  copyrightText: string
}

export interface SiteConfig {
  header: HeaderConfig
  footer: FooterConfig
  updatedAt: string
}

const CONFIG_FILE = path.join(process.cwd(), "public", "data", "site-config.json")

const DEFAULT_CONFIG: SiteConfig = {
  header: {
    logoAlt: "Hoist Infinity",
    brandNameEn: "HOIST",
    brandNameAr: "هويست إنفينيتي",
    navLinksEn: [
      { labelEn: "Home", labelAr: "الرئيسية", href: "/" },
      { labelEn: "Services", labelAr: "الخدمات", href: "/services" },
      { labelEn: "Projects", labelAr: "المشاريع", href: "/projects" },
      { labelEn: "Products", labelAr: "المنتجات", href: "/products" },
      { labelEn: "About", labelAr: "عن الشركة", href: "/about" },
      { labelEn: "Contact", labelAr: "اتصل بنا", href: "/contact" },
    ],
    navLinksAr: [
      { labelEn: "Home", labelAr: "الرئيسية", href: "/" },
      { labelEn: "Services", labelAr: "الخدمات", href: "/services" },
      { labelEn: "Projects", labelAr: "المشاريع", href: "/projects" },
      { labelEn: "Products", labelAr: "المنتجات", href: "/products" },
      { labelEn: "About", labelAr: "عن الشركة", href: "/about" },
      { labelEn: "Contact", labelAr: "اتصل بنا", href: "/contact" },
    ],
  },
  footer: {
    descriptionEn:
      "Leading provider of elevator systems, escalators, and building solutions in Saudi Arabia.",
    descriptionAr:
      "الموفر الرائد لأنظمة المصاعد والسلالم المتحركة وحلول البناء في المملكة العربية السعودية.",
    contactInfo: {
      phone: "+966 11 000 0000",
      email: "info@hoist-t.com",
      addressEn: "Riyadh, Jeddah, Dammam - Saudi Arabia",
      addressAr: "الرياض، جدة، الدمام - المملكة العربية السعودية",
    },
    showServices: true,
    socialLinks: [],
    copyrightText: "Hoist Infinity. All rights reserved.",
  },
  updatedAt: new Date().toISOString(),
}

function ensureConfigFile(): void {
  const dir = path.dirname(CONFIG_FILE)
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true })
  if (!fs.existsSync(CONFIG_FILE)) {
    fs.writeFileSync(
      CONFIG_FILE,
      JSON.stringify(DEFAULT_CONFIG, null, 2),
      "utf-8"
    )
  }
}

export function readConfig(): SiteConfig {
  ensureConfigFile()
  const raw = fs.readFileSync(CONFIG_FILE, "utf-8")
  return JSON.parse(raw) as SiteConfig
}

export function writeConfig(config: SiteConfig): void {
  ensureConfigFile()
  config.updatedAt = new Date().toISOString()
  fs.writeFileSync(CONFIG_FILE, JSON.stringify(config, null, 2), "utf-8")
}
