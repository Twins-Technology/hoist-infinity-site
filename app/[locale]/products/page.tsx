import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { ProductsContent } from "@/components/sections/products-content"
import type { Locale } from "@/lib/i18n"
import { getDictionary } from "@/lib/i18n"

interface PageProps {
  params: Promise<{
    locale: Locale
  }>
}

export async function generateMetadata({ params }: PageProps) {
  const { locale } = await params
  const dict = await getDictionary(locale)
  
  return {
    title: dict.meta.productsTitle,
    description: dict.products.subtitle,
  }
}

export default async function ProductsPage({ params }: PageProps) {
  const { locale } = await params
  const dict = await getDictionary(locale)
  
  return (
    <>
      <Header locale={locale} dict={dict} />
      <ProductsContent locale={locale} dict={dict} />
      <Footer locale={locale} dict={dict} />
    </>
  )
}

function ProductsContent({ locale, dict }: { locale: Locale; dict: Record<string, any> }) {
  const [selectedMainCategory, setSelectedMainCategory] = useState<"elevators" | "security" | "lowcurrent" | null>(null)
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")

  const isArabic = locale === "ar"

  // Define main category sections
  const mainCategories = [
    {
      id: "elevators",
      titleAr: "المصاعد",
      titleEn: "Elevators",
      descriptionAr: "مصاعد حديثة من أفضل الماركات العالمية",
      descriptionEn: "Modern elevators from leading global brands",
      icon: Building2,
      color: "from-blue-500 to-blue-600",
      products: products.filter(p => p.category === "elevators")
    },
    {
      id: "security",
      titleAr: "الأنظمة الأمنية",
      titleEn: "Security Systems",
      descriptionAr: "أنظمة أمان وتحكم وصول ذكية",
      descriptionEn: "Smart security and access control systems",
      icon: Shield,
      color: "from-red-500 to-red-600",
      products: products.filter(p => p.category === "doors")
    },
    {
      id: "lowcurrent",
      titleAr: "أنظمة التيار الخفيف",
      titleEn: "Low Current Systems",
      descriptionAr: "أنظمة بيانات وإنارة وتحكم ذكية",
      descriptionEn: "Data, lighting and smart control systems",
      icon: Zap,
      color: "from-yellow-500 to-yellow-600",
      products: products.filter(p => p.category === "escalators")
    }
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
      <section className="relative py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          {/* Category Selection View */}
          {!selectedMainCategory ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {mainCategories.map((category) => {
                const Icon = category.icon
                return (
                  <button
                    key={category.id}
                    onClick={() => setSelectedMainCategory(category.id as any)}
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
          ) : (
            <>
              {/* Back Button and Header */}
              <div className="mb-8">
                <button
                  onClick={() => setSelectedMainCategory(null)}
                  className="inline-flex items-center gap-2 text-accent hover:text-accent/80 transition-colors mb-6 font-semibold"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isArabic ? "M9 5l7 7-7 7" : "M15 19l-7-7 7-7"} />
                  </svg>
                  {isArabic ? "العودة" : "Back"}
                </button>

                <div className="flex items-center gap-4 mb-6">
                  {selectedCategory && (
                    <>
                      <div className={`bg-gradient-to-br ${selectedCategory.color} p-3 rounded-lg shadow-md`}>
                        {selectedCategory.icon && (
                          <selectedCategory.icon className="w-6 h-6 text-white" />
                        )}
                      </div>
                      <div>
                        <h2 className="text-3xl font-bold text-foreground">
                          {isArabic ? selectedCategory.titleAr : selectedCategory.titleEn}
                        </h2>
                        <p className="text-foreground/60 mt-1">
                          {isArabic ? selectedCategory.descriptionAr : selectedCategory.descriptionEn}
                        </p>
                      </div>
                    </>
                  )}
                </div>

                {/* View Mode Toggle */}
                <div className="flex gap-2 mb-6">
                  <button
                    onClick={() => setViewMode("grid")}
                    className={`p-2 rounded-lg transition-all ${
                      viewMode === "grid"
                        ? "bg-accent text-accent-foreground"
                        : "bg-foreground/5 text-foreground hover:bg-foreground/10"
                    }`}
                  >
                    <Grid3x3 className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setViewMode("list")}
                    className={`p-2 rounded-lg transition-all ${
                      viewMode === "list"
                        ? "bg-accent text-accent-foreground"
                        : "bg-foreground/5 text-foreground hover:bg-foreground/10"
                    }`}
                  >
                    <List className="w-5 h-5" />
                  </button>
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
            </>
          )}
        </div>
      </section>
    </>
  )
}
