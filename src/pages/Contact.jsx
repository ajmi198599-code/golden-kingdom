import AnimatedPage from "../components/AnimatedPage.jsx";
import SectionTitle from "../components/SectionTitle.jsx";

const copy = {
  en: {
    eyebrow: "Contact",
    title: "For private travel conversations.",
    body: "Golden Kingdom is currently a Phase 1 platform foundation. Contact details are placeholders until the concierge operation is connected.",
    email: "concierge@goldenkingdom.example",
    phone: "+966 00 000 0000",
    social: "Instagram / LinkedIn / X",
    signature: "Mohammed Ajmi"
  },
  ar: {
    eyebrow: "تواصل",
    title: "لمحادثات السفر الخاصة.",
    body: "Golden Kingdom حالياً أساس منصة للمرحلة الأولى. بيانات التواصل مؤقتة حتى ربط عملية الكونسيرج.",
    email: "concierge@goldenkingdom.example",
    phone: "+966 00 000 0000",
    social: "Instagram / LinkedIn / X",
    signature: "محمد عجمي"
  }
};

export default function Contact({ lang }) {
  const t = copy[lang];

  return (
    <AnimatedPage className="page-shell">
      <section className="section-shell pt-32">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <SectionTitle eyebrow={t.eyebrow} title={t.title} body={t.body} as="h1" />
          <div className="rounded-md border border-white/10 bg-white/[0.035] p-7 sm:p-9">
            <dl className="space-y-7">
              <div>
                <dt className="text-xs font-bold uppercase tracking-[0.28em] text-kingdom-gold">Email</dt>
                <dd className="mt-3 text-xl text-kingdom-sand">{t.email}</dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-[0.28em] text-kingdom-gold">
                  {lang === "ar" ? "الهاتف" : "Phone"}
                </dt>
                <dd className="mt-3 text-xl text-kingdom-sand">{t.phone}</dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-[0.28em] text-kingdom-gold">
                  {lang === "ar" ? "المنصات" : "Social"}
                </dt>
                <dd className="mt-3 text-xl text-kingdom-sand">{t.social}</dd>
              </div>
            </dl>
            <p className="mt-10 border-t border-white/10 pt-6 text-sm text-kingdom-sand/58">
              {lang === "ar" ? "التوجيه الإبداعي:" : "Creative Direction:"} {t.signature}
            </p>
          </div>
        </div>
      </section>
    </AnimatedPage>
  );
}
