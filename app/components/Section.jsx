export default function Section({ id, className = "", children, inner = "max-w-6xl" }) {
  return (
    <section id={id} className={`scroll-mt-16 px-4 sm:px-6 py-16 sm:py-24 ${className}`}>
      <div className={`${inner} mx-auto`}>{children}</div>
    </section>
  );
}

export function SectionHead({ eyebrow, title, intro, light = false, align = "center" }) {
  return (
    <div className={`${align === "center" ? "text-center mx-auto" : ""} max-w-2xl mb-10 sm:mb-14`}>
      <p className={`eyebrow ${light ? "text-gold-light" : "text-gold-text"}`}>{eyebrow}</p>
      <h2 className={`h-section mt-3 ${light ? "text-ivory" : "text-ink"}`}>{title}</h2>
      {intro && <p className={`mt-4 text-base leading-relaxed ${light ? "text-ivory/85" : "text-muted"}`}>{intro}</p>}
    </div>
  );
}
