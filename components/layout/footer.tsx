import Image from "next/image"
import Link from "next/link"
import { Phone, Mail, MapPin } from "lucide-react"
import type { Locale } from "@/lib/i18n"
import { readServices } from "@/lib/data/services-store"

interface FooterProps {
  locale: Locale
  dict: Record<string, any>
}

export function Footer({ locale, dict }: FooterProps) {
  const currentYear = new Date().getFullYear()
  const services = readServices()

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 pt-12 pb-4 lg:px-8 lg:pt-16 lg:pb-3">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <Link href={`/${locale}`} className="flex items-center gap-2">
              <Image
                src="/images/logo.png"
                alt="Hoist Infinity"
                width={44}
                height={44}
                className="w-11 h-11 object-contain"
              />
              <span className="text-lg font-bold tracking-wide">
                {locale === "ar" ? "هويست إنفينيتي" : "HOIST-INFINITY"}
              </span>
            </Link>
            <p className="text-sm text-primary-foreground/70 leading-relaxed">
              {dict.footer.description}
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-accent">
              {dict.footer.quickLinks}
            </h3>
            <nav className="flex flex-col gap-2">
              <Link
                href={`/${locale}`}
                className="text-sm text-primary-foreground/70 hover:text-accent transition-colors"
              >
                {dict.nav.home}
              </Link>
              <Link
                href={`/${locale}/about`}
                className="text-sm text-primary-foreground/70 hover:text-accent transition-colors"
              >
                {dict.nav.about}
              </Link>
              <Link
                href={`/${locale}/projects`}
                className="text-sm text-primary-foreground/70 hover:text-accent transition-colors"
              >
                {dict.nav.projects}
              </Link>
              <Link
                href={`/${locale}/contact`}
                className="text-sm text-primary-foreground/70 hover:text-accent transition-colors"
              >
                {dict.nav.contact}
              </Link>
              <Link
                href={`/${locale}/quote`}
                className="text-sm text-primary-foreground/70 hover:text-accent transition-colors"
              >
                {dict.nav.quote}
              </Link>
            </nav>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-accent">
              {dict.footer.ourServices}
            </h3>
            <nav className="flex flex-col gap-2">
              {services.map((service) => (
                <Link
                  key={service.slug}
                  href={`/${locale}/services/${service.slug}`}
                  className="text-sm text-primary-foreground/70 hover:text-accent transition-colors"
                >
                  {locale === "ar" ? service.titleAr : service.titleEn}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-accent">
              {dict.footer.contactUs}
            </h3>
            <div className="flex flex-col gap-3">
              <a
                href="tel:+966548764412"
                className="flex items-center gap-2 text-sm text-primary-foreground/70 hover:text-accent transition-colors"
              >
                <Phone className="w-4 h-4 shrink-0" />
                <span dir="ltr">+966 54 876 4412</span>
              </a>
              <a
                href="mailto:info@hoist-t.com"
                className="flex items-center gap-2 text-sm text-primary-foreground/70 hover:text-accent transition-colors"
              >
                <Mail className="w-4 h-4 shrink-0" />
                info@hoist-t.com
              </a>
              <div className="flex items-start gap-2 text-sm text-primary-foreground/70">
                <MapPin className="w-4 h-4 shrink-0 mt-0.5" />
                <span>
                  {locale === "ar"
                    ? "الرياض، جدة، الدمام، القصيم       المملكة العربية السعودية"
                    : "Riyadh, Jeddah, Dammam, Qassim - Saudi Arabia"}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-3 border-t border-primary-foreground/10 flex flex-col sm:flex-row items-center justify-between gap-1">
          <p className="text-xs text-primary-foreground/50">
            &copy; {currentYear} Hoist Infinity. {dict.footer.rights}.
          </p>
          <div className="flex items-center gap-4">
            <Link
              href={`/${locale}/privacy-policy`}
              className="text-xs text-primary-foreground/50 transition-colors hover:text-accent"
            >
              {dict.footer.privacy}
            </Link>
            <Link
              href={`/${locale}/terms-and-conditions`}
              className="text-xs text-primary-foreground/50 transition-colors hover:text-accent"
            >
              {dict.footer.terms}
            </Link>
          </div>
        </div>

        <div className="mt-4 border-t border-primary-foreground/10 pt-3 text-center">
          <a
            href="https://twins4tech.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-primary-foreground/55 transition-colors hover:text-accent"
          >
            {dict.footer.poweredBy}{" "}
            <span className="font-semibold text-primary-foreground">Twins Technology</span>
          </a>
        </div>
      </div>
    </footer>
  )
}
