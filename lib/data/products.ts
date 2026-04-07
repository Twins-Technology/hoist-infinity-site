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
    descriptionAr: "مصاعد وماكينات ومكونات من أفضل الماركات الإيطالية والصينية",
    descriptionEn: "Elevators, machines and components from leading Italian and Chinese brands",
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
            nameAr: "ماكينة مونتاناري بدون تروس",
            nameEn: "Montanari Gearless Machine",
            brand: "Montanari",
            origin: "Italy",
            descriptionAr: "ماكينة بدون تروس إيطالية عالية الكفاءة وهادئة التشغيل للأبراج الشاهقة",
            descriptionEn: "Italian gearless machine — ultra-quiet, high-efficiency, ideal for high-rise towers",
            specifications: [
              { labelAr: "النوع", labelEn: "Type", value: "Gearless PMSM" },
              { labelAr: "السرعة", labelEn: "Speed", value: "Up to 4.0 m/s" },
              { labelAr: "الحمولة", labelEn: "Load", value: "320 – 2500 kg" },
              { labelAr: "الجهد", labelEn: "Voltage", value: "380V / 3-phase" },
              { labelAr: "كفاءة الطاقة", labelEn: "Energy Class", value: "IE4" },
              { labelAr: "الضمان", labelEn: "Warranty", value: "10 years" },
            ],
            image: "/images/products/montanari-gearless-machine.jpg",
          },
          {
            id: "sicor-geared",
            nameAr: "ماكينة سيكور بتروس",
            nameEn: "SICOR Geared Machine",
            brand: "SICOR",
            origin: "Italy",
            descriptionAr: "ماكينة إيطالية بتروس لمصاعد المباني المتوسطة والسكنية",
            descriptionEn: "Italian geared machine for mid-rise and residential buildings",
            specifications: [
              { labelAr: "النوع", labelEn: "Type", value: "Geared Worm Drive" },
              { labelAr: "السرعة", labelEn: "Speed", value: "0.63 – 1.6 m/s" },
              { labelAr: "الحمولة", labelEn: "Load", value: "200 – 1600 kg" },
              { labelAr: "الجهد", labelEn: "Voltage", value: "380V / 3-phase" },
              { labelAr: "مستوى الضوضاء", labelEn: "Noise Level", value: "< 55 dB" },
              { labelAr: "الضمان", labelEn: "Warranty", value: "8 years" },
            ],
            image: "/images/products/sicor-geared-machine.jpg",
          },
          {
            id: "cop-pm-machine",
            nameAr: "ماكينة كوب PM صينية",
            nameEn: "COP PM Traction Machine",
            brand: "COP",
            origin: "China",
            descriptionAr: "ماكينة سحب PM صينية اقتصادية مناسبة للمباني السكنية والتجارية",
            descriptionEn: "Chinese PM traction machine — cost-effective for residential and commercial use",
            specifications: [
              { labelAr: "النوع", labelEn: "Type", value: "PM Traction" },
              { labelAr: "السرعة", labelEn: "Speed", value: "1.0 – 2.0 m/s" },
              { labelAr: "الحمولة", labelEn: "Load", value: "400 – 2000 kg" },
              { labelAr: "الجهد", labelEn: "Voltage", value: "380V / 3-phase" },
              { labelAr: "تصنيف الحماية", labelEn: "Protection", value: "IP54" },
              { labelAr: "الضمان", labelEn: "Warranty", value: "5 years" },
            ],
            image: "/images/products/cop-pm-machine.jpg",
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
        nameAr: "أجهزة الأبواب",
        nameEn: "Door Devices",
        icon: "door-open",
        products: [
          {
            id: "cop-door-operator",
            nameAr: "محرك باب كوب أوتوماتيكي",
            nameEn: "COP Automatic Door Operator",
            brand: "COP",
            origin: "China",
            descriptionAr: "محرك باب مصعد أوتوماتيكي سريع الاستجابة مع نظام تحكم متكامل",
            descriptionEn: "Fast-response automatic elevator door operator with integrated control",
            specifications: [
              { labelAr: "عرض الباب", labelEn: "Door Width", value: "800 – 1100 mm" },
              { labelAr: "سرعة الفتح", labelEn: "Opening Speed", value: "0.3 m/s" },
              { labelAr: "سرعة الإغلاق", labelEn: "Closing Speed", value: "0.2 m/s" },
              { labelAr: "الاستشعار", labelEn: "Safety Sensor", value: "3D Light Curtain" },
              { labelAr: "الجهد", labelEn: "Voltage", value: "220V AC" },
              { labelAr: "الضمان", labelEn: "Warranty", value: "3 years" },
            ],
            image: "/images/products/cop-door-operator.jpg",
          },
          {
            id: "lop-door-panel",
            nameAr: "لوحة باب لوب (LOP)",
            nameEn: "LOP Door Panel",
            brand: "LOP",
            origin: "China",
            descriptionAr: "لوحة باب طابق خارجي LOP مع شاشة عرض وأزرار إضاءة واضحة",
            descriptionEn: "Landing Operating Panel with display, illuminated buttons and modern design",
            specifications: [
              { labelAr: "الشاشة", labelEn: "Display", value: "LED / TFT Digital" },
              { labelAr: "الأزرار", labelEn: "Buttons", value: "Illuminated Metal" },
              { labelAr: "التوصيل", labelEn: "Protocol", value: "CAN Bus" },
              { labelAr: "التشطيب", labelEn: "Finish", value: "Stainless Steel" },
              { labelAr: "الضمان", labelEn: "Warranty", value: "3 years" },
            ],
            image: "/images/products/lop-door-panel.jpg",
          },
          {
            id: "hedra-cop-panel",
            nameAr: "لوحة تحكم كابينة هيدرا (COP)",
            nameEn: "Hedra COP Cabin Panel",
            brand: "Hedra Plus",
            origin: "China",
            descriptionAr: "لوحة تحكم داخل الكابينة COP من هيدرا بلس بشاشة ذكية وأزرار فاخرة",
            descriptionEn: "Hedra Plus COP cabin panel with smart touchscreen and luxury buttons",
            specifications: [
              { labelAr: "الشاشة", labelEn: "Display", value: "Touch TFT 7\"" },
              { labelAr: "الأزرار", labelEn: "Buttons", value: "Backlit Crystal" },
              { labelAr: "الإضاءة", labelEn: "Indicator Light", value: "RGB LED" },
              { labelAr: "التوصيل", labelEn: "Protocol", value: "RS485 / CAN" },
              { labelAr: "الضمان", labelEn: "Warranty", value: "3 years" },
            ],
            image: "/images/products/hedra-cop-panel.jpg",
          },
        ],
      },
      // ── Elevator Controllers ──
      {
        id: "elevator-controllers",
        nameAr: "وحدات التحكم",
        nameEn: "Controllers",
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
            id: "cop-controller",
            nameAr: "وحدة تحكم كوب",
            nameEn: "COP Elevator Controller",
            brand: "COP",
            origin: "China",
            descriptionAr: "وحدة تحكم صينية اقتصادية موثوقة لمصاعد المباني السكنية والتجارية",
            descriptionEn: "Reliable Chinese elevator controller for residential and commercial buildings",
            specifications: [
              { labelAr: "عدد الطوابق", labelEn: "Max Floors", value: "Up to 40" },
              { labelAr: "البروتوكول", labelEn: "Protocol", value: "CAN Bus" },
              { labelAr: "التشخيص", labelEn: "Diagnostics", value: "LCD Display" },
              { labelAr: "الجهد", labelEn: "Voltage", value: "380V / 3-phase" },
              { labelAr: "الضمان", labelEn: "Warranty", value: "3 years" },
            ],
            image: "/images/products/cop-controller.jpg",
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
