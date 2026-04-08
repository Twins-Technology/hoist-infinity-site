'use client'

import { useState } from "react"
import Image from "next/image"
import { ChevronRight, ChevronLeft, Building2, Shield, Zap, Cog, Layers, DoorOpen, Cpu, Camera, KeyRound, ScanLine, BellRing, Network, Volume2, MonitorCog, PhoneCall, ChevronDown } from "lucide-react"
import type { MainCategory, SubCategory, Product } from "@/lib/data/products"
import type { Locale } from "@/lib/i18n"

interface ProductsContentProps {
  locale: Locale
  dict: Record<string, any>
  categories: MainCategory[]
}

const mainCategoryIcons: Record<string, React.ElementType> = {
  building2: Building2,
  shield: Shield,
  zap: Zap,
}

const subCategoryIcons: Record<string, React.ElementType> = {
  cog: Cog,
  layers: Layers,
  "door-open": DoorOpen,
  cpu: Cpu,
  camera: Camera,
  "key-round": KeyRound,
  "scan-line": ScanLine,
  "bell-ring": BellRing,
  network: Network,
  "volume-2": Volume2,
  "monitor-cog": MonitorCog,
  "phone-call": PhoneCall,
}

// ── Product Card ──────────────────────────────────────────────────────────────
function ProductCard({ product, isArabic }: { product: Product; isArabic: boolean }) {
  const [expanded, setExpanded] = useState(false)
  const name = isArabic ? product.nameAr : product.nameEn
  const description = isArabic ? product.descriptionAr : product.descriptionEn

  return (
    <div className="flex flex-col bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden group">
      {/* Image */}
      <div className="relative w-full h-52 bg-gray-50 overflow-hidden">
        <Image
          src={product.image}
          alt={name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <span className="absolute top-3 start-3 bg-white/90 backdrop-blur-sm text-xs font-semibold text-gray-700 px-2.5 py-1 rounded-full border border-gray-100">
          {product.brand}
        </span>
        <span className="absolute top-3 end-3 bg-accent/90 text-white text-xs font-semibold px-2.5 py-1 rounded-full">
          {product.origin}
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-col flex-grow p-5">
        <h4 className="text-base font-bold text-gray-900 mb-1.5 leading-snug">{name}</h4>
        <p className="text-sm text-gray-500 leading-relaxed mb-4 flex-grow">{description}</p>

        {/* Specs toggle */}
        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent/80 transition-colors"
        >
          <span>{isArabic ? (expanded ? "إخفاء المواصفات" : "عرض المواصفات") : (expanded ? "Hide specs" : "View specs")}</span>
          <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${expanded ? "rotate-180" : ""}`} />
        </button>

        {expanded && (
          <div className="mt-4 pt-4 border-t border-gray-100 space-y-2 animate-in fade-in duration-200">
            {product.specifications.map((spec, i) => (
              <div key={i} className="flex justify-between items-start gap-3 text-sm">
                <span className="text-gray-500 font-medium shrink-0">{isArabic ? spec.labelAr : spec.labelEn}</span>
                <span className="text-gray-800 font-semibold text-end">{spec.value}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

// ── Products Panel ────────────────────────────────────────────────────────────
function ProductsPanel({ subCategory, isArabic }: { subCategory: SubCategory; isArabic: boolean }) {
  const name = isArabic ? subCategory.nameAr : subCategory.nameEn
  return (
    <div className="animate-in fade-in duration-300">
      <p className="text-sm text-gray-500 mb-8">
        {subCategory.products.length} {isArabic ? "منتج متاح" : "products available"}
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {subCategory.products.map((product, idx) => (
          <div key={product.id} style={{ animationDelay: `${idx * 60}ms` }} className="animate-in fade-in slide-in-from-bottom-3">
            <ProductCard product={product} isArabic={isArabic} />
          </div>
        ))}
      </div>
    </div>
  )
}

// ── Main Component ─────────────────────────────────────────────────────────────
export function ProductsContent({ locale, dict, categories }: ProductsContentProps) {
  const isArabic = locale === "ar"
  const BackIcon = isArabic ? ChevronRight : ChevronLeft

  // Navigation state: null = main categories, string = selected main, + sub = drill into sub
  const [activeMain, setActiveMain] = useState<string | null>(null)
  const [activeSub, setActiveSub] = useState<string | null>(null)

  const selectedMain = categories.find(c => c.id === activeMain) ?? null
  const selectedSub = selectedMain?.subCategories.find(s => s.id === activeSub) ?? null

  function selectMain(id: string) {
    setActiveMain(id)
    setActiveSub(null)
  }

  function goBack() {
    if (activeSub) {
      setActiveSub(null)
    } else {
      setActiveMain(null)
    }
  }

  return (
    <>
      {/* ── Hero ── */}
      <section className="bg-gray-50 border-b border-gray-200 pt-16 pb-8 md:pt-20 md:pb-10">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="relative overflow-hidden rounded-2xl border border-gray-200 shadow-sm">
            <div className="relative aspect-[16/7] w-full">
              <Image
                src="/images/homepage/home-before-footer-banner.png"
                alt={isArabic ? "بانر حلول هويست إنفينيتي" : "Hoist Infinity solutions banner"}
                fill
                className="object-cover object-center"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── Content ── */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">

          {/* Breadcrumb */}
          {activeMain && (
            <nav className="flex items-center gap-2 text-sm mb-10 text-gray-500" aria-label="breadcrumb">
              <button onClick={() => { setActiveMain(null); setActiveSub(null) }} className="hover:text-accent transition-colors font-medium">
                {isArabic ? "المنتجات" : "Products"}
              </button>
              <ChevronRight className="w-4 h-4 shrink-0 text-gray-300" />
              <button
                onClick={() => setActiveSub(null)}
                className={`font-medium transition-colors ${activeSub ? "hover:text-accent" : "text-gray-900"}`}
              >
                {isArabic ? selectedMain?.nameAr : selectedMain?.nameEn}
              </button>
              {activeSub && (
                <>
                  <ChevronRight className="w-4 h-4 shrink-0 text-gray-300" />
                  <span className="text-gray-900 font-medium">
                    {isArabic ? selectedSub?.nameAr : selectedSub?.nameEn}
                  </span>
                </>
              )}
            </nav>
          )}

          {/* Back button */}
          {activeMain && (
            <button
              onClick={goBack}
              className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-accent/80 transition-colors mb-8 group"
            >
              <BackIcon className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
              {isArabic ? "رجوع" : "Back"}
            </button>
          )}

          {/* ── LEVEL 1: Main Categories ── */}
          {!activeMain && (
            <div className="animate-in fade-in duration-300">
              <h2 className="text-2xl font-bold text-gray-900 mb-10">
                {isArabic ? "اختر القسم الرئيسي" : "Select a Category"}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {categories.map((cat) => {
                  const Icon = mainCategoryIcons[cat.iconName] ?? Building2
                  const totalProducts = cat.subCategories.reduce((sum, s) => sum + s.products.length, 0)
                  return (
                    <button
                      key={cat.id}
                      onClick={() => selectMain(cat.id)}
                      className="group text-start bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg hover:border-accent/20 transition-all duration-200 overflow-hidden"
                    >
                      {/* Top stripe */}
                      <div className={`h-2 w-full bg-gradient-to-r ${cat.color}`} />
                      {cat.image ? (
                        <div className="relative h-52 overflow-hidden bg-gray-50">
                          <Image
                            src={cat.image}
                            alt={isArabic ? cat.nameAr : cat.nameEn}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-primary/15 to-transparent" />
                          <div className="absolute bottom-4 start-4 inline-flex items-center rounded-full bg-white/92 px-3 py-1.5 text-xs font-semibold text-gray-700 shadow-sm">
                            {cat.subCategories.length} {isArabic ? "أقسام فرعية" : "sub-categories"}
                          </div>
                        </div>
                      ) : (
                        <div className="px-8 pt-8">
                          <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${cat.color} flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-200`}>
                            <Icon className="w-7 h-7 text-white" />
                          </div>
                        </div>
                      )}
                      <div className="p-8 pt-6">
                        <h3 className="text-xl font-bold text-gray-900 mb-2">
                          {isArabic ? cat.nameAr : cat.nameEn}
                        </h3>
                        <p className="text-sm text-gray-500 leading-relaxed mb-6">
                          {isArabic ? cat.descriptionAr : cat.descriptionEn}
                        </p>
                        <div className="flex items-center justify-between">
                          <div className="text-sm text-gray-400">
                            <span className="font-bold text-gray-900 text-lg">{cat.subCategories.length}</span>{" "}
                            {isArabic ? "أقسام فرعية" : "sub-categories"}
                            <span className="mx-2 text-gray-200">|</span>
                            <span className="font-bold text-accent">{totalProducts}</span>{" "}
                            {isArabic ? "منتج" : "products"}
                          </div>
                          <span className={`text-sm font-semibold text-accent group-hover:gap-2 flex items-center gap-1 transition-all`}>
                            {isArabic ? "عرض" : "View"}
                            <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                          </span>
                        </div>
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>
          )}

          {/* ── LEVEL 2: Sub Categories ── */}
          {activeMain && !activeSub && selectedMain && (
            <div className="animate-in fade-in duration-300">
              <>
                <h2 className="text-3xl font-bold text-gray-900 mb-3">
                  {isArabic ? selectedMain.nameAr : selectedMain.nameEn}
                </h2>
                <p className="text-gray-500 mb-12">
                  {isArabic ? selectedMain.descriptionAr : selectedMain.descriptionEn}
                </p>
              </>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {selectedMain.subCategories.map((sub) => {
                  const Icon = subCategoryIcons[sub.icon] ?? Cog
                  return (
                    <button
                      key={sub.id}
                      onClick={() => setActiveSub(sub.id)}
                      className="group text-start bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md hover:border-accent/30 transition-all duration-200 overflow-hidden"
                    >
                      {sub.image ? (
                        <div className="relative h-36 overflow-hidden bg-gray-50">
                          <Image
                            src={sub.image}
                            alt={isArabic ? sub.nameAr : sub.nameEn}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-primary/75 via-primary/20 to-transparent" />
                        </div>
                      ) : (
                        <div className="p-6 pb-0">
                          <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${selectedMain.color} flex items-center justify-center shadow group-hover:scale-110 transition-transform duration-200`}>
                            <Icon className="w-6 h-6 text-white" />
                          </div>
                        </div>
                      )}
                      <div className="p-6">
                        <h4 className="text-base font-bold text-gray-900 mb-1 leading-snug">
                          {isArabic ? sub.nameAr : sub.nameEn}
                        </h4>
                        <p className="text-sm text-gray-400 mb-4">
                          {sub.products.length} {isArabic ? "منتج" : "products"}
                        </p>
                        <span className="inline-flex items-center gap-1 text-sm font-semibold text-accent group-hover:gap-2 transition-all">
                          {isArabic ? "استكشاف" : "Explore"}
                          <ChevronRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>
          )}

          {/* ── LEVEL 3: Products ── */}
          {activeSub && selectedSub && (
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                {isArabic ? selectedSub.nameAr : selectedSub.nameEn}
              </h2>
              <ProductsPanel subCategory={selectedSub} isArabic={isArabic} />
            </div>
          )}

        </div>
      </section>
    </>
  )
}
