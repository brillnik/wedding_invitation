export default function Section({ id, className = "", children, inner = "max-w-6xl" }) {
  return (
    <section id={id} className={`min-h-full flex flex-col justify-center px-4 sm:px-6 py-6 sm:py-8 ${className}`}>
      <div className={`${inner} w-full mx-auto`}>{children}</div>
    </section>
  );
}

export function SectionHead({ eyebrow, title, intro, light = false, align = "center" }) {
  return (
    <div className={`${align === "center" ? "text-center mx-auto" : ""} max-w-2xl mb-6 sm:mb-8`}>
      <p className={`eyebrow ${light ? "text-gold-light" : "text-gold-text"}`}>{eyebrow}</p>
      <h2 className={`h-section mt-2 ${light ? "text-ivory" : "text-ink"}`}>{title}</h2>
      {intro && <p className={`section-intro mt-3 text-base leading-relaxed ${light ? "text-ivory/85" : "text-muted"}`}>{intro}</p>}
    </div>
  );
}
