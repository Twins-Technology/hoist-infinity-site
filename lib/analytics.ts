declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
  }
}

export function trackEvent(eventName: string, params?: Record<string, string | number>) {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("event", eventName, params)
  }
}

export function trackFormSubmit(formName: string) {
  trackEvent("form_submit", { form_name: formName })
}

export function trackWhatsAppClick() {
  trackEvent("whatsapp_click")
}

export function trackPhoneClick() {
  trackEvent("phone_click")
}

export function trackQuoteRequest() {
  trackEvent("quote_request")
}
