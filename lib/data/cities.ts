export interface City {
  slug: string
  nameAr: string
  nameEn: string
  descriptionAr: string
  descriptionEn: string
  phone: string
  addressAr: string
  addressEn: string
  regionAr: string
  regionEn: string
  hoursAr: string
  hoursEn: string
  isHeadquarters: boolean
  mapPosition: {
    x: number
    y: number
  }
  mapUrl: string
}

export const cities: City[] = [
  {
    slug: "riyadh",
    nameAr: "الرياض",
    nameEn: "Riyadh",
    descriptionAr: "مقرنا الرئيسي في العاصمة الرياض. نخدم مشاريع المباني السكنية والتجارية والفندقية في منطقة الرياض ووسط المملكة بحلول المصاعد والسلالم المتحركة وأنظمة الأمان.",
    descriptionEn: "Our headquarters in the capital Riyadh. We serve residential, commercial, and hospitality projects across the Riyadh region with elevator, escalator, and security system solutions.",
    phone: "+966 11 000 0000",
    addressAr: "طريق الملك فهد، حي العليا، الرياض 12211",
    addressEn: "King Fahd Road, Olaya District, Riyadh 12211",
    regionAr: "الرياض والمنطقة الوسطى",
    regionEn: "Riyadh and the Central Region",
    hoursAr: "الأحد - الخميس | 8:00 ص - 5:00 م",
    hoursEn: "Sun - Thu | 8:00 AM - 5:00 PM",
    isHeadquarters: true,
    mapPosition: { x: 55, y: 48 },
    mapUrl: "https://maps.google.com/?q=24.7136,46.6753",
  },
  {
    slug: "jeddah",
    nameAr: "جدة",
    nameEn: "Jeddah",
    descriptionAr: "فرعنا في جدة يغطي المنطقة الغربية بالكامل. نقدم خدمات توريد وتركيب وصيانة المصاعد والسلالم المتحركة وأنظمة الأمان للمشاريع السكنية والتجارية والفندقية.",
    descriptionEn: "Our Jeddah branch covers the entire Western Region. We provide elevator, escalator, maintenance, and security system services for residential, commercial, and hospitality projects.",
    phone: "+966 12 000 0000",
    addressAr: "طريق المدينة المنورة، حي الروضة، جدة 23432",
    addressEn: "Madinah Road, Al Rawdah District, Jeddah 23432",
    regionAr: "جدة والمنطقة الغربية",
    regionEn: "Jeddah and the Western Region",
    hoursAr: "الأحد - الخميس | 8:00 ص - 5:00 م",
    hoursEn: "Sun - Thu | 8:00 AM - 5:00 PM",
    isHeadquarters: false,
    mapPosition: { x: 36, y: 58 },
    mapUrl: "https://maps.google.com/?q=21.5169,39.2192",
  },
  {
    slug: "dammam",
    nameAr: "الدمام",
    nameEn: "Dammam",
    descriptionAr: "فرعنا في الدمام يخدم المنطقة الشرقية بالكامل. متخصصون في المصاعد والسلالم المتحركة وأنظمة الأمان للمجمعات التجارية والمباني الصناعية والمنشآت الحساسة.",
    descriptionEn: "Our Dammam branch serves the entire Eastern Province. We specialize in elevator, escalator, and security system solutions for commercial complexes, industrial buildings, and sensitive facilities.",
    phone: "+966 13 000 0000",
    addressAr: "طريق الملك سعود، حي الفيصلية، الدمام 32241",
    addressEn: "King Saud Road, Al Faisaliyah District, Dammam 32241",
    regionAr: "الدمام والمنطقة الشرقية",
    regionEn: "Dammam and the Eastern Province",
    hoursAr: "الأحد - الخميس | 8:00 ص - 5:00 م",
    hoursEn: "Sun - Thu | 8:00 AM - 5:00 PM",
    isHeadquarters: false,
    mapPosition: { x: 74, y: 47 },
    mapUrl: "https://maps.google.com/?q=26.3927,49.9777",
  },
  {
    slug: "qassim",
    nameAr: "القصيم",
    nameEn: "Qassim",
    descriptionAr: "فرع القصيم يدعم مشاريع المنطقة الوسطى الشمالية بخدمات المصاعد والسلالم المتحركة والأنظمة الأمنية والتيار الخفيف للمجمعات السكنية والتجارية والمنشآت الحكومية.",
    descriptionEn: "Our Qassim branch supports the north-central region with elevator, escalator, security, and low-current solutions for residential compounds, commercial projects, and public facilities.",
    phone: "+966 16 000 0000",
    addressAr: "طريق الملك عبدالعزيز، حي النهضة، بريدة 52367",
    addressEn: "King Abdulaziz Road, Al Nahdah District, Buraydah 52367",
    regionAr: "القصيم وشمال المنطقة الوسطى",
    regionEn: "Qassim and the North-Central Region",
    hoursAr: "الأحد - الخميس | 8:00 ص - 5:00 م",
    hoursEn: "Sun - Thu | 8:00 AM - 5:00 PM",
    isHeadquarters: false,
    mapPosition: { x: 48, y: 34 },
    mapUrl: "https://maps.google.com/?q=26.3260,43.9750",
  },
]

export function getCityBySlug(slug: string): City | undefined {
  return cities.find((c) => c.slug === slug)
}

export function getCityName(city: City, locale: string): string {
  return locale === "ar" ? city.nameAr : city.nameEn
}

function extractIframeSrc(value: string): string | null {
  const match = value.match(/<iframe[^>]+src=["']([^"'<>]+)["']/i)
  return match?.[1] ?? null
}

function parseMapUrl(value: string): URL | null {
  const normalizedValue = extractIframeSrc(value.trim()) ?? value.trim()

  try {
    return new URL(normalizedValue)
  } catch {
    return null
  }
}

export function getCityEmbedMapUrl(city: City): string {
  const url = parseMapUrl(city.mapUrl)

  if (!url) {
    return "https://www.google.com/maps"
  }

  if (url.pathname.includes("/maps/embed")) {
    return url.toString()
  }

  url.searchParams.set("output", "embed")
  if (!url.searchParams.has("z")) {
    url.searchParams.set("z", "14")
  }
  return url.toString()
}

export function getCityMapHref(city: City): string {
  const url = parseMapUrl(city.mapUrl)
  return url?.toString() ?? "https://www.google.com/maps"
}
