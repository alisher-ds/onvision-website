export type Locale = "uz" | "en" | "ru";

export const LOCALES: Locale[] = ["uz", "en", "ru"];

export function isLocale(value: string): value is Locale {
  return value === "uz" || value === "en" || value === "ru";
}

export function localePath(locale: Locale, path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (locale === "uz") {
    return normalized;
  }
  return normalized === "/" ? `/${locale}` : `/${locale}${normalized}`;
}

export function switchLocalePath(pathname: string, target: Locale): string {
  const clean = pathname || "/";
  const segments = clean.split("/").filter(Boolean);
  if (segments.length > 0 && (segments[0] === "en" || segments[0] === "ru")) {
    segments.shift();
  }
  const basePath = segments.length > 0 ? `/${segments.join("/")}` : "/";
  return localePath(target, basePath);
}

export interface SiteMeta {
  title: string;
  description: string;
}

export interface CapabilityItem {
  num: string;
  title: string;
  description: string;
}

export interface MetricItem {
  value: string;
  label: string;
  detail?: string;
}

export interface SiteContent {
  locale: Locale;
  htmlLang: string;
  nav: {
    home: string;
    solutions: string;
    solutionsOverview: string;
    manufacture: string;
    manufactureSub: string;
    retail: string;
    retailSub: string;
    horeca: string;
    horecaSub: string;
    about: string;
    contact: string;
    demoCta: string;
    toggleThemeLight: string;
    toggleThemeDark: string;
    openMenu: string;
    closeMenu: string;
  };
  shared: {
    scroll: string;
    phone: string;
    email: string;
    website: string;
    address: string;
    addressShort: string;
    coordinates: string;
    hoursLabel: string;
    hoursMonFri: string;
    hoursSat: string;
    hoursSun: string;
    directionsUrl: string;
    copyright: string;
    footerTagline: string;
  };
  meta: {
    home: SiteMeta;
    about: SiteMeta;
    solutions: SiteMeta;
    manufacture: SiteMeta;
    retail: SiteMeta;
    horeca: SiteMeta;
    contact: SiteMeta;
  };
  home: {
    hero: {
      headlineLines: string[];
      subtitle: string;
      primaryCta: string;
      secondaryCta: string;
      bracketLabel: string;
    };
    about: {
      index: string;
      heading: string;
      body: string;
      bullets: string[];
      metrics: MetricItem[];
      cta: string;
    };
    shutter: {
      index: string;
      steps: {
        num: string;
        title: string;
        caption: string;
        status: string;
        telemetry: string;
      }[];
      tagWorker: string;
      tagDefect: string;
      alertBanner: string;
    };
    industries: {
      index: string;
      title: string;
      subtitle: string;
      stats: string;
      cta: string;
      href: string;
      image: string;
      imageAlt: string;
    }[];
    trust: {
      eyebrow: string;
      clients: string[];
      pillars: {
        title: string;
        description: string;
      }[];
    };
    cta: {
      heading: string;
      button: string;
      guarantees: string;
    };
  };
  about: {
    hero: {
      headlineLines: string[];
      subtitle: string;
    };
    mission: {
      index: string;
      statement: string;
      body: string;
      goal: string;
      metrics: MetricItem[];
    };
    principles: {
      index: string;
      items: CapabilityItem[];
    };
    leadership: {
      index: string;
      leaders: {
        code: string;
        initials: string;
        name: string;
        role: string;
        note: string;
      }[];
      disciplines: {
        title: string;
        description: string;
      }[];
    };
    cta: {
      heading: string;
      button: string;
    };
  };
  solutions: {
    eyebrow: string;
    headlineLines: string[];
    subtitle: string;
    openLabel: string;
    plates: {
      num: string;
      title: string;
      description: string;
      href: string;
      image: string;
      imageAlt: string;
    }[];
    bottomPrompt: string;
    bottomCta: string;
  };
  manufacture: {
    hero: {
      index: string;
      headline: string;
      subtitle: string;
      primaryCta: string;
      secondaryCta: string;
      rawLabel: string;
      aiLabel: string;
      ppeTag: string;
      defectTag: string;
      dragHint: string;
    };
    metrics: MetricItem[];
    capabilitiesIndex: string;
    capabilities: CapabilityItem[];
    cta: {
      heading: string;
      subtitle: string;
      button: string;
    };
  };
  retail: {
    hero: {
      index: string;
      headline: string;
      subtitle: string;
      primaryCta: string;
      secondaryCta: string;
      queueTag: string;
      zoneTag: string;
    };
    metrics: MetricItem[];
    capabilitiesIndex: string;
    capabilities: CapabilityItem[];
    cta: {
      heading: string;
      button: string;
    };
  };
  horeca: {
    hero: {
      index: string;
      headline: string;
      subtitle: string;
      primaryCta: string;
      secondaryCta: string;
      tableTag: string;
      barTag: string;
    };
    metricsIndex: string;
    metrics: MetricItem[];
    capabilities: CapabilityItem[];
    cta: {
      heading: string;
      button: string;
    };
  };
  contact: {
    index: string;
    headlineLines: string[];
    subtitle: string;
    labels: {
      phone: string;
      email: string;
      office: string;
      website: string;
      hours: string;
    };
    form: {
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      phoneLabel: string;
      phonePlaceholder: string;
      companyLabel: string;
      companyPlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      submit: string;
      privacyNote: string;
      successTitle: string;
      successBody: string;
      sendAnother: string;
    };
    map: {
      officeLabel: string;
      directionsLabel: string;
    };
  };
}

const SHARED_CLIENTS = [
  "IT PARK UZBEKISTAN",
  "ALOQAVENTURES",
  "STARTUP GARAGE",
  "ALOQA BANK",
  "AKFA HOLDING",
  "CRAFERS",
  "NMEDOV",
  "MILLAT UMIDI",
];

export const SITE_CONTENT: Record<Locale, SiteContent> = {
  uz: {
    locale: "uz",
    htmlLang: "uz",
    nav: {
      home: "Bosh sahifa",
      solutions: "Yechimlar",
      solutionsOverview: "Barcha yo'nalishlar",
      manufacture: "Ishlab chiqarish",
      manufactureSub: "Sifat nazorati, xavfsizlik va OEE",
      retail: "Retail",
      retailSub: "Mijoz oqimi, navbat va konversiya",
      horeca: "HoReCa",
      horecaSub: "Zal bandligi, navbat va servis tezligi",
      about: "Biz haqimizda",
      contact: "Aloqa",
      demoCta: "Demo",
      toggleThemeLight: "Oq rejimga o'tish",
      toggleThemeDark: "Qora rejimga o'tish",
      openMenu: "Menyuni ochish",
      closeMenu: "Menyuni yopish",
    },
    shared: {
      scroll: "Pastga",
      phone: "+998 97 400 70 90",
      email: "onvisionteam@gmail.com",
      website: "https://www.onvision.uz",
      address: "Toshkent, Mirzo Ulug'bek tumani, Parkent ko'chasi, 199A",
      addressShort: "Parkent 199A, Toshkent",
      coordinates: "41.3260° N, 69.3209° E",
      hoursLabel: "Ish vaqti",
      hoursMonFri: "Du-Ju 09:00-18:00",
      hoursSat: "Shanba 10:00-14:00",
      hoursSun: "Yakshanba dam olish",
      directionsUrl: "https://maps.google.com/?q=41.3259897,69.3208893",
      copyright: "© 2026 Onvision MChJ · Toshkent",
      footerTagline:
        "Sun'iy intellekt va kompyuter ko'rishi asosidagi raqamli kuzatuv hamda tahlil platformasi.",
    },
    meta: {
      home: {
        title: "Onvision - Raqamli kuzatuv va tahlil platformasi",
        description:
          "Onvision: sun'iy intellekt va kompyuter ko'rishi asosidagi real-vaqt monitoring, tahlil va avtomatik hisobotlar platformasi.",
      },
      about: {
        title: "Onvision haqida - AI va kompyuter ko'rishi",
        description:
          "Onvision ishlab chiqarish, retail va HoReCa uchun AI video analitika va monitoring tizimlarini yaratadi.",
      },
      solutions: {
        title: "Onvision yechimlari - AI video analitika",
        description:
          "Kompyuter ko'rishi asosidagi tayyor AI yechimlar: ishlab chiqarish, retail va HoReCa. Real-vaqt monitoring va xavfsizlik.",
      },
      manufacture: {
        title: "Ishlab chiqarish uchun AI monitoring - Onvision",
        description:
          "Sifat nazorati, mehnat xavfsizligi va uskunalar samaradorligi. Real-vaqt kuzatuv, erta ogohlantirish va OEE oshirish.",
      },
      retail: {
        title: "Retail uchun AI analitika - Onvision",
        description:
          "Tashrif buyuruvchilar oqimi, navbatlar, konversiya va marketing samaradorligi bo'yicha aqlli video analitika.",
      },
      horeca: {
        title: "HoReCa uchun AI video analitika - Onvision",
        description:
          "Restoran va kafelarda navbat, zal bandligi va xodimlar ishini real vaqtda nazorat qilish.",
      },
      contact: {
        title: "Onvision bilan aloqa - konsultatsiya va demo",
        description:
          "Konsultatsiya yoki demo uchun so'rov qoldiring: vazifani baholaymiz va biznesingiz uchun mos AI yechim taklif qilamiz.",
      },
    },
    home: {
      hero: {
        headlineLines: ["Shovqinsiz", "aniq ko'rish."],
        subtitle:
          "Mavjud kameralaringizda real-vaqt sun'iy intellekt monitoringi va tahlili.",
        primaryCta: "Bepul konsultatsiya",
        secondaryCta: "Demo ko'rish",
        bracketLabel: "L-03 · 0.99",
      },
      about: {
        index: "01 / BIZ HAQIMIZDA",
        heading: "Texnologiya bilan biznesni sokin va uzluksiz kuchaytiramiz.",
        body: "Biz aqlli kameralar, AI-analitika va avtomatlashtirilgan monitoring tizimlarini yaratamiz. Maqsadimiz: jarayonlarni avtomatlashtirish, xatolarni erta aniqlash, sifat va xavfsizlikni mustahkamlash.",
        bullets: [
          "Real-vaqt monitoring va tahlil",
          "Sun'iy intellekt asosida operatsiyalar",
          "Ma'lumotga asoslangan qarorlar",
          "Xavfsizlik va maxfiylik kafolati",
        ],
        metrics: [
          { value: "5+", label: "Yillik tajriba", detail: "Sanoat va AI loyihalari" },
          { value: "+25%", label: "Xarajatlar tejash", detail: "Operatsion samaradorlik" },
          { value: "99%", label: "Sifat nazorati", detail: "Aniqlik ko'rsatkichi" },
          { value: "50+", label: "Mijozlar", detail: "Faol joriy etishlar" },
        ],
        cta: "Biz haqimizda ko'proq",
      },
      shutter: {
        index: "02 / QANDAY ISHLAYDI",
        steps: [
          {
            num: "01",
            title: "Oddiy IP-kamera",
            caption: "Mavjud RTSP/ONVIF kameralar hech qanday almashtirishsiz ulanadi.",
            status: "XOM TASVIR",
            telemetry: "CAM_03 · 1080P · 30 FPS · RTSP",
          },
          {
            num: "02",
            title: "Onvision AI ko'rishi",
            caption: "Xodim xavfsizligi, brak, navbat va anomaliyalar real vaqtda aniqlanadi.",
            status: "TAHLIL FAOL",
            telemetry: "MODEL_CV · 14 MS · 2 OBYEKT",
          },
          {
            num: "03",
            title: "Tezkor ogohlantirish",
            caption: "Muhim hodisa aniqlangan zahoti rasm bilan Telegram va dashboardga yuboriladi.",
            status: "ALERT YUBORILDI",
            telemetry: "CAM_03 · 16:42 · TELEGRAM / DASHBOARD",
          },
        ],
        tagWorker: "PPE_OK · 0.98",
        tagDefect: "DEFECT_02 · 0.96",
        alertBanner: "LINE_03 · Brak aniqlandi · 16:42 · Rasm ilova qilindi",
      },
      industries: [
        {
          index: "SYSTEM 01 / ISHLAB CHIQARISH",
          title: "Har bir liniyani nazorat qiling.",
          subtitle:
            "Xodimlar va ishlab chiqarish jarayonlarini real vaqtda kuzatish, AI sifat nazorati va nosozliklarni erta aniqlash.",
          stats: "+25–35% samaradorlik · −30% brak",
          cta: "Ishlab chiqarish bo'limi",
          href: "/solutions/manufacture",
          image: "/images/manufacture-conveyor.jpg",
          imageAlt: "Zamonaviy ishlab chiqarish liniyasi va konveyer",
        },
        {
          index: "SYSTEM 02 / RETAIL",
          title: "Oqimni o'lchang. Navbatni yo'qoting.",
          subtitle:
            "Mijozlar oqimini sanash, demografiya tahlili, pik soatlar, navbat nazorati va konversiyani oshirish.",
          stats: "+22% konversiya · Optimal shtat",
          cta: "Retail bo'limi",
          href: "/solutions/retail",
          image: "/images/retail-atrium.jpg",
          imageAlt: "Zamonaviy savdo markazi atriumi va mijozlar oqimi",
        },
        {
          index: "SYSTEM 03 / HoReCa",
          title: "Pik soatlarda barqaror xizmat.",
          subtitle:
            "Restoran va kafelarda mijoz hamda xodimlar oqimi, stol bandligi va servis tezligini nazorat qilish.",
          stats: "+30% o'tkazuvchanlik · −40% shikoyat",
          cta: "HoReCa bo'limi",
          href: "/solutions/horeca",
          image: "/images/horeca-dining.jpg",
          imageAlt: "Zamonaviy restoran zali va xizmat ko'rsatish jarayoni",
        },
      ],
      trust: {
        eyebrow: "O'ZBEKISTONDA ISHONCHLI HAMKORLAR VA QO'LLAB-QUVVATLASH",
        clients: SHARED_CLIENTS,
        pillars: [
          {
            title: "Ishonchli hamkor",
            description: "5+ yillik tajriba va yuqori sifat kafolati",
          },
          {
            title: "Tez joriy etish",
            description: "Loyihalarni qisqa muddatda ishga tushirish",
          },
          {
            title: "24/7 qo'llab-quvvatlash",
            description: "Doimiy texnik yordam va monitoring",
          },
        ],
      },
      cta: {
        heading: "Aniq ko'rishga tayyormisiz?",
        button: "Biz bilan bog'lanish",
        guarantees: "24 soatda javob · Bepul konsultatsiya · Individual yechim",
      },
    },
    about: {
      hero: {
        headlineLines: ["Sanoatning kelajagini", "yaratmoqdamiz."],
        subtitle:
          "Har bir korxonani yuqori aniqlikdagi AI kuzatuv texnologiyasi bilan aqlli qilamiz.",
      },
      mission: {
        index: "01 / MISSIYA",
        statement:
          "Har bir ishlab chiqarish, savdo va xizmat nuqtasiga intellektual ko'rish imkonini yetkazish.",
        body: "Onvision: ish samaradorligini oshirish, xavfsizlikni mustahkamlash va barqaror ishlab chiqarishga erishish uchun zamonaviy AI va kompyuter ko'rishi tizimlarini yaratuvchi texnologik kompaniya.",
        goal: "Maqsad: kelajakning aqlli fabrikalarini yaratish.",
        metrics: [
          { value: "5+", label: "Yillik tajriba" },
          { value: "50+", label: "Mijozlar" },
          { value: "20+", label: "Mutaxassislar" },
          { value: "100+", label: "Loyihalar" },
        ],
      },
      principles: {
        index: "02 / QADRIYATLAR",
        items: [
          {
            num: "01",
            title: "Maqsadga yo'nalganlik",
            description:
              "Har bir loyihada aniq maqsadlar qo'yib, mijozlarning real biznes natijalariga e'tibor qaratamiz.",
          },
          {
            num: "02",
            title: "Innovatsiya",
            description:
              "Eng so'nggi AI va kompyuter ko'rishi texnologiyalarini qo'llab, sanoat standartlarini yaratamiz.",
          },
          {
            num: "03",
            title: "Hamkorlik",
            description:
              "Mijozlar bilan uzoq muddatli muhandislik hamkorligini o'rnatib, ularning muvaffaqiyatiga hissa qo'shamiz.",
          },
          {
            num: "04",
            title: "Xavfsizlik",
            description:
              "Ma'lumotlar xavfsizligi va maxfiyligini ta'minlash bizning ustuvor vazifamiz.",
          },
        ],
      },
      leadership: {
        index: "03 / JAMOA",
        leaders: [
          {
            code: "01 / CEO",
            initials: "SX",
            name: "Sherzod Xo'shboqov",
            role: "CEO va Hammuassis",
            note: "Strategiya, korporativ hamkorlik va IT Park rezidenti boshqaruvi.",
          },
          {
            code: "02 / CTO",
            initials: "MT",
            name: "Murat Tatibayev",
            role: "CTO va Hammuassis",
            note: "14+ yillik Fullstack va tizim arxitekturasi tajribasi.",
          },
        ],
        disciplines: [
          {
            title: "AI mutaxassislari",
            description: "Sun'iy intellekt va mashinaviy o'qitish bo'yicha tajribali jamoa.",
          },
          {
            title: "Muhandislar",
            description: "Murakkab texnik yechimlarni ishlab chiqish va joriy etish professionallari.",
          },
          {
            title: "Tahlilchilar",
            description: "Sanoat jarayonlari va biznes talablarini chuqur tushunadigan analitiklar.",
          },
          {
            title: "Dizaynerlar",
            description: "Foydalanuvchi tajribasini birinchi o'ringa qo'yadigan UX/UI dizaynerlar.",
          },
        ],
      },
      cta: {
        heading: "Jamoamiz bilan tanishing.",
        button: "Aloqaga chiqish",
      },
    },
    solutions: {
      eyebrow: "INDEX / YECHIMLAR",
      headlineLines: ["Har bir soha uchun", "AI yechimlar."],
      subtitle:
        "Biznesingizga mos ssenariyni tanlang va AI monitoring natijalarini ko'ring.",
      openLabel: "Bo'limni ochish",
      plates: [
        {
          num: "01",
          title: "Ishlab chiqarish",
          description: "Uskuna, sifat nazorati, xavfsizlik (PPE) va OEE samaradorligi.",
          href: "/solutions/manufacture",
          image: "/images/hero-factory.jpg",
          imageAlt: "Sanoat zavodi va ishlab chiqarish liniyasi",
        },
        {
          num: "02",
          title: "Retail",
          description: "Mijozlar oqimi, navbat, xavfsizlik, planogramma va savdo tahlili.",
          href: "/solutions/retail",
          image: "/images/retail-atrium.jpg",
          imageAlt: "Savdo markazi ichki ko'rinishi",
        },
        {
          num: "03",
          title: "HoReCa",
          description: "Restoran va kafelarda xodim/mijoz oqimi, stol bandligi va navbat tahlili.",
          href: "/solutions/horeca",
          image: "/images/horeca-dining.jpg",
          imageAlt: "Zamonaviy restoran zali",
        },
      ],
      bottomPrompt: "Qaysi yechim biznesingizga mos kelishini bilmayapsizmi?",
      bottomCta: "Bepul konsultatsiyani belgilang",
    },
    manufacture: {
      hero: {
        index: "SYSTEM 01 / ISHLAB CHIQARISH",
        headline: "Ishlab chiqarish analitikasi.",
        subtitle:
          "Uskuna, sifat va xavfsizlikni real vaqtda kuzatib, OEE ni oshiring va to'xtashlarni kamaytiring.",
        primaryCta: "Mutaxassis bilan gaplashish",
        secondaryCta: "Imkoniyatlar",
        rawLabel: "XOM CCTV",
        aiLabel: "ONVISION AI",
        ppeTag: "PPE_OK · 0.99",
        defectTag: "DEFECT · 0.96",
        dragHint: "Taqqoslash uchun suring",
      },
      metrics: [
        { value: "+25–35%", label: "Ishlab chiqarish oshadi", detail: "Yuqori OEE va smena unumdorligi" },
        { value: "−30%", label: "Kamroq brak", detail: "Erta aniqlash orqali qayta ishlash kamayadi" },
        { value: "−20%", label: "Kamroq to'xtash", detail: "Prediktiv servis va rejasiz to'xtashlar nazorati" },
      ],
      capabilitiesIndex: "01–08 / ASOSIY IMKONIYATLAR",
      capabilities: [
        { num: "01", title: "Xavfsizlik nazorati", description: "SIZ (PPE) talablariga rioya etilishi va xavfli harakatlarni aniqlaymiz." },
        { num: "02", title: "Uskuna ishlash vaqti analitikasi", description: "Har bir stansiya bo'yicha to'xtash sabablari va unumdorlik tendensiyalari." },
        { num: "03", title: "AI defekt deteksiyasi", description: "Kompyuter ko'rishi orqali brakni erta aniqlash va yo'qotishlarni kamaytirish." },
        { num: "04", title: "Jarayon KPI dashboardlari", description: "OEE, sikl va brak ko'rsatkichlari real vaqt rejimida." },
        { num: "05", title: "Raqamli izlanish", description: "Tekshiruv jurnallari va ishlab chiqarish yozuvlarini xavfsiz saqlash." },
        { num: "06", title: "Prediktiv servis", description: "Nosozliklarni oldindan aytib, xizmat oynalarini rejalash." },
        { num: "07", title: "Hodisa ogohlantirishlari", description: "Anomaliya va xavfsizlik buzilishi haqida zudlik bilan xabar." },
        { num: "08", title: "O'tkazuvchanlikni optimallashtirish", description: "Liniyalarni muvozanatlab, tiqilishlarni yo'qotish." },
      ],
      cta: {
        heading: "Aqlli ishlab chiqarishni boshlang.",
        subtitle: "Jarayonlarni tahlil qilib, bir necha haftada pilotni ishga tushiramiz.",
        button: "Loyihani muhokama qilish",
      },
    },
    retail: {
      hero: {
        index: "SYSTEM 02 / RETAIL",
        headline: "Retail analitikasi.",
        subtitle: "Mijoz oqimi, navbat va savdo konversiyasini bilib, daromadni oshiring.",
        primaryCta: "Qo'ng'iroqni belgilash",
        secondaryCta: "Imkoniyatlar",
        queueTag: "QUEUE · 04",
        zoneTag: "ZONE_A",
      },
      metrics: [
        { value: "+22%", label: "Konversiya o'sishi", detail: "Trafik ma'lumotlari asosida shtat va joylashuv yaxshilanadi" },
        { value: "Optimal", label: "Xodimlar grafigi", detail: "Real oqimga moslashtirilgan jadval navbatni qisqartiradi" },
      ],
      capabilitiesIndex: "01–06 / ASOSIY FUNKSIYALAR",
      capabilities: [
        { num: "01", title: "Mijoz oqimi analitikasi", description: "Kirish-chiqish va zona bo'yicha konversiyani o'lchaymiz." },
        { num: "02", title: "Navbat va kutish vaqti kuzatuvi", description: "Navbat SLA dan oshsa, darhol ogohlantirish olasiz." },
        { num: "03", title: "Savdo va trafik insaytlari", description: "Marketing, trafik va savdoni soatlik bog'laymiz." },
        { num: "04", title: "CV bilan yo'qotishlarning oldini olish", description: "Savdo zalida va kassada shubhali harakatlarni aniqlaymiz." },
        { num: "05", title: "Raf va planogramma nazorati", description: "Out-of-stock va noto'g'ri joylashuvni kuzatamiz." },
        { num: "06", title: "Kampaniya samaradorligi", description: "Zona, vaqt va aksiya bo'yicha o'sishni o'lchaymiz." },
      ],
      cta: {
        heading: "Do'konlarni optimallashtirishga tayyormisiz?",
        button: "Konsultatsiya buyurtma qilish",
      },
    },
    horeca: {
      hero: {
        index: "SYSTEM 03 / HoReCa",
        headline: "HoReCa analitikasi.",
        subtitle: "Mijoz va xodim oqimini kuzating, navbatlarni qisqartiring va servis sifatini barqaror qiling.",
        primaryCta: "Demo so'rash",
        secondaryCta: "Imkoniyatlar",
        tableTag: "T-08 · BAND",
        barTag: "BAR · 03",
      },
      metricsIndex: "SYSTEM 03 / HoReCa · BIZNES TA'SIRI",
      metrics: [
        { value: "+30%", label: "Ko'proq mehmonlarga xizmat", detail: "Joylashtirish va stol almashinuvi tezlashadi" },
        { value: "−40%", label: "Kamroq navbat shikoyati", detail: "Pik paytlarda qisqa navbat va silliq servis" },
      ],
      capabilities: [
        { num: "01", title: "Xodim oqimini kuzatish", description: "Jonli shtat ko'rsatkichlari, yuklamani muvozanatlash va bekor turishni kamaytirish." },
        { num: "02", title: "Navbat va stol bandligi analitikasi", description: "Tiqilishlarni aniqlash, kutish vaqtini taxmin qilish va joylashuvni optimallashtirish." },
        { num: "03", title: "Servis sifati ko'rsatkichlari", description: "Xizmat tezligini kuzatish va mehmon qoniqishiga ta'sir qiluvchi omillar." },
        { num: "04", title: "AI bilan samaradorlik", description: "Samarasiz nuqtalarni topib, operatsion xarajatlarni qisqartirish." },
      ],
      cta: {
        heading: "Servisingizni yaxshilashga tayyormisiz?",
        button: "Biz bilan bog'laning",
      },
    },
    contact: {
      index: "01 / ALOQA",
      headlineLines: ["Loyihangizni", "muhokama qilaylik."],
      subtitle: "Bepul konsultatsiya yoki pilot demo uchun so'rov qoldiring.",
      labels: {
        phone: "TELEFON",
        email: "EMAIL",
        office: "MANZIL",
        website: "VEB-SAYT",
        hours: "ISH VAQTI",
      },
      form: {
        nameLabel: "Ism *",
        namePlaceholder: "Ismingizni kiriting",
        emailLabel: "Email *",
        emailPlaceholder: "name@company.uz",
        phoneLabel: "Telefon *",
        phonePlaceholder: "+998 90 123 45 67",
        companyLabel: "Kompaniya",
        companyPlaceholder: "Kompaniya nomi (ixtiyoriy)",
        messageLabel: "Xabar *",
        messagePlaceholder: "Kameralaringiz yoki vazifangiz haqida yozing...",
        submit: "Xabar yuborish",
        privacyNote: "24 soat ichida javob beramiz · Ma'lumotlaringiz maxfiy saqlanadi",
        successTitle: "So'rovingiz qabul qilindi.",
        successBody: "Demo rejimida forma yuborildi. Real ishga tushirishda so'rov bevosita onvisionteam@gmail.com va Telegram botga boradi.",
        sendAnother: "Yana xabar yuborish",
      },
      map: {
        officeLabel: "Onvision ofisi",
        directionsLabel: "Yo'lni ko'rish",
      },
    },
  },

  en: {
    locale: "en",
    htmlLang: "en",
    nav: {
      home: "Home",
      solutions: "Solutions",
      solutionsOverview: "All Systems",
      manufacture: "Manufacture",
      manufactureSub: "Quality control, PPE safety & OEE",
      retail: "Retail",
      retailSub: "Foot traffic, queues & conversion",
      horeca: "HoReCa",
      horecaSub: "Occupancy, queues & service speed",
      about: "About",
      contact: "Contact",
      demoCta: "Demo",
      toggleThemeLight: "Switch to light theme",
      toggleThemeDark: "Switch to dark theme",
      openMenu: "Open menu",
      closeMenu: "Close menu",
    },
    shared: {
      scroll: "Scroll",
      phone: "+998 97 400 70 90",
      email: "onvisionteam@gmail.com",
      website: "https://www.onvision.uz",
      address: "199A Parkent St, Mirzo Ulugbek, Tashkent",
      addressShort: "199A Parkent St, Tashkent",
      coordinates: "41.3260° N, 69.3209° E",
      hoursLabel: "Working Hours",
      hoursMonFri: "Mon–Fri 09:00–18:00",
      hoursSat: "Sat 10:00–14:00",
      hoursSun: "Sun Closed",
      directionsUrl: "https://maps.google.com/?q=41.3259897,69.3208893",
      copyright: "© 2026 Onvision LLC · Tashkent",
      footerTagline:
        "Digital monitoring and analytics platform powered by artificial intelligence and computer vision.",
    },
    meta: {
      home: {
        title: "Onvision - Digital Monitoring and Analysis Platform",
        description:
          "Onvision is an AI and computer vision platform for real-time monitoring, analytics, and automated reporting.",
      },
      about: {
        title: "About Onvision - AI & Computer Vision in Uzbekistan",
        description:
          "Onvision builds AI video analytics and monitoring solutions for manufacturing, retail, and HoReCa.",
      },
      solutions: {
        title: "Onvision Solutions - AI Video Analytics",
        description:
          "Ready-to-deploy computer vision solutions for manufacturing, retail, and HoReCa.",
      },
      manufacture: {
        title: "AI Manufacturing Monitoring - Onvision",
        description:
          "Quality control, workplace safety, and equipment efficiency monitored in real time.",
      },
      retail: {
        title: "AI Retail Analytics - Onvision",
        description:
          "People counting, queues, loss prevention, and conversion insights with computer vision.",
      },
      horeca: {
        title: "AI Video Analytics for HoReCa - Onvision",
        description:
          "Monitor queues, table occupancy, and staff performance in restaurants and cafes.",
      },
      contact: {
        title: "Contact Onvision - Consultation & Demo",
        description:
          "Request a consultation or tailored pilot demo for your facility.",
      },
    },
    home: {
      hero: {
        headlineLines: ["Vision", "without noise."],
        subtitle: "Real-time AI inspection on the cameras you already own.",
        primaryCta: "Free consultation",
        secondaryCta: "Watch demo",
        bracketLabel: "L-03 · 0.99",
      },
      about: {
        index: "01 / ABOUT",
        heading: "Strengthening business with quiet, continuous vision.",
        body: "We build smart cameras, AI analytics, and automated monitoring systems. Our goal: process automation, early error detection, higher quality, and stronger safety.",
        bullets: [
          "Real-time monitoring and analysis",
          "AI-powered operations",
          "Data-driven decisions",
          "Security and privacy guarantee",
        ],
        metrics: [
          { value: "5+", label: "Years", detail: "Proven expertise" },
          { value: "+25%", label: "Cost savings", detail: "Operational savings" },
          { value: "99%", label: "Quality control", detail: "Inspection accuracy" },
          { value: "50+", label: "Clients", detail: "Active deployments" },
        ],
        cta: "About Onvision",
      },
      shutter: {
        index: "02 / HOW IT WORKS",
        steps: [
          {
            num: "01",
            title: "Raw CCTV",
            caption: "Connect existing RTSP/ONVIF cameras in minutes with zero hardware replacement.",
            status: "RAW FEED",
            telemetry: "CAM_03 · 1080P · 30 FPS · RTSP",
          },
          {
            num: "02",
            title: "AI Vision",
            caption: "Computer vision detects PPE compliance, defects, queues, and anomalies in real time.",
            status: "INFERENCE ACTIVE",
            telemetry: "MODEL_CV · 14 MS · 2 OBJECTS",
          },
          {
            num: "03",
            title: "Instant Alert",
            caption: "Critical events trigger immediate snapshot alerts to Telegram and your dashboard.",
            status: "ALERT SENT",
            telemetry: "CAM_03 · 16:42 · TELEGRAM / DASHBOARD",
          },
        ],
        tagWorker: "PPE_OK · 0.98",
        tagDefect: "DEFECT_02 · 0.96",
        alertBanner: "LINE_03 · Defect flagged · 16:42 · Snapshot attached",
      },
      industries: [
        {
          index: "SYSTEM 01 / MANUFACTURE",
          title: "Inspect every line.",
          subtitle:
            "Real-time monitoring of staff and production lines, AI quality control, and early defect detection.",
          stats: "+25–35% efficiency · −30% defects",
          cta: "Explore manufacture",
          href: "/solutions/manufacture",
          image: "/images/manufacture-conveyor.jpg",
          imageAlt: "Modern manufacturing conveyor line and technicians",
        },
        {
          index: "SYSTEM 02 / RETAIL",
          title: "Measure flow. Remove friction.",
          subtitle:
            "Non-intrusive spatial intelligence deployed across complex commercial environments without dedicated hardware.",
          stats: "+22% conversion · Optimal staffing",
          cta: "Explore retail",
          href: "/solutions/retail",
          image: "/images/retail-atrium.jpg",
          imageAlt: "Contemporary shopping mall atrium and escalators",
        },
        {
          index: "SYSTEM 03 / HoReCa",
          title: "Predictable service at peak.",
          subtitle:
            "Track guest and staff flow, table occupancy, and service speed across restaurants and cafes.",
          stats: "+30% throughput · −40% wait complaints",
          cta: "Explore HoReCa",
          href: "/solutions/horeca",
          image: "/images/horeca-dining.jpg",
          imageAlt: "Contemporary restaurant dining room during evening service",
        },
      ],
      trust: {
        eyebrow: "TRUSTED & BACKED IN UZBEKISTAN",
        clients: SHARED_CLIENTS,
        pillars: [
          {
            title: "Reliable Partner",
            description: "5+ years of experience and high quality guarantee",
          },
          {
            title: "Fast Implementation",
            description: "Project launch in short terms",
          },
          {
            title: "24/7 Support",
            description: "Continuous technical assistance and monitoring",
          },
        ],
      },
      cta: {
        heading: "Ready to see clearly?",
        button: "Contact us",
        guarantees: "24h Response · Free Consultation · Custom Solution",
      },
    },
    about: {
      hero: {
        headlineLines: ["Creating the future", "of industry."],
        subtitle: "Making every enterprise smart through high-precision vision.",
      },
      mission: {
        index: "01 / MISSION",
        statement:
          "Delivering intelligent visual oversight to every factory, store, and kitchen.",
        body: "Onvision is a technology company specializing in elevating production efficiency and safety through modern AI and computer vision.",
        goal: "Goal: creating smart factories of the future.",
        metrics: [
          { value: "5+", label: "Years experience" },
          { value: "50+", label: "Clients" },
          { value: "20+", label: "Specialists" },
          { value: "100+", label: "Deployments" },
        ],
      },
      principles: {
        index: "02 / PRINCIPLES",
        items: [
          {
            num: "01",
            title: "Goal Orientation",
            description: "Clear targets tied to measurable business results.",
          },
          {
            num: "02",
            title: "Innovation",
            description: "Practical AI and computer vision setting new standards.",
          },
          {
            num: "03",
            title: "Collaboration",
            description: "Long-term engineering partnership with every client.",
          },
          {
            num: "04",
            title: "Security",
            description: "Strict data privacy and on-premise readiness.",
          },
        ],
      },
      leadership: {
        index: "03 / TEAM",
        leaders: [
          {
            code: "01 / CEO",
            initials: "SK",
            name: "Sherzod Khushbokov",
            role: "CEO & Co-Founder",
            note: "Strategy, enterprise partnerships, and IT Park resident leadership.",
          },
          {
            code: "02 / CTO",
            initials: "MT",
            name: "Murat Tatibaev",
            role: "CTO & Co-Founder",
            note: "14+ years in fullstack development and systems architecture.",
          },
        ],
        disciplines: [
          {
            title: "AI Specialists",
            description: "Computer vision, deep learning, and model deployment.",
          },
          {
            title: "Engineers",
            description: "Industrial systems, edge integration, and reliable infrastructure.",
          },
          {
            title: "Analysts",
            description: "Operational workflows, KPI design, and spatial telemetry.",
          },
          {
            title: "Designers",
            description: "Human-centered UX/UI interfaces for clarity under pressure.",
          },
        ],
      },
      cta: {
        heading: "Meet our team.",
        button: "Contact",
      },
    },
    solutions: {
      eyebrow: "INDEX / SYSTEMS",
      headlineLines: ["AI solutions for", "every environment."],
      subtitle:
        "Select an industry to see real deployments and measurable outcomes.",
      openLabel: "Open system",
      plates: [
        {
          num: "01",
          title: "Manufacture",
          description: "Equipment, quality control, PPE safety & OEE.",
          href: "/solutions/manufacture",
          image: "/images/hero-factory.jpg",
          imageAlt: "Industrial manufacturing hall",
        },
        {
          num: "02",
          title: "Retail",
          description: "Foot traffic, queues, loss prevention & planogram.",
          href: "/solutions/retail",
          image: "/images/retail-atrium.jpg",
          imageAlt: "Modern retail atrium",
        },
        {
          num: "03",
          title: "HoReCa",
          description: "Guest & staff flow, table turnover & peak queues.",
          href: "/solutions/horeca",
          image: "/images/horeca-dining.jpg",
          imageAlt: "Contemporary restaurant dining room",
        },
      ],
      bottomPrompt: "Not sure which system fits your facility?",
      bottomCta: "Book a free consultation",
    },
    manufacture: {
      hero: {
        index: "SYSTEM 01 / MANUFACTURE",
        headline: "Manufacturing Analytics.",
        subtitle: "Equipment, quality, and safety monitored in real time.",
        primaryCta: "Talk to an expert",
        secondaryCta: "See capabilities",
        rawLabel: "RAW CCTV",
        aiLabel: "ONVISION AI",
        ppeTag: "PPE_OK · 0.99",
        defectTag: "DEFECT · 0.96",
        dragHint: "Drag to compare",
      },
      metrics: [
        { value: "+25–35%", label: "Productivity lift", detail: "Higher OEE and more output per shift" },
        { value: "−30%", label: "Quality incidents down", detail: "Fewer defects via early detection" },
        { value: "−20%", label: "Downtime reduced", detail: "Lower unplanned stoppages with predictive actions" },
      ],
      capabilitiesIndex: "01–08 / KEY CAPABILITIES",
      capabilities: [
        { num: "01", title: "Worker safety monitoring", description: "Detect PPE compliance and unsafe behavior on the shop floor." },
        { num: "02", title: "Machine uptime analytics", description: "Track downtime reasons and performance trends for each station." },
        { num: "03", title: "AI defect detection", description: "Spot defects early with computer vision and reduce scrap." },
        { num: "04", title: "Process KPI dashboards", description: "View OEE, cycle times, and scrap rates in real time." },
        { num: "05", title: "Digital traceability", description: "Store inspection logs and production records securely." },
        { num: "06", title: "Predictive maintenance", description: "Forecast failures and plan service windows before downtime." },
        { num: "07", title: "Incident alerts", description: "Instant notifications for anomalies and safety breaches." },
        { num: "08", title: "Throughput optimization", description: "Balance lines and remove bottlenecks to stabilize output." },
      ],
      cta: {
        heading: "Start smart manufacturing.",
        subtitle: "We audit your process and launch a pilot in weeks.",
        button: "Discuss a project",
      },
    },
    retail: {
      hero: {
        index: "SYSTEM 02 / RETAIL",
        headline: "Retail Analytics.",
        subtitle: "Understand foot traffic, queues, and conversion to grow revenue.",
        primaryCta: "Book a call",
        secondaryCta: "See capabilities",
        queueTag: "QUEUE · 04",
        zoneTag: "ZONE_A",
      },
      metrics: [
        { value: "+22%", label: "Conversion uplift", detail: "Better staffing and layout decisions from traffic insights" },
        { value: "Optimal", label: "Optimized staffing", detail: "Schedules match real hourly footfall to cut queues" },
      ],
      capabilitiesIndex: "01–06 / KEY CAPABILITIES",
      capabilities: [
        { num: "01", title: "Customer flow analytics", description: "Measure entries, exits, and conversion by zone." },
        { num: "02", title: "Queue and wait-time tracking", description: "Receive alerts when queues exceed your SLA." },
        { num: "03", title: "Sales-to-traffic insights", description: "Correlate marketing, traffic, and sales by hour." },
        { num: "04", title: "Loss prevention with CV", description: "Detect suspicious behaviors in aisles and at checkout." },
        { num: "05", title: "Shelf and planogram control", description: "Track out-of-stock items and planogram compliance." },
        { num: "06", title: "Campaign performance", description: "See uplift by zone, time, and promotion." },
      ],
      cta: {
        heading: "Ready to optimize your stores?",
        button: "Book a consultation",
      },
    },
    horeca: {
      hero: {
        index: "SYSTEM 03 / HoReCa",
        headline: "HoReCa Analytics.",
        subtitle: "Track guest and staff flow, cut queues, keep service predictable.",
        primaryCta: "Book a demo",
        secondaryCta: "See capabilities",
        tableTag: "T-08 · OCCUPIED",
        barTag: "BAR · 03",
      },
      metricsIndex: "SYSTEM 03 / HORECA · BUSINESS IMPACT",
      metrics: [
        { value: "+30%", label: "Higher guest throughput", detail: "Optimized seating and faster table turns" },
        { value: "−40%", label: "Fewer wait-time complaints", detail: "Shorter queues and smoother service at peak hours" },
      ],
      capabilities: [
        { num: "01", title: "Staff flow tracking", description: "See live staffing, balance workload, and cut idle time." },
        { num: "02", title: "Queue and occupancy analytics", description: "Detect bottlenecks, predict wait times, and optimize seating." },
        { num: "03", title: "Service quality insights", description: "Track service speed and understand what drives guest satisfaction." },
        { num: "04", title: "AI efficiency improvements", description: "Spot inefficiencies and reduce operational costs with data-driven actions." },
      ],
      cta: {
        heading: "Ready to upgrade your service?",
        button: "Contact us",
      },
    },
    contact: {
      index: "01 / CONTACT",
      headlineLines: ["Let's discuss", "your facility."],
      subtitle: "Request a free consultation or tailored pilot demo.",
      labels: {
        phone: "PHONE",
        email: "EMAIL",
        office: "OFFICE",
        website: "WEBSITE",
        hours: "HOURS",
      },
      form: {
        nameLabel: "Name *",
        namePlaceholder: "Enter your name",
        emailLabel: "Email *",
        emailPlaceholder: "name@company.uz",
        phoneLabel: "Phone *",
        phonePlaceholder: "+998 90 123 45 67",
        companyLabel: "Company",
        companyPlaceholder: "Company name (optional)",
        messageLabel: "Message *",
        messagePlaceholder: "Tell us about your cameras or goals...",
        submit: "Send message",
        privacyNote: "Response within 24 hours · Encrypted & confidential",
        successTitle: "Request received.",
        successBody: "Demo mode submission confirmed. In production, this sends directly to onvisionteam@gmail.com and Telegram alerts.",
        sendAnother: "Send another message",
      },
      map: {
        officeLabel: "Onvision Office",
        directionsLabel: "Get directions",
      },
    },
  },

  ru: {
    locale: "ru",
    htmlLang: "ru",
    nav: {
      home: "Главная",
      solutions: "Решения",
      solutionsOverview: "Все решения",
      manufacture: "Производство",
      manufactureSub: "Контроль качества, СИЗ и OEE",
      retail: "Ритейл",
      retailSub: "Трафик, очереди и конверсия",
      horeca: "HoReCa",
      horecaSub: "Загрузка зала и скорость сервиса",
      about: "О нас",
      contact: "Контакты",
      demoCta: "Демо",
      toggleThemeLight: "Включить светлую тему",
      toggleThemeDark: "Включить темную тему",
      openMenu: "Открыть меню",
      closeMenu: "Закрыть меню",
    },
    shared: {
      scroll: "Вниз",
      phone: "+998 97 400 70 90",
      email: "onvisionteam@gmail.com",
      website: "https://www.onvision.uz",
      address: "Ташкент, Мирзо-Улугбекский район, ул. Паркент, 199A",
      addressShort: "ул. Паркент, 199A, Ташкент",
      coordinates: "41.3260° N, 69.3209° E",
      hoursLabel: "График работы",
      hoursMonFri: "Пн–Пт 09:00–18:00",
      hoursSat: "Сб 10:00–14:00",
      hoursSun: "Вс выходной",
      directionsUrl: "https://maps.google.com/?q=41.3259897,69.3208893",
      copyright: "© 2026 ООО «Onvision» · Ташкент",
      footerTagline:
        "Цифровая платформа мониторинга и анализа на основе искусственного интеллекта и компьютерного зрения.",
    },
    meta: {
      home: {
        title: "Onvision - Цифровая платформа мониторинга и анализа",
        description:
          "Onvision: платформа мониторинга, аналитики и автоматизированных отчетов на основе AI и компьютерного зрения.",
      },
      about: {
        title: "О компании Onvision - AI и компьютерное зрение",
        description:
          "Onvision разрабатывает AI-видеоаналитику и системы мониторинга для производства, ритейла и HoReCa.",
      },
      solutions: {
        title: "Решения Onvision - AI видеоаналитика для бизнеса",
        description:
          "Готовые AI-решения на базе компьютерного зрения: производство, ритейл и HoReCa.",
      },
      manufacture: {
        title: "AI мониторинг производства - Onvision",
        description:
          "Контроль качества, безопасность труда и эффективность оборудования в реальном времени.",
      },
      retail: {
        title: "AI аналитика для ритейла - Onvision",
        description:
          "Подсчет посетителей, очереди, предотвращение потерь и рост конверсии с компьютерным зрением.",
      },
      horeca: {
        title: "AI видеоаналитика для HoReCa - Onvision",
        description:
          "Контроль очередей, загрузки залов и работы персонала в ресторанах и кафе.",
      },
      contact: {
        title: "Связаться с Onvision - консультация и демо",
        description:
          "Оставьте заявку на консультацию или пилотное демо для вашего объекта.",
      },
    },
    home: {
      hero: {
        headlineLines: ["Зрение", "без шума."],
        subtitle: "AI-инспекция в реальном времени на камерах, которые у вас уже есть.",
        primaryCta: "Бесплатная консультация",
        secondaryCta: "Смотреть демо",
        bracketLabel: "L-03 · 0.99",
      },
      about: {
        index: "01 / О НАС",
        heading: "Усиливаем бизнес тихим и непрерывным зрением.",
        body: "Мы создаем умные камеры, AI-аналитику и автоматизированные системы мониторинга. Наша цель: автоматизация процессов, раннее обнаружение ошибок, повышение качества и безопасности.",
        bullets: [
          "Мониторинг и анализ в реальном времени",
          "Операции на основе искусственного интеллекта",
          "Решения на основе данных",
          "Гарантия безопасности и конфиденциальности",
        ],
        metrics: [
          { value: "5+", label: "Лет опыта", detail: "Подтвержденная экспертиза" },
          { value: "+25%", label: "Экономия расходов", detail: "Операционные затраты" },
          { value: "99%", label: "Контроль качества", detail: "Точность анализа" },
          { value: "50+", label: "Клиентов", detail: "Активные внедрения" },
        ],
        cta: "Узнать больше о нас",
      },
      shutter: {
        index: "02 / КАК ЭТО РАБОТАЕТ",
        steps: [
          {
            num: "01",
            title: "Обычная камера",
            caption: "Подключаем существующие RTSP/ONVIF камеры без замены оборудования.",
            status: "ИСХОДНЫЙ ПОТОК",
            telemetry: "CAM_03 · 1080P · 30 FPS · RTSP",
          },
          {
            num: "02",
            title: "AI-анализ",
            caption: "Компьютерное зрение фиксирует СИЗ, брак, очереди и аномалии в реальном времени.",
            status: "АНАЛИЗ АКТИВЕН",
            telemetry: "MODEL_CV · 14 МС · 2 ОБЪЕКТА",
          },
          {
            num: "03",
            title: "Мгновенный алерт",
            caption: "Критическое событие со снимком сразу уходит в Telegram и на дашборд.",
            status: "АЛЕРТ ОТПРАВЛЕН",
            telemetry: "CAM_03 · 16:42 · TELEGRAM / DASHBOARD",
          },
        ],
        tagWorker: "PPE_OK · 0.98",
        tagDefect: "DEFECT_02 · 0.96",
        alertBanner: "LINE_03 · Дефект зафиксирован · 16:42 · Снимок приложен",
      },
      industries: [
        {
          index: "SYSTEM 01 / ПРОИЗВОДСТВО",
          title: "Контроль каждой линии.",
          subtitle:
            "Мониторинг сотрудников и производственных линий в реальном времени, AI-контроль качества и раннее выявление брака.",
          stats: "+25–35% эффективность · −30% брак",
          cta: "Подробнее о производстве",
          href: "/solutions/manufacture",
          image: "/images/manufacture-conveyor.jpg",
          imageAlt: "Современная производственная линия и конвейер",
        },
        {
          index: "SYSTEM 02 / РИТЕЙЛ",
          title: "Измеряйте поток. Убирайте очереди.",
          subtitle:
            "Пространственная аналитика для торговых залов: подсчет трафика, очереди и рост конверсии без нового железа.",
          stats: "+22% конверсия · Оптимальный штат",
          cta: "Подробнее о ритейле",
          href: "/solutions/retail",
          image: "/images/retail-atrium.jpg",
          imageAlt: "Атриум современного торгового центра",
        },
        {
          index: "SYSTEM 03 / HoReCa",
          title: "Предсказуемый сервис в пик.",
          subtitle:
            "Анализ потока гостей и персонала, занятости столов и скорости обслуживания в ресторанах и кафе.",
          stats: "+30% пропускная способность · −40% жалоб",
          cta: "Подробнее о HoReCa",
          href: "/solutions/horeca",
          image: "/images/horeca-dining.jpg",
          imageAlt: "Зал современного ресторана в вечернее время",
        },
      ],
      trust: {
        eyebrow: "КЛИЕНТЫ, КОТОРЫЕ НАМ ДОВЕРЯЮТ",
        clients: SHARED_CLIENTS,
        pillars: [
          {
            title: "Надежный партнер",
            description: "5+ лет опыта и гарантия высокого качества",
          },
          {
            title: "Быстрое внедрение",
            description: "Запуск проектов в короткие сроки",
          },
          {
            title: "Поддержка 24/7",
            description: "Постоянная техническая помощь и мониторинг",
          },
        ],
      },
      cta: {
        heading: "Готовы видеть ясно?",
        button: "Связаться с нами",
        guarantees: "Ответ за 24 часа · Бесплатная консультация · Индивидуальное решение",
      },
    },
    about: {
      hero: {
        headlineLines: ["Создаем будущее", "промышленности."],
        subtitle: "Делаем каждое предприятие умным с помощью высокоточного зрения.",
      },
      mission: {
        index: "01 / МИССИЯ",
        statement:
          "Доставлять интеллектуальный визуальный контроль на каждое производство, магазин и кухню.",
        body: "Onvision: технологическая компания, повышающая эффективность и безопасность предприятий с помощью современного AI и компьютерного зрения.",
        goal: "Цель: создание умных фабрик будущего.",
        metrics: [
          { value: "5+", label: "Лет опыта" },
          { value: "50+", label: "Клиентов" },
          { value: "20+", label: "Специалистов" },
          { value: "100+", label: "Внедрений" },
        ],
      },
      principles: {
        index: "02 / ПРИНЦИПЫ",
        items: [
          {
            num: "01",
            title: "Целеполагание",
            description: "Четкие цели, привязанные к измеримым бизнес-результатам.",
          },
          {
            num: "02",
            title: "Инновации",
            description: "Практичный AI и компьютерное зрение, задающие отраслевые стандарты.",
          },
          {
            num: "03",
            title: "Сотрудничество",
            description: "Долгосрочное инженерное партнерство с каждым клиентом.",
          },
          {
            num: "04",
            title: "Безопасность",
            description: "Строгая конфиденциальность данных и готовность к on-premise.",
          },
        ],
      },
      leadership: {
        index: "03 / КОМАНДА",
        leaders: [
          {
            code: "01 / CEO",
            initials: "ШХ",
            name: "Шерзод Хушбоков",
            role: "CEO и сооснователь",
            note: "Стратегия, корпоративные партнерства и развитие резидента IT Park.",
          },
          {
            code: "02 / CTO",
            initials: "МТ",
            name: "Мурат Татибаев",
            role: "CTO и сооснователь",
            note: "14+ лет в fullstack-разработке и архитектуре систем.",
          },
        ],
        disciplines: [
          {
            title: "AI-специалисты",
            description: "Компьютерное зрение, глубокое обучение и развертывание моделей.",
          },
          {
            title: "Инженеры",
            description: "Промышленные системы, edge-интеграция и надежная инфраструктура.",
          },
          {
            title: "Аналитики",
            description: "Производственные процессы, KPI и пространственная телеметрия.",
          },
          {
            title: "Дизайнеры",
            description: "UX/UI интерфейсы, ставящие ясность и скорость работы на первое место.",
          },
        ],
      },
      cta: {
        heading: "Познакомьтесь с командой.",
        button: "Связаться",
      },
    },
    solutions: {
      eyebrow: "INDEX / РЕШЕНИЯ",
      headlineLines: ["AI-решения для", "каждой отрасли."],
      subtitle: "Выберите отрасль, чтобы увидеть реальные сценарии и измеримый эффект.",
      openLabel: "Открыть решение",
      plates: [
        {
          num: "01",
          title: "Производство",
          description: "Оборудование, контроль качества, безопасность СИЗ и OEE.",
          href: "/solutions/manufacture",
          image: "/images/hero-factory.jpg",
          imageAlt: "Промышленный производственный цех",
        },
        {
          num: "02",
          title: "Ритейл",
          description: "Поток клиентов, очереди, предотвращение потерь и выкладка.",
          href: "/solutions/retail",
          image: "/images/retail-atrium.jpg",
          imageAlt: "Современный торговый атриум",
        },
        {
          num: "03",
          title: "HoReCa",
          description: "Поток гостей и персонала, занятость столов и пиковые очереди.",
          href: "/solutions/horeca",
          image: "/images/horeca-dining.jpg",
          imageAlt: "Современный зал ресторана",
        },
      ],
      bottomPrompt: "Не уверены, какое решение подойдет вашему объекту?",
      bottomCta: "Получить бесплатную консультацию",
    },
    manufacture: {
      hero: {
        index: "SYSTEM 01 / ПРОИЗВОДСТВО",
        headline: "Аналитика производства.",
        subtitle: "Оборудование, качество и безопасность под контролем в реальном времени.",
        primaryCta: "Поговорить со специалистом",
        secondaryCta: "Возможности",
        rawLabel: "RAW CCTV",
        aiLabel: "ONVISION AI",
        ppeTag: "PPE_OK · 0.99",
        defectTag: "DEFECT · 0.96",
        dragHint: "Потяните для сравнения",
      },
      metrics: [
        { value: "+25–35%", label: "Рост продуктивности", detail: "Выше OEE и выпуск за смену" },
        { value: "−30%", label: "Меньше дефектов", detail: "Раннее выявление снижает брак и переделку" },
        { value: "−20%", label: "Сокращение простоев", detail: "Меньше незапланированных остановок" },
      ],
      capabilitiesIndex: "01–08 / КЛЮЧЕВЫЕ ВОЗМОЖНОСТИ",
      capabilities: [
        { num: "01", title: "Контроль безопасности персонала", description: "Фиксируем соблюдение СИЗ и опасное поведение на площадке." },
        { num: "02", title: "Аналитика работы оборудования", description: "Отслеживаем простои и производительность по каждой станции." },
        { num: "03", title: "AI-детекция дефектов", description: "Раннее выявление брака с помощью компьютерного зрения." },
        { num: "04", title: "Дашборды KPI процессов", description: "OEE, время цикла и уровень брака в реальном времени." },
        { num: "05", title: "Цифровая трассируемость", description: "Безопасное хранение журналов проверок и записей." },
        { num: "06", title: "Предиктивное обслуживание", description: "Прогнозируем поломки и планируем сервис до простоя." },
        { num: "07", title: "Оповещения об инцидентах", description: "Мгновенные уведомления об аномалиях и нарушениях." },
        { num: "08", title: "Оптимизация пропускной способности", description: "Балансируем линии и устраняем узкие места." },
      ],
      cta: {
        heading: "Начните умное производство.",
        subtitle: "Проводим аудит процессов и запускаем пилот за несколько недель.",
        button: "Обсудить проект",
      },
    },
    retail: {
      hero: {
        index: "SYSTEM 02 / РИТЕЙЛ",
        headline: "Аналитика ритейла.",
        subtitle: "Понимайте поток покупателей, очереди и конверсию, чтобы расти быстрее.",
        primaryCta: "Записаться на звонок",
        secondaryCta: "Возможности",
        queueTag: "QUEUE · 04",
        zoneTag: "ZONE_A",
      },
      metrics: [
        { value: "+22%", label: "Рост конверсии", detail: "Точное планирование персонала и выкладки по данным о трафике" },
        { value: "Optimal", label: "Оптимальный персонал", detail: "Графики под фактический поток сокращают очереди и простои" },
      ],
      capabilitiesIndex: "01–06 / КЛЮЧЕВЫЕ ФУНКЦИИ",
      capabilities: [
        { num: "01", title: "Аналитика потока покупателей", description: "Измеряем входы, выходы и конверсию по зонам." },
        { num: "02", title: "Отслеживание очередей и ожидания", description: "Алерты, когда очередь превышает SLA." },
        { num: "03", title: "Инсайты продаж и трафика", description: "Связываем маркетинг, трафик и продажи по часам." },
        { num: "04", title: "Предотвращение потерь с CV", description: "Фиксируем подозрительные действия в залах и на кассе." },
        { num: "05", title: "Контроль выкладки и остатков", description: "Следим за out-of-stock и соблюдением планограммы." },
        { num: "06", title: "Эффективность кампаний", description: "Видим прирост по зонам, времени и акциям." },
      ],
      cta: {
        heading: "Готовы оптимизировать магазины?",
        button: "Записаться на консультацию",
      },
    },
    horeca: {
      hero: {
        index: "SYSTEM 03 / HoReCa",
        headline: "Аналитика HoReCa.",
        subtitle: "Отслеживайте поток гостей и персонала, сокращайте очереди, держите качество сервиса.",
        primaryCta: "Записаться на демо",
        secondaryCta: "Возможности",
        tableTag: "T-08 · ЗАНЯТ",
        barTag: "BAR · 03",
      },
      metricsIndex: "SYSTEM 03 / HORECA · БИЗНЕС-ЭФФЕКТ",
      metrics: [
        { value: "+30%", label: "Больше гостей обслужено", detail: "Оптимизированная рассадка и быстрая оборачиваемость столов" },
        { value: "−40%", label: "Меньше жалоб на очереди", detail: "Короткие очереди и ровный сервис в пиковые часы" },
      ],
      capabilities: [
        { num: "01", title: "Мониторинг нагрузки персонала", description: "Живые данные о сменах, баланс загрузки и снижение простоев." },
        { num: "02", title: "Аналитика очередей и столов", description: "Находим узкие места, прогнозируем ожидание и оптимизируем рассадку." },
        { num: "03", title: "Контроль качества обслуживания", description: "Отслеживаем скорость сервиса и факторы удовлетворенности гостей." },
        { num: "04", title: "Оптимизация за счет AI", description: "Выявляем неэффективность и снижаем операционные расходы по данным." },
      ],
      cta: {
        heading: "Готовы улучшить сервис?",
        button: "Связаться с нами",
      },
    },
    contact: {
      index: "01 / КОНТАКТЫ",
      headlineLines: ["Обсудим", "ваш объект."],
      subtitle: "Оставьте заявку на бесплатную консультацию или пилотное демо.",
      labels: {
        phone: "ТЕЛЕФОН",
        email: "EMAIL",
        office: "АДРЕС",
        website: "ВЕБ-САЙТ",
        hours: "ГРАФИК",
      },
      form: {
        nameLabel: "Имя *",
        namePlaceholder: "Введите ваше имя",
        emailLabel: "Email *",
        emailPlaceholder: "name@company.uz",
        phoneLabel: "Телефон *",
        phonePlaceholder: "+998 90 123 45 67",
        companyLabel: "Компания",
        companyPlaceholder: "Название компании (необязательно)",
        messageLabel: "Сообщение *",
        messagePlaceholder: "Расскажите о камерах или задаче...",
        submit: "Отправить сообщение",
        privacyNote: "Ответ в течение 24 часов · Данные конфиденциальны",
        successTitle: "Заявка принята.",
        successBody: "Демо-отправка выполнена. В рабочей версии заявка уходит на onvisionteam@gmail.com и в Telegram.",
        sendAnother: "Отправить еще одно сообщение",
      },
      map: {
        officeLabel: "Офис Onvision",
        directionsLabel: "Показать маршрут",
      },
    },
  },
};
