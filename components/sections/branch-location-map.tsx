import { ExternalLink, MapPinned } from "lucide-react"
import type { Locale } from "@/lib/i18n"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface BranchLocationMapProps {
  locale: Locale
  title: string
  subtitle: string
  embedUrl: string
  mapUrl: string
  actionLabel: string
  className?: string
}

export function BranchLocationMap({
  locale,
  title,
  subtitle,
  embedUrl,
  mapUrl,
  actionLabel,
  className,
}: BranchLocationMapProps) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-[1.75rem] border border-border/70 bg-card shadow-[0_22px_70px_-45px_rgba(15,23,42,0.35)]",
        className,
      )}
      dir={locale === "ar" ? "rtl" : "ltr"}
    >
      <div className="flex items-center justify-between gap-4 border-b border-border/60 px-5 py-4 sm:px-6">
        <div>
          <p className="text-base font-semibold text-foreground">{title}</p>
          <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
        </div>
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-accent/15 text-accent">
          <MapPinned className="h-5 w-5" />
        </span>
      </div>

      <div className="relative aspect-[16/10] overflow-hidden bg-secondary">
        <iframe
          src={embedUrl}
          title={title}
          className="h-full w-full border-0"
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-primary/10 to-transparent" />
      </div>

      <div className="flex flex-col gap-4 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p className="text-sm leading-7 text-muted-foreground">{subtitle}</p>
        <Button asChild variant="outline" className="border-accent/25 bg-background/80 text-foreground hover:bg-accent hover:text-accent-foreground">
          <a href={mapUrl} target="_blank" rel="noopener noreferrer">
            {actionLabel}
            <ExternalLink className="h-4 w-4" />
          </a>
        </Button>
      </div>
    </div>
  )
}
