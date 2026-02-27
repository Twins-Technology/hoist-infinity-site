import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

const locales = ["ar", "en"]
const defaultLocale = "ar"

function getLocale(request: NextRequest): string {
  const acceptLang = request.headers.get("accept-language")
  if (acceptLang) {
    const preferred = acceptLang.split(",")[0].split("-")[0].toLowerCase()
    if (locales.includes(preferred)) return preferred
  }
  return defaultLocale
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Check if the pathname starts with a locale
  const pathnameHasLocale = locales.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  )

  if (pathnameHasLocale) return NextResponse.next()

  // Skip admin, static files and API routes
  if (
    pathname.startsWith("/admin") ||
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/images") ||
    pathname.startsWith("/data") ||
    pathname.includes(".")
  ) {
    return NextResponse.next()
  }

  // Redirect to locale-prefixed path
  const locale = getLocale(request)
  request.nextUrl.pathname = `/${locale}${pathname}`
  return NextResponse.redirect(request.nextUrl)
}

export const config = {
  matcher: ["/((?!_next|api|images|favicon.ico|robots.txt|sitemap.xml).*)"],
}
