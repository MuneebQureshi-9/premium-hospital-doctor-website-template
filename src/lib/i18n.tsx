import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "en" | "ur";

interface Translations {
  nav: {
    home: string;
    about: string;
    doctors: string;
    departments: string;
    appointments: string;
    contact: string;
    admin: string;
  };
  hero: {
    titleLine1: string;
    titleLine2: string;
    titleLine3: string;
    subtitle: string;
    offerLine1: string;
    offerLine2: string;
    offerLine3: string;
    offerCopy: string;
    bookBtn: string;
    emergencyLabel: string;
  };
  home: {
    quickFindDoctor: string;
    quickFindDoctorDesc: string;
    quickDepartments: string;
    quickDepartmentsDesc: string;
    quickBook: string;
    quickBookDesc: string;
    quickContact: string;
    quickContactDesc: string;
    aboutEyebrow: string;
    aboutTitle: string;
    aboutCopy: string;
    discoverMore: string;
    servicesEyebrow: string;
    servicesTitle: string;
    servicesCopy: string;
    allDepartments: string;
    faqEyebrow: string;
    faqTitle: string;
    faqSubtitle: string;
  };
  cta: {
    title: string;
    subtitle: string;
    bookNow: string;
  };
  footer: {
    tagline: string;
    visit: string;
    hours: string;
    explore: string;
    follow: string;
    privacy: string;
    rights: string;
  };
  mobileBar: {
    callEmergency: string;
    bookAppointment: string;
  };
}

const dict: Record<Lang, Translations> = {
  en: {
    nav: {
      home: "Home",
      about: "About Us",
      doctors: "Doctors",
      departments: "Departments",
      appointments: "Appointments",
      contact: "Contact",
      admin: "Admin",
    },
    hero: {
      titleLine1: "Your Health.",
      titleLine2: "Our Priority,",
      titleLine3: "from day one.",
      subtitle:
        "Welcome to JS Hospital in DHA Phase 1, Karachi, where compassionate healthcare and patient-focused service come together for you and your family.",
      offerLine1: "Compassionate care,",
      offerLine2: "made personal",
      offerLine3: "for every family",
      offerCopy: "Book your specialist consultation online or reach our 24/7 emergency desk anytime.",
      bookBtn: "Book Appointment",
      emergencyLabel: "24/7 Emergency",
    },
    home: {
      quickFindDoctor: "Find a Doctor",
      quickFindDoctorDesc: "Search specialists and timings.",
      quickDepartments: "Departments",
      quickDepartmentsDesc: "Explore medical services.",
      quickBook: "Book Appointment",
      quickBookDesc: "Schedule your visit online.",
      quickContact: "Contact & Map",
      quickContactDesc: "DHA Phase 1, Karachi.",
      aboutEyebrow: "ABOUT US",
      aboutTitle: "Welcome to JS Hospital",
      aboutCopy:
        "Discover a welcoming, patient-focused healthcare environment designed around accessibility, comfort, and trusted clinical care.",
      discoverMore: "Discover More",
      servicesEyebrow: "SERVICES",
      servicesTitle: "Expert care for every need",
      servicesCopy: "Explore our specialized medical departments, diagnostics, and 24/7 emergency support.",
      allDepartments: "All departments",
      faqEyebrow: "FREQUENTLY ASKED QUESTIONS",
      faqTitle: "Common patient questions",
      faqSubtitle: "Quick answers about appointments, emergency services, diagnostics, and visiting JS Hospital.",
    },
    cta: {
      title: "Let's make your next step simple.",
      subtitle: "Choose your department, preferred doctor, and time slot to request an appointment online.",
      bookNow: "Schedule a visit",
    },
    footer: {
      tagline: "Your Health. Our Priority. Compassionate care in DHA Phase 1, Karachi.",
      visit: "Visit",
      hours: "Hours",
      explore: "Quick Links",
      follow: "Follow",
      privacy: "Privacy Policy",
      rights: "JS Hospital, DHA Phase 1, Karachi. All rights reserved.",
    },
    mobileBar: {
      callEmergency: "Call 24/7",
      bookAppointment: "Book Now",
    },
  },
  ur: {
    nav: {
      home: "ہوم",
      about: "ہمارے بارے میں",
      doctors: "ڈاکٹرز",
      departments: "شعبہ جات",
      appointments: "اپائنٹمنٹ",
      contact: "رابطہ",
      admin: "ایڈمن",
    },
    hero: {
      titleLine1: "آپ کی صحت۔",
      titleLine2: "ہماری ترجیح،",
      titleLine3: "پہلے دن سے۔",
      subtitle:
        "ڈی ایچ اے فیز 1، کراچی میں جے ایس ہسپتال میں خوش آمدید، جہاں آپ اور آپ کے خاندان کے لیے معیاری اور ہمدردانہ طبی سہولیات فراہم کی جاتی ہیں۔",
      offerLine1: "ہمدردانہ علاج،",
      offerLine2: "ہر خاندان کے لیے",
      offerLine3: "ذاتی توجہ کے ساتھ",
      offerCopy: "آن لائن ماہر ڈاکٹر سے اپائنٹمنٹ بک کریں یا 24/7 ایمرجنسی ڈیسک پر کال کریں۔",
      bookBtn: "اپائنٹمنٹ بک کریں",
      emergencyLabel: "24/7 ایمرجنسی",
    },
    home: {
      quickFindDoctor: "ڈاکٹر تلاش کریں",
      quickFindDoctorDesc: "ماہر ڈاکٹرز اور اوقات دیکھیں۔",
      quickDepartments: "شعبہ جات",
      quickDepartmentsDesc: "طبی خدمات دریافت کریں۔",
      quickBook: "اپائنٹمنٹ بک کریں",
      quickBookDesc: "آن لائن وقت مقرر کریں۔",
      quickContact: "رابطہ اور نقشہ",
      quickContactDesc: "ڈی ایچ اے فیز 1، کراچی۔",
      aboutEyebrow: "ہمارے بارے میں",
      aboutTitle: "جے ایس ہسپتال میں خوش آمدید",
      aboutCopy:
        "آسان رسائی، آرام اور معیاری علاج کے اصولوں پر مبنی مریض دوست ماحول۔",
      discoverMore: "مزید جانیں",
      servicesEyebrow: "خدمات",
      servicesTitle: "ہر ضرورت کے لیے ماہر نگہداشت",
      servicesCopy: "ہمارے خصوصی شعبہ جات، لیبارٹری اور 24/7 ایمرجنسی خدمات دیکھیں۔",
      allDepartments: "تمام شعبہ جات",
      faqEyebrow: "اکثر پوچھے گئے سوالات",
      faqTitle: "مریضوں کے عام سوالات",
      faqSubtitle: "اپائنٹمنٹ، ایمرجنسی اور ٹیسٹ کے بارے میں فوری معلومات۔",
    },
    cta: {
      title: "اپنا اگلا قدم آسان بنائیں۔",
      subtitle: "آن لائن اپائنٹمنٹ کے لیے شعبہ، ڈاکٹر، تاریخ اور وقت منتخب کریں۔",
      bookNow: "اپائنٹمنٹ طے کریں",
    },
    footer: {
      tagline: "آپ کی صحت۔ ہماری ترجیح۔ ڈی ایچ اے فیز 1، کراچی۔",
      visit: "پتہ اور رابطہ",
      hours: "اوقاتِ کار",
      explore: "اہم لنکس",
      follow: "سوشل میڈیا",
      privacy: "پرائیویسی پالیسی",
      rights: "جے ایس ہسپتال، ڈی ایچ اے فیز 1، کراچی۔ جملہ حقوق محفوظ ہیں۔",
    },
    mobileBar: {
      callEmergency: "ایمرجنسی کال",
      bookAppointment: "بکنگ کریں",
    },
  },
};

interface LangContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  toggleLang: () => void;
  t: Translations;
}

const LangContext = createContext<LangContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    try {
      const saved = localStorage.getItem("js_hospital_lang");
      return saved === "ur" ? "ur" : "en";
    } catch {
      return "en";
    }
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ur" ? "rtl" : "ltr";
    try {
      localStorage.setItem("js_hospital_lang", lang);
    } catch {
      // Ignore storage errors in private browsing
    }
  }, [lang]);

  const setLang = (l: Lang) => setLangState(l);
  const toggleLang = () => setLangState((prev) => (prev === "en" ? "ur" : "en"));

  return (
    <LangContext.Provider value={{ lang, setLang, toggleLang, t: dict[lang] }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
