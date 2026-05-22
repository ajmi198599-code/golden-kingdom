import AnimatedPage from "../components/AnimatedPage.jsx";
import RegionCard from "../components/RegionCard.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import { regions } from "../data/regions.js";

const copy = {
  en: {
    eyebrow: "Regions",
    title: "Six Saudi chapters for the first release.",
    body: "Each card is powered by the data layer that will scale into richer itineraries, media, and editorial pages in Phase 2."
  },
  ar: {
    eyebrow: "المناطق",
    title: "ستة فصول سعودية للإصدار الأول.",
    body: "كل بطاقة مبنية على طبقة بيانات قابلة للتوسع لاحقاً إلى برامج ومحتوى ووسائط أعمق."
  }
};

export default function Regions({ lang }) {
  const t = copy[lang];

  return (
    <AnimatedPage className="page-shell">
      <section className="section-shell pt-32">
        <SectionTitle eyebrow={t.eyebrow} title={t.title} body={t.body} as="h1" />
        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {regions.map((region) => (
            <RegionCard key={region.slug} region={region} lang={lang} />
          ))}
        </div>
      </section>
    </AnimatedPage>
  );
}
