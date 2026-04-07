export interface Service {
  slug: string
  icon: string
  image: string
  titleAr: string
  titleEn: string
  descriptionAr: string
  descriptionEn: string
  overviewAr: string
  overviewEn: string
  capabilitiesAr: string[]
  capabilitiesEn: string[]
  safetyAr: string
  safetyEn: string
}

export const services: Service[] = [
  {
    slug: "elevator-supply-installation",
    icon: "building",
    image: "/images/products/montanari-elevator.jpg",
    titleAr: "توريد وتركيب المصاعد",
    titleEn: "Elevator Supply & Installation",
    descriptionAr: "توريد وتركيب أنظمة مصاعد حديثة لجميع أنواع المباني السكنية والتجارية",
    descriptionEn: "Supply and installation of modern elevator systems for all residential and commercial buildings",
    overviewAr: "نوفر حلول مصاعد متكاملة تشمل التصميم والتوريد والتركيب الاحترافي. نعمل مع أفضل الشركات المصنعة عالمياً لضمان جودة عالية وموثوقية في التشغيل.",
    overviewEn: "We provide comprehensive elevator solutions including design, supply, and professional installation. We work with leading international manufacturers to ensure high quality and reliable operation.",
    capabilitiesAr: ["مصاعد حديثة بسعات مختلفة", "تصميم هندسي متكامل", "تركيب احترافي وآمن", "أنظمة تحكم ذكية", "ضمان شامل بعد التركيب"],
    capabilitiesEn: ["Modern elevators with various capacities", "Comprehensive engineering design", "Professional and safe installation", "Smart control systems", "Comprehensive post-installation warranty"],
    safetyAr: "جميع المصاعد مزودة بأنظمة الأمان المتقدمة وتتوافق مع المعايير الدولية. فحوصات دورية وفق معايير السلامة العالمية.",
    safetyEn: "All elevators are equipped with advanced safety systems and comply with international standards. Regular inspections per global safety standards.",
  },
  {
    slug: "escalator-supply-installation",
    icon: "stairs",
    image: "/images/products/montanari-escalator.jpg",
    titleAr: "توريد وتركيب السلالم المتحركة",
    titleEn: "Escalator Supply & Installation",
    descriptionAr: "توريد وتركيب سلالم متحركة عالية الأداء للمولات والفنادق والمحطات",
    descriptionEn: "Supply and installation of high-performance escalators for malls, hotels, and stations",
    overviewAr: "نقدم حلول سلالم متحركة حديثة وفعالة من حيث الطاقة للمشاريع الكبرى. تصاميمنا تجمع بين الأداء العالي والكفاءة في استهلاك الطاقة والمظهر الجمالي.",
    overviewEn: "We offer modern and energy-efficient escalator solutions for large projects. Our designs combine high performance, energy efficiency, and aesthetic appeal.",
    capabilitiesAr: ["سلالم متحركة بأحجام مختلفة", "تصميم مخصص حسب المتطلبات", "تركيب احترافي", "كفاءة عالية في استهلاك الطاقة", "صيانة دورية مشمولة"],
    capabilitiesEn: ["Escalators in various sizes", "Customized design per requirements", "Professional installation", "High energy efficiency", "Included regular maintenance"],
    safetyAr: "سلالم متحركة آمنة مع أنظمة إيقاف طارئة وحماية متقدمة. فحوصات أسبوعية وشهرية للتأكد من السلامة.",
    safetyEn: "Safe escalators with emergency stop systems and advanced protection. Weekly and monthly inspections for safety assurance.",
  },
  {
    slug: "maintenance-repair",
    icon: "wrench",
    image: "/images/products/cop-controller.jpg",
    titleAr: "الصيانة والإصلاح",
    titleEn: "Maintenance & Repair",
    descriptionAr: "خدمات صيانة وإصلاح شاملة للمصاعد والسلالم المتحركة على مدار السنة",
    descriptionEn: "Comprehensive maintenance and repair services for elevators and escalators year-round",
    overviewAr: "برامج صيانة وقائية وعلاجية متكاملة لجميع أنواع المصاعد والسلالم المتحركة. فريقنا الفني متخصص في التعامل مع جميع الأعطال وضمان استمرارية التشغيل.",
    overviewEn: "Comprehensive preventive and corrective maintenance programs for all elevator and escalator types. Our specialized technical team handles all issues and ensures continuous operation.",
    capabilitiesAr: ["صيانة وقائية مجدولة", "إصلاح سريع في حالات الطوارئ", "فحص دوري شامل", "قطع غيار أصلية", "خدمة عملاء 24/7"],
    capabilitiesEn: ["Scheduled preventive maintenance", "Quick emergency repairs", "Comprehensive periodic inspections", "Genuine spare parts", "24/7 customer service"],
    safetyAr: "جميع أعمال الصيانة تتم وفق معايير التصنيع والسلامة الدولية. توثيق كامل لجميع عمليات الصيانة.",
    safetyEn: "All maintenance follows manufacturing and international safety standards. Complete documentation of all maintenance operations.",
  },
  {
    slug: "low-current-systems",
    icon: "zap",
    image: "/images/products/honeywell-bms.jpg",
    titleAr: "أنظمة التيار المنخفض",
    titleEn: "Low Current Systems",
    descriptionAr: "تركيب وصيانة أنظمة التيار المنخفض والأنظمة الأمنية والبطاقات الذكية",
    descriptionEn: "Installation and maintenance of low current systems, security systems, and smart cards",
    overviewAr: "نوفر حلول متكاملة لأنظمة التيار المنخفض تشمل أنظمة التحكم بالوصول والمراقبة والإنذار والشبكات. تصاميمنا تعزز الأمان والكفاءة في المباني الحديثة.",
    overviewEn: "We provide integrated low current solutions including access control, surveillance, alarm systems, and networks. Our designs enhance safety and efficiency in modern buildings.",
    capabilitiesAr: ["أنظمة التحكم بالوصول", "كاميرات المراقبة والتسجيل", "أنظمة الإنذار الذكية", "شبكات البيانات والإنترنت", "الأقفال الذكية والبطاقات"],
    capabilitiesEn: ["Access control systems", "Surveillance and recording cameras", "Smart alarm systems", "Data and internet networks", "Smart locks and card systems"],
    safetyAr: "أنظمة الأمان متوافقة مع المعايير الدولية وتوفر حماية عالية. مراقبة مستمرة ودعم فني متاح.",
    safetyEn: "Security systems comply with international standards and provide high protection. Continuous monitoring and technical support available.",
  },
  {
    slug: "modernization-upgrade",
    icon: "refresh",
    image: "/images/products/sicor-elevator.jpg",
    titleAr: "تحديث وترقية الأنظمة",
    titleEn: "Modernization & Upgrade",
    descriptionAr: "تحديث وترقية المصاعد والسلالم القديمة لتحسين الأداء والسلامة",
    descriptionEn: "Upgrading and modernizing old elevators and escalators to improve performance and safety",
    overviewAr: "نقدم خدمات تحديث شاملة للمصاعد والسلالم المتحركة القديمة. نرقي الأنظمة الكهربائية والميكانيكية مع الحفاظ على البنية الأساسية لتقليل التكاليف.",
    overviewEn: "We provide comprehensive modernization services for old elevators and escalators. We upgrade electrical and mechanical systems while maintaining the basic structure to reduce costs.",
    capabilitiesAr: ["ترقية الأنظمة الكهربائية", "استبدال المكونات الميكانيكية", "تحسين كفاءة الطاقة", "أنظمة تحكم حديثة", "تقليل متطلبات الصيانة"],
    capabilitiesEn: ["Electrical system upgrades", "Mechanical component replacement", "Energy efficiency improvements", "Modern control systems", "Reduced maintenance requirements"],
    safetyAr: "الترقيات تحسّن معايير السلامة وتجعلها متوافقة مع المواصفات الحالية. اختبارات شاملة بعد الترقية.",
    safetyEn: "Upgrades improve safety standards and compliance with current specifications. Comprehensive testing after modernization.",
  },
  {
    slug: "inspection-certification",
    icon: "check",
    image: "/images/certificates/certificate-05.webp",
    titleAr: "الفحص والتصديق",
    titleEn: "Inspection & Certification",
    descriptionAr: "فحص شامل وتصديق دولي للمصاعد والسلالم والأنظمة الأمنية",
    descriptionEn: "Comprehensive inspection and international certification for elevators, escalators, and security systems",
    overviewAr: "نقدم خدمات فحص واعتماد متخصصة وفقاً للمعايير الدولية. فحوصاتنا الدقيقة تضمن سلامة واستقرار جميع الأنظمة وتوافقها مع اللوائح المحلية.",
    overviewEn: "We provide specialized inspection and certification services per international standards. Our thorough inspections ensure safety and compliance with local regulations.",
    capabilitiesAr: ["فحص دوري شامل", "اختبارات الحمل والأداء", "تصديق دولي معترف به", "تقارير فنية مفصلة", "استشارات الامتثال"],
    capabilitiesEn: ["Comprehensive periodic inspection", "Load and performance testing", "Recognized international certification", "Detailed technical reports", "Compliance consultation"],
    safetyAr: "جميع الفحوصات تتم بموجب المعايير الدولية الصارمة. تقارير مفصلة توضح حالة كل نظام.",
    safetyEn: "All inspections follow strict international standards. Detailed reports show the status of each system.",
  },
]

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug)
}

export function getServiceTitle(service: Service, locale: string): string {
  return locale === "ar" ? service.titleAr : service.titleEn
}

export function getServiceDescription(service: Service, locale: string): string {
  return locale === "ar" ? service.descriptionAr : service.descriptionEn
}
