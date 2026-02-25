'use client'

import { useState } from "react"
import Image from "next/image"
import { ChevronDown, Globe } from "lucide-react"
import type { Product } from "@/lib/data/products"
import type { Locale } from "@/lib/i18n"

interface ProductCardProps {
  product: Product
  locale: Locale
  dict: Record<string, any>
  viewMode?: "grid" | "list"
}

export function ProductCard({ product, locale, dict, viewMode = "grid" }: ProductCardProps) {
  const [expandedSpecs, setExpandedSpecs] = useState(false)
  const isArabic = locale === "ar"
  const isGridView = viewMode === "grid"

  const productName = isArabic ? product.nameAr : product.nameEn
  const productDescription = isArabic ? product.descriptionAr : product.descriptionEn
  const viewSpecs = isArabic ? "عرض المواصفات" : "View Specifications"
  const hideSpecs = isArabic ? "إخفاء المواصفات" : "Hide Specifications"

  if (!isGridView) {
    // List View
    return (
      <div className="flex gap-6 bg-white rounded-xl overflow-hidden border border-foreground/10 hover:border-accent/30 hover:shadow-lg transition-all duration-300 p-6">
        {/* Image */}
        <div className="flex-shrink-0 w-48 h-48 relative rounded-lg overflow-hidden bg-foreground/5">
          <Image
            src={product.image}
            alt={productName}
            fill
            className="object-cover"
          />
        </div>

        {/* Content */}
        <div className="flex-grow flex flex-col justify-between">
          <div>
            {/* Brand Badge */}
            <div className="flex items-center gap-2 mb-3">
              <span className="inline-block px-3 py-1 bg-accent/10 text-accent rounded-full text-xs font-semibold">
                {product.brand}
              </span>
              <span className="inline-flex items-center gap-1 px-3 py-1 bg-foreground/5 rounded-full text-xs font-semibold text-foreground/70">
                <Globe className="w-3.5 h-3.5" />
                {product.origin}
              </span>
            </div>

            {/* Title */}
            <h3 className="text-2xl font-bold text-foreground mb-2">{productName}</h3>

            {/* Description */}
            <p className="text-foreground/60 mb-4">{productDescription}</p>

            {/* Quick Specs */}
            <div className="grid grid-cols-3 gap-3 mb-4">
              {product.specifications.slice(0, 3).map((spec, idx) => (
                <div key={idx} className="bg-foreground/5 rounded-lg p-3">
                  <div className="text-xs font-semibold text-foreground/60 mb-1">
                    {isArabic ? spec.labelAr : spec.labelEn}
                  </div>
                  <div className="text-sm font-bold text-foreground">{spec.value}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Expand Specs Button */}
          <button
            onClick={() => setExpandedSpecs(!expandedSpecs)}
            className="inline-flex items-center gap-2 text-accent hover:text-accent/80 font-semibold transition-colors"
          >
            <span>{expandedSpecs ? hideSpecs : viewSpecs}</span>
            <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${expandedSpecs ? "rotate-180" : ""}`} />
          </button>

          {/* Expanded Specs */}
          {expandedSpecs && (
            <div className="mt-4 pt-4 border-t border-foreground/10 grid grid-cols-2 gap-3 animate-in fade-in">
              {product.specifications.map((spec, idx) => (
                <div key={idx} className="bg-foreground/5 rounded-lg p-3">
                  <div className="text-xs font-semibold text-foreground/60 mb-1">
                    {isArabic ? spec.labelAr : spec.labelEn}
                  </div>
                  <div className="text-sm font-bold text-foreground">{spec.value}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    )
  }

  // Grid View
  return (
    <div className="flex flex-col h-full bg-white rounded-xl overflow-hidden border border-foreground/10 hover:border-accent/30 hover:shadow-xl transition-all duration-300 group">
      {/* Image Container */}
      <div className="relative w-full h-56 overflow-hidden bg-foreground/5">
        <Image
          src={product.image}
          alt={productName}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-300"
        />
        
        {/* Badge Overlay */}
        <div className="absolute top-3 right-3 left-3 flex items-center justify-between gap-2">
          <span className="inline-block px-3 py-1 bg-accent text-accent-foreground rounded-full text-xs font-semibold">
            {product.brand}
          </span>
          <span className="inline-flex items-center gap-1 px-2 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-semibold text-foreground">
            <Globe className="w-3 h-3" />
            {product.origin}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex-grow flex flex-col p-5">
        {/* Title */}
        <h3 className="text-lg font-bold text-foreground mb-2 line-clamp-2">
          {productName}
        </h3>

        {/* Description */}
        <p className="text-sm text-foreground/60 mb-4 line-clamp-2">
          {productDescription}
        </p>

        {/* Spacer */}
        <div className="flex-grow" />

        {/* Specs Button */}
        <button
          onClick={() => setExpandedSpecs(!expandedSpecs)}
          className="inline-flex items-center gap-2 text-accent hover:text-accent/80 font-semibold transition-colors text-sm mb-3"
        >
          <span>{expandedSpecs ? hideSpecs : viewSpecs}</span>
          <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${expandedSpecs ? "rotate-180" : ""}`} />
        </button>

        {/* Expanded Specs */}
        {expandedSpecs && (
          <div className="border-t border-foreground/10 pt-3 space-y-2 animate-in fade-in">
            {product.specifications.slice(0, 4).map((spec, idx) => (
              <div key={idx} className="flex justify-between items-center">
                <span className="text-xs font-semibold text-foreground/60">
                  {isArabic ? spec.labelAr : spec.labelEn}:
                </span>
                <span className="text-xs font-bold text-foreground">{spec.value}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
