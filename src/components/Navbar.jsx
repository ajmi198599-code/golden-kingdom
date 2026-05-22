import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import LanguageToggle from "./LanguageToggle.jsx";

const labels = {
  en: {
    home: "Home",
    regions: "Regions",
    vip: "VIP Experiences",
    booking: "Booking",
    contact: "Contact",
    menu: "Menu",
    close: "Close menu"
  },
  ar: {
    home: "الرئيسية",
    regions: "المناطق",
    vip: "تجارب VIP",
    booking: "الحجز",
    contact: "تواصل",
    menu: "القائمة",
    close: "إغلاق القائمة"
  }
};

const navItems = [
  { to: "/", key: "home", end: true },
  { to: "/regions", key: "regions" },
  { to: "/vip", key: "vip" },
  { to: "/booking", key: "booking" },
  { to: "/contact", key: "contact" }
];

export default function Navbar({ lang, setLang }) {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const copy = labels[lang];

  useEffect(() => {
    setOpen(false);
  }, [location.pathname, lang]);

  const linkClass = ({ isActive }) =>
    `rounded px-3 py-2 text-sm font-medium transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-kingdom-gold ${
      isActive ? "text-kingdom-gold" : "text-kingdom-sand/80 hover:text-kingdom-sand"
    }`;

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-kingdom-black/82 backdrop-blur-xl">
      <nav className="mx-auto flex min-h-20 max-w-7xl items-center justify-between px-5 sm:px-8" aria-label="Primary navigation">
        <Link
          to="/"
          className="group inline-flex flex-col focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-kingdom-gold"
          aria-label="Golden Kingdom home"
        >
          <span className="text-base font-bold uppercase tracking-[0.28em] text-kingdom-gold">
            Golden Kingdom
          </span>
          <span className="mt-1 text-[11px] font-medium uppercase tracking-[0.22em] text-kingdom-sand/62">
            Mohammed Ajmi
          </span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <NavLink key={item.key} to={item.to} end={item.end} className={linkClass}>
              {copy[item.key]}
            </NavLink>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <LanguageToggle lang={lang} onChange={setLang} />
          <Link
            to="/booking"
            className="rounded-md bg-kingdom-gold px-5 py-3 text-sm font-bold text-kingdom-black transition hover:bg-kingdom-sand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-kingdom-gold"
          >
            {lang === "ar" ? "ابدأ الرحلة" : "Start a Journey"}
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex min-h-11 items-center justify-center rounded-md border border-white/15 px-4 text-sm font-semibold text-kingdom-sand transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-kingdom-gold lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? copy.close : copy.menu}
        >
          {open ? copy.close : copy.menu}
        </button>
      </nav>

      {open ? (
        <div id="mobile-navigation" className="border-t border-white/10 bg-kingdom-black px-5 py-5 lg:hidden">
          <div className="flex flex-col gap-2">
            {navItems.map((item) => (
              <NavLink key={item.key} to={item.to} end={item.end} className={linkClass}>
                {copy[item.key]}
              </NavLink>
            ))}
          </div>
          <div className="mt-5 flex items-center justify-between gap-3">
            <LanguageToggle lang={lang} onChange={setLang} />
            <Link
              to="/booking"
              className="rounded-md bg-kingdom-gold px-4 py-3 text-sm font-bold text-kingdom-black"
            >
              {lang === "ar" ? "ابدأ الرحلة" : "Start"}
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
