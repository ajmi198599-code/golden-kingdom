import { AnimatePresence, MotionConfig } from "framer-motion";
import Lenis from "lenis";
import { useEffect, useMemo, useState } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Footer from "./components/Footer.jsx";
import Navbar from "./components/Navbar.jsx";
import Booking from "./pages/Booking.jsx";
import Contact from "./pages/Contact.jsx";
import Home from "./pages/Home.jsx";
import NotFound from "./pages/NotFound.jsx";
import RegionDetail from "./pages/RegionDetail.jsx";
import Regions from "./pages/Regions.jsx";
import VIP from "./pages/VIP.jsx";
import { getRegionBySlug } from "./data/regions.js";

const siteMeta = {
  en: {
    home: {
      title: "Golden Kingdom | Saudi Luxury Tourism",
      description:
        "Golden Kingdom is a cinematic Saudi luxury tourism platform by Mohammed Ajmi for private regional journeys and VIP experiences."
    },
    regions: {
      title: "Regions | Golden Kingdom",
      description:
        "Explore Riyadh, Jeddah, AlUla, Abha, the Red Sea, and Diriyah through a premium Saudi tourism foundation."
    },
    vip: {
      title: "VIP Experiences | Golden Kingdom",
      description:
        "Private desert camps, Red Sea yacht escapes, helicopter views, luxury concierge, and executive Saudi travel."
    },
    booking: {
      title: "Booking Inquiry | Golden Kingdom",
      description:
        "Submit a premium frontend-only inquiry for a future Golden Kingdom Saudi travel concierge workflow."
    },
    contact: {
      title: "Contact | Golden Kingdom",
      description:
        "Contact the Golden Kingdom concept platform by Mohammed Ajmi for private Saudi travel conversations."
    },
    notFound: {
      title: "404 Not Found | Golden Kingdom",
      description: "The requested Golden Kingdom route could not be found."
    }
  },
  ar: {
    home: {
      title: "Golden Kingdom | سياحة سعودية فاخرة",
      description:
        "Golden Kingdom منصة سياحة سعودية فاخرة برؤية محمد عجمي للرحلات الخاصة والتجارب المختارة."
    },
    regions: {
      title: "المناطق | Golden Kingdom",
      description:
        "استكشف الرياض وجدة والعلا وأبها والبحر الأحمر والدرعية ضمن أساس منصة سياحة سعودية فاخرة."
    },
    vip: {
      title: "تجارب VIP | Golden Kingdom",
      description:
        "مخيمات صحراوية خاصة، هروب باليخت في البحر الأحمر، إطلالات جوية، كونسيرج فاخر، وسفر تنفيذي."
    },
    booking: {
      title: "استفسار حجز | Golden Kingdom",
      description:
        "أرسل استفساراً فاخراً عبر نموذج واجهة فقط، جاهز لتكامل كونسيرج سعودي لاحق."
    },
    contact: {
      title: "تواصل | Golden Kingdom",
      description:
        "تواصل مع منصة Golden Kingdom المفهومية برؤية محمد عجمي لمحادثات السفر السعودي الخاص."
    },
    notFound: {
      title: "الصفحة غير موجودة | Golden Kingdom",
      description: "تعذر العثور على المسار المطلوب في منصة Golden Kingdom."
    }
  }
};

function setMeta(nameOrProperty, value, attribute = "name") {
  let tag = document.querySelector(`meta[${attribute}="${nameOrProperty}"]`);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attribute, nameOrProperty);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", value);
}

function getRouteMeta(pathname, lang) {
  const meta = siteMeta[lang];

  if (pathname === "/") return meta.home;
  if (pathname === "/regions") return meta.regions;
  if (pathname === "/vip") return meta.vip;
  if (pathname === "/booking") return meta.booking;
  if (pathname === "/contact") return meta.contact;

  if (pathname.startsWith("/regions/")) {
    const slug = pathname.split("/").filter(Boolean)[1];
    const region = getRegionBySlug(slug);
    if (!region) return meta.notFound;

    const name = lang === "ar" ? region.nameAr : region.nameEn;
    const tagline = lang === "ar" ? region.taglineAr : region.taglineEn;

    return {
      title: `${name} | Golden Kingdom`,
      description: `${tagline} ${lang === "ar" ? region.descriptionAr : region.descriptionEn}`
    };
  }

  return meta.notFound;
}

export default function App() {
  const location = useLocation();
  const [lang, setLang] = useState(() => localStorage.getItem("golden-kingdom-lang") || "en");

  const meta = useMemo(() => getRouteMeta(location.pathname, lang), [location.pathname, lang]);

  useEffect(() => {
    const isArabic = lang === "ar";
    document.documentElement.lang = lang;
    document.documentElement.dir = isArabic ? "rtl" : "ltr";
    document.documentElement.classList.toggle("is-arabic", isArabic);
    localStorage.setItem("golden-kingdom-lang", lang);
  }, [lang]);

  useEffect(() => {
    document.title = meta.title;
    setMeta("description", meta.description);
    setMeta("og:title", meta.title, "property");
    setMeta("og:description", meta.description, "property");
    setMeta("og:url", window.location.href, "property");
    setMeta("og:locale", lang === "ar" ? "ar_SA" : "en_US", "property");
  }, [meta, lang]);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.08,
      smoothWheel: true,
      touchMultiplier: 1.1
    });

    let frame = 0;
    function raf(time) {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    }
    frame = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [location.pathname]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-kingdom-black text-kingdom-sand">
        <Navbar lang={lang} setLang={setLang} />
        <AnimatePresence mode="wait">
          <Routes location={location} key={`${location.pathname}-${lang}`}>
            <Route path="/" element={<Home lang={lang} />} />
            <Route path="/regions" element={<Regions lang={lang} />} />
            <Route path="/regions/:slug" element={<RegionDetail lang={lang} />} />
            <Route path="/vip" element={<VIP lang={lang} />} />
            <Route path="/booking" element={<Booking lang={lang} />} />
            <Route path="/contact" element={<Contact lang={lang} />} />
            <Route path="*" element={<NotFound lang={lang} />} />
          </Routes>
        </AnimatePresence>
        <Footer lang={lang} />
      </div>
    </MotionConfig>
  );
}
