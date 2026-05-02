export interface ProductSpecification {
  labelAr: string
  labelEn: string
  value: string
}

export interface Product {
  id: string
  nameAr: string
  nameEn: string
  brand: string
  origin: string
  descriptionAr: string
  descriptionEn: string
  specifications: ProductSpecification[]
  image: string
}

export interface SubCategory {
  id: string
  nameAr: string
  nameEn: string
  icon: string
  image?: string
  products: Product[]
}

export interface MainCategory {
  id: string
  nameAr: string
  nameEn: string
  descriptionAr: string
  descriptionEn: string
  color: string
  iconName: string
  image?: string
  subCategories: SubCategory[]
}

const mainCategoryImageMap: Record<string, string> = {
  elevators: "/images/categories/elevators.png",
  security: "/images/categories/security.png",
  lowcurrent: "/images/categories/lowcurrent.png",
}

const subCategoryImageMap: Record<string, string> = {
  "elevator-machines": "/images/subcategories/elevator-machines.png",
  "elevator-cabins": "/images/subcategories/elevator-cabins.png",
  "door-devices": "/images/subcategories/door-devices.png",
  "elevator-controllers": "/images/subcategories/elevator-controllers.png",
  "elevator-accessories": "/images/subcategories/elevator-controllers.png",
  cctv: "/images/subcategories/cctv.png",
  "access-control": "/images/subcategories/access-control.png",
  "security-gates": "/images/subcategories/security-gates.png",
  "alarm-systems": "/images/subcategories/alarm-systems.png",
  networking: "/images/subcategories/networking.png",
  "public-address": "/images/subcategories/public-address.png",
  bms: "/images/subcategories/bms.png",
  intercom: "/images/subcategories/intercom.png",
}

export function withCategoryMedia(categories: MainCategory[]): MainCategory[] {
  return categories.map((category) => ({
    ...category,
    image: category.image ?? mainCategoryImageMap[category.id],
    subCategories: category.subCategories.map((subCategory) => ({
      ...subCategory,
      image: subCategory.image ?? subCategoryImageMap[subCategory.id] ?? subCategory.products[0]?.image,
    })),
  }))
}

export const mainCategories: MainCategory[] = withCategoryMedia([
  // ─────────────────────────────────────────────
  // 1. ELEVATORS
  // ─────────────────────────────────────────────
  {
    id: "elevators",
    nameAr: "المصاعد",
    nameEn: "Elevators",
    descriptionAr: "ماكينات وأبواب وإكسسوارات مصاعد من علامات متخصصة مثل Montanari وSICOR وSelcom وHedra Plus",
    descriptionEn: "Elevator machines, doors, controls, and accessories from specialized brands including Montanari, SICOR, Selcom, and Hedra Plus",
    color: "from-blue-500 to-blue-700",
    iconName: "building2",
    subCategories: [
      // ── Elevator Machines ──
      {
        id: "elevator-machines",
        nameAr: "ماكينات المصاعد",
        nameEn: "Elevator Machines",
        icon: "cog",
        products: [
          {
            id: "montanari-gearless",
            nameAr: "ماكينة مونتاناري بدون تروس MGV",
            nameEn: "Montanari MGV Gearless Machine",
            brand: "Montanari",
            origin: "Italy",
            descriptionAr: "ماكينة جر بدون تروس من مونتاناري للمشاريع السكنية والتجارية مع كفاءة عالية وتشغيل هادئ",
            descriptionEn: "Montanari gearless traction machine for residential and commercial elevators with efficient, low-noise operation",
            specifications: [
              { labelAr: "النوع", labelEn: "Type", value: "Gearless PMSM" },
              { labelAr: "السرعة", labelEn: "Speed", value: "0.5 - 2.5 m/s" },
              { labelAr: "الحمولة", labelEn: "Load", value: "320 - 2000 kg" },
              { labelAr: "الجهد", labelEn: "Voltage", value: "380V / 3-phase" },
              { labelAr: "التطبيق", labelEn: "Application", value: "MRL / Machine Room" },
              { labelAr: "الفرامل", labelEn: "Brake", value: "Dual brake option" },
              { labelAr: "الضمان", labelEn: "Warranty", value: "2 years" },
            ],
            image: "/images/products/montanari-gearless-machine.jpg",
          },
          {
            id: "sicor-geared",
            nameAr: "ماكينة سيكور بتروس MR",
            nameEn: "SICOR MR Geared Machine",
            brand: "SICOR",
            origin: "Italy",
            descriptionAr: "ماكينة سيكور بتروس للمصاعد التقليدية في المباني السكنية والمتوسطة الارتفاع مع اعتمادية عالية",
            descriptionEn: "SICOR geared machine for conventional residential and mid-rise elevator applications",
            specifications: [
              { labelAr: "النوع", labelEn: "Type", value: "Geared Worm Drive" },
              { labelAr: "السرعة", labelEn: "Speed", value: "0.63 - 1.6 m/s" },
              { labelAr: "الحمولة", labelEn: "Load", value: "320 - 1600 kg" },
              { labelAr: "الجهد", labelEn: "Voltage", value: "380V / 3-phase" },
              { labelAr: "نسبة التخفيض", labelEn: "Reduction Ratio", value: "Worm gear reduction" },
              { labelAr: "التطبيق", labelEn: "Application", value: "Machine Room" },
              { labelAr: "الضمان", labelEn: "Warranty", value: "2 years" },
            ],
            image: "/images/products/sicor-geared-machine.jpg",
          },
          {
            id: "sicor-gearless",
            nameAr: "ماكينة سيكور بدون تروس",
            nameEn: "SICOR Gearless Machine",
            brand: "SICOR",
            origin: "Italy",
            descriptionAr: "ماكينة سيكور بدون تروس للمصاعد الحديثة التي تتطلب توفير طاقة ومستوى اهتزاز منخفض",
            descriptionEn: "SICOR gearless machine for modern elevator systems requiring low vibration and energy efficiency",
            specifications: [
              { labelAr: "النوع", labelEn: "Type", value: "Gearless PMSM" },
              { labelAr: "السرعة", labelEn: "Speed", value: "1.0 - 2.5 m/s" },
              { labelAr: "الحمولة", labelEn: "Load", value: "450 - 2000 kg" },
              { labelAr: "الجهد", labelEn: "Voltage", value: "380V / 3-phase" },
              { labelAr: "التطبيق", labelEn: "Application", value: "MRL / Passenger Elevators" },
              { labelAr: "التشفير", labelEn: "Encoder", value: "Incremental encoder" },
              { labelAr: "الضمان", labelEn: "Warranty", value: "2 years" },
            ],
            image: "/images/products/sicor-geared-machine.jpg",
          },
        ],
      },
      // ── Elevator Cabins ──
      {
        id: "elevator-cabins",
        nameAr: "كبائن المصاعد",
        nameEn: "Elevator Cabins",
        icon: "layers",
        products: [
          {
            id: "montanari-cabin-luxury",
            nameAr: "كبينة مونتاناري فاخرة",
            nameEn: "Montanari Luxury Cabin",
            brand: "Montanari",
            origin: "Italy",
            descriptionAr: "كبينة إيطالية فاخرة بتشطيبات مخصصة من الفولاذ والزجاج",
            descriptionEn: "Italian luxury cabin with custom stainless-steel and glass finishes",
            specifications: [
              { labelAr: "المادة", labelEn: "Material", value: "Stainless Steel / Glass" },
              { labelAr: "الإضاءة", labelEn: "Lighting", value: "LED Recessed" },
              { labelAr: "الأرضية", labelEn: "Floor", value: "Marble / Ceramic" },
              { labelAr: "التشطيب", labelEn: "Finish", value: "Brushed / Mirror" },
              { labelAr: "أبعاد قياسية", labelEn: "Standard Size", value: "1100×1400 mm" },
              { labelAr: "الضمان", labelEn: "Warranty", value: "5 years" },
            ],
            image: "/images/products/montanari-cabin.jpg",
          },
          {
            id: "lop-cabin-standard",
            nameAr: "كبينة لوب ستاندرد",
            nameEn: "LOP Standard Cabin",
            brand: "LOP",
            origin: "China",
            descriptionAr: "كبينة صينية عملية باحترافية عالية وتشطيبات متعددة بأسعار تنافسية",
            descriptionEn: "Practical Chinese cabin with multiple finish options at competitive prices",
            specifications: [
              { labelAr: "المادة", labelEn: "Material", value: "Painted Steel / SS" },
              { labelAr: "الإضاءة", labelEn: "Lighting", value: "LED Panel" },
              { labelAr: "الأرضية", labelEn: "Floor", value: "PVC / Steel" },
              { labelAr: "التشطيب", labelEn: "Finish", value: "Powder Coat" },
              { labelAr: "أبعاد قياسية", labelEn: "Standard Size", value: "1000×1350 mm" },
              { labelAr: "الضمان", labelEn: "Warranty", value: "3 years" },
            ],
            image: "/images/products/lop-cabin.jpg",
          },
        ],
      },
      // ── Door Devices ──
      {
        id: "door-devices",
        nameAr: "أبواب وأنظمة الأبواب",
        nameEn: "Doors & Door Systems",
        icon: "door-open",
        products: [
          {
            id: "selcom-door-operator",
            nameAr: "مشغل باب سيلكوم أوتوماتيكي",
            nameEn: "Selcom Automatic Door Operator",
            brand: "Selcom",
            origin: "Italy",
            descriptionAr: "مشغل أبواب سيلكوم للمصاعد مع أداء ثابت وفتح وإغلاق سلس للمشاريع السكنية والتجارية",
            descriptionEn: "Selcom automatic door operator with smooth opening and closing performance for residential and commercial elevators",
            specifications: [
              { labelAr: "نوع الباب", labelEn: "Door Type", value: "Center / Side Opening" },
              { labelAr: "عرض الباب", labelEn: "Door Width", value: "700 - 1300 mm" },
              { labelAr: "الارتفاع", labelEn: "Door Height", value: "2000 - 2300 mm" },
              { labelAr: "الجهد", labelEn: "Voltage", value: "220V AC" },
              { labelAr: "التطبيق", labelEn: "Application", value: "Passenger Elevators" },
              { labelAr: "الضمان", labelEn: "Warranty", value: "2 years" },
            ],
            image: "/images/products/cop-door-operator.jpg",
          },
          {
            id: "selcom-landing-door",
            nameAr: "باب طابق سيلكوم",
            nameEn: "Selcom Landing Door",
            brand: "Selcom",
            origin: "Italy",
            descriptionAr: "باب طابق سيلكوم بتشطيب ستانلس ستيل وخيارات فتحة متعددة لمشاريع المصاعد المختلفة",
            descriptionEn: "Selcom landing door with stainless steel finish and multiple opening configurations for elevator projects",
            specifications: [
              { labelAr: "نوع الباب", labelEn: "Door Type", value: "2-panel center / side opening" },
              { labelAr: "مقاومة الحريق", labelEn: "Fire Rating", value: "EN 81 / E120 options" },
              { labelAr: "التشطيب", labelEn: "Finish", value: "Painted / Stainless Steel" },
              { labelAr: "عرض الفتحة", labelEn: "Clear Opening", value: "700 - 1200 mm" },
              { labelAr: "الضمان", labelEn: "Warranty", value: "2 years" },
            ],
            image: "/images/products/lop-door-panel.jpg",
          },
          {
            id: "hedra-landing-set",
            nameAr: "طقم واجهات وأزرار هيدرا بلس",
            nameEn: "Hedra Plus Landing Fixture Set",
            brand: "Hedra Plus",
            origin: "China",
            descriptionAr: "طقم واجهات طوابق من هيدرا بلس يشمل أزرار الاستدعاء وشاشة الاتجاه والتصميمات الديكورية",
            descriptionEn: "Hedra Plus landing fixture set including hall call buttons, position display, and decorative faceplates",
            specifications: [
              { labelAr: "الشاشة", labelEn: "Display", value: "Dot matrix / TFT options" },
              { labelAr: "الأزرار", labelEn: "Buttons", value: "Backlit stainless buttons" },
              { labelAr: "التشطيب", labelEn: "Finish", value: "Hairline / Mirror stainless steel" },
              { labelAr: "التوصيل", labelEn: "Protocol", value: "RS485 / CAN" },
              { labelAr: "التطبيق", labelEn: "Application", value: "Hall fixtures and door jamb panels" },
              { labelAr: "الضمان", labelEn: "Warranty", value: "2 years" },
            ],
            image: "/images/products/hedra-cop-panel.jpg",
          },
        ],
      },
      // ── Elevator Controllers ──
      {
        id: "elevator-controllers",
        nameAr: "وحدات التحكم ولوحات التشغيل",
        nameEn: "Controllers & Operating Panels",
        icon: "cpu",
        products: [
          {
            id: "mona-controller",
            nameAr: "وحدة تحكم موناترول",
            nameEn: "Monatrrol Controller",
            brand: "Mona",
            origin: "Italy",
            descriptionAr: "وحدة تحكم إيطالية متكاملة بتقنية IoT وبرمجة ذكية للمصاعد",
            descriptionEn: "Italian IoT-enabled smart elevator controller with full diagnostics",
            specifications: [
              { labelAr: "عدد الطوابق", labelEn: "Max Floors", value: "Up to 64" },
              { labelAr: "الاتصال", labelEn: "Connectivity", value: "Ethernet / WiFi" },
              { labelAr: "التشخيص", labelEn: "Diagnostics", value: "Remote Real-time" },
              { labelAr: "الجهد", labelEn: "Voltage", value: "380V / 3-phase" },
              { labelAr: "الضمان", labelEn: "Warranty", value: "5 years" },
            ],
            image: "/images/products/mona-controller.jpg",
          },
          {
            id: "hedra-cop-panel",
            nameAr: "لوحة تشغيل داخلية هيدرا بلس COP",
            nameEn: "Hedra Plus COP Cabin Panel",
            brand: "Hedra Plus",
            origin: "China",
            descriptionAr: "لوحة تشغيل داخل الكابينة من هيدرا بلس مع أزرار مضيئة وخيارات شاشة رقمية أو TFT",
            descriptionEn: "Hedra Plus in-car operating panel with illuminated buttons and digital or TFT display options",
            specifications: [
              { labelAr: "الواجهة", labelEn: "Interface", value: "Mechanical / Touch options" },
              { labelAr: "الشاشة", labelEn: "Display", value: "Segment / TFT" },
              { labelAr: "البروتوكول", labelEn: "Protocol", value: "CAN / RS485" },
              { labelAr: "التشطيب", labelEn: "Finish", value: "Stainless steel / Glass" },
              { labelAr: "الضمان", labelEn: "Warranty", value: "2 years" },
            ],
            image: "/images/products/hedra-cop-panel.jpg",
          },
        ],
      },
      // ── Elevator Accessories ──
      {
        id: "elevator-accessories",
        nameAr: "إكسسوارات المصاعد",
        nameEn: "Elevator Accessories",
        icon: "cog",
        products: [
          {
            id: "montanari-encoder-kit",
            nameAr: "طقم إنكودر مونتاناري",
            nameEn: "Montanari Encoder Kit",
            brand: "Montanari",
            origin: "Italy",
            descriptionAr: "إنكودر ومجموعة ملحقات تغذية راجعة لماكينات مونتاناري لضبط السرعة والدقة",
            descriptionEn: "Encoder feedback kit for Montanari machines to support speed control and positioning accuracy",
            specifications: [
              { labelAr: "التوافق", labelEn: "Compatibility", value: "Montanari gearless machines" },
              { labelAr: "الإشارة", labelEn: "Signal", value: "Incremental encoder" },
              { labelAr: "الحماية", labelEn: "Protection", value: "Industrial sealed housing" },
              { labelAr: "التركيب", labelEn: "Mounting", value: "Factory-fit / retrofit" },
              { labelAr: "الضمان", labelEn: "Warranty", value: "1 year" },
            ],
            image: "/images/products/montanari-gearless-machine.jpg",
          },
          {
            id: "selcom-light-curtain",
            nameAr: "ستارة ضوئية سيلكوم",
            nameEn: "Selcom Door Light Curtain",
            brand: "Selcom",
            origin: "Italy",
            descriptionAr: "ستارة ضوئية لحماية ركاب المصعد عند منطقة الباب مع استجابة سريعة",
            descriptionEn: "Selcom door light curtain for passenger protection across the elevator entrance area",
            specifications: [
              { labelAr: "عدد الأشعة", labelEn: "Beams", value: "32 - 194 beams" },
              { labelAr: "الارتفاع", labelEn: "Coverage Height", value: "Up to 1800 mm" },
              { labelAr: "الجهد", labelEn: "Voltage", value: "12 - 24V DC" },
              { labelAr: "الاستجابة", labelEn: "Response", value: "Fast obstruction detection" },
              { labelAr: "الضمان", labelEn: "Warranty", value: "1 year" },
            ],
            image: "/images/products/cop-door-operator.jpg",
          },
          {
            id: "hedra-lop-panel",
            nameAr: "لوحة طابق خارجية هيدرا بلس LOP",
            nameEn: "Hedra Plus LOP Panel",
            brand: "Hedra Plus",
            origin: "China",
            descriptionAr: "لوحة طابق خارجية من هيدرا بلس مع مؤشرات اتجاه وأزرار ستانلس ستيل مضاءة",
            descriptionEn: "Hedra Plus landing operating panel with directional indicators and illuminated stainless buttons",
            specifications: [
              { labelAr: "الشاشة", labelEn: "Display", value: "Arrow / position indicator" },
              { labelAr: "الأزرار", labelEn: "Buttons", value: "Braille and backlit options" },
              { labelAr: "التشطيب", labelEn: "Finish", value: "Hairline stainless steel" },
              { labelAr: "البروتوكول", labelEn: "Protocol", value: "CAN / RS485" },
              { labelAr: "الضمان", labelEn: "Warranty", value: "2 years" },
            ],
            image: "/images/products/lop-door-panel.jpg",
          },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────
  // 2. SECURITY SYSTEMS
  // ─────────────────────────────────────────────
  {
    id: "security",
    nameAr: "الأنظمة الأمنية",
    nameEn: "Security Systems",
    descriptionAr: "أنظمة مراقبة وتحكم بالوصول وبوابات أمنية احترافية",
    descriptionEn: "Professional CCTV, access control, and security gate solutions",
    color: "from-slate-600 to-slate-800",
    iconName: "shield",
    subCategories: [
      // ── CCTV ──
      {
        id: "cctv",
        nameAr: "كاميرات المراقبة CCTV",
        nameEn: "CCTV Cameras",
        icon: "camera",
        products: [
          {
            id: "hikvision-dome",
            nameAr: "كاميرا داخلية دوم هيكفيجن",
            nameEn: "Hikvision Indoor Dome Camera",
            brand: "Hikvision",
            origin: "China",
            descriptionAr: "كاميرا دوم داخلية بدقة 4K مع تقنية رؤية ليلية ذكية",
            descriptionEn: "4K indoor dome camera with smart night vision and motion detection",
            specifications: [
              { labelAr: "الدقة", labelEn: "Resolution", value: "4K (8MP)" },
              { labelAr: "العدسة", labelEn: "Lens", value: "2.8 mm Fixed" },
              { labelAr: "الرؤية الليلية", labelEn: "Night Vision", value: "IR up to 30m" },
              { labelAr: "البروتوكول", labelEn: "Protocol", value: "IP / ONVIF" },
              { labelAr: "الضغط", labelEn: "Compression", value: "H.265+" },
              { labelAr: "الضمان", labelEn: "Warranty", value: "3 years" },
            ],
            image: "/images/products/hikvision-dome.jpg",
          },
          {
            id: "dahua-ptz",
            nameAr: "كاميرا PTZ داهوا خارجية",
            nameEn: "Dahua PTZ Outdoor Camera",
            brand: "Dahua",
            origin: "China",
            descriptionAr: "كاميرا PTZ خارجية بتقنية تتبع ذكي وتكبير بصري 30x",
            descriptionEn: "Outdoor PTZ camera with 30x optical zoom and smart tracking",
            specifications: [
              { labelAr: "الدقة", labelEn: "Resolution", value: "2MP Full HD" },
              { labelAr: "التكبير البصري", labelEn: "Optical Zoom", value: "30x" },
              { labelAr: "الرؤية الليلية", labelEn: "Night Vision", value: "IR up to 100m" },
              { labelAr: "تحمل الطقس", labelEn: "Weatherproof", value: "IP66" },
              { labelAr: "الحركة", labelEn: "Pan/Tilt", value: "360° / 90°" },
              { labelAr: "الضمان", labelEn: "Warranty", value: "3 years" },
            ],
            image: "/images/products/dahua-ptz.jpg",
          },
        ],
      },
      // ── Access Control ──
      {
        id: "access-control",
        nameAr: "أنظمة التحكم بالوصول",
        nameEn: "Access Control",
        icon: "key-round",
        products: [
          {
            id: "zkteco-fingerprint",
            nameAr: "جهاز بصمة ZKTeco",
            nameEn: "ZKTeco Fingerprint Terminal",
            brand: "ZKTeco",
            origin: "China",
            descriptionAr: "جهاز حضور وانصراف وتحكم بالوصول ببصمة الإصبع والبطاقة الذكية",
            descriptionEn: "Fingerprint and smart card access control and attendance terminal",
            specifications: [
              { labelAr: "الاستيعاب", labelEn: "Capacity", value: "3000 Fingerprints" },
              { labelAr: "البطاقات", labelEn: "Card Type", value: "Mifare / EM" },
              { labelAr: "الشاشة", labelEn: "Display", value: "2.8\" Color TFT" },
              { labelAr: "الاتصال", labelEn: "Connectivity", value: "TCP/IP + RS485" },
              { labelAr: "المخرجات", labelEn: "Relay Output", value: "2 Relays" },
              { labelAr: "الضمان", labelEn: "Warranty", value: "2 years" },
            ],
            image: "/images/products/zkteco-fingerprint.jpg",
          },
          {
            id: "hid-card-reader",
            nameAr: "قارئ بطاقة HID احترافي",
            nameEn: "HID Professional Card Reader",
            brand: "HID",
            origin: "China",
            descriptionAr: "قارئ بطاقات RFID احترافي للأبواب الأمنية والمداخل المهمة",
            descriptionEn: "Professional RFID card reader for security doors and critical entrances",
            specifications: [
              { labelAr: "التقنية", labelEn: "Technology", value: "125kHz / 13.56MHz" },
              { labelAr: "نطاق القراءة", labelEn: "Read Range", value: "Up to 15 cm" },
              { labelAr: "البروتوكول", labelEn: "Interface", value: "Wiegand 26/34" },
              { labelAr: "درجة الحماية", labelEn: "Protection", value: "IP65" },
              { labelAr: "الجهد", labelEn: "Voltage", value: "12V DC" },
              { labelAr: "الضمان", labelEn: "Warranty", value: "2 years" },
            ],
            image: "/images/products/hid-card-reader.jpg",
          },
        ],
      },
      // ── Security Gates ──
      {
        id: "security-gates",
        nameAr: "البوابات الأمنية",
        nameEn: "Security Gates",
        icon: "scan-line",
        products: [
          {
            id: "flap-barrier",
            nameAr: "بوابة ذراع دوارة (Flap Barrier)",
            nameEn: "Flap Barrier Gate",
            brand: "ZKTeco",
            origin: "China",
            descriptionAr: "بوابة أمنية بأذرع متأرجحة سريعة الاستجابة للمداخل الحيوية",
            descriptionEn: "Fast-response flap barrier for office lobbies and transit entrances",
            specifications: [
              { labelAr: "سرعة الفتح", labelEn: "Opening Speed", value: "< 0.5 sec" },
              { labelAr: "العرض", labelEn: "Lane Width", value: "600 mm" },
              { labelAr: "التحكم", labelEn: "Control", value: "Card / QR / Face" },
              { labelAr: "الجهد", labelEn: "Voltage", value: "220V AC" },
              { labelAr: "المادة", labelEn: "Material", value: "SUS304 Steel" },
              { labelAr: "الضمان", labelEn: "Warranty", value: "2 years" },
            ],
            image: "/images/products/flap-barrier.jpg",
          },
          {
            id: "tripod-turnstile",
            nameAr: "بوابة مثلث دوارة (Tripod Turnstile)",
            nameEn: "Tripod Turnstile Gate",
            brand: "Dahua",
            origin: "China",
            descriptionAr: "بوابة مثلث دوارة مثالية للمواقع الصناعية والأماكن ذات الإقبال المتوسط",
            descriptionEn: "Tripod turnstile ideal for industrial sites and medium-traffic areas",
            specifications: [
              { labelAr: "عدد الأذرع", labelEn: "Arms", value: "3" },
              { labelAr: "الحركة", labelEn: "Rotation", value: "120° per pass" },
              { labelAr: "التحكم", labelEn: "Control", value: "Card / Push Button" },
              { labelAr: "المادة", labelEn: "Material", value: "Stainless Steel" },
              { labelAr: "درجة الحماية", labelEn: "Protection", value: "IP44" },
              { labelAr: "الضمان", labelEn: "Warranty", value: "2 years" },
            ],
            image: "/images/products/tripod-turnstile.jpg",
          },
        ],
      },
      // ── Alarm Systems ──
      {
        id: "alarm-systems",
        nameAr: "أنظمة الإنذار",
        nameEn: "Alarm Systems",
        icon: "bell-ring",
        products: [
          {
            id: "fire-alarm-panel",
            nameAr: "لوحة إنذار حريق",
            nameEn: "Fire Alarm Control Panel",
            brand: "Hochiki",
            origin: "China",
            descriptionAr: "لوحة تحكم إنذار حريق قابلة للتوجيه تدعم 250 نقطة",
            descriptionEn: "Addressable fire alarm control panel supporting up to 250 points",
            specifications: [
              { labelAr: "النقاط", labelEn: "Points", value: "Up to 250" },
              { labelAr: "الحلقات", labelEn: "Loops", value: "2 Addressable" },
              { labelAr: "الشاشة", labelEn: "Display", value: "LCD Backlit" },
              { labelAr: "الجهد", labelEn: "Voltage", value: "220V AC / 24V DC" },
              { labelAr: "الاتصال", labelEn: "Connectivity", value: "RS232 / TCP-IP" },
              { labelAr: "الضمان", labelEn: "Warranty", value: "3 years" },
            ],
            image: "/images/products/fire-alarm-panel.jpg",
          },
          {
            id: "motion-sensor",
            nameAr: "حساس حركة PIR",
            nameEn: "PIR Motion Sensor",
            brand: "Paradox",
            origin: "China",
            descriptionAr: "حساس حركة عالي الحساسية مع تقنية تجاهل الحيوانات الأليفة",
            descriptionEn: "High-sensitivity PIR sensor with pet immunity technology",
            specifications: [
              { labelAr: "زاوية الاستشعار", labelEn: "Coverage", value: "90° / 12m" },
              { labelAr: "تجاهل الحيوانات", labelEn: "Pet Immunity", value: "Up to 25 kg" },
              { labelAr: "الجهد", labelEn: "Voltage", value: "9-16V DC" },
              { labelAr: "التوصيل", labelEn: "Interface", value: "NC / NO Relay" },
              { labelAr: "درجة الحماية", labelEn: "Tamper", value: "Front & Back" },
              { labelAr: "الضمان", labelEn: "Warranty", value: "2 years" },
            ],
            image: "/images/products/motion-sensor.jpg",
          },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────
  // 3. LOW CURRENT SYSTEMS
  // ─────────────────────────────────────────────
  {
    id: "lowcurrent",
    nameAr: "أنظمة التيار الخفيف",
    nameEn: "Low Current Systems",
    descriptionAr: "حلول شاملة للشبكات والصوت والصورة وأنظمة التحكم الذكي للمباني",
    descriptionEn: "Comprehensive networking, audio-visual, and smart building control solutions",
    color: "from-amber-500 to-yellow-500",
    iconName: "zap",
    subCategories: [
      // ── Networking ──
      {
        id: "networking",
        nameAr: "الشبكات وتوزيع البيانات",
        nameEn: "Networking & Data",
        icon: "network",
        products: [
          {
            id: "cisco-switch",
            nameAr: "سويتش سيسكو مُدار",
            nameEn: "Cisco Managed Switch",
            brand: "Cisco",
            origin: "China",
            descriptionAr: "سويتش شبكة مُدار احترافي بسعة 24 منفذ Gigabit للمنشآت التجارية",
            descriptionEn: "Professional 24-port Gigabit managed switch for commercial facilities",
            specifications: [
              { labelAr: "المنافذ", labelEn: "Ports", value: "24x Gigabit + 4x SFP" },
              { labelAr: "السرعة", labelEn: "Switching", value: "56 Gbps" },
              { labelAr: "الـ VLAN", labelEn: "VLAN", value: "4096 VLANs" },
              { labelAr: "الإدارة", labelEn: "Management", value: "Web / CLI / SNMP" },
              { labelAr: "PoE", labelEn: "PoE", value: "370W Total Budget" },
              { labelAr: "الضمان", labelEn: "Warranty", value: "5 years" },
            ],
            image: "/images/products/cisco-switch.jpg",
          },
          {
            id: "structured-cabling",
            nameAr: "نظام كبلات منظم Cat6A",
            nameEn: "Cat6A Structured Cabling",
            brand: "Panduit",
            origin: "China",
            descriptionAr: "نظام كبلات منظمة Cat6A للمباني الذكية بأداء عالٍ يصل إلى 10G",
            descriptionEn: "Cat6A structured cabling system for smart buildings with 10G support",
            specifications: [
              { labelAr: "الفئة", labelEn: "Category", value: "Cat6A UTP/STP" },
              { labelAr: "السرعة", labelEn: "Bandwidth", value: "10 Gbps / 500MHz" },
              { labelAr: "الطول", labelEn: "Max Segment", value: "100m" },
              { labelAr: "المقاومة", labelEn: "Fire Rating", value: "LSZH" },
              { labelAr: "الالتزام", labelEn: "Standard", value: "ISO/IEC 11801" },
              { labelAr: "الضمان", labelEn: "Warranty", value: "25 years system" },
            ],
            image: "/images/products/cat6a-cabling.jpg",
          },
        ],
      },
      // ── Public Address (PA) ──
      {
        id: "public-address",
        nameAr: "نظام الإذاعة العامة (PA)",
        nameEn: "Public Address (PA) System",
        icon: "volume-2",
        products: [
          {
            id: "bosch-pa-amplifier",
            nameAr: "مضخم صوت بوش PA",
            nameEn: "Bosch PA Amplifier",
            brand: "Bosch",
            origin: "China",
            descriptionAr: "مضخم صوت مدمج للإذاعة العامة مع إدارة مناطق صوتية متعددة",
            descriptionEn: "Integrated PA amplifier with multi-zone audio management",
            specifications: [
              { labelAr: "الطاقة", labelEn: "Power", value: "120W / 240W" },
              { labelAr: "المناطق", labelEn: "Zones", value: "Up to 6" },
              { labelAr: "الإدخال", labelEn: "Inputs", value: "4x Mic + 2x Line" },
              { labelAr: "الاستجابة", labelEn: "Frequency", value: "50Hz – 20kHz" },
              { labelAr: "الاتصال", labelEn: "Connectivity", value: "IP / TCP" },
              { labelAr: "الضمان", labelEn: "Warranty", value: "3 years" },
            ],
            image: "/images/products/bosch-pa-amplifier.jpg",
          },
          {
            id: "ceiling-speaker",
            nameAr: "سماعة سقف PA",
            nameEn: "PA Ceiling Speaker",
            brand: "TOA",
            origin: "China",
            descriptionAr: "سماعة سقفية عالية الجودة لأنظمة الإذاعة العامة في المباني",
            descriptionEn: "High-quality ceiling speaker for building PA and background music systems",
            specifications: [
              { labelAr: "الطاقة", labelEn: "Power", value: "6W / 3W / 1.5W" },
              { labelAr: "المعاوقة", labelEn: "Impedance", value: "100V Line" },
              { labelAr: "الاستجابة", labelEn: "Frequency", value: "100Hz – 15kHz" },
              { labelAr: "القطر", labelEn: "Diameter", value: "170 mm" },
              { labelAr: "مقاومة الحريق", labelEn: "Fire Rated", value: "EI 30 / 60" },
              { labelAr: "الضمان", labelEn: "Warranty", value: "2 years" },
            ],
            image: "/images/products/ceiling-speaker.jpg",
          },
        ],
      },
      // ── Building Management (BMS) ──
      {
        id: "bms",
        nameAr: "أنظمة إدارة المباني (BMS)",
        nameEn: "Building Management (BMS)",
        icon: "monitor-cog",
        products: [
          {
            id: "honeywell-bms",
            nameAr: "نظام إدارة مباني هانيويل",
            nameEn: "Honeywell BMS Controller",
            brand: "Honeywell",
            origin: "China",
            descriptionAr: "نظام تحكم مركزي لإدارة التكييف والإضاءة والطاقة في المباني الذكية",
            descriptionEn: "Centralized BMS controller for HVAC, lighting, and energy management",
            specifications: [
              { labelAr: "البروتوكولات", labelEn: "Protocols", value: "BACnet / Modbus / KNX" },
              { labelAr: "نقاط الإدخال", labelEn: "I/O Points", value: "Up to 1000" },
              { labelAr: "الاتصال", labelEn: "Connectivity", value: "Ethernet / WiFi" },
              { labelAr: "الشاشة", labelEn: "HMI", value: "Web Dashboard" },
              { labelAr: "التكامل", labelEn: "Integration", value: "SCADA / Cloud" },
              { labelAr: "الضمان", labelEn: "Warranty", value: "3 years" },
            ],
            image: "/images/products/honeywell-bms.jpg",
          },
          {
            id: "smart-lighting",
            nameAr: "نظام إضاءة ذكي KNX",
            nameEn: "KNX Smart Lighting System",
            brand: "ABB",
            origin: "China",
            descriptionAr: "نظام تحكم ذكي بالإضاءة بتقنية KNX لخفض استهلاك الطاقة وزيادة الراحة",
            descriptionEn: "KNX smart lighting control system for energy saving and occupant comfort",
            specifications: [
              { labelAr: "البروتوكول", labelEn: "Protocol", value: "KNX / EIB" },
              { labelAr: "التحكم", labelEn: "Control", value: "Dimming / Switching" },
              { labelAr: "الاستشعار", labelEn: "Sensors", value: "Motion + Lux" },
              { labelAr: "التوفير", labelEn: "Energy Saving", value: "Up to 40%" },
              { labelAr: "التطبيق", labelEn: "App Control", value: "iOS / Android" },
              { labelAr: "الضمان", labelEn: "Warranty", value: "3 years" },
            ],
            image: "/images/products/knx-smart-lighting.jpg",
          },
        ],
      },
      // ── Intercom & Video Door ──
      {
        id: "intercom",
        nameAr: "نظام الاتصال الداخلي",
        nameEn: "Intercom & Video Door",
        icon: "phone-call",
        products: [
          {
            id: "comelit-video-door",
            nameAr: "جرس فيديو كوميليت",
            nameEn: "Comelit Video Door Phone",
            brand: "Comelit",
            origin: "China",
            descriptionAr: "نظام جرس فيديو HD مع شاشة داخلية 7 بوصة وتطبيق هاتف ذكي",
            descriptionEn: "HD video door phone with 7\" indoor monitor and smartphone app",
            specifications: [
              { labelAr: "الشاشة", labelEn: "Monitor", value: "7\" Color TFT" },
              { labelAr: "الكاميرا", labelEn: "Camera", value: "2MP Wide Angle" },
              { labelAr: "الاتصال", labelEn: "Protocol", value: "IP / SIP" },
              { labelAr: "الاندماج", labelEn: "App", value: "iOS & Android" },
              { labelAr: "المداخل", labelEn: "Entrances", value: "Up to 4" },
              { labelAr: "الضمان", labelEn: "Warranty", value: "2 years" },
            ],
            image: "/images/products/comelit-video-door.jpg",
          },
        ],
      },
    ],
  },
])
