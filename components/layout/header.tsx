'use client'

import { useState, useEffect } from "react"
import { usePathname } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { LanguageSwitcher } from "@/components/layout/language-switcher"
import type { Locale } from "@/lib/i18n"
import type { HeaderConfig } from "@/lib/data/site-config-store"

interface HeaderProps {
  locale: Locale
  dict: Record<string, any>
  config?: HeaderConfig
}

export function Header({ locale, dict, config }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10)
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Use CMS config or fallback to dict
  const brandName = locale === "ar" ? config?.brandNameAr : config?.brandNameEn
  const navLinks = locale === "ar" ? config?.navLinksAr : config?.navLinksEn
  
  const defaultNavLinks = [
    { href: `/${locale}`, label: dict.nav.home, labelEn: "Home", labelAr: "الرئيسية" },
    { href: `/${locale}/services`, label: dict.nav.services, labelEn: "Services", labelAr: "الخدمات" },
    { href: `/${locale}/projects`, label: dict.nav.projects, labelEn: "Projects", labelAr: "المشاريع" },
    { href: `/${locale}/products`, label: dict.nav.products, labelEn: "Products", labelAr: "المنتجات" },
    { href: `/${locale}/about`, label: dict.nav.about, labelEn: "About", labelAr: "عن الشركة" },
    { href: `/${locale}/contact`, label: dict.nav.contact, labelEn: "Contact", labelAr: "اتصل بنا" },
  ]

  const displayNavLinks = navLinks || defaultNavLinks

  return (
    <header 
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? "bg-white shadow-lg border-b border-gray-100" 
          : "bg-white border-b border-gray-100 shadow-md"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          {/* Logo Section */}
          <Link 
            href={`/${locale}`} 
            className="flex items-center gap-3 hover:opacity-85 transition-opacity flex-shrink-0"
          >
            <div className="relative">
              <Image
                src="/images/logo.png"
                alt={config?.logoAlt || "Hoist Infinity"}
                width={48}
                height={48}
                className="w-12 h-12 object-contain"
                priority
              />
            </div>
            <div className="hidden sm:flex flex-col">
              <span className="text-lg font-bold text-gray-900 tracking-tight">
                {brandName || (locale === "ar" ? "هويست إنفينيتي" : "HOIST")}
              </span>
              <span className="text-xs font-semibold text-accent tracking-wider">
                {locale === "ar" ? "إنفينيتي" : "INFINITY"}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {displayNavLinks.map((link: any) => {
              const href = link.href?.startsWith("/") ? `/${locale}${link.href}` : `/${locale}${link.href || ""}`
              const isActive = pathname === href
              const label = link.label || (locale === "ar" ? link.labelAr : link.labelEn)
              
              return (
                <Link
                  key={link.href}
                  href={href}
                  className={`px-4 py-2 text-sm font-semibold transition-all duration-200 relative rounded-lg ${
                    isActive
                      ? "text-accent bg-accent/5"
                      : "text-gray-700 hover:text-gray-900 hover:bg-gray-50"
                  }`}
                >
                  {label}
                  {isActive && (
                    <span className="absolute bottom-1 left-4 right-4 h-1 bg-accent rounded-full"></span>
                  )}
                </Link>
              )
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-4">
            <LanguageSwitcher locale={locale} label={dict.nav.switchLang} />
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden inline-flex items-center justify-center p-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-gray-100 pt-4 animate-in fade-in slide-in-from-top-2">
            <nav className="flex flex-col gap-2 mb-4">
              {displayNavLinks.map((link: any) => {
                const href = link.href?.startsWith("/") ? `/${locale}${link.href}` : `/${locale}${link.href || ""}`
                const isActive = pathname === href
                const label = link.label || (locale === "ar" ? link.labelAr : link.labelEn)
                
                return (
                  <Link
                    key={link.href}
                    href={href}
                    onClick={() => setMobileOpen(false)}
                    className={`px-4 py-3 text-sm font-semibold rounded-lg transition-colors ${
                      isActive
                        ? "bg-accent/10 text-accent"
                        : "text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    {label}
                  </Link>
                )
              })}
            </nav>
            <div className="border-t border-gray-100 pt-4">
              <LanguageSwitcher locale={locale} label={dict.nav.switchLang} />
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
