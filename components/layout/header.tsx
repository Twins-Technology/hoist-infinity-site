'use client'

import { useState, useEffect } from "react"
import { usePathname } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import {
  BriefcaseBusiness,
  Download,
  Globe,
  Home,
  Info,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Package,
  Phone,
  Settings,
  X,
} from "lucide-react"
import { LanguageSwitcher } from "@/components/layout/language-switcher"
import { getAlternateLocale, type Locale } from "@/lib/i18n"

interface HeaderProps {
  locale: Locale
  dict: Record<string, any>
}

export function Header({ locale, dict }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const pathname = usePathname()
  const altLocale = getAlternateLocale(locale)
  const altPath = pathname.replace(`/${locale}`, `/${altLocale}`)
  const companyProfileHref = "/api/company-profile"

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10)
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [mobileOpen])

  const navLinks = [
    { href: `/${locale}`, label: dict.nav.home, icon: Home },
    { href: `/${locale}/services`, label: dict.nav.services, icon: Settings },
    { href: `/${locale}/products`, label: dict.nav.products, icon: Package },
    { href: `/${locale}/projects`, label: dict.nav.projects, icon: BriefcaseBusiness },
    { href: `/${locale}/about`, label: dict.nav.about, icon: Info },
    { href: `/${locale}/contact`, label: dict.nav.contact, icon: MapPin },
  ]

  const mobilePanelPosition = locale === "ar" ? "right-0 rounded-l-[2rem]" : "left-0 rounded-r-[2rem]"
  const mobilePanelAnimation = locale === "ar" ? "slide-in-from-right-10" : "slide-in-from-left-10"

  return (
    <>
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
            className="order-2 lg:order-1 flex items-center gap-3 hover:opacity-85 transition-opacity flex-shrink-0"
          >
            <div className="relative">
              <Image
                src="/images/logo.png"
                alt="Hoist Infinity"
                width={48}
                height={48}
                className="w-12 h-12 object-contain"
                priority
              />
            </div>
            <span
              className={`hidden sm:block whitespace-nowrap leading-none ${
                locale === "ar"
                  ? "font-arabic text-[0.92rem] font-extrabold tracking-[0.015em] text-primary"
                  : "text-[0.82rem] font-black uppercase tracking-[0.22em] text-primary"
              }`}
            >
              {locale === "ar" ? "هويست إنفينيتي" : "HOIST INFINITY"}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="order-3 hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-2 text-sm font-semibold transition-all duration-200 relative rounded-lg ${
                    isActive
                      ? "text-accent bg-accent/5"
                      : "text-gray-700 hover:text-gray-900 hover:bg-gray-50"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-1 left-4 right-4 h-1 bg-accent rounded-full"></span>
                  )}
                </Link>
              )
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="order-4 hidden lg:flex items-center gap-3">
            <a
              href={companyProfileHref}
              download
              className="inline-flex items-center gap-2 rounded-xl border border-accent/20 bg-accent/10 px-4 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-accent hover:text-primary"
            >
              <Download className="h-4 w-4" />
              {dict.nav.downloadProfile}
            </a>
            <LanguageSwitcher locale={locale} label={dict.nav.switchLang} />
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="order-1 lg:hidden inline-flex items-center justify-center h-12 w-12 rounded-2xl border border-white/70 bg-white/90 text-gray-700 shadow-sm backdrop-blur hover:bg-white transition-colors"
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
      </div>
    </header>
    {mobileOpen && (
      <div className="lg:hidden fixed inset-0 z-[70]">
        <button
          type="button"
          className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.05)_0%,rgba(14,24,40,0.08)_35%,rgba(14,24,40,0.18)_100%)] backdrop-blur-[1px]"
          aria-label={locale === "ar" ? "إغلاق القائمة" : "Close menu"}
          onClick={() => setMobileOpen(false)}
        />
        <aside
          className={`absolute inset-y-0 ${mobilePanelPosition} flex h-[100dvh] w-[80vw] max-w-[23rem] flex-col overflow-hidden bg-white px-5 pb-5 pt-5 shadow-[0_24px_80px_-28px_rgba(15,23,42,0.5)] animate-in fade-in ${mobilePanelAnimation} duration-300`}
        >
          <div className="flex items-start justify-between">
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-secondary text-primary shadow-sm transition-colors hover:bg-muted"
              aria-label={locale === "ar" ? "إغلاق القائمة" : "Close menu"}
            >
              <X className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-3">
              <div className="text-right">
                <h2 className="text-[1.8rem] font-extrabold leading-none text-primary">
                  {locale === "ar" ? "القائمة" : "Menu"}
                </h2>
                <p className="mt-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-accent/80">
                  Hoist Infinity
                </p>
              </div>
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent/10 ring-1 ring-accent/15">
                <Image
                  src="/images/logo.png"
                  alt="Hoist Infinity"
                  width={36}
                  height={36}
                  className="h-9 w-9 object-contain"
                />
              </div>
            </div>
          </div>

          <nav className="mt-6 flex flex-col">
            {navLinks.map((link) => {
              const isActive = pathname === link.href
              const Icon = link.icon

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`group flex items-center justify-between border-b border-border/70 py-3.5 text-[0.98rem] font-semibold transition-all ${
                    isActive
                      ? "text-accent"
                      : "text-primary hover:text-accent"
                  }`}
                >
                  <span>{link.label}</span>
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-2xl transition-colors ${
                      isActive ? "bg-accent/12 text-accent" : "bg-secondary text-primary/60 group-hover:bg-secondary"
                    }`}
                  >
                    <Icon className="h-[18px] w-[18px]" />
                  </span>
                </Link>
              )
            })}
          </nav>

          <div className="mt-5 rounded-[1.5rem] border border-accent/15 bg-gradient-to-br from-accent/10 via-white to-secondary p-3.5 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="relative h-12 w-12 overflow-hidden rounded-2xl bg-white ring-1 ring-accent/10">
                <Image
                  src="/images/hero-elevator.jpg"
                  alt="Hoist Infinity"
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <p className="text-[0.85rem] font-bold text-primary">
                  {locale === "ar" ? "حلول مصاعد وسلالم متحركة" : "Elevator & Escalator Solutions"}
                </p>
                <p className="mt-1 text-[0.72rem] leading-5 text-muted-foreground">
                  {locale === "ar"
                    ? "توريد وتركيب وصيانة باعتماد ألوان وهوية هويست إنفينيتي."
                    : "Supply, installation, and maintenance with Hoist Infinity branding."}
                </p>
              </div>
            </div>
          </div>

          <a
            href="tel:+966110000000"
            className="mt-5 flex items-center justify-center gap-3 rounded-2xl bg-accent px-4 py-3.5 text-base font-bold text-primary shadow-[0_18px_40px_-24px_rgba(183,148,24,1)] transition-transform hover:scale-[1.01]"
          >
            <Phone className="h-[18px] w-[18px]" />
            {dict.nav.callUs}
          </a>

          <div className="mt-auto pt-5">
            <div className="border-t border-border/80 pt-4">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-accent/10 ring-1 ring-accent/15">
                    <Image
                      src="/images/logo.png"
                      alt="Hoist Infinity"
                      width={26}
                      height={26}
                      className="h-[26px] w-[26px] object-contain"
                    />
                  </div>
                  <div>
                    <p className="text-[0.82rem] font-bold text-primary">
                      {locale === "ar" ? "تابعنا وتواصل معنا" : "Stay Connected"}
                    </p>
                    <p className="mt-0.5 text-[0.7rem] text-muted-foreground">
                      {locale === "ar" ? "واتساب، البريد، وتبديل اللغة" : "WhatsApp, email, and language"}
                    </p>
                  </div>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-end gap-2.5">
                <a
                  href="https://wa.me/966110000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#25D366] text-white shadow-sm transition-transform hover:scale-105"
                  aria-label={locale === "ar" ? "واتساب" : "WhatsApp"}
                >
                  <MessageCircle className="h-5 w-5" />
                </a>
                <a
                  href="mailto:info@hoist-t.com"
                  className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-sm transition-transform hover:scale-105"
                  aria-label={locale === "ar" ? "البريد الإلكتروني" : "Email"}
                >
                  <Mail className="h-[18px] w-[18px]" />
                </a>
                <a
                  href={companyProfileHref}
                  download
                  className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent text-primary shadow-sm transition-transform hover:scale-105"
                  aria-label={dict.nav.downloadProfile}
                >
                  <Download className="h-[18px] w-[18px]" />
                </a>
                <Link
                  href={altPath}
                  hrefLang={altLocale}
                  className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary text-primary shadow-sm ring-1 ring-border transition-transform hover:scale-105"
                  aria-label={dict.nav.switchLang}
                >
                  <Globe className="h-[18px] w-[18px]" />
                </Link>
              </div>
            </div>
          </div>
        </aside>
      </div>
    )}
    </>
  )
}
