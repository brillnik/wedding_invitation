import { FAMILIES } from "../data";
import Section from "./Section";

export default function Families() {
  return (
    <Section className="bg-ivory !pb-8" inner="max-w-4xl">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
        {FAMILIES.map((f) => (
          <article key={f.title} className="rounded-3xl bg-field border border-line p-7 text-center shadow-sm">
            <p className="eyebrow text-gold-text">{f.title}</p>
            <h3 className="font-scriptLux text-5xl text-primary mt-2 leading-tight">{f.person}</h3>
            <p className="text-[11px] uppercase tracking-widest text-muted mt-3">{f.relation}</p>
            <p className="font-serifLux text-xl text-ink mt-1">{f.parents[0]}</p>
            <p className="text-gold-text" aria-hidden>&amp;</p>
            <p className="font-serifLux text-xl text-ink">{f.parents[1]}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
