'use client'

import { useState } from "react"
import Image from "next/image"
import { ChevronDown, ChevronUp } from "lucide-react"
import type { Product } from "@/lib/data/products"
import type { Locale } from "@/lib/i18n"

interface ProductCardProps {
  product: Product
  locale: Locale
}

export function ProductCard({ product, locale }: ProductCardProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  const isArabic = locale === "ar"

  return (
    <div className="bg-card rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow border border-border">
      {/* Product Image */}
      <div className="relative h-48 w-full bg-muted">
        <Image
          src={product.image}
          alt={isArabic ? product.nameAr : product.nameEn}
          fill
          className="object-cover"
        />
        {/* Origin Badge */}
        <div className="absolute top-3 right-3 bg-accent text-accent-foreground text-xs font-bold px-3 py-1 rounded-full">
          {product.origin}
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4">
        {/* Brand */}
        <p className="text-xs uppercase tracking-wide text-muted-foreground mb-2">
          {product.brand}
        </p>

        {/* Product Name */}
        <h3 className="text-lg font-bold text-foreground mb-2">
          {isArabic ? product.nameAr : product.nameEn}
        </h3>

        {/* Description */}
        <p className="text-sm text-foreground/70 mb-4 line-clamp-2">
          {isArabic ? product.descriptionAr : product.descriptionEn}
        </p>

        {/* Expand Button */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full flex items-center justify-between gap-2 py-2 px-3 text-sm font-semibold text-accent hover:bg-accent/10 rounded-md transition-colors"
        >
          {isArabic ? "عرض المواصفات" : "View Specifications"}
          {isExpanded ? (
            <ChevronUp className="w-4 h-4" />
          ) : (
            <ChevronDown className="w-4 h-4" />
          )}
        </button>

        {/* Specifications */}
        {isExpanded && (
          <div className="mt-4 pt-4 border-t border-border space-y-3">
            {product.specifications.map((spec, idx) => (
              <div key={idx} className="flex justify-between gap-4 text-sm">
                <span className="font-semibold text-foreground/80">
                  {isArabic ? spec.labelAr : spec.labelEn}
                </span>
                <span className="text-foreground/70 text-right">
                  {spec.value}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
