import { cookies } from "next/headers"
import type { Metadata } from "next"
import { CabinViewerExperience } from "@/components/cabin/cabin-viewer-experience"
import {
  ADMIN_SESSION_COOKIE_NAME,
  getAdminSessionFromCookieValue,
} from "@/lib/admin-auth"
import { readCabinViewerSettings } from "@/lib/data/cabin-viewer-store"
import { getDictionary } from "@/lib/i18n"
import type { Locale } from "@/lib/i18n"

interface PageProps {
  params: Promise<{
    locale: Locale
  }>
}

export const dynamic = "force-dynamic"

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params
  const dict = await getDictionary(locale)

  return {
    title: dict.meta.cabinViewerTitle,
    description: dict.cabinViewer.metaDescription,
    alternates: {
      canonical: `https://hoist-t.com/${locale}/3d-cabin`,
      languages: {
        ar: "https://hoist-t.com/ar/3d-cabin",
        en: "https://hoist-t.com/en/3d-cabin",
      },
    },
    openGraph: {
      title: dict.meta.cabinViewerTitle,
      description: dict.cabinViewer.metaDescription,
      url: `https://hoist-t.com/${locale}/3d-cabin`,
    },
  }
}

export default async function CabinViewerPage({ params }: PageProps) {
  const { locale } = await params
  const dict = await getDictionary(locale)
  const settings = readCabinViewerSettings()
  const cookieStore = await cookies()
  const session = await getAdminSessionFromCookieValue(
    cookieStore.get(ADMIN_SESSION_COOKIE_NAME)?.value ?? null
  )

  return (
    <CabinViewerExperience
      locale={locale}
      dict={dict}
      settings={settings}
      canManage={Boolean(session)}
    />
  )
}
