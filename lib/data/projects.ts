export interface Project {
  slug: string
  titleAr: string
  titleEn: string
  summaryAr: string
  summaryEn: string
  clientAr: string
  clientEn: string
  city: "riyadh" | "jeddah" | "dammam" | "qassim"
  serviceSlug: string
  durationAr: string
  durationEn: string
  challengeAr: string
  challengeEn: string
  solutionAr: string
  solutionEn: string
  resultsAr: string
  resultsEn: string
  image: string
  gallery?: string[]
  galleryLayout?: "featured-grid" | "uniform-grid" | "stacked"
}

export const projects: Project[] = [
  {
    slug: "riyadh-shopping-mall-elevators",
    titleAr: "تركيب مصاعد مجمع الرياض التجاري",
    titleEn: "Riyadh Commercial Mall Elevators Installation",
    summaryAr: "توريد وتركيب 12 مصعداً حديثاً بسعات مختلفة لمجمع تجاري متعدد الطوابق في الرياض",
    summaryEn: "Supply and installation of 12 modern elevators with various capacities for a multi-story commercial mall in Riyadh",
    clientAr: "مجموعة الرياض التطويرية",
    clientEn: "Riyadh Development Group",
    city: "riyadh",
    serviceSlug: "elevator-supply-installation",
    durationAr: "6 أشهر",
    durationEn: "6 months",
    challengeAr: "تركيب 12 مصعداً في مجمع تجاري مكتظ مع الحفاظ على استمرار العمليات التجارية والحفاظ على السلامة.",
    challengeEn: "Installation of 12 elevators in a busy commercial mall while maintaining business operations and safety.",
    solutionAr: "طبقنا جدول تركيب مرحلي وركزنا على الأمان والكفاءة. استخدمنا أنظمة تحكم ذكية لتحسين تدفق الركاب.",
    solutionEn: "We implemented a phased installation schedule focused on safety and efficiency. We used smart control systems to optimize passenger flow.",
    resultsAr: "تم تركيب جميع المصاعد في الموقع المحدد مع تشغيل فعال وضمان 5 سنوات.",
    resultsEn: "All elevators installed on schedule with efficient operation and 5-year warranty.",
    image: "/images/hero-elevator.jpg",
  },
  {
    slug: "jeddah-hotel-elevators-escalators",
    titleAr: "مصاعد وسلالم متحركة فندق جدة",
    titleEn: "Jeddah Hotel Elevators & Escalators",
    summaryAr: "توريد وتركيب 8 مصاعد و4 سلالم متحركة لفندق فخم بـ 35 طابقاً في جدة",
    summaryEn: "Supply and installation of 8 elevators and 4 escalators for a luxury 35-story hotel in Jeddah",
    clientAr: "مجموعة الفنادق الفاخرة",
    clientEn: "Luxury Hotels Group",
    city: "jeddah",
    serviceSlug: "escalator-supply-installation",
    durationAr: "8 أشهر",
    durationEn: "8 months",
    challengeAr: "تركيب معدات رفع حديثة في مبنى شاهق مع الحفاظ على معايير الجودة والسلامة العالية جداً.",
    challengeEn: "Installing modern lifting equipment in a high-rise building while maintaining extremely high quality and safety standards.",
    solutionAr: "استخدمنا أفضل التقنيات والمعدات من الشركات المصنعة العالمية الرائدة مع فريق فني متخصص.",
    solutionEn: "We used the best technology and equipment from leading international manufacturers with a specialized technical team.",
    resultsAr: "تم الانتهاء من جميع التركيبات بنجاح مع تقييم 5 نجوم من العميل وضمان 7 سنوات.",
    resultsEn: "All installations completed successfully with 5-star client rating and 7-year warranty.",
    image: "/images/products/montanari-escalator.jpg",
  },
  {
    slug: "dammam-metro-station-escalators",
    titleAr: "سلالم متحركة محطة مترو الدمام",
    titleEn: "Dammam Metro Station Escalators",
    summaryAr: "توريد وتركيب 6 سلالم متحركة عالية الأداء لمحطة مترو في الدمام",
    summaryEn: "Supply and installation of 6 high-performance escalators for a metro station in Dammam",
    clientAr: "هيئة النقل العام بالمنطقة الشرقية",
    clientEn: "Eastern Region Public Transport Authority",
    city: "dammam",
    serviceSlug: "escalator-supply-installation",
    durationAr: "4 أشهر",
    durationEn: "4 months",
    challengeAr: "تركيب سلالم متحركة في محطة مترو مع التركيز على الكفاءة في استهلاك الطاقة والقدرة على التعامل مع آلاف الركاب يومياً.",
    challengeEn: "Installing escalators in a metro station focusing on energy efficiency and capacity to handle thousands of passengers daily.",
    solutionAr: "استخدمنا سلالم متحركة موفرة للطاقة مع أنظمة استشعار ذكية توقف الحركة عند عدم الاستخدام.",
    solutionEn: "We used energy-efficient escalators with smart sensors that stop movement when not in use.",
    resultsAr: "توفير 40% من استهلاك الطاقة مع ضمان خدمة موثوقة 24/7.",
    resultsEn: "40% energy savings with reliable 24/7 service guarantee.",
    image: "/images/hero-escalator.jpg",
  },
  {
    slug: "riyadh-hospital-maintenance",
    titleAr: "صيانة وترقية مصاعد مستشفى الرياض",
    titleEn: "Riyadh Hospital Elevators Maintenance & Upgrade",
    summaryAr: "صيانة شاملة وترقية أنظمة 10 مصاعد قديمة في مستشفى متخصص بالرياض",
    summaryEn: "Comprehensive maintenance and upgrade of 10 old elevators in a specialized hospital in Riyadh",
    clientAr: "مستشفى الرياض المتخصصة",
    clientEn: "Riyadh Specialized Hospital",
    city: "riyadh",
    serviceSlug: "modernization-upgrade",
    durationAr: "3 أشهر",
    durationEn: "3 months",
    challengeAr: "ترقية مصاعد قديمة في مستشفى يعمل 24/7 مع ضرورة عدم التأثير على خدمات المرضى.",
    challengeEn: "Upgrading old elevators in a 24/7 operating hospital without affecting patient services.",
    solutionAr: "طبقنا جدول صيانة ليلي وتركيبات سريعة لتقليل تأثر الخدمات الطبية.",
    solutionEn: "We implemented a night maintenance schedule and quick installations to minimize impact on medical services.",
    resultsAr: "تحسين أداء المصاعد بنسبة 60% وتقليل أعطالها بنسبة 75%.",
    resultsEn: "60% improvement in elevator performance and 75% reduction in breakdowns.",
    image: "/images/products/mona-elevator.jpg",
  },
  {
    slug: "jeddah-security-systems",
    titleEn: "Jeddah Modern Office Building Security Systems",
    titleAr: "أنظمة الأمان لمبنى المكاتب الحديث جدة",
    summaryEn: "Installation of comprehensive security systems including access control, surveillance, and alarm systems",
    summaryAr: "تركيب أنظمة أمان شاملة تشمل التحكم بالوصول والمراقبة والإنذار",
    clientEn: "Corporate Real Estate Ltd.",
    clientAr: "شركة الممتلكات الإدارية",
    city: "jeddah",
    serviceSlug: "low-current-systems",
    durationAr: "2 شهر",
    durationEn: "2 months",
    challengeAr: "تركيب أنظمة أمان متقدمة في مبنى إداري مأهول بالموظفين مع عدم تعطيل سير العمل.",
    challengeEn: "Installing advanced security systems in an occupied office building without disrupting work flow.",
    solutionAr: "استخدمنا حلولاً ذكية وآمنة مع تثبيت في ساعات محدودة ودعم فني كامل.",
    solutionEn: "We used intelligent and secure solutions with installation during limited hours and complete technical support.",
    resultsAr: "نظام أمان متكامل مع مراقبة 24/7 وتحكم بالوصول الذكي.",
    resultsEn: "Integrated security system with 24/7 monitoring and smart access control.",
    image: "/images/hero-security.jpg",
  },
  {
    slug: "dammam-inspection-certification",
    titleAr: "فحص وتصديق مصاعد شركة بترولية بالدمام",
    titleEn: "Dammam Oil Company Elevators Inspection & Certification",
    summaryAr: "فحص شامل وتصديق دولي لـ 15 مصعداً في منشآت بترولية بالدمام",
    summaryEn: "Comprehensive inspection and international certification of 15 elevators in oil facilities in Dammam",
    clientAr: "شركة النفط والغاز",
    clientEn: "Oil & Gas Company",
    city: "dammam",
    serviceSlug: "inspection-certification",
    durationAr: "1 شهر",
    durationEn: "1 month",
    challengeAr: "فحص مصاعد في منشآت بترولية حساسة مع الالتزام الكامل بمعايير السلامة والسرية الصناعية.",
    challengeEn: "Inspecting elevators in sensitive oil facilities with full compliance to safety and industrial confidentiality standards.",
    solutionAr: "استخدمنا معدات فحص متقدمة وفريق معتمد دولياً مع الامتثال الكامل لمتطلبات السلامة.",
    solutionEn: "We used advanced inspection equipment and internationally certified team with full safety compliance.",
    resultsAr: "حصول جميع المصاعد على شهادات دولية معترف بها وتقارير فنية شاملة.",
    resultsEn: "All elevators obtained recognized international certifications and comprehensive technical reports.",
    image: "/images/products/sicor-elevator.jpg",
  },
]

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug)
}

export function getProjectsByCity(city: string): Project[] {
  return projects.filter((p) => p.city === city)
}

export function getProjectsByService(serviceSlug: string): Project[] {
  return projects.filter((p) => p.serviceSlug === serviceSlug)
}

export function getProjectTitle(project: Project, locale: string): string {
  return locale === "ar" ? project.titleAr : project.titleEn
}

export function withProjectGallery(project: Project): Project {
  const gallery = Array.from(
    new Set(
      [project.image, ...(project.gallery ?? [])].filter(
        (image): image is string => typeof image === "string" && image.length > 0
      )
    )
  )

  return {
    ...project,
    gallery: gallery.length > 0 ? gallery : [project.image],
    galleryLayout:
      project.galleryLayout === "uniform-grid" || project.galleryLayout === "stacked"
        ? project.galleryLayout
        : "featured-grid",
  }
}

export function withProjectGalleryList(items: Project[]): Project[] {
  return items.map(withProjectGallery)
}
