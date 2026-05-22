import { Link } from "react-router-dom";
import AnimatedPage from "../components/AnimatedPage.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import { vipExperiences } from "../data/experiences.js";

const copy = {
  en: {
    eyebrow: "VIP experiences",
    title: "Access without noise.",
    body: "The first release defines the premium experience system: concise categories, confident copy, and reusable content blocks."
  },
  ar: {
    eyebrow: "تجارب VIP",
    title: "وصول خاص بلا ضجيج.",
    body: "يرسم الإصدار الأول نظام التجارب الفاخرة: فئات موجزة، ونص واثق، ومكونات محتوى قابلة لإعادة الاستخدام."
  }
};

export default function VIP({ lang }) {
  const t = copy[lang];
  const isArabic = lang === "ar";

  return (
    <AnimatedPage className="page-shell">
      <section className="section-shell pt-32">
        <SectionTitle eyebrow={t.eyebrow} title={t.title} body={t.body} as="h1" />
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {vipExperiences.map((experience) => (
            <article key={experience.id} className="grid overflow-hidden rounded-md border border-white/10 bg-white/[0.035] md:grid-cols-[0.95fr_1.05fr]">
              <img
                src={experience.image}
                alt={isArabic ? experience.altAr : experience.altEn}
                loading="lazy"
                className="h-full min-h-72 w-full object-cover"
              />
              <div className="flex flex-col justify-between p-7">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.28em] text-kingdom-gold">VIP</p>
                  <h2 className="mt-5 text-2xl font-semibold text-kingdom-sand">
                    {isArabic ? experience.titleAr : experience.titleEn}
                  </h2>
                  <p className="mt-4 text-base leading-8 text-kingdom-sand/70">
                    {isArabic ? experience.descriptionAr : experience.descriptionEn}
                  </p>
                </div>
                <Link className="mt-8 text-link" to="/booking">
                  {isArabic ? "اطلب هذه التجربة" : "Request this experience"}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </AnimatedPage>
  );
}
