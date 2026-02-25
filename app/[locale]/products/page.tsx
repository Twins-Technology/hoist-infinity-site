'use client'

import { useState, useMemo } from "react"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { ProductCard } from "@/components/products/product-card"
import { products } from "@/lib/data/products"
import type { Locale } from "@/lib/i18n"
import type { ProductCategory } from "@/lib/data/products"
import { getDictionary } from "@/lib/i18n"

interface PageProps {
  params: {
    locale: Locale
  }
}

export default async function ProductsPage({ params }: PageProps) {
  const dict = await getDictionary(params.locale)
  
  return (
    <>
      <Header locale={params.locale} dict={dict} />
      <ProductsContent locale={params.locale} dict={dict} />
      <Footer locale={params.locale} dict={dict} />
    </>
  )
}

function ProductsContent({ locale, dict }: { locale: Locale; dict: Record<string, any> }) {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | "all">("all")
  const [selectedOrigin, setSelectedOrigin] = useState<"all" | "Italy" | "China">("all")

  const isArabic = locale === "ar"

  // Filter products based on selections
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory = selectedCategory === "all" || product.category === selectedCategory
      const matchesOrigin = selectedOrigin === "all" || product.origin === selectedOrigin
      return matchesCategory && matchesOrigin
    })
  }, [selectedCategory, selectedOrigin])

  // Get unique brands
  const brands = Array.from(new Set(products.map((p) => p.brand))).sort()

  const categoryOptions: { value: ProductCategory | "all"; label: string }[] = [
    { value: "all", label: isArabic ? "جميع الفئات" : "All Categories" },
    { value: "elevators", label: dict.products.categories.elevators },
    { value: "escalators", label: dict.products.categories.escalators },
    { value: "doors", label: dict.products.categories.doors },
  ]

  const originOptions = [
    { value: "all", label: isArabic ? "جميع المصادر" : "All Origins" },
    { value: "Italy", label: dict.products.origins.Italy },
    { value: "China", label: dict.products.origins.China },
  ]

  return (
    <main className="pt-32 pb-20">
      {/* Hero Section */}
      <section className="relative py-16 bg-gradient-to-b from-primary/5 to-transparent">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
              {dict.products.title}
            </h1>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              {dict.products.subtitle}
            </p>
          </div>

          {/* Filters */}
          <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            {/* Category Filter */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-3">
                {dict.products.filterByCategory}
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value as ProductCategory | "all")}
                className="w-full px-4 py-2 rounded-lg border border-border bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
              >
                {categoryOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Origin Filter */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-3">
                {dict.products.filterByOrigin}
              </label>
              <select
                value={selectedOrigin}
                onChange={(e) => setSelectedOrigin(e.target.value as "all" | "Italy" | "China")}
                className="w-full px-4 py-2 rounded-lg border border-border bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
              >
                {originOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="mx-auto max-w-7xl px-4 lg:px-8 py-16">
        {filteredProducts.length > 0 ? (
          <>
            <div className="mb-8">
              <p className="text-sm text-foreground/70">
                {isArabic
                  ? `عرض ${filteredProducts.length} من ${products.length} منتج`
                  : `Showing ${filteredProducts.length} of ${products.length} products`}
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} locale={locale} />
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-16">
            <p className="text-lg text-foreground/70 mb-4">
              {dict.products.noResults}
            </p>
          </div>
        )}
      </section>

      {/* Brands Section */}
      <section className="mx-auto max-w-7xl px-4 lg:px-8 py-16 border-t border-border">
        <h2 className="text-2xl font-bold text-foreground mb-8 text-center">
          {dict.products.brands}
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {brands.map((brand) => (
            <div
              key={brand}
              className="flex items-center justify-center p-6 bg-card rounded-lg border border-border hover:border-accent transition-colors"
            >
              <span className="font-semibold text-foreground text-center">{brand}</span>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
