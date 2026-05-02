interface JsonLdProps {
  data: Record<string, unknown>
}

export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  )
}

export function getOrganizationSchema(locale: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: locale === "ar" ? "هويست إنفينيتي" : "Hoist Infinity",
    url: "https://hoist-t.com",
    logo: "https://hoist-t.com/images/logo.png",
    description:
      locale === "ar"
        ? "شركة هويست إنفينيتي للمصاعد والسلالم المتحركة وأنظمة التيار المنخفض والأمان في المملكة العربية السعودية"
        : "Hoist Infinity - Elevator, escalator, low-current, and security system solutions in Saudi Arabia",
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+966-11-000-0000",
      contactType: "customer service",
      availableLanguage: ["Arabic", "English"],
      areaServed: "SA",
    },
    address: {
      "@type": "PostalAddress",
      addressCountry: "SA",
      addressLocality: locale === "ar" ? "الرياض" : "Riyadh",
    },
    sameAs: ["https://wa.me/966563114018"],
  }
}

export function getLocalBusinessSchema(
  locale: string,
  cityName: string,
  address: string,
  phone: string,
  lat: number,
  lng: number
) {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: `${locale === "ar" ? "هويست إنفينيتي" : "Hoist Infinity"} - ${cityName}`,
    url: "https://hoist-t.com",
    telephone: phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: address,
      addressLocality: cityName,
      addressCountry: "SA",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: lat,
      longitude: lng,
    },
    openingHours: "Mo-Sa 08:00-18:00",
    priceRange: "$$$$",
  }
}

export function getServiceSchema(locale: string, serviceName: string, serviceDescription: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: serviceName,
    description: serviceDescription,
    provider: {
      "@type": "Organization",
      name: locale === "ar" ? "هويست إنفينيتي" : "Hoist Infinity",
      url: "https://hoist-t.com",
    },
    areaServed: {
      "@type": "Country",
      name: "Saudi Arabia",
    },
  }
}

export function getFaqSchema(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  }
}
