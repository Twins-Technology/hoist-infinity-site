"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { CheckCircle2 } from "lucide-react"
import type { Locale } from "@/lib/i18n"

interface ContactFormProps {
  locale: Locale
  dict: Record<string, any>
}

export function ContactForm({ locale, dict }: ContactFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  function validate(data: FormData): Record<string, string> {
    const errs: Record<string, string> = {}
    if (!data.get("name")) errs.name = dict.common.required
    if (!data.get("email")) {
      errs.email = dict.common.required
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.get("email") as string)) {
      errs.email = dict.common.invalidEmail
    }
    if (!data.get("phone")) {
      errs.phone = dict.common.required
    } else if (!/^[\d\s+()-]{8,}$/.test(data.get("phone") as string)) {
      errs.phone = dict.common.invalidPhone
    }
    if (!data.get("message")) errs.message = dict.common.required
    return errs
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const errs = validate(formData)
    setErrors(errs)
    if (Object.keys(errs).length > 0) return

    setIsSubmitting(true)
    // Simulate submission
    await new Promise((r) => setTimeout(r, 1200))
    setIsSubmitting(false)
    setIsSuccess(true)
  }

  if (isSuccess) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <CheckCircle2 className="w-16 h-16 text-green-600 mb-4" />
        <p className="text-lg font-semibold text-foreground">{dict.contact.success}</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
      <div className="flex flex-col gap-2">
        <Label htmlFor="name">{dict.contact.name}</Label>
        <Input id="name" name="name" required />
        {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="email">{dict.contact.email}</Label>
          <Input id="email" name="email" type="email" dir="ltr" required />
          {errors.email && <p className="text-sm text-destructive">{errors.email}</p>}
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="phone">{dict.contact.phone}</Label>
          <Input id="phone" name="phone" type="tel" dir="ltr" required />
          {errors.phone && <p className="text-sm text-destructive">{errors.phone}</p>}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="subject">{dict.contact.subject}</Label>
        <Input id="subject" name="subject" />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="message">{dict.contact.message}</Label>
        <Textarea id="message" name="message" rows={5} required />
        {errors.message && <p className="text-sm text-destructive">{errors.message}</p>}
      </div>

      <Button
        type="submit"
        size="lg"
        disabled={isSubmitting}
        className="bg-accent text-accent-foreground hover:bg-accent/90 w-full sm:w-auto"
      >
        {isSubmitting ? dict.contact.sending : dict.contact.send}
      </Button>
    </form>
  )
}
