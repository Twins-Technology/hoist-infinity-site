"use client"

import { usePathname } from "next/navigation"
import { AdminSidebar } from "@/components/admin/admin-sidebar"

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const isLoginPage = pathname === "/admin/login"

  const poweredBy = (
    <a
      href="https://twins4tech.com"
      target="_blank"
      rel="noopener noreferrer"
      className="text-xs text-gray-500 transition-colors hover:text-[#8a8c1a]"
    >
      Powered by <span className="font-semibold text-gray-700">Twins Technology</span>
    </a>
  )

  if (isLoginPage) {
    return (
      <main className="flex min-h-screen flex-col bg-[#f4f5f7]">
        <div className="flex-1">{children}</div>
        <div className="px-6 pb-6 text-center">{poweredBy}</div>
      </main>
    )
  }

  return (
    <div className="flex min-h-screen bg-[#f4f5f7]">
      <AdminSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <main className="flex-1 p-6 lg:p-8">{children}</main>
        <div className="border-t border-gray-200 px-6 py-4 text-center lg:px-8">
          {poweredBy}
        </div>
      </div>
    </div>
  )
}
