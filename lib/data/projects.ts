export interface Project {
  slug: string
  titleAr: string
  titleEn: string
  summaryAr: string
  summaryEn: string
  clientAr: string
  clientEn: string
  city: "riyadh" | "jeddah" | "dammam"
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
}

export const projects: Project[] = [
  {
    slug: "riyadh-tower-construction",
    titleAr: "بناء برج الرياض التجاري",
    titleEn: "Riyadh Commercial Tower Construction",
    summaryAr: "تأجير وتشغيل رافعات برجية لمشروع برج تجاري بارتفاع 40 طابقاً في الرياض",
    summaryEn: "Tower crane rental and operation for a 40-story commercial tower project in Riyadh",
    clientAr: "شركة التطوير العقاري",
    clientEn: "Real Estate Development Co.",
    city: "riyadh",
    serviceSlug: "tower-cranes",
    durationAr: "18 شهراً",
    durationEn: "18 months",
    challengeAr: "تطلب المشروع تركيب وتشغيل رافعتين برجيتين في موقع محدود المساحة وسط المدينة مع الحفاظ على استمرارية حركة المرور المحيطة.",
    challengeEn: "The project required installation and operation of two tower cranes in a limited space site in the city center while maintaining surrounding traffic flow.",
    solutionAr: "قدمنا خطة تركيب مرحلية مع تنسيق كامل مع الجهات المعنية. استخدمنا رافعات برجية ذات ذراع قابل للطي لتقليل المساحة المطلوبة.",
    solutionEn: "We provided a phased installation plan with full coordination with relevant authorities. We used luffing jib tower cranes to minimize required space.",
    resultsAr: "تم إنجاز المشروع في الوقت المحدد مع صفر حوادث سلامة. حقق المشروع كفاءة رفع بنسبة 95%.",
    resultsEn: "Project completed on time with zero safety incidents. Achieved 95% lifting efficiency.",
    image: "/images/projects/riyadh-tower.jpg",
  },
  {
    slug: "jeddah-port-expansion",
    titleAr: "توسعة ميناء جدة الإسلامي",
    titleEn: "Jeddah Islamic Port Expansion",
    summaryAr: "نقل وتركيب معدات ثقيلة ضمن مشروع توسعة الميناء بسعة رفع تصل إلى 300 طن",
    summaryEn: "Heavy equipment transport and installation for port expansion with lifting capacity up to 300 tons",
    clientAr: "هيئة الموانئ السعودية",
    clientEn: "Saudi Ports Authority",
    city: "jeddah",
    serviceSlug: "rigging-lifting",
    durationAr: "12 شهراً",
    durationEn: "12 months",
    challengeAr: "نقل وتركيب معدات بحرية ضخمة في بيئة عمل قريبة من المياه مع ظروف جوية متغيرة.",
    challengeEn: "Transport and installation of massive marine equipment in a waterfront environment with changing weather conditions.",
    solutionAr: "وظفنا رافعات متحركة بسعة 300 طن مع خطة رفع هندسية دقيقة تراعي الظروف البيئية وجداول المد والجزر.",
    solutionEn: "We deployed 300-ton mobile cranes with a precise engineering lift plan accounting for environmental conditions and tide schedules.",
    resultsAr: "تم تركيب جميع المعدات بنجاح مع تحسين الجدول الزمني بأسبوعين عن الخطة الأصلية.",
    resultsEn: "All equipment installed successfully, completing two weeks ahead of the original schedule.",
    image: "/images/projects/jeddah-port.jpg",
  },
  {
    slug: "dammam-refinery-maintenance",
    titleAr: "صيانة مصفاة الدمام",
    titleEn: "Dammam Refinery Maintenance",
    summaryAr: "خدمات رفع وصيانة متخصصة لمصفاة بترولية في المنطقة الشرقية",
    summaryEn: "Specialized lifting and maintenance services for a petroleum refinery in the Eastern Province",
    clientAr: "شركة أرامكو السعودية",
    clientEn: "Saudi Aramco",
    city: "dammam",
    serviceSlug: "maintenance-inspection",
    durationAr: "6 أشهر",
    durationEn: "6 months",
    challengeAr: "تنفيذ عمليات رفع وصيانة في منطقة عمل خطرة تتطلب أعلى معايير السلامة مع الحفاظ على استمرارية عمليات المصفاة.",
    challengeEn: "Executing lifting and maintenance in a hazardous work zone requiring the highest safety standards while maintaining refinery operations continuity.",
    solutionAr: "طبقنا بروتوكولات سلامة متقدمة شملت تصاريح عمل ساخن وتقييم مخاطر شامل. استخدمنا معدات معتمدة للعمل في البيئات الخطرة.",
    solutionEn: "We implemented advanced safety protocols including hot work permits and comprehensive risk assessment. We used certified equipment for hazardous environment operations.",
    resultsAr: "إنجاز جميع أعمال الصيانة بدون أي حوادث أو توقف غير مخطط لعمليات المصفاة.",
    resultsEn: "All maintenance work completed with zero incidents and no unplanned refinery operation shutdowns.",
    image: "/images/projects/dammam-refinery.jpg",
  },
  {
    slug: "riyadh-metro-station",
    titleAr: "محطة مترو الرياض",
    titleEn: "Riyadh Metro Station",
    summaryAr: "تأجير رافعات متحركة ونقل ثقيل لمشروع بناء محطة مترو في الرياض",
    summaryEn: "Mobile crane rental and heavy transport for a metro station construction project in Riyadh",
    clientAr: "الهيئة الملكية لمدينة الرياض",
    clientEn: "Royal Commission for Riyadh City",
    city: "riyadh",
    serviceSlug: "mobile-cranes",
    durationAr: "10 أشهر",
    durationEn: "10 months",
    challengeAr: "العمل في موقع حضري مكتظ مع ضرورة تقليل التأثير على حركة المرور والمناطق السكنية المحيطة.",
    challengeEn: "Working in a congested urban site while minimizing impact on traffic and surrounding residential areas.",
    solutionAr: "نفذنا جدول عمل ليلي للعمليات الكبيرة وخطة إدارة مرور متكاملة بالتنسيق مع المرور.",
    solutionEn: "We implemented a night schedule for major operations and an integrated traffic management plan in coordination with traffic authorities.",
    resultsAr: "تنفيذ ناجح مع الحد الأدنى من التأثير على المجتمع المحيط وتقييم رضا عالٍ من العميل.",
    resultsEn: "Successful execution with minimal community impact and high client satisfaction rating.",
    image: "/images/projects/riyadh-metro.jpg",
  },
  {
    slug: "jeddah-industrial-installation",
    titleAr: "تركيب معدات مصنع جدة",
    titleEn: "Jeddah Factory Equipment Installation",
    summaryAr: "تركيب خطوط إنتاج ومعدات صناعية ثقيلة في منطقة جدة الصناعية",
    summaryEn: "Production line and heavy industrial equipment installation in Jeddah Industrial Zone",
    clientAr: "مجموعة الصناعات السعودية",
    clientEn: "Saudi Industries Group",
    city: "jeddah",
    serviceSlug: "equipment-installation",
    durationAr: "8 أشهر",
    durationEn: "8 months",
    challengeAr: "تركيب معدات صناعية دقيقة تتطلب دقة عالية في الموضع مع وزن يصل إلى 150 طناً للقطعة الواحدة.",
    challengeEn: "Installing precision industrial equipment requiring high positioning accuracy with individual pieces weighing up to 150 tons.",
    solutionAr: "استخدمنا أنظمة رفع هيدروليكية متقدمة مع أجهزة قياس دقيقة لضمان الموضع الصحيح لكل قطعة.",
    solutionEn: "We used advanced hydraulic lifting systems with precision measuring devices to ensure correct positioning of each piece.",
    resultsAr: "تم تركيب جميع المعدات بدقة تامة وبدء الإنتاج التجريبي في الوقت المحدد.",
    resultsEn: "All equipment installed with complete precision and trial production started on schedule.",
    image: "/images/projects/jeddah-factory.jpg",
  },
  {
    slug: "dammam-bridge-construction",
    titleAr: "إنشاء جسر الدمام",
    titleEn: "Dammam Bridge Construction",
    summaryAr: "رفع ونقل وتركيب عوارض خرسانية لمشروع جسر رئيسي في الدمام",
    summaryEn: "Lifting, transport, and installation of concrete beams for a major bridge project in Dammam",
    clientAr: "وزارة النقل",
    clientEn: "Ministry of Transport",
    city: "dammam",
    serviceSlug: "heavy-transport",
    durationAr: "14 شهراً",
    durationEn: "14 months",
    challengeAr: "نقل عوارض خرسانية بطول 40 متراً ووزن 80 طناً عبر طرق حضرية إلى موقع المشروع.",
    challengeEn: "Transporting 40-meter long, 80-ton concrete beams through urban roads to the project site.",
    solutionAr: "استخدمنا مقطورات نقل متخصصة مع مرافقة أمنية وتنسيق مسبق للمسارات مع الجهات المختصة.",
    solutionEn: "We used specialized transport trailers with security escort and pre-coordinated routes with relevant authorities.",
    resultsAr: "نقل وتركيب 120 عارضة خرسانية بنجاح مع التزام تام بالجدول الزمني.",
    resultsEn: "Successfully transported and installed 120 concrete beams with full schedule compliance.",
    image: "/images/projects/dammam-bridge.jpg",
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
