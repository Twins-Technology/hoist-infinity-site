import type { Locale } from "@/lib/i18n"
import ar from "@/lib/dictionaries/ar.json"
import en from "@/lib/dictionaries/en.json"

export type LocalizedText = {
  ar: string
  en: string
}

export type HomepageSlide = {
  type: "image" | "video"
  src: string
  title: LocalizedText
  subtitle: LocalizedText
}

export type HomepageStat = {
  value: number
  suffix: string
  label: LocalizedText
}

export type HomepageInfoItem = {
  title: LocalizedText
  description: LocalizedText
}

export type HomepageCertificate = {
  src: string
  title: LocalizedText
  subtitle: LocalizedText
}

export type HomepageClient = {
  name: LocalizedText
  sector: LocalizedText
  mark: string
  logoSrc: string
  accent: string
}

export type HomepageSectionId =
  | "hero"
  | "stats"
  | "services"
  | "projects"
  | "clients"
  | "overview"
  | "whyChooseUs"
  | "certificates"
  | "cities"
  | "cta"
  | "faq"
  | "branches"

export const defaultHomepageSectionOrder: HomepageSectionId[] = [
  "hero",
  "stats",
  "services",
  "projects",
  "clients",
  "overview",
  "whyChooseUs",
  "certificates",
  "cities",
  "cta",
  "faq",
  "branches",
]

export interface HomepageSettings {
  sectionOrder: HomepageSectionId[]
  hero: {
    ctaPrimary: LocalizedText
    ctaSecondary: LocalizedText
    phoneNumber: string
    slides: HomepageSlide[]
  }
  stats: {
    items: HomepageStat[]
  }
  overview: {
    badge: LocalizedText
    title: LocalizedText
    description: LocalizedText
    imageAlt: LocalizedText
    imageSrc: string
    imageTagline: LocalizedText
    satisfactionValue: string
    satisfactionLabel: LocalizedText
    items: HomepageInfoItem[]
  }
  whyChooseUs: {
    title: LocalizedText
    items: HomepageInfoItem[]
  }
  certificates: {
    badge: LocalizedText
    title: LocalizedText
    description: LocalizedText
    certBadge: LocalizedText
    verifiedLabel: LocalizedText
    autoPlayMs: number
    cards: HomepageCertificate[]
  }
  clients: {
    badge: LocalizedText
    title: LocalizedText
    description: LocalizedText
    autoPlayMs: number
    cards: HomepageClient[]
  }
  sections: {
    services: {
      title: LocalizedText
      subtitle: LocalizedText
      learnMore: LocalizedText
    }
    projects: {
      title: LocalizedText
      subtitle: LocalizedText
      viewProject: LocalizedText
      allProjects: LocalizedText
    }
    cities: {
      title: LocalizedText
      subtitle: LocalizedText
      viewCity: LocalizedText
    }
    branches: {
      title: LocalizedText
      subtitle: LocalizedText
      mapHint: LocalizedText
      mainBadge: LocalizedText
      branchBadge: LocalizedText
      regionLabel: LocalizedText
      hoursLabel: LocalizedText
      openMap: LocalizedText
    }
    cta: {
      title: LocalizedText
      subtitle: LocalizedText
      button: LocalizedText
    }
    faq: {
      title: LocalizedText
      subtitle: LocalizedText
      items: Array<{
        question: LocalizedText
        answer: LocalizedText
      }>
    }
  }
}

export interface ResolvedHomepageSettings {
  sectionOrder: HomepageSectionId[]
  hero: {
    ctaPrimary: string
    ctaSecondary: string
    phoneNumber: string
    slides: Array<{
      type: "image" | "video"
      src: string
      title: string
      subtitle: string
    }>
  }
  stats: {
    items: HomepageStatResolved[]
  }
  overview: {
    badge: string
    title: string
    description: string
    imageAlt: string
    imageSrc: string
    imageTagline: string
    satisfactionValue: string
    satisfactionLabel: string
    items: Array<{
      title: string
      description: string
    }>
  }
  whyChooseUs: {
    title: string
    items: Array<{
      title: string
      description: string
    }>
  }
  certificates: {
    badge: string
    title: string
    description: string
    certBadge: string
    verifiedLabel: string
    autoPlayMs: number
    cards: Array<{
      src: string
      title: string
      subtitle: string
    }>
  }
  clients: {
    badge: string
    title: string
    description: string
    autoPlayMs: number
    cards: Array<{
      name: string
      sector: string
      mark: string
      logoSrc: string
      accent: string
    }>
  }
  sections: {
    services: {
      title: string
      subtitle: string
      learnMore: string
    }
    projects: {
      title: string
      subtitle: string
      viewProject: string
      allProjects: string
    }
    cities: {
      title: string
      subtitle: string
      viewCity: string
    }
    branches: {
      title: string
      subtitle: string
      mapHint: string
      mainBadge: string
      branchBadge: string
      regionLabel: string
      hoursLabel: string
      openMap: string
    }
    cta: {
      title: string
      subtitle: string
      button: string
    }
    faq: {
      title: string
      subtitle: string
      items: Array<{
        question: string
        answer: string
      }>
    }
  }
}

type HomepageStatResolved = {
  value: number
  suffix: string
  label: string
}

const localize = (arValue: string, enValue: string): LocalizedText => ({
  ar: arValue,
  en: enValue,
})

export const defaultHomepageSettings: HomepageSettings = {
  sectionOrder: defaultHomepageSectionOrder,
  hero: {
    ctaPrimary: localize(ar.hero.cta1, en.hero.cta1),
    ctaSecondary: localize(ar.hero.cta2, en.hero.cta2),
    phoneNumber: "+966563114018",
    slides: [
      {
        type: "video",
        src: "/videos/hero-hoist.mp4",
        title: localize(ar.hero.title, en.hero.title),
        subtitle: localize(ar.hero.subtitle, en.hero.subtitle),
      },
      {
        type: "image",
        src: "/images/hero-elevator.jpg",
        title: localize("توريد وتركيب المصاعد الحديثة", "Modern Elevator Solutions"),
        subtitle: localize(
          "مصاعد عالية الأداء لجميع أنواع المباني السكنية والتجارية",
          "High-performance elevators for all residential and commercial buildings",
        ),
      },
      {
        type: "image",
        src: "/images/hero-escalator.jpg",
        title: localize("السلالم المتحركة الذكية", "Smart Escalator Systems"),
        subtitle: localize(
          "سلالم متحركة موفرة للطاقة للمولات والفنادق والمحطات",
          "Energy-efficient escalators for malls, hotels, and transit stations",
        ),
      },
      {
        type: "image",
        src: "/images/hero-security.jpg",
        title: localize("أنظمة الأمان المتكاملة", "Integrated Security Systems"),
        subtitle: localize(
          "التحكم بالوصول والمراقبة والإنذار الذكية",
          "Access control, surveillance, and smart alarm systems",
        ),
      },
    ],
  },
  stats: {
    items: [
      { value: 15, suffix: "+", label: localize(ar.stats.years, en.stats.years) },
      { value: 500, suffix: "+", label: localize(ar.stats.projects, en.stats.projects) },
      { value: 200, suffix: "+", label: localize(ar.stats.clients, en.stats.clients) },
      { value: 4, suffix: "", label: localize(ar.stats.cities, en.stats.cities) },
    ],
  },
  overview: {
    badge: localize(ar.aboutBlock.badge, en.aboutBlock.badge),
    title: localize(ar.aboutBlock.title, en.aboutBlock.title),
    description: localize(ar.aboutBlock.description, en.aboutBlock.description),
    imageAlt: localize(ar.aboutBlock.imageAlt, en.aboutBlock.imageAlt),
    imageSrc: "/images/hero-elevator.jpg",
    imageTagline: localize("حلول تكنولوجيا المستقبل", "Integrated vertical solutions"),
    satisfactionValue: ar.aboutBlock.satisfactionValue,
    satisfactionLabel: localize(ar.aboutBlock.satisfactionLabel, en.aboutBlock.satisfactionLabel),
    items: [
      {
        title: localize(ar.aboutBlock.visionTitle, en.aboutBlock.visionTitle),
        description: localize(ar.aboutBlock.visionDesc, en.aboutBlock.visionDesc),
      },
      {
        title: localize(ar.aboutBlock.missionTitle, en.aboutBlock.missionTitle),
        description: localize(ar.aboutBlock.missionDesc, en.aboutBlock.missionDesc),
      },
      {
        title: localize(ar.aboutBlock.valuesTitle, en.aboutBlock.valuesTitle),
        description: localize(ar.aboutBlock.valuesDesc, en.aboutBlock.valuesDesc),
      },
    ],
  },
  whyChooseUs: {
    title: localize(ar.about.whyTitle, en.about.whyTitle),
    items: [
      {
        title: localize(ar.about.why1Title, en.about.why1Title),
        description: localize(ar.about.why1Desc, en.about.why1Desc),
      },
      {
        title: localize(ar.about.why2Title, en.about.why2Title),
        description: localize(ar.about.why2Desc, en.about.why2Desc),
      },
      {
        title: localize(ar.about.why3Title, en.about.why3Title),
        description: localize(ar.about.why3Desc, en.about.why3Desc),
      },
      {
        title: localize(ar.about.why4Title, en.about.why4Title),
        description: localize(ar.about.why4Desc, en.about.why4Desc),
      },
    ],
  },
  certificates: {
    badge: localize(ar.certificatesSlider.badge, en.certificatesSlider.badge),
    title: localize(ar.certificatesSlider.title, en.certificatesSlider.title),
    description: localize(ar.certificatesSlider.description, en.certificatesSlider.description),
    certBadge: localize(ar.certificatesSlider.certBadge, en.certificatesSlider.certBadge),
    verifiedLabel: localize(ar.certificatesSlider.verifiedLabel, en.certificatesSlider.verifiedLabel),
    autoPlayMs: 3200,
    cards: [
      {
        src: "/images/certificates/certificate-01.webp",
        title: localize(ar.certificatesSlider.card1Title, en.certificatesSlider.card1Title),
        subtitle: localize(ar.certificatesSlider.card1Subtitle, en.certificatesSlider.card1Subtitle),
      },
      {
        src: "/images/certificates/certificate-02.webp",
        title: localize(ar.certificatesSlider.card2Title, en.certificatesSlider.card2Title),
        subtitle: localize(ar.certificatesSlider.card2Subtitle, en.certificatesSlider.card2Subtitle),
      },
      {
        src: "/images/certificates/certificate-03.webp",
        title: localize(ar.certificatesSlider.card3Title, en.certificatesSlider.card3Title),
        subtitle: localize(ar.certificatesSlider.card3Subtitle, en.certificatesSlider.card3Subtitle),
      },
      {
        src: "/images/certificates/certificate-04.webp",
        title: localize(ar.certificatesSlider.card4Title, en.certificatesSlider.card4Title),
        subtitle: localize(ar.certificatesSlider.card4Subtitle, en.certificatesSlider.card4Subtitle),
      },
      {
        src: "/images/certificates/certificate-05.webp",
        title: localize(ar.certificatesSlider.card5Title, en.certificatesSlider.card5Title),
        subtitle: localize(ar.certificatesSlider.card5Subtitle, en.certificatesSlider.card5Subtitle),
      },
    ],
  },
  clients: {
    badge: localize(ar.clientsSlider.badge, en.clientsSlider.badge),
    title: localize(ar.clientsSlider.title, en.clientsSlider.title),
    description: localize(ar.clientsSlider.description, en.clientsSlider.description),
    autoPlayMs: 2600,
    cards: [
      {
        name: localize("سراكو", "SRACO"),
        sector: localize("خدمات تشغيل وصيانة", "Operations & Maintenance"),
        mark: "SRACO",
        logoSrc: "/images/clients/client-01.webp",
        accent: "#b5b835",
      },
      {
        name: localize("الأمن العام", "Public Security"),
        sector: localize("جهة أمنية", "Security Authority"),
        mark: "PS",
        logoSrc: "/images/clients/client-02.webp",
        accent: "#b5b835",
      },
      {
        name: localize("دار الإيمان", "Dar Al Eiman"),
        sector: localize("ضيافة وفنادق", "Hospitality"),
        mark: "DE",
        logoSrc: "/images/clients/client-03.webp",
        accent: "#b5b835",
      },
      {
        name: localize("الرومانسية", "AlRomansiah"),
        sector: localize("مطاعم وضيافة", "Food & Hospitality"),
        mark: "AR",
        logoSrc: "/images/clients/client-04.webp",
        accent: "#b5b835",
      },
      {
        name: localize("الهلال الأحمر السعودي", "Saudi Red Crescent"),
        sector: localize("خدمات إسعافية", "Emergency Services"),
        mark: "SRC",
        logoSrc: "/images/clients/client-05.webp",
        accent: "#b5b835",
      },
      {
        name: localize("بصمة", "Bussma"),
        sector: localize("شريك أعمال", "Business Partner"),
        mark: "BUS",
        logoSrc: "/images/clients/client-06.webp",
        accent: "#b5b835",
      },
      {
        name: localize("مسك 360", "Misk 360"),
        sector: localize("خدمات أعمال", "Business Services"),
        mark: "M360",
        logoSrc: "/images/clients/client-07.webp",
        accent: "#b5b835",
      },
      {
        name: localize("نادي جدة لليخوت والمارينا", "Jeddah Yacht Club & Marina"),
        sector: localize("نادي ومارينا", "Club & Marina"),
        mark: "JYC",
        logoSrc: "/images/clients/client-08.webp",
        accent: "#b5b835",
      },
      {
        name: localize("وزارة الإعلام", "Ministry of Media"),
        sector: localize("جهة حكومية", "Government Entity"),
        mark: "MOM",
        logoSrc: "/images/clients/client-09.webp",
        accent: "#b5b835",
      },
      {
        name: localize("وزارة الدفاع", "Ministry of Defense"),
        sector: localize("جهة حكومية", "Government Entity"),
        mark: "MOD",
        logoSrc: "/images/clients/client-10.webp",
        accent: "#b5b835",
      },
      {
        name: localize("وزارة الصحة", "Ministry of Health"),
        sector: localize("جهة حكومية", "Government Entity"),
        mark: "MOH",
        logoSrc: "/images/clients/client-11.webp",
        accent: "#b5b835",
      },
    ],
  },
  sections: {
    services: {
      title: localize(ar.services.title, en.services.title),
      subtitle: localize(ar.services.subtitle, en.services.subtitle),
      learnMore: localize(ar.services.learnMore, en.services.learnMore),
    },
    projects: {
      title: localize(ar.projects.title, en.projects.title),
      subtitle: localize(ar.projects.subtitle, en.projects.subtitle),
      viewProject: localize(ar.projects.viewProject, en.projects.viewProject),
      allProjects: localize(ar.projects.allProjects, en.projects.allProjects),
    },
    cities: {
      title: localize(ar.cities.title, en.cities.title),
      subtitle: localize(ar.cities.subtitle, en.cities.subtitle),
      viewCity: localize(ar.cities.viewCity, en.cities.viewCity),
    },
    branches: {
      title: localize(ar.branches.title, en.branches.title),
      subtitle: localize(ar.branches.subtitle, en.branches.subtitle),
      mapHint: localize(ar.branches.mapHint, en.branches.mapHint),
      mainBadge: localize(ar.branches.mainBadge, en.branches.mainBadge),
      branchBadge: localize(ar.branches.branchBadge, en.branches.branchBadge),
      regionLabel: localize(ar.branches.regionLabel, en.branches.regionLabel),
      hoursLabel: localize(ar.branches.hoursLabel, en.branches.hoursLabel),
      openMap: localize(ar.branches.openMap, en.branches.openMap),
    },
    cta: {
      title: localize(ar.cta.title, en.cta.title),
      subtitle: localize(ar.cta.subtitle, en.cta.subtitle),
      button: localize(ar.cta.button, en.cta.button),
    },
    faq: {
      title: localize(ar.faq.title, en.faq.title),
      subtitle: localize(ar.faq.subtitle, en.faq.subtitle),
      items: [
        { question: localize(ar.faq.q1, en.faq.q1), answer: localize(ar.faq.a1, en.faq.a1) },
        { question: localize(ar.faq.q2, en.faq.q2), answer: localize(ar.faq.a2, en.faq.a2) },
        { question: localize(ar.faq.q3, en.faq.q3), answer: localize(ar.faq.a3, en.faq.a3) },
        { question: localize(ar.faq.q4, en.faq.q4), answer: localize(ar.faq.a4, en.faq.a4) },
        { question: localize(ar.faq.q5, en.faq.q5), answer: localize(ar.faq.a5, en.faq.a5) },
        { question: localize(ar.faq.q6, en.faq.q6), answer: localize(ar.faq.a6, en.faq.a6) },
      ],
    },
  },
}

function pickLocalizedText(locale: Locale, value: LocalizedText): string {
  return locale === "ar" ? value.ar : value.en
}

export function resolveHomepageSettings(settings: HomepageSettings, locale: Locale): ResolvedHomepageSettings {
  return {
    sectionOrder: settings.sectionOrder,
    hero: {
      ctaPrimary: pickLocalizedText(locale, settings.hero.ctaPrimary),
      ctaSecondary: pickLocalizedText(locale, settings.hero.ctaSecondary),
      phoneNumber: settings.hero.phoneNumber,
      slides: settings.hero.slides.map((slide) => ({
        type: slide.type,
        src: slide.src,
        title: pickLocalizedText(locale, slide.title),
        subtitle: pickLocalizedText(locale, slide.subtitle),
      })),
    },
    stats: {
      items: settings.stats.items.map((item) => ({
        value: item.value,
        suffix: item.suffix,
        label: pickLocalizedText(locale, item.label),
      })),
    },
    overview: {
      badge: pickLocalizedText(locale, settings.overview.badge),
      title: pickLocalizedText(locale, settings.overview.title),
      description: pickLocalizedText(locale, settings.overview.description),
      imageAlt: pickLocalizedText(locale, settings.overview.imageAlt),
      imageSrc: settings.overview.imageSrc,
      imageTagline: pickLocalizedText(locale, settings.overview.imageTagline),
      satisfactionValue: settings.overview.satisfactionValue,
      satisfactionLabel: pickLocalizedText(locale, settings.overview.satisfactionLabel),
      items: settings.overview.items.map((item) => ({
        title: pickLocalizedText(locale, item.title),
        description: pickLocalizedText(locale, item.description),
      })),
    },
    whyChooseUs: {
      title: pickLocalizedText(locale, settings.whyChooseUs.title),
      items: settings.whyChooseUs.items.map((item) => ({
        title: pickLocalizedText(locale, item.title),
        description: pickLocalizedText(locale, item.description),
      })),
    },
    certificates: {
      badge: pickLocalizedText(locale, settings.certificates.badge),
      title: pickLocalizedText(locale, settings.certificates.title),
      description: pickLocalizedText(locale, settings.certificates.description),
      certBadge: pickLocalizedText(locale, settings.certificates.certBadge),
      verifiedLabel: pickLocalizedText(locale, settings.certificates.verifiedLabel),
      autoPlayMs: settings.certificates.autoPlayMs,
      cards: settings.certificates.cards.map((card) => ({
        src: card.src,
        title: pickLocalizedText(locale, card.title),
        subtitle: pickLocalizedText(locale, card.subtitle),
      })),
    },
    clients: {
      badge: pickLocalizedText(locale, settings.clients.badge),
      title: pickLocalizedText(locale, settings.clients.title),
      description: pickLocalizedText(locale, settings.clients.description),
      autoPlayMs: settings.clients.autoPlayMs,
      cards: settings.clients.cards.map((card) => ({
        name: pickLocalizedText(locale, card.name),
        sector: pickLocalizedText(locale, card.sector),
        mark: card.mark,
        logoSrc: card.logoSrc,
        accent: card.accent,
      })),
    },
    sections: {
      services: {
        title: pickLocalizedText(locale, settings.sections.services.title),
        subtitle: pickLocalizedText(locale, settings.sections.services.subtitle),
        learnMore: pickLocalizedText(locale, settings.sections.services.learnMore),
      },
      projects: {
        title: pickLocalizedText(locale, settings.sections.projects.title),
        subtitle: pickLocalizedText(locale, settings.sections.projects.subtitle),
        viewProject: pickLocalizedText(locale, settings.sections.projects.viewProject),
        allProjects: pickLocalizedText(locale, settings.sections.projects.allProjects),
      },
      cities: {
        title: pickLocalizedText(locale, settings.sections.cities.title),
        subtitle: pickLocalizedText(locale, settings.sections.cities.subtitle),
        viewCity: pickLocalizedText(locale, settings.sections.cities.viewCity),
      },
      branches: {
        title: pickLocalizedText(locale, settings.sections.branches.title),
        subtitle: pickLocalizedText(locale, settings.sections.branches.subtitle),
        mapHint: pickLocalizedText(locale, settings.sections.branches.mapHint),
        mainBadge: pickLocalizedText(locale, settings.sections.branches.mainBadge),
        branchBadge: pickLocalizedText(locale, settings.sections.branches.branchBadge),
        regionLabel: pickLocalizedText(locale, settings.sections.branches.regionLabel),
        hoursLabel: pickLocalizedText(locale, settings.sections.branches.hoursLabel),
        openMap: pickLocalizedText(locale, settings.sections.branches.openMap),
      },
      cta: {
        title: pickLocalizedText(locale, settings.sections.cta.title),
        subtitle: pickLocalizedText(locale, settings.sections.cta.subtitle),
        button: pickLocalizedText(locale, settings.sections.cta.button),
      },
      faq: {
        title: pickLocalizedText(locale, settings.sections.faq.title),
        subtitle: pickLocalizedText(locale, settings.sections.faq.subtitle),
        items: settings.sections.faq.items.map((item) => ({
          question: pickLocalizedText(locale, item.question),
          answer: pickLocalizedText(locale, item.answer),
        })),
      },
    },
  }
}
