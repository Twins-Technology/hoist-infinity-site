"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Menu, X, Phone, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { LanguageSwitcher } from "@/components/layout/language-switcher"
import type { Locale } from "@/lib/i18n"
import { trackPhoneClick } from "@/lib/analytics"

interface HeaderProps {
  locale: Locale
  dict: Record<string, any>
}

export function Header({ locale, dict }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navLinks = [
    { href: `/${locale}`, label: dict.nav.home },
    { href: `/${locale}/services`, label: dict.nav.services },
    { href: `/${locale}/projects`, label: dict.nav.projects },
    { href: `/${locale}/products`, label: dict.nav.products },
    { href: `/${locale}/about`, label: dict.nav.about },
    { href: `/${locale}/contact`, label: dict.nav.contact },
  ]

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-card/95 backdrop-blur-md shadow-md border-b border-border"
          : "bg-white/50 backdrop-blur-md shadow-sm"
      }`}
    >
      <div className="mx-auto max-w-7xl flex items-center justify-between px-4 py-3 lg:px-8">
        {/* Logo */}
        <Link href={`/${locale}`} className="flex items-center gap-2">
          <Image
            src="/images/logo.png"
            alt="Hoist Infinity"
            width={44}
            height={44}
            className="w-11 h-11 object-contain"
            priority
          />
          <span className="text-lg font-bold text-foreground tracking-wide">
            {locale === "ar" ? "هويست إنفينيتي" : "HOIST-INFINITY"}
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="px-3 py-2 text-sm font-bold text-foreground hover:text-accent transition-colors rounded-md hover:bg-accent/10"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-3">
          <LanguageSwitcher locale={locale} label={dict.nav.switchLang} />
          <a
            href="tel:+966110000000"
            onClick={() => trackPhoneClick()}
            className="flex items-center gap-2 text-sm font-bold text-foreground hover:text-accent transition-colors"
          >
            <Phone className="w-4 h-4" />
            <span dir="ltr">+966 11 000 0000</span>
          </a>
          <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold">
            <Link href={`/${locale}/quote`}>{dict.nav.quote}</Link>
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden p-2 text-foreground"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="lg:hidden bg-card border-t border-border shadow-lg">
          <nav className="flex flex-col px-4 py-4 gap-1" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-4 py-3 text-sm font-bold text-foreground hover:text-accent hover:bg-accent/10 rounded-md transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <hr className="my-2 border-border" />
            <div className="flex items-center justify-between px-4 py-2">
              <LanguageSwitcher locale={locale} label={dict.nav.switchLang} />
              <a
                href="tel:+966110000000"
                onClick={() => trackPhoneClick()}
                className="flex items-center gap-2 text-sm text-foreground/80"
              >
                <Phone className="w-4 h-4" />
                <span dir="ltr">+966 11 000 0000</span>
              </a>
            </div>
            <Button
              asChild
              className="mx-4 mt-2 bg-accent text-accent-foreground hover:bg-accent/90 font-semibold"
            >
              <Link href={`/${locale}/quote`} onClick={() => setMobileOpen(false)}>
                {dict.nav.quote}
              </Link>
            </Button>
          </nav>
        </div>
      )}
    </header>
  )
}
