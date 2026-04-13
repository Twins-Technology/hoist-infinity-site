"use client"

import useSWR from "swr"
import Link from "next/link"
import { FolderTree, Package, Layers, ArrowRight, Settings, MonitorCog, BriefcaseBusiness, Wrench, Box } from "lucide-react"

const fetcher = (url: string) => fetch(url).then((r) => r.json())

function StatCard({
  label,
  value,
  icon: Icon,
  color,
}: {
  label: string
  value: number | undefined
  icon: React.ElementType
  color: string
}) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 p-6 flex items-center gap-5">
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${color}`}>
        <Icon className="w-5 h-5 text-white" />
      </div>
      <div>
        <p className="text-2xl font-bold text-gray-900">
          {value === undefined ? <span className="w-8 h-6 bg-gray-100 rounded animate-pulse inline-block" /> : value}
        </p>
        <p className="text-sm text-gray-500 mt-0.5">{label}</p>
      </div>
    </div>
  )
}

const quickLinks = [
  { label: "Manage Categories", href: "/admin/categories", icon: FolderTree, desc: "Add, edit or remove main product categories" },
  { label: "Manage Products", href: "/admin/products", icon: Package, desc: "Add, edit or remove individual products" },
  { label: "Manage Projects", href: "/admin/projects", icon: BriefcaseBusiness, desc: "Edit project details, main image, and gallery images" },
  { label: "Manage Services", href: "/admin/services", icon: Wrench, desc: "Add, edit or remove service pages used across the website" },
  { label: "Manage 3D Cabin", href: "/admin/cabin-viewer", icon: Box, desc: "Upload 3D cabin files, posters, runtime defaults, and splash copy" },
  { label: "Manage Homepage", href: "/admin/homepage", icon: MonitorCog, desc: "Edit hero, counters, certificates, and other homepage sections" },
  { label: "Manage Settings", href: "/admin/settings", icon: Settings, desc: "Edit branch details, maps, contact image, and contact info" },
]

export default function AdminDashboard() {
  const { data: stats } = useSWR("/api/admin/stats", fetcher)

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-sm text-gray-500 mt-1">Welcome to the Hoist Infinity CMS</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4">
        <StatCard
          label="Main Categories"
          value={stats?.totalCategories}
          icon={FolderTree}
          color="bg-[#b5b835]"
        />
        <StatCard
          label="Sub Categories"
          value={stats?.totalSubCategories}
          icon={Layers}
          color="bg-slate-600"
        />
        <StatCard
          label="Total Products"
          value={stats?.totalProducts}
          icon={Package}
          color="bg-gray-700"
        />
        <StatCard
          label="Total Projects"
          value={stats?.totalProjects}
          icon={BriefcaseBusiness}
          color="bg-[#0f5f4f]"
        />
        <StatCard
          label="Total Services"
          value={stats?.totalServices}
          icon={Wrench}
          color="bg-[#8a8c1a]"
        />
      </div>

      {/* Quick Links */}
      <div>
        <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {quickLinks.map((link) => {
            const Icon = link.icon
            return (
              <Link
                key={link.href}
                href={link.href}
                className="group bg-white rounded-xl border border-gray-100 p-5 flex items-center gap-4 hover:border-[#b5b835]/50 hover:shadow-sm transition-all"
              >
                <div className="w-10 h-10 rounded-lg bg-[#b5b83515] flex items-center justify-center flex-shrink-0 group-hover:bg-[#b5b835] transition-colors">
                  <Icon className="w-5 h-5 text-[#b5b835] group-hover:text-white transition-colors" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-gray-800">{link.label}</p>
                  <p className="text-xs text-gray-400 mt-0.5 truncate">{link.desc}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-[#b5b835] transition-colors flex-shrink-0" />
              </Link>
            )
          })}
        </div>
      </div>

      {/* Info banner */}
      <div className="rounded-xl bg-[#b5b83508] border border-[#b5b83530] px-5 py-4 text-sm text-[#7a7b10]">
        <strong>Note:</strong> CMS content is stored in <code className="bg-[#b5b83515] px-1 py-0.5 rounded text-xs">public/data/*.json</code> and reflected on the website immediately.
      </div>
    </div>
  )
}
