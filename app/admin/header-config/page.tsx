"use client"

import { useState, useEffect } from "react"
import useSWR from "swr"
import { Plus, Trash2, Save, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import type { HeaderConfig, SiteConfig } from "@/lib/data/site-config-store"

const fetcher = (url: string) => fetch(url).then((r) => r.json())

export default function HeaderConfigPage() {
  const { data, mutate } = useSWR<SiteConfig>("/api/admin/site-config", fetcher)
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState("")
  const [headerConfig, setHeaderConfig] = useState<HeaderConfig | null>(null)

  useEffect(() => {
    if (data) setHeaderConfig(data.header)
  }, [data])

  const handleSave = async () => {
    if (!headerConfig || !data) return
    setIsSaving(true)
    try {
      const response = await fetch("/api/admin/site-config", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, header: headerConfig }),
      })
      if (response.ok) {
        mutate()
        setError("")
      } else {
        setError("Failed to save configuration")
      }
    } catch (err) {
      setError("Error saving configuration")
    } finally {
      setIsSaving(false)
    }
  }

  if (!headerConfig) return <div className="p-6">Loading...</div>

  return (
    <div className="p-6 max-w-4xl">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Header Configuration</h1>
        <p className="text-gray-600">Manage header branding and navigation links</p>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex gap-2">
          <AlertCircle className="h-5 w-5 text-red-600 flex-shrink-0" />
          <p className="text-red-800">{error}</p>
        </div>
      )}

      <div className="space-y-8 bg-white p-6 rounded-lg border border-gray-200">
        {/* Branding Section */}
        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Branding</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Logo Alt Text
              </label>
              <Input
                value={headerConfig.logoAlt}
                onChange={(e) =>
                  setHeaderConfig({ ...headerConfig, logoAlt: e.target.value })
                }
                placeholder="Logo alt text"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Brand Name (English)
                </label>
                <Input
                  value={headerConfig.brandNameEn}
                  onChange={(e) =>
                    setHeaderConfig({
                      ...headerConfig,
                      brandNameEn: e.target.value,
                    })
                  }
                  placeholder="HOIST"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Brand Name (Arabic)
                </label>
                <Input
                  value={headerConfig.brandNameAr}
                  onChange={(e) =>
                    setHeaderConfig({
                      ...headerConfig,
                      brandNameAr: e.target.value,
                    })
                  }
                  placeholder="هويست إنفينيتي"
                  dir="rtl"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Links */}
        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Navigation Links</h2>
          <div className="space-y-6">
            {/* English Links */}
            <div>
              <h3 className="font-medium text-gray-800 mb-3">English Links</h3>
              <div className="space-y-3">
                {headerConfig.navLinksEn.map((link, idx) => (
                  <div key={idx} className="flex gap-2 items-end">
                    <Input
                      placeholder="Label (EN)"
                      value={link.labelEn}
                      onChange={(e) => {
                        const updated = [...headerConfig.navLinksEn]
                        updated[idx].labelEn = e.target.value
                        setHeaderConfig({ ...headerConfig, navLinksEn: updated })
                      }}
                      className="flex-1"
                    />
                    <Input
                      placeholder="Link path"
                      value={link.href}
                      onChange={(e) => {
                        const updated = [...headerConfig.navLinksEn]
                        updated[idx].href = e.target.value
                        setHeaderConfig({ ...headerConfig, navLinksEn: updated })
                      }}
                      className="flex-1"
                    />
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        const updated = headerConfig.navLinksEn.filter(
                          (_, i) => i !== idx
                        )
                        setHeaderConfig({ ...headerConfig, navLinksEn: updated })
                      }}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setHeaderConfig({
                    ...headerConfig,
                    navLinksEn: [
                      ...headerConfig.navLinksEn,
                      { labelEn: "", labelAr: "", href: "" },
                    ],
                  })
                }}
                className="mt-2"
              >
                <Plus className="h-4 w-4 mr-1" />
                Add Link
              </Button>
            </div>

            {/* Arabic Links */}
            <div>
              <h3 className="font-medium text-gray-800 mb-3">Arabic Links</h3>
              <div className="space-y-3">
                {headerConfig.navLinksAr.map((link, idx) => (
                  <div key={idx} className="flex gap-2 items-end">
                    <Input
                      placeholder="Label (AR)"
                      value={link.labelAr}
                      onChange={(e) => {
                        const updated = [...headerConfig.navLinksAr]
                        updated[idx].labelAr = e.target.value
                        setHeaderConfig({ ...headerConfig, navLinksAr: updated })
                      }}
                      className="flex-1"
                      dir="rtl"
                    />
                    <Input
                      placeholder="Link path"
                      value={link.href}
                      onChange={(e) => {
                        const updated = [...headerConfig.navLinksAr]
                        updated[idx].href = e.target.value
                        setHeaderConfig({ ...headerConfig, navLinksAr: updated })
                      }}
                      className="flex-1"
                    />
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        const updated = headerConfig.navLinksAr.filter(
                          (_, i) => i !== idx
                        )
                        setHeaderConfig({ ...headerConfig, navLinksAr: updated })
                      }}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setHeaderConfig({
                    ...headerConfig,
                    navLinksAr: [
                      ...headerConfig.navLinksAr,
                      { labelEn: "", labelAr: "", href: "" },
                    ],
                  })
                }}
                className="mt-2"
              >
                <Plus className="h-4 w-4 mr-1" />
                Add Link
              </Button>
            </div>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end gap-2 pt-6 border-t border-gray-200">
          <Button
            onClick={handleSave}
            disabled={isSaving}
            className="bg-accent hover:bg-accent/90"
          >
            <Save className="h-4 w-4 mr-2" />
            {isSaving ? "Saving..." : "Save Changes"}
          </Button>
        </div>
      </div>
    </div>
  )
}
