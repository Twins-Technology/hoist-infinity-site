'use client'

import { useState, useMemo } from "react"
import { ProductCard } from "@/components/products/product-card"
import { products } from "@/lib/data/products"
import type { Locale } from "@/lib/i18n"
import type { ProductCategory } from "@/lib/data/products"
import { Building2, Shield, Zap, Grid3x3, List } from "lucide-react"
import { Button } from "@/components/ui/button"

interface ProductsContentProps {
  locale: Locale
  dict: Record<string, any>
}

export function ProductsContent({ locale, dict }: ProductsContentProps) {
  const isArabic = locale === "ar"
  const [selectedMainCategory, setSelectedMainCategory] = useState<"elevators" | "security" | "lowcurrent">("elevators")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")

  const mainCategories: Array<{
    id: "elevators" | "security" | "lowcurrent"
    titleEn: string
    titleAr: string
    descriptionEn: string
    descriptionAr: string
    color: string
    icon: typeof Building2
    products: typeof products
  }> = [
    {
      id: "elevators",
      titleEn: "Elevators",
      titleAr: "المصاعد",
      descriptionEn: "Premium elevators for residential and commercial buildings",
      descriptionAr: "مصاعد فاخرة للمباني السكنية والتجارية",
      color: "from-blue-500 to-cyan-500",
      icon: Building2,
      products: products.filter(p => p.category === "elevators"),
    },
    {
      id: "security",
      titleEn: "Security Systems",
      titleAr: "الأنظمة الأمنية",
      descriptionEn: "Advanced access control and surveillance systems",
      descriptionAr: "أنظمة تحكم وصول ومراقبة متقدمة",
      color: "from-red-500 to-pink-500",
      icon: Shield,
      products: products.filter(p => p.category === "doors"),
    },
    {
      id: "lowcurrent",
      titleEn: "Low Current Systems",
      titleAr: "أنظمة التيار الخفيف",
      descriptionEn: "Smart control systems and building infrastructure",
      descriptionAr: "أنظمة التحكم الذكية والبنية التحتية للمباني",
      color: "from-yellow-500 to-orange-500",
      icon: Zap,
      products: products.filter(p => p.category === "escalators"),
    },
  ]

  const selectedCategory = mainCategories.find(c => c.id === selectedMainCategory)
  const displayProducts = selectedCategory?.products || []

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[45vh] flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/15 via-primary/5 to-accent/5" />
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 py-20 lg:px-8 text-center">
          <h1 className="text-5xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl text-balance leading-tight">
            {dict.products.title}
          </h1>
          <p className="mt-8 mx-auto max-w-3xl text-lg text-foreground/70 leading-relaxed text-pretty">
            {dict.products.subtitle}
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="relative py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          {/* Category Selection */}
          <div className="mb-20">
            <h2 className="text-3xl font-bold text-foreground mb-12 text-center">
              {isArabic ? "اختر القسم" : "Select Category"}
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mainCategories.map((category) => {
                const Icon = category.icon
                return (
                  <button
                    key={category.id}
                    onClick={() => setSelectedMainCategory(category.id)}
                    className="group relative overflow-hidden rounded-2xl bg-white border-2 border-foreground/5 hover:border-accent/20 transition-all duration-300 shadow-lg hover:shadow-2xl transform hover:scale-105 active:scale-95"
                  >
                    {/* Background Gradient */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
                    
                    {/* Content */}
                    <div className="relative p-10 text-center">
                      {/* Icon */}
                      <div className={`mb-6 flex justify-center`}>
                        <div className={`bg-gradient-to-br ${category.color} p-5 rounded-full shadow-xl group-hover:shadow-2xl transform group-hover:scale-110 transition-all duration-300`}>
                          <Icon className="w-10 h-10 text-white" />
                        </div>
                      </div>

                      {/* Title */}
                      <h3 className="text-2xl font-bold text-foreground mb-3">
                        {isArabic ? category.titleAr : category.titleEn}
                      </h3>

                      {/* Description */}
                      <p className="text-foreground/60 text-base mb-6 leading-relaxed">
                        {isArabic ? category.descriptionAr : category.descriptionEn}
                      </p>

                      {/* Product Count */}
                      <div className="flex items-center justify-center gap-2 mb-4">
                        <span className="text-4xl font-bold text-accent">{category.products.length}</span>
                        <span className="text-sm font-semibold text-foreground/70">
                          {isArabic ? "منتج" : "Products"}
                        </span>
                      </div>

                      {/* CTA Text */}
                      <div className="text-sm font-semibold text-accent group-hover:text-accent/80 transition-colors">
                        {isArabic ? "اكتشف المزيد" : "Explore Now"} →
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Products Section */}
          {selectedCategory && (
            <div className="animate-in fade-in duration-300">
              {/* Header */}
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-12">
                <div>
                  <h2 className="text-4xl font-bold text-foreground mb-3">
                    {isArabic ? selectedCategory.titleAr : selectedCategory.titleEn}
                  </h2>
                  <p className="text-foreground/60">
                    {isArabic ? `${displayProducts.length} منتج متاح` : `${displayProducts.length} products available`}
                  </p>
                </div>

                {/* View Mode Toggle */}
                <div className="flex items-center gap-3 bg-white border border-foreground/10 rounded-lg p-2">
                  <Button
                    variant={viewMode === "grid" ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setViewMode("grid")}
                    className="rounded-md"
                  >
                    <Grid3x3 className="w-4 h-4" />
                  </Button>
                  <Button
                    variant={viewMode === "list" ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setViewMode("list")}
                    className="rounded-md"
                  >
                    <List className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Products Display */}
              {displayProducts.length > 0 ? (
                <div className={`grid gap-8 ${
                  viewMode === "grid"
                    ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                    : "grid-cols-1"
                }`}>
                  {displayProducts.map((product, idx) => (
                    <div key={product.id} className="animate-in fade-in slide-in-from-bottom-4" style={{ animationDelay: `${idx * 50}ms` }}>
                      <ProductCard
                        product={product}
                        locale={locale}
                        dict={dict}
                        viewMode={viewMode}
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-16">
                  <svg className="w-16 h-16 mx-auto mb-4 text-foreground/20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                  </svg>
                  <p className="text-foreground/60 text-lg">
                    {isArabic ? "لا توجد منتجات في هذه الفئة" : "No products in this category"}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
