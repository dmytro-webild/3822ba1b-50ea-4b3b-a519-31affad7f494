/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, useEffect, type ReactNode } from "react";

export type LanguageCode = "de" | "en" | "pl" | "nl" | "ja" | "ar" | "fr" | "es" | "it" | "fi";

export interface LanguageOption {
  code: LanguageCode;
  label: string;
  flag: string;
  nativeName: string;
}

export const LANGUAGES: LanguageOption[] = [
  { code: "de", label: "DE", flag: "🇩🇪", nativeName: "Deutsch" },
  { code: "en", label: "EN", flag: "🇬🇧", nativeName: "English" },
  { code: "pl", label: "PL", flag: "🇵🇱", nativeName: "Polski" },
  { code: "nl", label: "NL", flag: "🇳🇱", nativeName: "Nederlands" },
  { code: "ja", label: "JA", flag: "🇯🇵", nativeName: "日本語" },
  { code: "ar", label: "AR", flag: "🇸🇦", nativeName: "العربية" },
  { code: "fr", label: "FR", flag: "🇫🇷", nativeName: "Français" },
  { code: "es", label: "ES", flag: "🇪🇸", nativeName: "Español" },
  { code: "it", label: "IT", flag: "🇮🇹", nativeName: "Italiano" },
  { code: "fi", label: "FI", flag: "🇫🇮", nativeName: "Suomi" },
];

const TRANSLATIONS: Record<string, Record<LanguageCode, string>> = {
  // Navigation
  "nav.h2": {
    de: "H2 Wasser",
    en: "H2 Water",
    pl: "Woda H2",
    nl: "H2 Water",
    ja: "H2 水",
    ar: "ماء H2",
    fr: "Eau H2",
    es: "Agua H2",
    it: "Acqua H2",
    fi: "H2 Vesi",
  },
  "nav.juices": {
    de: "Säfte",
    en: "Juices",
    pl: "Soki",
    nl: "Sappen",
    ja: "ジュース",
    ar: "عصائر",
    fr: "Jus",
    es: "Zumos",
    it: "Succhi",
    fi: "Mehut",
  },
  "nav.news": {
    de: "News & Studien",
    en: "News & Studies",
    pl: "Wiadomości i badania",
    nl: "Nieuws & Studies",
    ja: "ニュース＆研究",
    ar: "أخبار والدراسات",
    fr: "Actualités & Études",
    es: "Noticias y Estudios",
    it: "Notizie & Studi",
    fi: "Uutiset & Tutkimukset",
  },
  "nav.about": {
    de: "Über uns",
    en: "About Us",
    pl: "O nas",
    nl: "Over ons",
    ja: "私たちについて",
    ar: "عن الشركة",
    fr: "À propos",
    es: "Sobre nosotros",
    it: "Chi siamo",
    fi: "Meistä",
  },
  "nav.faq": {
    de: "Feedback & FAQ",
    en: "Feedback & FAQ",
    pl: "Opinie i FAQ",
    nl: "Feedback & FAQ",
    ja: "フィードバック＆FAQ",
    ar: "الآراء والأسئلة الشائعة",
    fr: "Avis & FAQ",
    es: "Comentarios y FAQ",
    it: "Feedback & FAQ",
    fi: "Palaute & UKK",
  },
  "nav.contact": {
    de: "Kontakt",
    en: "Contact",
    pl: "Kontakt",
    nl: "Contact",
    ja: "お問い合わせ",
    ar: "اتصل بنا",
    fr: "Contact",
    es: "Contacto",
    it: "Contatti",
    fi: "Yhteystiedot",
  },
  "nav.shop": {
    de: "Shop",
    en: "Shop",
    pl: "Sklep",
    nl: "Winkel",
    ja: "ショップ",
    ar: "المتجر",
    fr: "Boutique",
    es: "Tienda",
    it: "Negozio",
    fi: "Kauppa",
  },
  "nav.home": {
    de: "Startseite",
    en: "Home",
    pl: "Strona główna",
    nl: "Home",
    ja: "ホーム",
    ar: "الصفحة الرئيسية",
    fr: "Accueil",
    es: "Inicio",
    it: "Home",
    fi: "Etusivu",
  },

  // Search
  "search.placeholder": {
    de: "Suchen...",
    en: "Search...",
    pl: "Szukaj...",
    nl: "Zoeken...",
    ja: "検索...",
    ar: "بحث...",
    fr: "Rechercher...",
    es: "Buscar...",
    it: "Cerca...",
    fi: "Hae...",
  },
  "search.noResults": {
    de: "Keine Ergebnisse gefunden",
    en: "No results found",
    pl: "Brak wyników",
    nl: "Geen resultaten gevonden",
    ja: "結果が見つかりません",
    ar: "لم يتم العثور على نتائج",
    fr: "Aucun résultat trouvé",
    es: "No se encontraron resultados",
    it: "Nessun risultato trovato",
    fi: "Ei tuloksia",
  },

  // Footer
  "footer.description": {
    de: "Exklusiver Vertriebspartner für molekulares H2 Wasserstoff-Wasser & edle Fruchtsaft-Kreationen in der DACH-Region.",
    en: "Exclusive distributor for molecular H2 hydrogen water & fine fruit juice creations in the DACH region.",
    pl: "Ekskluzywny dystrybutor molekularnej wody wodorowej H2 i wykwintnych soków owocowych w regionie DACH.",
    nl: "Exclusieve distributeur voor moleculair H2 waterstofwater & fijne vruchtensapcreaties in de DACH-regio.",
    ja: "DACH地域における分子状H2水素水および高級フルーツジュースの総代理店。",
    ar: "الموزع الحصري لمياه الهيدروجين الجزيئية H2 وعصائر الفاكهة الفاخرة في منطقة DACH.",
    fr: "Distributeur exclusif d'eau hydrogénée moléculaire H2 et de jus de fruits raffinés dans la région DACH.",
    es: "Distribuidor exclusivo de agua de hidrógeno molecular H2 y selectas creaciones de zumos de frutas en la región DACH.",
    it: "Distributore esclusivo di acqua ad idrogeno molecolare H2 e raffinate creazioni di succhi di frutta nella regione DACH.",
    fi: "Molekulaarisen H2-vetyveden ja hienojen hedelmämehujen yksinoikeudellinen jakelija DACH-alueella.",
  },
  "footer.contactService": {
    de: "Kontakt & Service",
    en: "Contact & Service",
    pl: "Kontakt i serwis",
    nl: "Contact & Service",
    ja: "お問い合わせ＆サービス",
    ar: "اتصل والخدمة",
    fr: "Contact & Service",
    es: "Contacto y Servicio",
    it: "Contatti e Servizio",
    fi: "Yhteystiedot & Palvelu",
  },
  "footer.customerSupport": {
    de: "Kundenservice & Beratung:",
    en: "Customer Support & Advice:",
    pl: "Obsługa klienta i doradztwo:",
    nl: "Klantenservice & Advies:",
    ja: "カスタマーサポート＆相談:",
    ar: "خدمة العملاء والاستشارات:",
    fr: "Service client & Conseil :",
    es: "Atención al cliente y asesoramiento:",
    it: "Servizio clienti e consulenza:",
    fi: "Asiakaspalvelu & Neuvonta:",
  },
  "footer.orders": {
    de: "Bestellungen:",
    en: "Orders:",
    pl: "Zamówienia:",
    nl: "Bestellingen:",
    ja: "ご注文:",
    ar: "الطلبات:",
    fr: "Commandes :",
    es: "Pedidos:",
    it: "Ordini:",
    fi: "Tilaukset:",
  },
  "footer.rights": {
    de: "Alle Rechte vorbehalten.",
    en: "All rights reserved.",
    pl: "Wszelkie prawa zastrzeżone.",
    nl: "Alle rechten voorbehouden.",
    ja: "All rights reserved.",
    ar: "جميع الحقوق محفوظة.",
    fr: "Tous droits réservés.",
    es: "Todos los derechos reservados.",
    it: "Tutti i diritti riservati.",
    fi: "Kaikki oikeudet pidätetään.",
  },
  "footer.impressum": {
    de: "Impressum",
    en: "Legal Notice",
    pl: "Imprint",
    nl: "Impressum",
    ja: "特定商取引法に基づく表記",
    ar: "إشعار قانوني",
    fr: "Mentions légales",
    es: "Aviso Legal",
    it: "Note Legali",
    fi: "Imprint",
  },
  "footer.privacy": {
    de: "Datenschutz",
    en: "Privacy Policy",
    pl: "Polityka prywatności",
    nl: "Privacybeleid",
    ja: "プライバシーポリシー",
    ar: "سياسة الخصوصية",
    fr: "Politique de confidentialité",
    es: "Política de privacidad",
    it: "Informativa sulla privacy",
    fi: "Tietosuoja",
  },
  "footer.terms": {
    de: "AGB",
    en: "Terms & Conditions",
    pl: "Regulamin",
    nl: "Algemene Voorwaarden",
    ja: "利用規約",
    ar: "الشروط والأحكام",
    fr: "Conditions générales",
    es: "Términos y Condiciones",
    it: "Termini e Condizioni",
    fi: "Käyttöehdot",
  },
  "footer.cancellation": {
    de: "Widerrufsbelehrung",
    en: "Cancellation Policy",
    pl: "Pouczenie o odstąpieniu",
    nl: "Herroepingsrecht",
    ja: "キャンセルポリシー",
    ar: "سياسة الإلغاء",
    fr: "Droit de rétractation",
    es: "Política de cancelación",
    it: "Diritto di recesso",
    fi: "Peruuttamisoikeus",
  },

  // Hero & CTAs
  "hero.discover": {
    de: "Jetzt Entdecken",
    en: "Discover Now",
    pl: "Odkryj teraz",
    nl: "Ontdek nu",
    ja: "今すぐ発見",
    ar: "اكتشف الآن",
    fr: "Découvrir",
    es: "Descubrir ahora",
    it: "Scopri ora",
    fi: "Tutustu nyt",
  },
  "hero.toShop": {
    de: "Zum Shop",
    en: "To Shop",
    pl: "Do sklepu",
    nl: "Naar de winkel",
    ja: "ショップへ",
    ar: "إلى المتجر",
    fr: "Vers la boutique",
    es: "Ir a la tienda",
    it: "Vai allo shop",
    fi: "Kauppaan",
  },
  "hero.tagline": {
    de: "MOLEKULARES H₂ WASSERSTOFF-WASSER",
    en: "MOLECULAR H₂ HYDROGEN WATER",
    pl: "MOLEKULARNA WODA WODOROWA H₂",
    nl: "MOLECULAIR H₂ WATERSTOFWATER",
    ja: "分子状H₂水素水",
    ar: "ماء الهيدروجين الجزيئي H₂",
    fr: "EAU D'HYDROGÈNE MOLÉCULAIRE H₂",
    es: "AGUA DE HIDRÓGENO MOLECULAR H₂",
    it: "ACQUA AD IDROGENO MOLECOLARE H₂",
    fi: "MOLEKULAARINEN H₂-VETYVESI",
  },
};

interface LanguageContextType {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  t: (key: string, fallback?: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<LanguageCode>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("fontes_lang");
      if (saved && LANGUAGES.some((l) => l.code === saved)) {
        return saved as LanguageCode;
      }
    }
    return "de";
  });

  const setLanguage = (lang: LanguageCode) => {
    setLanguageState(lang);
    if (typeof window !== "undefined") {
      localStorage.setItem("fontes_lang", lang);
    }
  };

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = language;
      document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    }
  }, [language]);

  const t = (key: string, fallback?: string): string => {
    if (TRANSLATIONS[key] && TRANSLATIONS[key][language]) {
      return TRANSLATIONS[key][language];
    }
    if (TRANSLATIONS[key] && TRANSLATIONS[key]["de"]) {
      return TRANSLATIONS[key]["de"];
    }
    return fallback || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
