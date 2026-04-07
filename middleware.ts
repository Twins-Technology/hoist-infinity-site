import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import {
  getAdminSessionFromRequest,
  isAdminLoginPath,
  isProtectedAdminPath,
  normalizeAdminRedirectPath,
  requireAdminAuth,
} from "@/lib/admin-auth"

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

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (isAdminLoginPath(pathname)) {
    const session = await getAdminSessionFromRequest(request)

    if (session) {
      const redirectPath = normalizeAdminRedirectPath(
        request.nextUrl.searchParams.get("next")
      )
      return NextResponse.redirect(new URL(redirectPath, request.url))
    }

    return NextResponse.next()
  }

  if (isProtectedAdminPath(pathname)) {
    const authResponse = await requireAdminAuth(request)
    if (authResponse) return authResponse
    return NextResponse.next()
  }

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
  matcher: [
    "/admin/:path*",
    "/api/admin/:path*",
    "/((?!_next|api|images|favicon.ico|robots.txt|sitemap.xml).*)",
  ],
}
