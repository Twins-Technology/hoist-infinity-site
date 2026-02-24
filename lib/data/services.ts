export interface Service {
  slug: string
  icon: string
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
    slug: "mobile-cranes",
    icon: "crane",
    titleAr: "الرافعات المتحركة",
    titleEn: "Mobile Cranes",
    descriptionAr: "تأجير رافعات متحركة بسعات تتراوح من 25 إلى 500 طن لجميع أنواع المشاريع",
    descriptionEn: "Mobile crane rental with capacities ranging from 25 to 500 tons for all project types",
    overviewAr: "نوفر أسطولاً متنوعاً من الرافعات المتحركة الحديثة التي تناسب مختلف احتياجات المشاريع. من المشاريع السكنية الصغيرة إلى المنشآت الصناعية الكبرى، لدينا الرافعة المناسبة لمشروعك.",
    overviewEn: "We provide a diverse fleet of modern mobile cranes suitable for various project needs. From small residential projects to large industrial installations, we have the right crane for your project.",
    capabilitiesAr: ["رافعات 25-500 طن", "رافعات أرضية وعلى شاحنات", "تشغيل بفريق مدرب", "توصيل وتركيب في الموقع", "دعم فني على مدار الساعة"],
    capabilitiesEn: ["25-500 ton capacity cranes", "All-terrain and truck-mounted cranes", "Operated by trained professionals", "On-site delivery and setup", "24/7 technical support"],
    safetyAr: "جميع رافعاتنا المتحركة تخضع لفحوصات دورية وفق معايير OSHA. مشغلونا حاصلون على شهادات مهنية معتمدة دولياً.",
    safetyEn: "All our mobile cranes undergo regular inspections per OSHA standards. Our operators hold internationally recognized professional certifications.",
  },
  {
    slug: "tower-cranes",
    icon: "building",
    titleAr: "الرافعات البرجية",
    titleEn: "Tower Cranes",
    descriptionAr: "تأجير وتركيب الرافعات البرجية لمشاريع البناء الكبرى والأبراج",
    descriptionEn: "Tower crane rental and installation for major construction and high-rise projects",
    overviewAr: "نقدم حلول الرافعات البرجية المتكاملة للمشاريع الإنشائية الكبرى. يشمل ذلك التوريد والتركيب والتشغيل والصيانة الدورية طوال فترة المشروع.",
    overviewEn: "We provide comprehensive tower crane solutions for major construction projects. This includes supply, installation, operation, and regular maintenance throughout the project duration.",
    capabilitiesAr: ["رافعات برجية بارتفاعات مختلفة", "تركيب وتفكيك احترافي", "صيانة دورية خلال فترة الإيجار", "فريق تشغيل متخصص", "استشارات هندسية للاختيار الأمثل"],
    capabilitiesEn: ["Tower cranes at various heights", "Professional installation and dismantling", "Regular maintenance during rental period", "Specialized operation team", "Engineering consultation for optimal selection"],
    safetyAr: "التزام كامل بمعايير السلامة الدولية في التركيب والتشغيل. فحوصات يومية وأسبوعية وشهرية للتأكد من سلامة المعدات.",
    safetyEn: "Full compliance with international safety standards in installation and operation. Daily, weekly, and monthly inspections to ensure equipment safety.",
  },
  {
    slug: "rigging-lifting",
    icon: "anchor",
    titleAr: "التجهيز والرفع",
    titleEn: "Rigging & Lifting",
    descriptionAr: "خدمات التجهيز والرفع المتخصصة للمعدات الثقيلة والهياكل المعدنية",
    descriptionEn: "Specialized rigging and lifting services for heavy equipment and steel structures",
    overviewAr: "فريقنا المتخصص في التجهيز والرفع يتمتع بخبرة واسعة في التعامل مع الأحمال الحرجة والمعدات الحساسة. نقدم حلولاً مخصصة لكل مشروع مع التخطيط الهندسي الدقيق.",
    overviewEn: "Our specialized rigging and lifting team has extensive experience handling critical loads and sensitive equipment. We provide custom solutions for each project with precise engineering planning.",
    capabilitiesAr: ["رفع المعدات الصناعية الثقيلة", "تجهيز الهياكل المعدنية", "رفع ونقل المحولات والمولدات", "تخطيط هندسي للرفع", "حلول رفع مخصصة"],
    capabilitiesEn: ["Heavy industrial equipment lifting", "Steel structure rigging", "Transformer and generator lifting", "Engineering lift planning", "Custom lifting solutions"],
    safetyAr: "خطط رفع مفصلة لكل عملية. تقييم مخاطر شامل وإجراءات سلامة صارمة قبل وأثناء عمليات الرفع.",
    safetyEn: "Detailed lift plans for every operation. Comprehensive risk assessment and strict safety procedures before and during lifting operations.",
  },
  {
    slug: "heavy-transport",
    icon: "truck",
    titleAr: "النقل الثقيل",
    titleEn: "Heavy Transport",
    descriptionAr: "نقل المعدات الثقيلة والأحمال الكبيرة بأمان وكفاءة عبر المملكة",
    descriptionEn: "Safe and efficient heavy equipment and oversized load transport across the Kingdom",
    overviewAr: "نمتلك أسطولاً من مقطورات النقل الثقيل المجهزة لنقل المعدات الكبيرة والأحمال الاستثنائية. نتولى جميع التصاريح والتنسيقات اللازمة لضمان نقل آمن وفي الوقت المحدد.",
    overviewEn: "We own a fleet of heavy transport trailers equipped for moving large equipment and exceptional loads. We handle all necessary permits and coordination to ensure safe, on-time delivery.",
    capabilitiesAr: ["مقطورات منخفضة للمعدات الثقيلة", "نقل أحمال استثنائية", "تصاريح النقل والمرافقة", "تخطيط المسارات المثلى", "نقل بين المدن والمواقع"],
    capabilitiesEn: ["Low-bed trailers for heavy equipment", "Exceptional load transport", "Transport permits and escort", "Optimal route planning", "Inter-city and site-to-site transport"],
    safetyAr: "تأمين شامل لجميع عمليات النقل. التزام بأنظمة المرور والنقل الثقيل في المملكة.",
    safetyEn: "Comprehensive insurance for all transport operations. Compliance with Kingdom traffic and heavy transport regulations.",
  },
  {
    slug: "equipment-installation",
    icon: "settings",
    titleAr: "تركيب المعدات",
    titleEn: "Equipment Installation",
    descriptionAr: "تركيب وتثبيت المعدات الصناعية والميكانيكية في مواقع المشاريع",
    descriptionEn: "Industrial and mechanical equipment installation at project sites",
    overviewAr: "نقدم خدمات تركيب متكاملة تشمل التخطيط والتنفيذ والاختبار. فريقنا الهندسي يضمن تركيب المعدات بدقة وفق المواصفات الفنية للمصنع.",
    overviewEn: "We provide comprehensive installation services including planning, execution, and testing. Our engineering team ensures precise equipment installation per manufacturer specifications.",
    capabilitiesAr: ["تركيب المعدات الصناعية", "تثبيت الهياكل المعدنية", "تركيب أنظمة التكييف الكبيرة", "اختبار وتشغيل المعدات", "توثيق فني شامل"],
    capabilitiesEn: ["Industrial equipment installation", "Steel structure erection", "Large HVAC system installation", "Equipment testing and commissioning", "Comprehensive technical documentation"],
    safetyAr: "إجراءات سلامة صارمة في جميع مراحل التركيب. فحوصات جودة متعددة قبل التسليم النهائي.",
    safetyEn: "Strict safety procedures at all installation stages. Multiple quality inspections before final handover.",
  },
  {
    slug: "maintenance-inspection",
    icon: "wrench",
    titleAr: "الصيانة والفحص",
    titleEn: "Maintenance & Inspection",
    descriptionAr: "صيانة دورية وطارئة وفحص شامل للرافعات والمعدات الثقيلة",
    descriptionEn: "Regular and emergency maintenance with comprehensive inspection for cranes and heavy equipment",
    overviewAr: "برامج صيانة وقائية وتصحيحية شاملة لجميع أنواع الرافعات والمعدات الثقيلة. فريقنا الفني مؤهل للتعامل مع مختلف العلامات التجارية والموديلات.",
    overviewEn: "Comprehensive preventive and corrective maintenance programs for all types of cranes and heavy equipment. Our technical team is qualified to work with various brands and models.",
    capabilitiesAr: ["صيانة وقائية مجدولة", "صيانة طارئة 24/7", "فحص واعتماد المعدات", "قطع غيار أصلية", "تقارير فنية مفصلة"],
    capabilitiesEn: ["Scheduled preventive maintenance", "24/7 emergency maintenance", "Equipment inspection and certification", "Genuine spare parts", "Detailed technical reports"],
    safetyAr: "جميع أعمال الصيانة تتم وفق إرشادات المصنع ومعايير السلامة الدولية. توثيق كامل لجميع العمليات.",
    safetyEn: "All maintenance work follows manufacturer guidelines and international safety standards. Complete documentation of all operations.",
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
