import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export const ADMIN_LOGIN_PATH = "/admin/login"
export const ADMIN_DEFAULT_PATH = "/admin"
export const ADMIN_LOGIN_API_PATH = "/api/admin/auth/login"
export const ADMIN_LOGOUT_API_PATH = "/api/admin/auth/logout"
export const ADMIN_SESSION_COOKIE_NAME = "hoist_admin_session"

const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7
const textEncoder = new TextEncoder()
const textDecoder = new TextDecoder()

type AdminCredentials = {
  password: string
  sessionSecret: string
  username: string
}

type AdminSession = {
  expiresAt: number
  username: string
}

function toBase64Url(bytes: Uint8Array) {
  let binary = ""

  for (const byte of bytes) {
    binary += String.fromCharCode(byte)
  }

  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "")
}

function fromBase64Url(value: string) {
  const normalized = value.replace(/-/g, "+").replace(/_/g, "/")
  const padded = normalized.padEnd(Math.ceil(normalized.length / 4) * 4, "=")
  const binary = atob(padded)
  const bytes = new Uint8Array(binary.length)

  for (let index = 0; index < binary.length; index += 1) {
    bytes[index] = binary.charCodeAt(index)
  }

  return bytes
}

function getAdminCredentials(): AdminCredentials | null {
  const username = process.env.ADMIN_USERNAME
  const password = process.env.ADMIN_PASSWORD
  const sessionSecret = process.env.ADMIN_SESSION_SECRET

  if (!username || !password || !sessionSecret) {
    return null
  }

  return { username, password, sessionSecret }
}

function safeCompare(left: string, right: string) {
  if (left.length !== right.length) return false

  let mismatch = 0

  for (let index = 0; index < left.length; index += 1) {
    mismatch |= left.charCodeAt(index) ^ right.charCodeAt(index)
  }

  return mismatch === 0
}

async function signValue(value: string, secret: string) {
  const key = await crypto.subtle.importKey(
    "raw",
    textEncoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  )

  const signature = await crypto.subtle.sign("HMAC", key, textEncoder.encode(value))
  return toBase64Url(new Uint8Array(signature))
}

function encodeSessionPayload(payload: AdminSession) {
  return toBase64Url(textEncoder.encode(JSON.stringify(payload)))
}

function decodeSessionPayload(value: string) {
  try {
    const payload = JSON.parse(textDecoder.decode(fromBase64Url(value))) as Partial<AdminSession>

    if (
      typeof payload.username !== "string" ||
      typeof payload.expiresAt !== "number" ||
      !Number.isFinite(payload.expiresAt)
    ) {
      return null
    }

    return {
      expiresAt: payload.expiresAt,
      username: payload.username,
    } satisfies AdminSession
  } catch {
    return null
  }
}

function getMissingConfigMessage() {
  return "Admin authentication is not configured. Set ADMIN_USERNAME, ADMIN_PASSWORD, and ADMIN_SESSION_SECRET."
}

function getSessionCookieOptions(maxAge = SESSION_MAX_AGE_SECONDS) {
  return {
    httpOnly: true,
    maxAge,
    path: "/",
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
  }
}

export function isAdminAuthConfigured() {
  return getAdminCredentials() !== null
}

export function isAdminLoginPath(pathname: string) {
  return pathname === ADMIN_LOGIN_PATH
}

export function isPublicAdminApiPath(pathname: string) {
  return pathname === ADMIN_LOGIN_API_PATH || pathname === ADMIN_LOGOUT_API_PATH
}

export function isProtectedAdminPath(pathname: string) {
  if (isAdminLoginPath(pathname) || isPublicAdminApiPath(pathname)) {
    return false
  }

  return pathname.startsWith("/admin") || pathname.startsWith("/api/admin")
}

export function normalizeAdminRedirectPath(pathname?: string | null) {
  if (!pathname || !pathname.startsWith("/")) {
    return ADMIN_DEFAULT_PATH
  }

  if (pathname.startsWith("//")) {
    return ADMIN_DEFAULT_PATH
  }

  if (!pathname.startsWith("/admin")) {
    return ADMIN_DEFAULT_PATH
  }

  if (pathname.startsWith(ADMIN_LOGIN_PATH)) {
    return ADMIN_DEFAULT_PATH
  }

  return pathname
}

export function getAdminLoginUrl(request: NextRequest, nextPath?: string, error?: string) {
  const url = new URL(ADMIN_LOGIN_PATH, request.url)
  const normalizedNextPath = normalizeAdminRedirectPath(nextPath)

  if (normalizedNextPath !== ADMIN_DEFAULT_PATH || nextPath) {
    url.searchParams.set("next", normalizedNextPath)
  }

  if (error) {
    url.searchParams.set("error", error)
  }

  return url
}

export async function verifyAdminCredentials(username: string, password: string) {
  const credentials = getAdminCredentials()

  if (!credentials) {
    return false
  }

  return (
    safeCompare(username, credentials.username) &&
    safeCompare(password, credentials.password)
  )
}

export async function createAdminSessionValue(username: string) {
  const credentials = getAdminCredentials()

  if (!credentials) {
    throw new Error(getMissingConfigMessage())
  }

  const payload = encodeSessionPayload({
    expiresAt: Date.now() + SESSION_MAX_AGE_SECONDS * 1000,
    username,
  })
  const signature = await signValue(payload, credentials.sessionSecret)

  return `${payload}.${signature}`
}

export async function getAdminSessionFromCookieValue(cookieValue?: string | null) {
  const credentials = getAdminCredentials()

  if (!credentials || !cookieValue) {
    return null
  }

  const [payload, signature, ...rest] = cookieValue.split(".")

  if (!payload || !signature || rest.length > 0) {
    return null
  }

  const expectedSignature = await signValue(payload, credentials.sessionSecret)

  if (!safeCompare(signature, expectedSignature)) {
    return null
  }

  const session = decodeSessionPayload(payload)

  if (!session || session.expiresAt <= Date.now()) {
    return null
  }

  return session
}

export async function getAdminSessionFromRequest(request: NextRequest) {
  return getAdminSessionFromCookieValue(
    request.cookies.get(ADMIN_SESSION_COOKIE_NAME)?.value ?? null
  )
}

export async function attachAdminSession(response: NextResponse, username: string) {
  const sessionValue = await createAdminSessionValue(username)

  response.cookies.set(ADMIN_SESSION_COOKIE_NAME, sessionValue, getSessionCookieOptions())
  return response
}

export function clearAdminSession(response: NextResponse) {
  response.cookies.set(ADMIN_SESSION_COOKIE_NAME, "", getSessionCookieOptions(0))
  return response
}

function unauthorizedApiResponse() {
  return NextResponse.json(
    { error: "Authentication required" },
    { headers: { "Cache-Control": "no-store" }, status: 401 }
  )
}

function misconfiguredApiResponse() {
  return NextResponse.json(
    { error: getMissingConfigMessage() },
    { headers: { "Cache-Control": "no-store" }, status: 503 }
  )
}

export async function requireAdminAuth(request: NextRequest) {
  if (!isAdminAuthConfigured()) {
    if (request.nextUrl.pathname.startsWith("/api/admin")) {
      return misconfiguredApiResponse()
    }

    return NextResponse.redirect(
      getAdminLoginUrl(
        request,
        `${request.nextUrl.pathname}${request.nextUrl.search}`,
        "config"
      )
    )
  }

  const session = await getAdminSessionFromRequest(request)

  if (session) {
    return null
  }

  if (request.nextUrl.pathname.startsWith("/api/admin")) {
    return unauthorizedApiResponse()
  }

  return NextResponse.redirect(
    getAdminLoginUrl(request, `${request.nextUrl.pathname}${request.nextUrl.search}`)
  )
}
