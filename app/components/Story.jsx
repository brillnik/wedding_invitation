"use client";
import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { STORY } from "../data";
import Section, { SectionHead } from "./Section";

export default function Story() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const go = (n) => setI((n + STORY.length) % STORY.length);
  const s = STORY[i];

  return (
    <Section id="story" className="bg-blush">
      <SectionHead eyebrow="Our story" title="How forever began" />
      <div className="grid md:grid-cols-2 gap-6 md:gap-10 items-stretch max-w-5xl mx-auto">
        <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[380px] rounded-3xl overflow-hidden shadow-lg bg-night">
          <AnimatePresence mode="wait">
            <motion.div key={i} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0.01 : 0.4 }}>
              <Image src={s.image} alt="" fill sizes="(max-width: 768px) 100vw, 480px" className="object-cover object-top" />
              <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, transparent 55%, var(--door-shade))" }} />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="rounded-3xl bg-field border border-line p-7 sm:p-9 flex flex-col shadow-sm">
          <div role="tablist" aria-label="Story chapters" className="flex gap-2">
            {STORY.map((c, n) => (
              <button key={c.chapter} role="tab" aria-selected={n === i} aria-label={`Chapter ${n + 1}: ${c.title}`} onClick={() => setI(n)}
                className={`h-11 w-11 rounded-full text-sm font-bold border-2 transition ${n === i ? "bg-primary text-ivory border-primary" : "border-line text-muted hover:border-primary hover:text-primary"}`}>
                {n + 1}
              </button>
            ))}
          </div>
          <div className="mt-6 flex-1" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.div key={i} initial={{ opacity: 0, y: reduce ? 0 : 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0.01 : 0.35 }}>
                <p className="eyebrow text-gold-text">{s.chapter}</p>
                <h3 className="font-serifLux text-3xl sm:text-4xl text-ink mt-2 leading-tight">{s.title}</h3>
                <p className="mt-4 text-base text-muted leading-relaxed">{s.text}</p>
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="mt-8 flex gap-3">
            <button type="button" onClick={() => go(i - 1)} className="btn btn-outline flex-1"><ChevronLeft size={18} aria-hidden /> Previous</button>
            <button type="button" onClick={() => go(i + 1)} className="btn btn-primary flex-1">Next <ChevronRight size={18} aria-hidden /></button>
          </div>
        </div>
      </div>
    </Section>
  );
}
