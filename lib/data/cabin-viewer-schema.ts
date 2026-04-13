export interface LocalizedText {
  ar: string
  en: string
}

export interface CabinViewerModel {
  id: string
  title: LocalizedText
  description: LocalizedText
  src: string
  poster: string
  accent: string
}

export interface CabinViewerSettings {
  eyebrow: LocalizedText
  title: LocalizedText
  subtitle: LocalizedText
  splashTitle: LocalizedText
  splashSubtitle: LocalizedText
  emptyTitle: LocalizedText
  emptySubtitle: LocalizedText
  defaultModelId: string
  autoRotate: boolean
  cameraControls: boolean
  exposure: number
  shadowIntensity: number
  models: CabinViewerModel[]
}

export const defaultCabinViewerSettings: CabinViewerSettings = {
  eyebrow: {
    ar: "عرض ثلاثي الأبعاد",
    en: "Immersive Showcase",
  },
  title: {
    ar: "استكشف تصاميم الكابينة ثلاثية الأبعاد",
    en: "Explore 3D Cabin Designs",
  },
  subtitle: {
    ar: "اعرض جميع ملفات الكابينة التفاعلية في شاشة كاملة، وانتقل بين النماذج، وافتح صفحة الإدارة لإضافة أو تحديث ملفات العرض.",
    en: "View every interactive cabin file in a full-screen experience, switch between models, and manage uploads from the admin panel.",
  },
  splashTitle: {
    ar: "نجهز النماذج ثلاثية الأبعاد",
    en: "Preparing the 3D Cabin Experience",
  },
  splashSubtitle: {
    ar: "يرجى الانتظار حتى يتم تحميل جميع الملفات والعناصر البصرية قبل فتح العارض الكامل.",
    en: "Please wait while all cabin files and visual assets finish loading before the viewer opens.",
  },
  emptyTitle: {
    ar: "لا توجد ملفات كابينة بعد",
    en: "No Cabin Files Yet",
  },
  emptySubtitle: {
    ar: "أضف ملفات ‎GLB‎ أو ‎GLTF‎ من لوحة الإدارة أو ارفعها إلى التطبيق ثم اربطها هنا لتفعيل العارض.",
    en: "Add GLB or GLTF files from the admin manager or place them in the app, then map them here to activate the viewer.",
  },
  defaultModelId: "",
  autoRotate: true,
  cameraControls: true,
  exposure: 1,
  shadowIntensity: 1,
  models: [],
}
