import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import {
  attachAdminSession,
  getAdminLoginUrl,
  isAdminAuthConfigured,
  normalizeAdminRedirectPath,
  verifyAdminCredentials,
} from "@/lib/admin-auth"

export async function POST(request: NextRequest) {
  const formData = await request.formData()
  const username = String(formData.get("username") ?? "")
  const password = String(formData.get("password") ?? "")
  const nextPath = normalizeAdminRedirectPath(String(formData.get("next") ?? ""))

  if (!isAdminAuthConfigured()) {
    return NextResponse.redirect(getAdminLoginUrl(request, nextPath, "config"))
  }

  const isValid = await verifyAdminCredentials(username, password)

  if (!isValid) {
    return NextResponse.redirect(getAdminLoginUrl(request, nextPath, "invalid"))
  }

  const response = NextResponse.redirect(new URL(nextPath, request.url))
  await attachAdminSession(response, username)
  return response
}
