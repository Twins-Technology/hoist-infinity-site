import Image from "next/image"
import Link from "next/link"
import { Phone, Mail, MapPin } from "lucide-react"
import { BrandLockup } from "@/components/layout/brand-lockup"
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
    <footer className="overflow-hidden">
      <div className="relative overflow-hidden bg-[#1c1a17] text-primary-foreground">
        <div className="pointer-events-none absolute inset-0">
          <Image
            src="/images/riyadh-skyline.png"
            alt={locale === "ar" ? "أفق الرياض يعكس جمال المملكة العربية السعودية" : "Riyadh skyline reflecting the beauty of Saudi Arabia"}
            fill
            sizes="100vw"
            className="object-contain object-bottom opacity-[0.56]"
          />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 pb-10 pt-14 lg:px-8 lg:pb-12 lg:pt-20">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {/* Brand */}
            <div className="space-y-4">
              <Link href={`/${locale}`} className="flex items-center gap-[3px]">
                <Image
                  src="/images/logo.png"
                  alt="Hoist Infinity"
                  width={52}
                  height={52}
                  className="object-contain"
                />
                <BrandLockup
                  locale={locale}
                  logoHeight={44}
                  variant="footer"
                  className={locale === "ar" ? "[margin-inline-start:-6px]" : ""}
                />
              </Link>
              <p className="text-[0.98rem] font-semibold leading-relaxed text-primary-foreground/78">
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
                  href={`/${locale}/3d-cabin`}
                  className="text-sm text-primary-foreground/70 hover:text-accent transition-colors"
                >
                  {dict.nav.cabin3d}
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
                  className="flex items-center gap-2 text-[0.98rem] font-semibold text-primary-foreground/78 transition-colors hover:text-accent"
                >
                  <Phone className="w-4 h-4 shrink-0" />
                  <span dir="ltr">+966 54 876 4412</span>
                </a>
                <a
                  href="tel:920034029"
                  className="flex items-center gap-2 text-[0.98rem] font-semibold text-primary-foreground/78 transition-colors hover:text-accent"
                >
                  <Phone className="w-4 h-4 shrink-0" />
                  <span dir="ltr">920034029</span>
                </a>
                <a
                  href="mailto:info@hoist-t.com"
                  className="flex items-center gap-2 text-[0.98rem] font-semibold text-primary-foreground/78 transition-colors hover:text-accent"
                >
                  <Mail className="w-4 h-4 shrink-0" />
                  info@hoist-t.com
                </a>
                <div className="flex items-start gap-2 text-[0.98rem] font-semibold text-primary-foreground/78">
                  <MapPin className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>
                    {locale === "ar"
                      ? "الرياض، جدة، الدمام، القصيم       المملكة العربية السعودية"
                      : "Riyadh, Jeddah, Dammam, Qassim - Saudi Arabia"}
                  </span>
                </div>
              </div>
            </div>

            {/* QR Code */}
            <div className="space-y-4 xl:justify-self-end">
              <div className="inline-flex overflow-hidden rounded-[1.5rem] border border-white/16 bg-white/96 p-2 shadow-[0_24px_50px_-30px_rgba(0,0,0,0.55)] ring-1 ring-accent/12">
                <Image
                  src="/images/hoist-qr.png"
                  alt={locale === "ar" ? "رمز QR لهويست إنفينيتي" : "Hoist Infinity QR code"}
                  width={168}
                  height={168}
                  className="h-40 w-40 rounded-[1.1rem] object-contain"
                />
              </div>
            </div>
          </div>

        </div>
      </div>

      <div className="border-t border-border bg-background">
        <div className="mx-auto max-w-7xl px-4 py-3 lg:px-8">
          <div className="flex flex-col items-center gap-2 text-center md:grid md:grid-cols-[1fr_auto_1fr] md:items-center">
            <p className="text-xs text-muted-foreground md:justify-self-start">
              &copy; {currentYear} Hoist Infinity. {dict.footer.rights}.
            </p>
            <a
              href="https://twins4tech.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-muted-foreground transition-colors hover:text-accent md:justify-self-center"
            >
              {dict.footer.poweredBy}{" "}
              <span className="font-semibold text-foreground">Twins Technology</span>
            </a>
            <div className="flex items-center gap-4 md:justify-self-end">
              <Link
                href={`/${locale}/privacy-policy`}
                className="text-xs text-muted-foreground transition-colors hover:text-accent"
              >
                {dict.footer.privacy}
              </Link>
              <Link
                href={`/${locale}/terms-and-conditions`}
                className="text-xs text-muted-foreground transition-colors hover:text-accent"
              >
                {dict.footer.terms}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
