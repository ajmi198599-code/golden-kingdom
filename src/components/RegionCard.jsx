import { Link } from "react-router-dom";

export default function RegionCard({ region, lang = "en", featured = false }) {
  const isArabic = lang === "ar";
  const name = isArabic ? region.nameAr : region.nameEn;
  const tagline = isArabic ? region.taglineAr : region.taglineEn;
  const description = isArabic ? region.descriptionAr : region.descriptionEn;
  const alt = isArabic ? region.heroAltAr : region.heroAltEn;

  return (
    <article className={`group relative overflow-hidden rounded-md border border-white/10 bg-kingdom-black ${
      featured ? "min-h-[420px]" : "min-h-[360px]"
    }`}>
      <img
        src={region.heroImage}
        alt={alt}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-kingdom-black via-kingdom-black/58 to-kingdom-black/12" />
      <div className="absolute inset-x-0 top-0 h-1" style={{ backgroundColor: region.themeColor }} />
      <div className="relative flex min-h-[inherit] flex-col justify-end p-6 sm:p-8">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.28em] text-kingdom-gold">
          {isArabic ? "منطقة" : "Region"}
        </p>
        <h3 className="text-3xl font-semibold text-kingdom-sand">{name}</h3>
        <p className="mt-3 text-lg leading-7 text-white/86">{tagline}</p>
        <p className="mt-4 line-clamp-3 text-sm leading-7 text-white/66">{description}</p>
        <Link
          to={`/regions/${region.slug}`}
          className="mt-7 inline-flex w-fit items-center justify-center rounded-md border border-kingdom-gold/70 px-5 py-3 text-sm font-semibold text-kingdom-gold transition hover:bg-kingdom-gold hover:text-kingdom-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-kingdom-gold"
        >
          {isArabic ? "استكشف المنطقة" : "Explore Region"}
        </Link>
      </div>
    </article>
  );
}
