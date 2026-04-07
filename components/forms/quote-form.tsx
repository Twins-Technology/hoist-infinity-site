"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { CheckCircle2 } from "lucide-react"
import type { Locale } from "@/lib/i18n"
import type { Service } from "@/lib/data/services"
import { cities } from "@/lib/data/cities"

interface QuoteFormProps {
  locale: Locale
  dict: Record<string, any>
  services: Service[]
}

export function QuoteForm({ locale, dict, services }: QuoteFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [service, setService] = useState("")
  const [city, setCity] = useState("")
  const [timeline, setTimeline] = useState("")
  const [budget, setBudget] = useState("")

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
    if (!service) errs.service = dict.common.required
    if (!data.get("description")) errs.description = dict.common.required
    return errs
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const errs = validate(formData)
    setErrors(errs)
    if (Object.keys(errs).length > 0) return

    setIsSubmitting(true)
    await new Promise((r) => setTimeout(r, 1200))
    setIsSubmitting(false)
    setIsSuccess(true)
  }

  if (isSuccess) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <CheckCircle2 className="w-16 h-16 text-green-600 mb-4" />
        <p className="text-lg font-semibold text-foreground">{dict.quote.success}</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="name">{dict.quote.name}</Label>
          <Input id="name" name="name" required />
          {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="company">{dict.quote.company}</Label>
          <Input id="company" name="company" />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="email">{dict.quote.email}</Label>
          <Input id="email" name="email" type="email" dir="ltr" required />
          {errors.email && <p className="text-sm text-destructive">{errors.email}</p>}
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="phone">{dict.quote.phone}</Label>
          <Input id="phone" name="phone" type="tel" dir="ltr" required />
          {errors.phone && <p className="text-sm text-destructive">{errors.phone}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label>{dict.quote.service}</Label>
          <Select value={service} onValueChange={setService}>
            <SelectTrigger>
              <SelectValue placeholder={dict.quote.selectService} />
            </SelectTrigger>
            <SelectContent>
              {services.map((s) => (
                <SelectItem key={s.slug} value={s.slug}>
                  {locale === "ar" ? s.titleAr : s.titleEn}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.service && <p className="text-sm text-destructive">{errors.service}</p>}
        </div>
        <div className="flex flex-col gap-2">
          <Label>{dict.quote.city}</Label>
          <Select value={city} onValueChange={setCity}>
            <SelectTrigger>
              <SelectValue placeholder={dict.quote.selectCity} />
            </SelectTrigger>
            <SelectContent>
              {cities.map((c) => (
                <SelectItem key={c.slug} value={c.slug}>
                  {locale === "ar" ? c.nameAr : c.nameEn}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="description">{dict.quote.description}</Label>
        <Textarea id="description" name="description" rows={4} required />
        {errors.description && <p className="text-sm text-destructive">{errors.description}</p>}
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label>{dict.quote.timeline}</Label>
          <Select value={timeline} onValueChange={setTimeline}>
            <SelectTrigger>
              <SelectValue placeholder={dict.quote.selectTimeline} />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(dict.quote.timelines).map(([key, val]) => (
                <SelectItem key={key} value={key}>
                  {val as string}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="flex flex-col gap-2">
          <Label>{dict.quote.budget}</Label>
          <Select value={budget} onValueChange={setBudget}>
            <SelectTrigger>
              <SelectValue placeholder={dict.quote.selectBudget} />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(dict.quote.budgets).map(([key, val]) => (
                <SelectItem key={key} value={key}>
                  {val as string}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <Button
        type="submit"
        size="lg"
        disabled={isSubmitting}
        className="bg-accent text-accent-foreground hover:bg-accent/90 w-full sm:w-auto"
      >
        {isSubmitting ? dict.quote.submitting : dict.quote.submit}
      </Button>
    </form>
  )
}
