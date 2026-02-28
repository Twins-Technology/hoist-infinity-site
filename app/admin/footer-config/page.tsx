"use client"

import { useState, useEffect } from "react"
import useSWR from "swr"
import { Save, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import type { FooterConfig, SiteConfig } from "@/lib/data/site-config-store"

const fetcher = (url: string) => fetch(url).then((r) => r.json())

export default function FooterConfigPage() {
  const { data, mutate } = useSWR<SiteConfig>("/api/admin/site-config", fetcher)
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState("")
  const [footerConfig, setFooterConfig] = useState<FooterConfig | null>(null)

  useEffect(() => {
    if (data) setFooterConfig(data.footer)
  }, [data])

  const handleSave = async () => {
    if (!footerConfig || !data) return
    setIsSaving(true)
    try {
      const response = await fetch("/api/admin/site-config", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, footer: footerConfig }),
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

  if (!footerConfig) return <div className="p-6">Loading...</div>

  return (
    <div className="p-6 max-w-4xl">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Footer Configuration</h1>
        <p className="text-gray-600">Manage footer content and contact information</p>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex gap-2">
          <AlertCircle className="h-5 w-5 text-red-600 flex-shrink-0" />
          <p className="text-red-800">{error}</p>
        </div>
      )}

      <div className="space-y-8 bg-white p-6 rounded-lg border border-gray-200">
        {/* Description Section */}
        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Description</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Description (English)
              </label>
              <Textarea
                value={footerConfig.descriptionEn}
                onChange={(e) =>
                  setFooterConfig({
                    ...footerConfig,
                    descriptionEn: e.target.value,
                  })
                }
                placeholder="Company description for footer"
                rows={4}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Description (Arabic)
              </label>
              <Textarea
                value={footerConfig.descriptionAr}
                onChange={(e) =>
                  setFooterConfig({
                    ...footerConfig,
                    descriptionAr: e.target.value,
                  })
                }
                placeholder="وصف الشركة للتذييل"
                rows={4}
                dir="rtl"
              />
            </div>
          </div>
        </div>

        {/* Contact Info Section */}
        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Contact Information</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Phone Number
              </label>
              <Input
                value={footerConfig.contactInfo.phone}
                onChange={(e) =>
                  setFooterConfig({
                    ...footerConfig,
                    contactInfo: {
                      ...footerConfig.contactInfo,
                      phone: e.target.value,
                    },
                  })
                }
                placeholder="+966 11 000 0000"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email Address
              </label>
              <Input
                value={footerConfig.contactInfo.email}
                onChange={(e) =>
                  setFooterConfig({
                    ...footerConfig,
                    contactInfo: {
                      ...footerConfig.contactInfo,
                      email: e.target.value,
                    },
                  })
                }
                placeholder="info@hoist-t.com"
                type="email"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Address (English)
              </label>
              <Input
                value={footerConfig.contactInfo.addressEn}
                onChange={(e) =>
                  setFooterConfig({
                    ...footerConfig,
                    contactInfo: {
                      ...footerConfig.contactInfo,
                      addressEn: e.target.value,
                    },
                  })
                }
                placeholder="Riyadh, Jeddah, Dammam - Saudi Arabia"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Address (Arabic)
              </label>
              <Input
                value={footerConfig.contactInfo.addressAr}
                onChange={(e) =>
                  setFooterConfig({
                    ...footerConfig,
                    contactInfo: {
                      ...footerConfig.contactInfo,
                      addressAr: e.target.value,
                    },
                  })
                }
                placeholder="الرياض، جدة، الدمام"
                dir="rtl"
              />
            </div>
          </div>
        </div>

        {/* Other Settings */}
        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Other Settings</h2>
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="showServices"
                checked={footerConfig.showServices}
                onChange={(e) =>
                  setFooterConfig({
                    ...footerConfig,
                    showServices: e.target.checked,
                  })
                }
                className="h-4 w-4 rounded border-gray-300"
              />
              <label htmlFor="showServices" className="text-sm font-medium text-gray-700">
                Show Services in Footer
              </label>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Copyright Text
              </label>
              <Input
                value={footerConfig.copyrightText}
                onChange={(e) =>
                  setFooterConfig({
                    ...footerConfig,
                    copyrightText: e.target.value,
                  })
                }
                placeholder="Hoist Infinity. All rights reserved."
              />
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
