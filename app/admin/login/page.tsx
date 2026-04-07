import Image from "next/image"
import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import { LockKeyhole } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  ADMIN_DEFAULT_PATH,
  ADMIN_SESSION_COOKIE_NAME,
  getAdminSessionFromCookieValue,
  isAdminAuthConfigured,
  normalizeAdminRedirectPath,
} from "@/lib/admin-auth"

const errorMessages: Record<string, string> = {
  config:
    "Admin authentication is not configured. Set ADMIN_USERNAME, ADMIN_PASSWORD, and ADMIN_SESSION_SECRET.",
  invalid: "Invalid username or password.",
}

type SearchParams = Promise<{
  error?: string | string[]
  next?: string | string[]
}>

function getSingleValue(value?: string | string[]) {
  return Array.isArray(value) ? value[0] : value
}

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: SearchParams
}) {
  const params = await searchParams
  const nextPath = normalizeAdminRedirectPath(getSingleValue(params.next))
  const error = getSingleValue(params.error)
  const cookieStore = await cookies()
  const session = await getAdminSessionFromCookieValue(
    cookieStore.get(ADMIN_SESSION_COOKIE_NAME)?.value ?? null
  )

  if (session) {
    redirect(nextPath || ADMIN_DEFAULT_PATH)
  }

  const isConfigured = isAdminAuthConfigured()
  const message = !isConfigured
    ? errorMessages.config
    : error
      ? errorMessages[error] ?? "Unable to sign you in."
      : null

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <Card className="w-full max-w-md border-gray-200 shadow-xl">
        <CardContent className="p-8">
          <div className="flex flex-col items-center text-center">
            <Image
              src="/images/logo.png"
              alt="Hoist Infinity"
              width={64}
              height={64}
              className="w-16 h-16 object-contain"
              priority
            />
            <div className="mt-5 w-12 h-12 rounded-full bg-[#b5b83515] flex items-center justify-center">
              <LockKeyhole className="w-6 h-6 text-[#8a8c1a]" />
            </div>
            <h1 className="mt-4 text-2xl font-bold text-gray-900">Admin Login</h1>
            <p className="mt-2 text-sm text-gray-500">
              Sign in to manage Hoist Infinity products and categories.
            </p>
          </div>

          {message && (
            <div className="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {message}
            </div>
          )}

          <form action="/api/admin/auth/login" method="post" className="mt-6 space-y-5">
            <input type="hidden" name="next" value={nextPath} />

            <div className="space-y-2">
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                name="username"
                autoComplete="username"
                disabled={!isConfigured}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                disabled={!isConfigured}
                required
              />
            </div>

            <Button
              type="submit"
              className="w-full bg-[#b5b835] text-white hover:bg-[#9fa120]"
              disabled={!isConfigured}
            >
              Sign In
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
