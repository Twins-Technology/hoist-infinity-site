import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { ProductsContent } from "@/components/sections/products-content"
import type { Locale } from "@/lib/i18n"
import { getDictionary } from "@/lib/i18n"
import { readCategories } from "@/lib/data/products-store"

interface PageProps {
  params: Promise<{
    locale: Locale
  }>
}

export const dynamic = "force-dynamic"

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
  const categories = readCategories()

  return (
    <>
      <Header locale={locale} dict={dict} />
      <ProductsContent locale={locale} dict={dict} categories={categories} />
      <Footer locale={locale} dict={dict} />
    </>
  )
}
