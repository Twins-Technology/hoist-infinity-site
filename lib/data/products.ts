export type ProductCategory = "elevators" | "escalators" | "doors"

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
  category: ProductCategory
  origin: "China" | "Italy"
  descriptionAr: string
  descriptionEn: string
  specifications: ProductSpecification[]
  image: string
}

export const products: Product[] = [
  // Elevators - Italy
  {
    id: "montanari-standard",
    nameAr: "مصعد مونتاناري ستاندارد",
    nameEn: "Montanari Standard Elevator",
    brand: "Montanari",
    category: "elevators",
    origin: "Italy",
    descriptionAr: "مصعد إيطالي فاخر بتصميم حديث وأمان عالي",
    descriptionEn: "Luxurious Italian elevator with modern design and high safety standards",
    specifications: [
      { labelAr: "السعة", labelEn: "Capacity", value: "1000 kg / 13 persons" },
      { labelAr: "السرعة", labelEn: "Speed", value: "1.6 m/s" },
      { labelAr: "الأرضيات", labelEn: "Floors", value: "Up to 50" },
      { labelAr: "نوع الباب", labelEn: "Door Type", value: "Automatic Sliding" },
      { labelAr: "الضمان", labelEn: "Warranty", value: "10 years" },
    ],
    image: "/images/products/montanari-elevator.jpg",
  },
  {
    id: "sicor-premium",
    nameAr: "مصعد سيكور بريميوم",
    nameEn: "SICOR Premium Elevator",
    brand: "SICOR",
    category: "elevators",
    origin: "Italy",
    descriptionAr: "مصعد إيطالي عالي الأداء مع تقنيات متقدمة",
    descriptionEn: "High-performance Italian elevator with advanced technology",
    specifications: [
      { labelAr: "السعة", labelEn: "Capacity", value: "1250 kg / 17 persons" },
      { labelAr: "السرعة", labelEn: "Speed", value: "2.5 m/s" },
      { labelAr: "الأرضيات", labelEn: "Floors", value: "Up to 80" },
      { labelAr: "نوع الباب", labelEn: "Door Type", value: "Automatic Sliding" },
      { labelAr: "الكفاءة", labelEn: "Efficiency", value: "Class A+" },
      { labelAr: "الضمان", labelEn: "Warranty", value: "12 years" },
    ],
    image: "/images/products/sicor-elevator.jpg",
  },
  {
    id: "mona-express",
    nameAr: "مصعد موناترول إكسبريس",
    nameEn: "Monatrrol Express Elevator",
    brand: "Mona",
    category: "elevators",
    origin: "Italy",
    descriptionAr: "مصعد سريع مع كابينة فاخرة وتحكم ذكي",
    descriptionEn: "Fast elevator with luxurious cabin and smart control",
    specifications: [
      { labelAr: "السعة", labelEn: "Capacity", value: "1000 kg / 13 persons" },
      { labelAr: "السرعة", labelEn: "Speed", value: "2.0 m/s" },
      { labelAr: "الأرضيات", labelEn: "Floors", value: "Up to 40" },
      { labelAr: "نوع الباب", labelEn: "Door Type", value: "Automatic Sliding" },
      { labelAr: "نظام التحكم", labelEn: "Control System", value: "Smart IoT" },
      { labelAr: "الضمان", labelEn: "Warranty", value: "10 years" },
    ],
    image: "/images/products/mona-elevator.jpg",
  },
  // Escalators - Italy
  {
    id: "sicor-escalator-commercial",
    nameAr: "سلم متحرك سيكور تجاري",
    nameEn: "SICOR Commercial Escalator",
    brand: "SICOR",
    category: "escalators",
    origin: "Italy",
    descriptionAr: "سلم متحرك إيطالي للمولات والمتاجر الكبرى",
    descriptionEn: "Italian escalator for malls and large retail spaces",
    specifications: [
      { labelAr: "العرض", labelEn: "Width", value: "800 mm / 1000 mm" },
      { labelAr: "الزاوية", labelEn: "Angle", value: "30°" },
      { labelAr: "السرعة", labelEn: "Speed", value: "0.5 m/s" },
      { labelAr: "السعة", labelEn: "Capacity", value: "9000 persons/hour" },
      { labelAr: "كفاءة الطاقة", labelEn: "Energy Efficiency", value: "Class A+" },
      { labelAr: "الضمان", labelEn: "Warranty", value: "10 years" },
    ],
    image: "/images/products/sicor-escalator.jpg",
  },
  {
    id: "montanari-escalator-mall",
    nameAr: "سلم متحرك مونتاناري مولات",
    nameEn: "Montanari Mall Escalator",
    brand: "Montanari",
    category: "escalators",
    origin: "Italy",
    descriptionAr: "سلم متحرك موفر للطاقة مع مستشعرات ذكية",
    descriptionEn: "Energy-efficient escalator with smart sensors",
    specifications: [
      { labelAr: "العرض", labelEn: "Width", value: "1000 mm" },
      { labelAr: "الزاوية", labelEn: "Angle", value: "30°" },
      { labelAr: "السرعة", labelEn: "Speed", value: "0.5 m/s" },
      { labelAr: "السعة", labelEn: "Capacity", value: "10000 persons/hour" },
      { labelAr: "نظام الاستشعار", labelEn: "Sensor System", value: "Motion Detection" },
      { labelAr: "الضمان", labelEn: "Warranty", value: "10 years" },
    ],
    image: "/images/products/montanari-escalator.jpg",
  },
  // Doors Devices - China
  {
    id: "cop-automatic-door",
    nameAr: "باب أوتوماتيكي كوب",
    nameEn: "COP Automatic Door",
    brand: "COP",
    category: "doors",
    origin: "China",
    descriptionAr: "باب أوتوماتيكي صيني بجودة عالية وسعر مناسب",
    descriptionEn: "High-quality Chinese automatic door with competitive pricing",
    specifications: [
      { labelAr: "النوع", labelEn: "Type", value: "Sliding Automatic" },
      { labelAr: "العرض", labelEn: "Width", value: "800-1200 mm" },
      { labelAr: "المادة", labelEn: "Material", value: "Aluminum + Glass" },
      { labelAr: "نظام التحكم", labelEn: "Control System", value: "Motion Sensor" },
      { labelAr: "قوة الفتح", labelEn: "Opening Force", value: "Up to 1000N" },
      { labelAr: "الضمان", labelEn: "Warranty", value: "3 years" },
    ],
    image: "/images/products/cop-door.jpg",
  },
  {
    id: "lop-swing-door",
    nameAr: "باب متأرجح لوب",
    nameEn: "LOP Swing Door",
    brand: "LOP",
    category: "doors",
    origin: "China",
    descriptionAr: "باب متأرجح اوتوماتيكي للمستشفيات والعيادات",
    descriptionEn: "Automatic swing door for hospitals and clinics",
    specifications: [
      { labelAr: "النوع", labelEn: "Type", value: "Swing Automatic" },
      { labelAr: "العرض", labelEn: "Width", value: "600-1000 mm" },
      { labelAr: "المادة", labelEn: "Material", value: "Steel + Glass" },
      { labelAr: "نظام التحكم", labelEn: "Control System", value: "Push Button + Sensor" },
      { labelAr: "مقاومة الحريق", labelEn: "Fire Resistance", value: "EI 30" },
      { labelAr: "الضمان", labelEn: "Warranty", value: "3 years" },
    ],
    image: "/images/products/lop-door.jpg",
  },
  {
    id: "hedra-glass-door",
    nameAr: "باب زجاج هيدرا بلس",
    nameEn: "Hedra Plus Glass Door",
    brand: "Hedra Plus",
    category: "doors",
    origin: "China",
    descriptionAr: "باب زجاجي أوتوماتيكي مع تقنيات متقدمة",
    descriptionEn: "Automatic glass door with advanced technology",
    specifications: [
      { labelAr: "النوع", labelEn: "Type", value: "Sliding Glass" },
      { labelAr: "العرض", labelEn: "Width", value: "1000-1500 mm" },
      { labelAr: "المادة", labelEn: "Material", value: "Tempered Glass + Aluminum" },
      { labelAr: "نظام التحكم", labelEn: "Control System", value: "Smart Motion Sensor" },
      { labelAr: "الزجاج", labelEn: "Glass", value: "Tempered 12mm" },
      { labelAr: "الضمان", labelEn: "Warranty", value: "5 years" },
    ],
    image: "/images/products/hedra-door.jpg",
  },
  // Elevators - China
  {
    id: "cop-elevator-standard",
    nameAr: "مصعد كوب ستاندرد",
    nameEn: "COP Standard Elevator",
    brand: "COP",
    category: "elevators",
    origin: "China",
    descriptionAr: "مصعد صيني موثوق بسعر مناسب",
    descriptionEn: "Reliable Chinese elevator with excellent value",
    specifications: [
      { labelAr: "السعة", labelEn: "Capacity", value: "1000 kg / 13 persons" },
      { labelAr: "السرعة", labelEn: "Speed", value: "1.0 m/s" },
      { labelAr: "الأرضيات", labelEn: "Floors", value: "Up to 30" },
      { labelAr: "نوع الباب", labelEn: "Door Type", value: "Automatic Sliding" },
      { labelAr: "الضمان", labelEn: "Warranty", value: "5 years" },
    ],
    image: "/images/products/cop-elevator.jpg",
  },
  {
    id: "lop-economy-elevator",
    nameAr: "مصعد لوب اقتصادي",
    nameEn: "LOP Economy Elevator",
    brand: "LOP",
    category: "elevators",
    origin: "China",
    descriptionAr: "مصعد اقتصادي للمباني السكنية الصغيرة",
    descriptionEn: "Economy elevator for small residential buildings",
    specifications: [
      { labelAr: "السعة", labelEn: "Capacity", value: "800 kg / 10 persons" },
      { labelAr: "السرعة", labelEn: "Speed", value: "1.0 m/s" },
      { labelAr: "الأرضيات", labelEn: "Floors", value: "Up to 20" },
      { labelAr: "نوع الباب", labelEn: "Door Type", value: "Automatic Sliding" },
      { labelAr: "الضمان", labelEn: "Warranty", value: "5 years" },
    ],
    image: "/images/products/lop-elevator.jpg",
  },
  // Escalators - China
  {
    id: "hedra-shopping-escalator",
    nameAr: "سلم متحرك هيدرا بلس تسوق",
    nameEn: "Hedra Plus Shopping Escalator",
    brand: "Hedra Plus",
    category: "escalators",
    origin: "China",
    descriptionAr: "سلم متحرك صيني موثوق للمولات التجارية",
    descriptionEn: "Reliable Chinese escalator for commercial malls",
    specifications: [
      { labelAr: "العرض", labelEn: "Width", value: "1000 mm" },
      { labelAr: "الزاوية", labelEn: "Angle", value: "30°" },
      { labelAr: "السرعة", labelEn: "Speed", value: "0.5 m/s" },
      { labelAr: "السعة", labelEn: "Capacity", value: "8000 persons/hour" },
      { labelAr: "نظام الأمان", labelEn: "Safety System", value: "Advanced" },
      { labelAr: "الضمان", labelEn: "Warranty", value: "5 years" },
    ],
    image: "/images/products/hedra-escalator.jpg",
  },
]
