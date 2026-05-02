"use client"

import { useState } from "react"
import Link from "next/link"
import {
  ArrowUpRight,
  Building2,
  Clock3,
  Mail,
  MapPin,
  Phone,
} from "lucide-react"
import type { Locale } from "@/lib/i18n"
import { getCityMapHref, type City } from "@/lib/data/cities"
import type { ResolvedHomepageSettings } from "@/lib/data/homepage-settings-schema"

interface BranchesMapProps {
  locale: Locale
  dict: Record<string, any>
  cities: City[]
  content?: ResolvedHomepageSettings["sections"]["branches"]
}

export function BranchesMap({ locale, dict, cities, content }: BranchesMapProps) {
  const defaultBranch = cities.find((city) => city.isHeadquarters) ?? cities[0]
  const [selectedSlug, setSelectedSlug] = useState(defaultBranch.slug)
  const selectedBranch = cities.find((city) => city.slug === selectedSlug) ?? defaultBranch

  const selectedName = locale === "ar" ? selectedBranch.nameAr : selectedBranch.nameEn
  const selectedDescription = locale === "ar" ? selectedBranch.descriptionAr : selectedBranch.descriptionEn
  const selectedAddress = locale === "ar" ? selectedBranch.addressAr : selectedBranch.addressEn
  const selectedRegion = locale === "ar" ? selectedBranch.regionAr : selectedBranch.regionEn
  const selectedHours = locale === "ar" ? selectedBranch.hoursAr : selectedBranch.hoursEn

  return (
    <section className="relative overflow-visible bg-secondary/35 py-20 lg:pb-36">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-foreground lg:text-4xl text-balance">
            {content?.title ?? dict.branches.title}
          </h2>
          <p className="mt-4 text-lg leading-8 text-muted-foreground">
            {content?.subtitle ?? dict.branches.subtitle}
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:mt-16 lg:translate-y-12 lg:grid-cols-2 lg:items-stretch">
          <div className="flex h-full flex-col overflow-hidden rounded-[2rem] border border-border/70 bg-white shadow-[0_34px_100px_-52px_rgba(0,0,0,0.58)]">
            <div className="border-b border-border/70 px-6 py-5">
              <div className="flex flex-wrap items-center gap-2.5">
                {cities.map((city) => {
                  const isActive = city.slug === selectedSlug
                  const cityName = locale === "ar" ? city.nameAr : city.nameEn

                  return (
                    <button
                      key={city.slug}
                      type="button"
                      onClick={() => setSelectedSlug(city.slug)}
                      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                        isActive
                          ? "bg-primary text-primary-foreground"
                          : "bg-secondary text-primary hover:bg-accent/20"
                      }`}
                    >
                      <span
                        className={`h-2.5 w-2.5 rounded-full ${
                          isActive ? "bg-accent" : "bg-accent/70"
                        }`}
                      />
                      {cityName}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="flex flex-1 p-6">
              <div className="relative min-h-[420px] flex-1 overflow-hidden rounded-[1.75rem] border border-primary/10 bg-[radial-gradient(circle_at_top_right,_rgba(181,184,53,0.14),_transparent_32%),linear-gradient(180deg,_#f8f7f0_0%,_#edf5f1_100%)]">
                <div className="absolute inset-0 opacity-40 [background-image:radial-gradient(rgba(2,83,71,0.08)_1px,transparent_1px)] [background-size:18px_18px]" />
                <svg
                  viewBox="0 0 660 520"
                  className="absolute inset-0 h-full w-full"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="branch-map-fill" x1="0%" x2="100%" y1="0%" y2="100%">
                      <stop offset="0%" stopColor="rgba(181,184,53,0.22)" />
                      <stop offset="48%" stopColor="rgba(255,255,255,0.96)" />
                      <stop offset="100%" stopColor="rgba(2,83,71,0.18)" />
                    </linearGradient>
                    <filter id="branch-map-shadow" x="-20%" y="-20%" width="140%" height="140%">
                      <feDropShadow dx="0" dy="16" stdDeviation="16" floodColor="rgba(15,23,42,0.16)" />
                    </filter>
                  </defs>
                  <ellipse
                    cx="330"
                    cy="430"
                    rx="186"
                    ry="38"
                    fill="rgba(2,83,71,0.07)"
                  />
                  <path
                    d="M182 118
                    L255 84
                    L350 70
                    L446 86
                    L526 136
                    L563 206
                    L566 278
                    L540 348
                    L490 417
                    L403 454
                    L300 464
                    L220 438
                    L160 388
                    L118 318
                    L102 232
                    L118 166
                    L182 118 Z"
                    fill="url(#branch-map-fill)"
                    filter="url(#branch-map-shadow)"
                    stroke="rgba(2,83,71,0.84)"
                    strokeWidth="9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M233 118
                    C270 150 293 190 302 234
                    M392 108
                    C431 151 452 211 454 290
                    M210 294
                    C294 286 377 286 462 294"
                    fill="none"
                    stroke="rgba(2,83,71,0.16)"
                    strokeWidth="7"
                    strokeDasharray="8 12"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M193 149
                    C251 170 299 205 338 245
                    C374 281 422 305 479 316"
                    fill="none"
                    stroke="rgba(255,255,255,0.62)"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <text
                    x="334"
                    y="308"
                    textAnchor="middle"
                    className="fill-primary/10 text-[38px] font-extrabold tracking-[0.16em]"
                  >
                    {locale === "ar" ? "السعودية" : "SAUDI"}
                  </text>
                </svg>

                <div className="absolute left-5 top-5 rounded-full border border-white/80 bg-white/88 px-4 py-2 text-xs font-bold tracking-[0.12em] text-primary shadow-sm backdrop-blur">
                  {locale === "ar" ? "خريطة الفروع" : "BRANCH MAP"}
                </div>

                <div className="absolute inset-x-5 bottom-5 rounded-2xl border border-white/70 bg-white/85 px-4 py-3 text-sm text-muted-foreground shadow-sm backdrop-blur">
                  {content?.mapHint ?? dict.branches.mapHint}
                </div>

                {cities.map((city) => {
                  const isActive = city.slug === selectedSlug
                  const cityName = locale === "ar" ? city.nameAr : city.nameEn

                  return (
                    <button
                      key={city.slug}
                      type="button"
                      onClick={() => setSelectedSlug(city.slug)}
                      className="group absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center"
                      style={{
                        left: `${city.mapPosition.x}%`,
                        top: `${city.mapPosition.y}%`,
                      }}
                      aria-label={cityName}
                    >
                      <span
                        className={`absolute left-1/2 top-1/2 h-9 w-9 -translate-x-1/2 -translate-y-1/2 rounded-full ${
                          isActive ? "animate-ping bg-accent/35" : "bg-transparent"
                        }`}
                      />
                      <span
                        className={`relative flex h-5 w-5 items-center justify-center rounded-full border-[3px] border-white shadow-[0_10px_24px_rgba(15,23,42,0.24)] transition-transform ${
                          isActive
                            ? "scale-110 bg-accent"
                            : "bg-primary group-hover:scale-105"
                        }`}
                      />
                      <span
                        className={`mt-2 inline-flex min-w-[88px] justify-center rounded-full border px-2.5 py-1 text-center text-[11px] font-bold shadow-sm transition-colors ${
                          isActive
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-white/80 bg-white/96 text-primary"
                        }`}
                      >
                        {cityName}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          <div className="flex">
            <div className="flex h-full w-full flex-col rounded-[2rem] border border-border/70 bg-white p-6 shadow-[0_34px_100px_-52px_rgba(0,0,0,0.58)]">
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                  <Building2 className="h-6 w-6" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-2xl font-bold text-foreground">
                      {selectedName}
                    </h3>
                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ${
                        selectedBranch.isHeadquarters
                          ? "bg-accent text-primary"
                          : "bg-secondary text-primary"
                      }`}
                    >
                      {selectedBranch.isHeadquarters
                        ? content?.mainBadge ?? dict.branches.mainBadge
                        : content?.branchBadge ?? dict.branches.branchBadge}
                    </span>
                  </div>
                  <p className="mt-3 text-base leading-8 text-muted-foreground">
                    {selectedDescription}
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-4">
                <div className="flex items-start gap-3 rounded-2xl bg-secondary/70 px-4 py-4">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      {dict.contact.addressLabel}
                    </p>
                    <p className="mt-1 text-sm leading-7 text-muted-foreground">
                      {selectedAddress}
                    </p>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl bg-secondary/70 px-4 py-4">
                    <div className="flex items-center gap-3">
                      <Phone className="h-5 w-5 text-accent" />
                      <p className="text-sm font-semibold text-foreground">
                        {dict.contact.phoneLabel}
                      </p>
                    </div>
                    <a
                      href={`tel:${selectedBranch.phone}`}
                      className="mt-3 block text-sm font-medium text-muted-foreground transition-colors hover:text-accent"
                      dir="ltr"
                    >
                      {selectedBranch.phone}
                    </a>
                  </div>

                  <div className="rounded-2xl bg-secondary/70 px-4 py-4">
                    <div className="flex items-center gap-3">
                      <Mail className="h-5 w-5 text-accent" />
                      <p className="text-sm font-semibold text-foreground">
                        {dict.contact.emailLabel}
                      </p>
                    </div>
                    <a
                      href="mailto:info@hoist-t.com"
                      className="mt-3 block text-sm font-medium text-muted-foreground transition-colors hover:text-accent"
                    >
                      info@hoist-t.com
                    </a>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl bg-secondary/70 px-4 py-4">
                    <div className="flex items-center gap-3">
                      <Building2 className="h-5 w-5 text-accent" />
                      <p className="text-sm font-semibold text-foreground">
                        {content?.regionLabel ?? dict.branches.regionLabel}
                      </p>
                    </div>
                    <p className="mt-3 text-sm leading-7 text-muted-foreground">
                      {selectedRegion}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-secondary/70 px-4 py-4">
                    <div className="flex items-center gap-3">
                      <Clock3 className="h-5 w-5 text-accent" />
                      <p className="text-sm font-semibold text-foreground">
                        {content?.hoursLabel ?? dict.branches.hoursLabel}
                      </p>
                    </div>
                    <p className="mt-3 text-sm leading-7 text-muted-foreground">
                      {selectedHours}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3 pt-2 lg:mt-auto">
                <a
                  href={getCityMapHref(selectedBranch)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-2xl bg-accent px-5 py-3 text-sm font-bold text-primary shadow-sm transition-colors hover:bg-accent/90"
                >
                  <ArrowUpRight className="h-4 w-4" />
                  {content?.openMap ?? dict.branches.openMap}
                </a>
                <Link
                  href={`/${locale}/city/${selectedBranch.slug}`}
                  className="inline-flex items-center gap-2 rounded-2xl border border-border bg-white px-5 py-3 text-sm font-bold text-primary transition-colors hover:bg-secondary"
                >
                  <MapPin className="h-4 w-4" />
                  {dict.cities.viewCity}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
