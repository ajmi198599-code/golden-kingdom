import { useState } from "react";
import AnimatedPage from "../components/AnimatedPage.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import { regions } from "../data/regions.js";

const copy = {
  en: {
    eyebrow: "Booking inquiry",
    title: "Tell us the shape of the journey.",
    body: "This Phase 1 form is intentionally frontend-only. It is ready for concierge integration without pretending to send bookings today.",
    name: "Name",
    email: "Email",
    phone: "Phone",
    region: "Selected region",
    travelType: "Travel type",
    message: "Message",
    chooseRegion: "Choose a region",
    chooseTravel: "Choose travel type",
    submit: "Prepare Inquiry",
    status: "Inquiry prepared locally. No booking has been sent in Phase 1.",
    types: ["Private leisure", "VIP family journey", "Executive travel", "Cultural itinerary", "Red Sea escape"]
  },
  ar: {
    eyebrow: "استفسار حجز",
    title: "أخبرنا بشكل الرحلة.",
    body: "نموذج المرحلة الأولى واجهة فقط عن قصد. إنه جاهز لتكامل كونسيرج لاحق دون الادعاء بإرسال حجوزات اليوم.",
    name: "الاسم",
    email: "البريد الإلكتروني",
    phone: "الهاتف",
    region: "المنطقة المختارة",
    travelType: "نوع الرحلة",
    message: "الرسالة",
    chooseRegion: "اختر منطقة",
    chooseTravel: "اختر نوع الرحلة",
    submit: "تجهيز الاستفسار",
    status: "تم تجهيز الاستفسار محلياً. لم يتم إرسال أي حجز في المرحلة الأولى.",
    types: ["ترفيه خاص", "رحلة عائلية VIP", "سفر تنفيذي", "مسار ثقافي", "هروب إلى البحر الأحمر"]
  }
};

export default function Booking({ lang }) {
  const [status, setStatus] = useState("");
  const t = copy[lang];
  const isArabic = lang === "ar";

  function handleSubmit(event) {
    event.preventDefault();
    setStatus(t.status);
  }

  return (
    <AnimatedPage className="page-shell">
      <section className="section-shell pt-32">
        <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr]">
          <SectionTitle eyebrow={t.eyebrow} title={t.title} body={t.body} as="h1" />
          <form className="rounded-md border border-white/10 bg-white/[0.035] p-5 sm:p-8" onSubmit={handleSubmit}>
            <div className="grid gap-5 md:grid-cols-2">
              <label className="field-label">
                {t.name}
                <input className="field-control" name="name" type="text" autoComplete="name" required />
              </label>
              <label className="field-label">
                {t.email}
                <input className="field-control" name="email" type="email" autoComplete="email" required />
              </label>
              <label className="field-label">
                {t.phone}
                <input className="field-control" name="phone" type="tel" autoComplete="tel" />
              </label>
              <label className="field-label">
                {t.region}
                <select className="field-control" name="region" defaultValue="" required>
                  <option value="" disabled>
                    {t.chooseRegion}
                  </option>
                  {regions.map((region) => (
                    <option key={region.slug} value={region.slug}>
                      {isArabic ? region.nameAr : region.nameEn}
                    </option>
                  ))}
                </select>
              </label>
              <label className="field-label md:col-span-2">
                {t.travelType}
                <select className="field-control" name="travelType" defaultValue="" required>
                  <option value="" disabled>
                    {t.chooseTravel}
                  </option>
                  {t.types.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </label>
              <label className="field-label md:col-span-2">
                {t.message}
                <textarea className="field-control min-h-40 resize-y" name="message" required />
              </label>
            </div>
            <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <button type="submit" className="btn-primary">
                {t.submit}
              </button>
              {status ? <p className="text-sm leading-6 text-kingdom-sand/70" role="status">{status}</p> : null}
            </div>
          </form>
        </div>
      </section>
    </AnimatedPage>
  );
}
