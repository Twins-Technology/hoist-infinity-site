"use client"

import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import {
  Box,
  LayoutDashboard,
  Package,
  FolderTree,
  MonitorCog,
  Settings,
  Wrench,
  BriefcaseBusiness,
  Info,
  ChevronRight,
  ExternalLink,
  LogOut,
} from "lucide-react"

const navItems = [
  {
    label: "Dashboard",
    href: "/admin",
    icon: LayoutDashboard,
    exact: true,
  },
  {
    label: "Categories",
    href: "/admin/categories",
    icon: FolderTree,
  },
  {
    label: "Products",
    href: "/admin/products",
    icon: Package,
  },
  {
    label: "Projects",
    href: "/admin/projects",
    icon: BriefcaseBusiness,
  },
  {
    label: "Services",
    href: "/admin/services",
    icon: Wrench,
  },
  {
    label: "3D Cabin",
    href: "/admin/cabin-viewer",
    icon: Box,
  },
  {
    label: "Homepage",
    href: "/admin/homepage",
    icon: MonitorCog,
  },
  {
    label: "About",
    href: "/admin/about",
    icon: Info,
  },
  {
    label: "Settings",
    href: "/admin/settings",
    icon: Settings,
  },
]

export function AdminSidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-60 flex-shrink-0 bg-white border-r border-gray-200 flex flex-col">
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 py-5 border-b border-gray-100">
        <Image
          src="/images/logo.png"
          alt="Hoist Infinity"
          width={36}
          height={36}
          className="object-contain"
        />
        <div className="min-w-0">
          <p className="text-sm font-bold text-gray-900 truncate">Hoist Infinity</p>
          <p className="text-xs text-gray-400">CMS Admin</p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-0.5">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = item.exact ? pathname === item.href : pathname.startsWith(item.href)
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? "bg-[#b5b83520] text-[#8a8c1a]"
                  : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
              }`}
            >
              <Icon className={`w-4 h-4 flex-shrink-0 ${isActive ? "text-[#b5b835]" : ""}`} />
              <span className="flex-1">{item.label}</span>
              {isActive && <ChevronRight className="w-3.5 h-3.5 opacity-50" />}
            </Link>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="px-3 pb-4">
        <Link
          href="/"
          target="_blank"
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-gray-500 hover:bg-gray-100 hover:text-gray-700 transition-colors"
        >
          <ExternalLink className="w-4 h-4 flex-shrink-0" />
          <span>View Website</span>
        </Link>
        <form action="/api/admin/auth/logout" method="post" className="mt-1">
          <button
            type="submit"
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-gray-500 hover:bg-gray-100 hover:text-gray-700 transition-colors"
          >
            <LogOut className="w-4 h-4 flex-shrink-0" />
            <span>Sign Out</span>
          </button>
        </form>
      </div>
    </aside>
  )
}
