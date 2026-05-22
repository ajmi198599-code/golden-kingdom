export default function LanguageToggle({ lang, onChange }) {
  const isArabic = lang === "ar";

  return (
    <div
      className="inline-flex rounded-md border border-white/15 bg-white/[0.04] p-1"
      aria-label={isArabic ? "تبديل اللغة" : "Change language"}
    >
      <button
        type="button"
        className={`min-h-9 rounded px-3 text-xs font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-kingdom-gold ${
          !isArabic ? "bg-kingdom-gold text-kingdom-black" : "text-kingdom-sand hover:bg-white/10"
        }`}
        onClick={() => onChange("en")}
        aria-pressed={!isArabic}
      >
        EN
      </button>
      <button
        type="button"
        className={`min-h-9 rounded px-3 text-xs font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-kingdom-gold ${
          isArabic ? "bg-kingdom-gold text-kingdom-black" : "text-kingdom-sand hover:bg-white/10"
        }`}
        onClick={() => onChange("ar")}
        aria-pressed={isArabic}
      >
        عربي
      </button>
    </div>
  );
}
