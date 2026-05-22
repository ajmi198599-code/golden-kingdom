import { Link, useParams } from "react-router-dom";
import AnimatedPage from "../components/AnimatedPage.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import { getRegionBySlug } from "../data/regions.js";
import NotFound from "./NotFound.jsx";

export default function RegionDetail({ lang }) {
  const { slug } = useParams();
  const region = getRegionBySlug(slug);

  if (!region) {
    return <NotFound lang={lang} />;
  }

  const isArabic = lang === "ar";
  const name = isArabic ? region.nameAr : region.nameEn;
  const tagline = isArabic ? region.taglineAr : region.taglineEn;
  const description = isArabic ? region.descriptionAr : region.descriptionEn;
  const experiences = isArabic ? region.experiencesAr : region.experiences;

  return (
    <AnimatedPage>
      <section className="cinematic-hero relative flex min-h-[80svh] items-end overflow-hidden px-5 pb-16 pt-32 sm:px-8">
        <img
          src={region.heroImage}
          alt={isArabic ? region.heroAltAr : region.heroAltEn}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-kingdom-black via-kingdom-black/70 to-kingdom-black/14" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(11,11,11,0.62),rgba(11,11,11,0.16)_52%,rgba(11,11,11,0.44))]" />
        <div className="hero-vignette" />
        <div className="relative mx-auto w-full max-w-7xl">
          <p className="mb-4 text-[0.72rem] font-bold uppercase tracking-[0.34em] text-kingdom-gold">
            {isArabic ? "وجهة مختارة" : "Selected destination"}
          </p>
          <h1 className="hero-title text-balance text-5xl font-semibold text-kingdom-sand sm:text-7xl">{name}</h1>
          <p className="mt-6 max-w-2xl text-xl leading-9 text-kingdom-sand/84">{tagline}</p>
        </div>
      </section>

      <section className="section-shell">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionTitle
              eyebrow={isArabic ? "الروح" : "The mood"}
              title={isArabic ? "مسار مصمم حول الإحساس بالمكان." : "A route designed around the feeling of place."}
            />
          </div>
          <div>
            <p className="text-xl leading-10 text-kingdom-sand/76">{description}</p>
            <Link className="mt-8 inline-flex text-link" to="/booking">
              {isArabic ? "اطلب برنامجاً خاصاً" : "Request a private itinerary"}
            </Link>
          </div>
        </div>
      </section>

      <section className="section-shell">
        <div className="grid gap-5 md:grid-cols-3">
          {experiences.map((experience) => (
            <article key={experience} className="quiet-panel">
              <p className="text-[0.7rem] font-bold uppercase tracking-[0.3em] text-kingdom-gold/90">
                {isArabic ? "تجربة" : "Experience"}
              </p>
              <h2 className="mt-6 text-2xl font-semibold leading-tight text-kingdom-sand">{experience}</h2>
            </article>
          ))}
        </div>
      </section>

      <section className="section-shell">
        <SectionTitle
          eyebrow={isArabic ? "معرض" : "Gallery"}
          title={isArabic ? "صور مزاجية للمرحلة الأولى." : "Mood imagery for Phase 1."}
          body={
            isArabic
              ? "الصور الحالية مراجع بصرية موثقة في ملف المصادر، وليست ادعاءً بأنها مواقع سعودية فعلية."
              : "Current imagery is documented in the source file as visual references, not claims of exact Saudi locations."
          }
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {region.gallery.map((item) => (
            <img
              key={item.src + item.altEn}
              src={item.src}
              alt={isArabic ? item.altAr : item.altEn}
              loading="lazy"
              className="image-lift aspect-[4/3] w-full rounded-md object-cover"
            />
          ))}
        </div>
      </section>
    </AnimatedPage>
  );
}
