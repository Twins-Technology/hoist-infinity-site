"use client"

import { useRef, useState } from "react"
import { Loader2, Upload } from "lucide-react"

interface AdminUploadButtonProps {
  accept?: string
  folder: string
  label?: string
  multiple?: boolean
  onUploaded: (paths: string[]) => void
}

export function AdminUploadButton({
  accept,
  folder,
  label,
  multiple = false,
  onUploaded,
}: AdminUploadButtonProps) {
  const inputRef = useRef<HTMLInputElement | null>(null)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSelection(files: FileList | null) {
    if (!files || files.length === 0) return

    setUploading(true)
    setError(null)

    try {
      const formData = new FormData()
      formData.append("folder", folder)

      Array.from(files).forEach((file) => {
        formData.append("files", file)
      })

      const response = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      })

      const result = (await response.json()) as { error?: string; files?: string[] }

      if (!response.ok || !result.files?.length) {
        throw new Error(result.error || "Upload failed")
      }

      onUploaded(result.files)
    } catch (uploadError) {
      setError(uploadError instanceof Error ? uploadError.message : "Upload failed")
    } finally {
      setUploading(false)
      if (inputRef.current) {
        inputRef.current.value = ""
      }
    }
  }

  return (
    <div className="space-y-1.5">
      <input
        ref={inputRef}
        type="file"
        hidden
        accept={accept}
        multiple={multiple}
        onChange={(event) => handleSelection(event.target.files)}
      />
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        disabled={uploading}
        className="inline-flex items-center gap-2 rounded-lg border border-[#b5b835]/30 bg-[#b5b83510] px-3 py-2 text-xs font-semibold text-[#8a8c1a] transition-colors hover:bg-[#b5b83518] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {uploading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Upload className="h-3.5 w-3.5" />}
        {uploading ? "Uploading..." : label ?? (multiple ? "Upload Files" : "Upload File")}
      </button>
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  )
}
