import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import AnimatedPage from "../components/AnimatedPage.jsx";
import RegionCard from "../components/RegionCard.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import { regions } from "../data/regions.js";
import { vipExperiences } from "../data/experiences.js";

const copy = {
  en: {
    heroEyebrow: "Saudi luxury tourism",
    heroTitle: "Golden Kingdom",
    heroBody:
      "Private journeys across Saudi Arabia, shaped with cinematic calm, cultural depth, and discreet access.",
    heroPrimary: "Begin an Inquiry",
    heroSecondary: "Explore Regions",
    journeyEyebrow: "Choose your journey",
    journeyTitle: "Travel with a point of view.",
    journeyBody:
      "A refined first release: clear paths, slower storytelling, and a premium inquiry flow ready to scale.",
    featuredEyebrow: "Featured regions",
    featuredTitle: "A first edit of Saudi chapters.",
    vipEyebrow: "VIP preview",
    vipTitle: "Private experiences, lightly held.",
    cultureEyebrow: "Cultural story",
    cultureTitle: "Heritage is treated as the reason, not the decoration.",
    cultureBody:
      "Golden Kingdom begins with respectful routes through place, craft, hospitality, and the stillness that makes a journey memorable.",
    bookingTitle: "A journey can start as a single careful note.",
    bookingBody:
      "Share the region, pace, and travel intent. The Phase 1 form is ready for a future concierge workflow.",
    bookingCta: "Open Booking",
    journeys: [
      {
        title: "Desert privacy",
        body: "AlUla silence, Riyadh edge escapes, and camp evenings arranged with restraint.",
        to: "/regions/alula"
      },
      {
        title: "Coastal ease",
        body: "Red Sea water, Jeddah art, and yacht days built around privacy and timing.",
        to: "/regions/red-sea"
      },
      {
        title: "Origin routes",
        body: "Diriyah, Najdi hosting, and heritage walks that keep the story close.",
        to: "/regions/diriyah"
      }
    ]
  },
  ar: {
    heroEyebrow: "سياحة سعودية فاخرة",
    heroTitle: "Golden Kingdom",
    heroBody:
      "رحلات خاصة في المملكة العربية السعودية، تُصاغ بهدوء سينمائي وعمق ثقافي ووصول مختار.",
    heroPrimary: "ابدأ استفساراً",
    heroSecondary: "استكشف المناطق",
    journeyEyebrow: "اختر رحلتك",
    journeyTitle: "سافر برؤية واضحة.",
    journeyBody:
      "إصدار أول مصقول: مسارات واضحة، وسرد أبطأ، ونموذج استفسار فاخر جاهز للتوسع.",
    featuredEyebrow: "مناطق مختارة",
    featuredTitle: "بداية منتقاة لفصول سعودية.",
    vipEyebrow: "لمحة VIP",
    vipTitle: "تجارب خاصة بحضور هادئ.",
    cultureEyebrow: "القصة الثقافية",
    cultureTitle: "التراث سبب الرحلة، لا زينتها.",
    cultureBody:
      "يبدأ Golden Kingdom بمسارات محترمة عبر المكان والحرفة والضيافة والسكينة التي تجعل الرحلة عالقة في الذاكرة.",
    bookingTitle: "قد تبدأ الرحلة برسالة واحدة مدروسة.",
    bookingBody:
      "شارك المنطقة والإيقاع وهدف السفر. نموذج المرحلة الأولى جاهز لتكامل كونسيرج لاحق.",
    bookingCta: "افتح نموذج الحجز",
    journeys: [
      {
        title: "خصوصية الصحراء",
        body: "سكون العلا، وهروب أطراف الرياض، وأمسيات مخيمات مصممة برصانة.",
        to: "/regions/alula"
      },
      {
        title: "هدوء الساحل",
        body: "مياه البحر الأحمر، وفن جدة، وأيام اليخوت المبنية حول الخصوصية والتوقيت.",
        to: "/regions/red-sea"
      },
      {
        title: "مسارات البدايات",
        body: "الدرعية، وضيافة نجد، ومشاوير تراثية تُبقي الحكاية قريبة.",
        to: "/regions/diriyah"
      }
    ]
  }
};

const heroSequence = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.12
    }
  }
};

const heroItem = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.72, ease: [0.16, 1, 0.3, 1] }
  }
};

export default function Home({ lang }) {
  const t = copy[lang];
  const featuredRegions = regions.filter((region) => ["alula", "red-sea", "diriyah"].includes(region.slug));
  const previewExperiences = vipExperiences.slice(0, 3);

  return (
    <AnimatedPage>
      <section className="cinematic-hero relative flex min-h-[94svh] items-end overflow-hidden px-5 pb-16 pt-32 sm:px-8 lg:pb-24">
        <video
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/images/hero-desert-pool.jpg"
          aria-label="Aerial resort video used as a cinematic Red Sea analogue"
        >
          <source src="/videos/hero-red-sea-resort-analogue.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-kingdom-black via-kingdom-black/68 to-kingdom-black/18" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(11,11,11,0.62),rgba(11,11,11,0.14)_52%,rgba(11,11,11,0.46))]" />
        <div className="hero-vignette" />
        <div className="hero-ambient-line" />
        <div className="relative mx-auto w-full max-w-7xl">
          <motion.div className="max-w-3xl" variants={heroSequence} initial="hidden" animate="visible">
            <motion.p
              className="mb-5 text-[0.72rem] font-bold uppercase tracking-[0.36em] text-kingdom-gold"
              variants={heroItem}
            >
              {t.heroEyebrow}
            </motion.p>
            <motion.h1 className="hero-title text-balance text-5xl font-semibold text-kingdom-sand sm:text-7xl lg:text-8xl" variants={heroItem}>
              {t.heroTitle}
            </motion.h1>
            <motion.p className="mt-7 max-w-2xl text-lg leading-8 text-kingdom-sand/82 sm:text-xl sm:leading-9" variants={heroItem}>
              {t.heroBody}
            </motion.p>
            <motion.div className="mt-10 flex flex-col gap-3 sm:flex-row" variants={heroItem}>
              <Link className="btn-primary" to="/booking">
                {t.heroPrimary}
              </Link>
              <Link className="btn-secondary" to="/regions">
                {t.heroSecondary}
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="section-shell">
        <SectionTitle eyebrow={t.journeyEyebrow} title={t.journeyTitle} body={t.journeyBody} />
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {t.journeys.map((journey, index) => (
            <Link key={journey.title} to={journey.to} className="quiet-panel group">
              <span className="text-[0.7rem] font-bold uppercase tracking-[0.3em] text-kingdom-gold/90">
                0{index + 1}
              </span>
              <h3 className="mt-6 text-2xl font-semibold leading-tight text-kingdom-sand">{journey.title}</h3>
              <p className="mt-4 text-sm leading-7 text-kingdom-sand/66">{journey.body}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="section-shell">
        <SectionTitle eyebrow={t.featuredEyebrow} title={t.featuredTitle} />
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {featuredRegions.map((region) => (
            <RegionCard key={region.slug} region={region} lang={lang} featured />
          ))}
        </div>
      </section>

      <section className="section-shell">
        <SectionTitle eyebrow={t.vipEyebrow} title={t.vipTitle} />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {previewExperiences.map((experience) => (
            <article key={experience.id} className="experience-card group overflow-hidden rounded-md border border-white/10 bg-white/[0.035]">
              <div className="overflow-hidden">
                <img
                  src={experience.image}
                  alt={lang === "ar" ? experience.altAr : experience.altEn}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition duration-[1000ms] ease-out group-hover:scale-[1.045]"
                />
              </div>
              <div className="p-6 sm:p-7">
                <h3 className="text-xl font-semibold leading-tight text-kingdom-sand">
                  {lang === "ar" ? experience.titleAr : experience.titleEn}
                </h3>
                <p className="mt-4 text-sm leading-7 text-kingdom-sand/66">
                  {lang === "ar" ? experience.descriptionAr : experience.descriptionEn}
                </p>
              </div>
            </article>
          ))}
        </div>
        <Link className="mt-9 inline-flex text-link" to="/vip">
          {lang === "ar" ? "استكشف تجارب VIP" : "Explore VIP Experiences"}
        </Link>
      </section>

      <section className="section-shell">
        <div className="story-panel relative overflow-hidden rounded-md border border-white/10 px-6 py-16 sm:px-10 lg:px-14">
          <img
            src="/images/heritage-alley-analogue.jpg"
            alt={lang === "ar" ? "زقاق تراثي مستخدم كمرجع بصري للقصة الثقافية" : "Heritage alley used as a cultural story mood image"}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-kingdom-black/76" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(212,175,55,0.16),transparent_38%)]" />
          <div className="relative max-w-3xl">
            <SectionTitle eyebrow={t.cultureEyebrow} title={t.cultureTitle} body={t.cultureBody} />
          </div>
        </div>
      </section>

      <section className="section-shell">
        <div className="grid gap-8 border-y border-white/10 py-14 lg:grid-cols-[1.3fr_0.7fr] lg:items-center">
          <div>
            <h2 className="text-balance text-3xl font-semibold leading-tight text-kingdom-sand sm:text-4xl">
              {t.bookingTitle}
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-kingdom-sand/68">{t.bookingBody}</p>
          </div>
          <div className="lg:text-end">
            <Link className="btn-primary" to="/booking">
              {t.bookingCta}
            </Link>
          </div>
        </div>
      </section>
    </AnimatedPage>
  );
}
