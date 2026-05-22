export default function LanguageToggle({ lang, onChange }) {
  const isArabic = lang === "ar";

  return (
    <div
      className="inline-flex rounded-md border border-white/15 bg-white/[0.04] p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-md"
      aria-label={isArabic ? "تبديل اللغة" : "Change language"}
    >
      <button
        type="button"
        className={`min-h-9 rounded px-3 text-xs font-semibold transition duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-kingdom-gold ${
          !isArabic
            ? "bg-kingdom-gold text-kingdom-black shadow-[0_8px_24px_rgba(212,175,55,0.24)]"
            : "text-kingdom-sand hover:bg-white/10"
        }`}
        onClick={() => onChange("en")}
        aria-pressed={!isArabic}
      >
        EN
      </button>
      <button
        type="button"
        className={`min-h-9 rounded px-3 text-xs font-semibold transition duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-kingdom-gold ${
          isArabic
            ? "bg-kingdom-gold text-kingdom-black shadow-[0_8px_24px_rgba(212,175,55,0.24)]"
            : "text-kingdom-sand hover:bg-white/10"
        }`}
        onClick={() => onChange("ar")}
        aria-pressed={isArabic}
      >
        عربي
      </button>
    </div>
  );
}
