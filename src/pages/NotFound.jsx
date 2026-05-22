import { Link } from "react-router-dom";
import AnimatedPage from "../components/AnimatedPage.jsx";

const copy = {
  en: {
    eyebrow: "404",
    title: "This route is outside the kingdom map.",
    body: "The foundation includes Home, Regions, Region Detail, VIP Experiences, Booking, and Contact.",
    cta: "Return Home"
  },
  ar: {
    eyebrow: "404",
    title: "هذا المسار خارج خريطة المنصة.",
    body: "يتضمن الأساس حالياً الرئيسية، المناطق، تفاصيل المنطقة، تجارب VIP، الحجز، والتواصل.",
    cta: "العودة للرئيسية"
  }
};

export default function NotFound({ lang = "en" }) {
  const t = copy[lang];

  return (
    <AnimatedPage className="page-shell">
      <section className="section-shell flex min-h-[72svh] items-center pt-32">
        <div className="max-w-2xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.34em] text-kingdom-gold">{t.eyebrow}</p>
          <h1 className="text-balance text-4xl font-semibold text-kingdom-sand sm:text-6xl">{t.title}</h1>
          <p className="mt-5 text-lg leading-8 text-kingdom-sand/72">{t.body}</p>
          <Link className="mt-9 inline-flex btn-primary" to="/">
            {t.cta}
          </Link>
        </div>
      </section>
    </AnimatedPage>
  );
}
