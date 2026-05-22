import { Link } from "react-router-dom";

export default function RegionCard({ region, lang = "en", featured = false }) {
  const isArabic = lang === "ar";
  const name = isArabic ? region.nameAr : region.nameEn;
  const tagline = isArabic ? region.taglineAr : region.taglineEn;
  const description = isArabic ? region.descriptionAr : region.descriptionEn;
  const alt = isArabic ? region.heroAltAr : region.heroAltEn;

  return (
    <article
      className={`group relative overflow-hidden rounded-md border border-white/10 bg-kingdom-black shadow-[0_22px_80px_rgba(0,0,0,0.28)] transition-all duration-500 ease-out hover:-translate-y-1 hover:border-kingdom-gold/35 hover:shadow-gold ${
        featured ? "min-h-[430px]" : "min-h-[370px]"
      }`}
    >
      <img
        src={region.heroImage}
        alt={alt}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition duration-[1200ms] ease-out group-hover:scale-[1.065]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-kingdom-black via-kingdom-black/62 to-kingdom-black/8 transition duration-700 group-hover:via-kingdom-black/48" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_18%,rgba(245,241,232,0.16),transparent_38%),linear-gradient(90deg,rgba(11,11,11,0.28),transparent_38%,rgba(11,11,11,0.28))] opacity-70 transition duration-700 group-hover:opacity-95" />
      <div className="absolute inset-x-0 top-0 h-px opacity-90" style={{ backgroundColor: region.themeColor }} />
      <div className="absolute inset-0 rounded-md ring-1 ring-inset ring-white/5 transition duration-500 group-hover:ring-kingdom-gold/25" />
      <div className="relative flex min-h-[inherit] flex-col justify-end p-6 sm:p-8">
        <p className="mb-3 text-[0.7rem] font-bold uppercase tracking-[0.3em] text-kingdom-gold/90">
          {isArabic ? "منطقة" : "Region"}
        </p>
        <h3 className="text-3xl font-semibold leading-tight text-kingdom-sand transition duration-500 group-hover:text-white">
          {name}
        </h3>
        <p className="mt-3 text-lg leading-7 text-white/84">{tagline}</p>
        <p className="mt-4 line-clamp-3 text-sm leading-7 text-white/62 transition duration-500 group-hover:text-white/76">
          {description}
        </p>
        <Link
          to={`/regions/${region.slug}`}
          className="mt-7 inline-flex w-fit items-center justify-center rounded-md border border-kingdom-gold/55 bg-kingdom-black/18 px-5 py-3 text-sm font-semibold text-kingdom-gold backdrop-blur-sm transition duration-300 hover:bg-kingdom-gold hover:text-kingdom-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-kingdom-gold"
        >
          {isArabic ? "استكشف المنطقة" : "Explore Region"}
        </Link>
      </div>
    </article>
  );
}
