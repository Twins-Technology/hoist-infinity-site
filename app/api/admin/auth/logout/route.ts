import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import { ADMIN_LOGIN_PATH, clearAdminSession } from "@/lib/admin-auth"

export async function POST(request: NextRequest) {
  const response = NextResponse.redirect(new URL(ADMIN_LOGIN_PATH, request.url))
  clearAdminSession(response)
  return response
}
