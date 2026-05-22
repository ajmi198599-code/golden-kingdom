import { Link } from "react-router-dom";

const copy = {
  en: {
    line: "Private Saudi journeys shaped with restraint, access, and cinematic detail.",
    regions: "Regions",
    vip: "VIP",
    booking: "Booking",
    contact: "Contact",
    signature: "Crafted with vision by Mohammed Ajmi"
  },
  ar: {
    line: "رحلات سعودية خاصة تُصاغ برصانة ووصول مختار وتفاصيل سينمائية.",
    regions: "المناطق",
    vip: "VIP",
    booking: "الحجز",
    contact: "تواصل",
    signature: "Crafted with vision by Mohammed Ajmi"
  }
};

export default function Footer({ lang }) {
  const t = copy[lang];

  return (
    <footer className="border-t border-white/10 bg-kingdom-black px-5 py-10 sm:px-8" aria-label="Site footer">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-kingdom-gold">Golden Kingdom</p>
          <p className="mt-4 max-w-xl text-base leading-8 text-kingdom-sand/70">{t.line}</p>
          <p className="mt-6 text-xs text-kingdom-sand/48">{t.signature}</p>
        </div>
        <div className="flex flex-wrap gap-3 md:justify-end">
          <Link className="footer-link" to="/regions">
            {t.regions}
          </Link>
          <Link className="footer-link" to="/vip">
            {t.vip}
          </Link>
          <Link className="footer-link" to="/booking">
            {t.booking}
          </Link>
          <Link className="footer-link" to="/contact">
            {t.contact}
          </Link>
        </div>
      </div>
    </footer>
  );
}
