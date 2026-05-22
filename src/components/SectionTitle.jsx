export default function SectionTitle({ eyebrow, title, body, align = "start", as = "h2" }) {
  const alignment = align === "center" ? "mx-auto text-center" : "text-start";
  const Heading = as;

  return (
    <div className={`max-w-3xl ${alignment}`}>
      {eyebrow ? (
        <p className="mb-4 text-[0.72rem] font-bold uppercase tracking-[0.34em] text-kingdom-gold/90">
          {eyebrow}
        </p>
      ) : null}
      <Heading className="text-balance text-3xl font-semibold leading-tight text-kingdom-sand sm:text-4xl lg:text-5xl">
        {title}
      </Heading>
      {body ? <p className="mt-6 max-w-2xl text-base leading-8 text-kingdom-sand/68 sm:text-lg">{body}</p> : null}
    </div>
  );
}
