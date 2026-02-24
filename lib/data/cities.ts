export interface City {
  slug: string
  nameAr: string
  nameEn: string
  descriptionAr: string
  descriptionEn: string
  phone: string
  addressAr: string
  addressEn: string
  mapUrl: string
}

export const cities: City[] = [
  {
    slug: "riyadh",
    nameAr: "الرياض",
    nameEn: "Riyadh",
    descriptionAr: "مقرنا الرئيسي في العاصمة الرياض. نخدم جميع مشاريع البناء والصناعة في منطقة الرياض ووسط المملكة بأسطول كامل من الرافعات والمعدات الثقيلة.",
    descriptionEn: "Our headquarters in the capital Riyadh. We serve all construction and industrial projects in the Riyadh region and central Kingdom with a full fleet of cranes and heavy equipment.",
    phone: "+966 11 000 0000",
    addressAr: "طريق الملك فهد، حي العليا، الرياض 12211",
    addressEn: "King Fahd Road, Olaya District, Riyadh 12211",
    mapUrl: "https://maps.google.com/?q=24.7136,46.6753",
  },
  {
    slug: "jeddah",
    nameAr: "جدة",
    nameEn: "Jeddah",
    descriptionAr: "فرعنا في جدة يغطي المنطقة الغربية بالكامل. نقدم خدمات الرفع والنقل الثقيل لمشاريع الموانئ والبناء والصناعة في جدة ومكة المكرمة والمنطقة الغربية.",
    descriptionEn: "Our Jeddah branch covers the entire Western Region. We provide lifting and heavy transport services for port, construction, and industrial projects in Jeddah, Makkah, and the Western Region.",
    phone: "+966 12 000 0000",
    addressAr: "طريق المدينة المنورة، حي الروضة، جدة 23432",
    addressEn: "Madinah Road, Al Rawdah District, Jeddah 23432",
    mapUrl: "https://maps.google.com/?q=21.5169,39.2192",
  },
  {
    slug: "dammam",
    nameAr: "الدمام",
    nameEn: "Dammam",
    descriptionAr: "فرعنا في الدمام يخدم المنطقة الشرقية بالكامل. متخصصون في خدمات الرفع الثقيل لقطاع النفط والغاز والصناعات البتروكيماوية في الدمام والخبر والظهران والجبيل.",
    descriptionEn: "Our Dammam branch serves the entire Eastern Province. Specialized in heavy lifting services for the oil & gas sector and petrochemical industries in Dammam, Khobar, Dhahran, and Jubail.",
    phone: "+966 13 000 0000",
    addressAr: "طريق الملك سعود، حي الفيصلية، الدمام 32241",
    addressEn: "King Saud Road, Al Faisaliyah District, Dammam 32241",
    mapUrl: "https://maps.google.com/?q=26.3927,49.9777",
  },
]

export function getCityBySlug(slug: string): City | undefined {
  return cities.find((c) => c.slug === slug)
}

export function getCityName(city: City, locale: string): string {
  return locale === "ar" ? city.nameAr : city.nameEn
}
