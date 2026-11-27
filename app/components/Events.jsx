"use client";
import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Check, CalendarPlus, MapPin, Clock, Shirt, ArrowRight } from "lucide-react";
import { EVENTS, VENUE, MAP_URL, gcalUrl } from "../data";
import Section, { SectionHead } from "./Section";
import { useNav } from "./NavContext";

const TABS = [["all", "All"], [22, "Thu · 22 Apr"], [23, "Fri · 23 Apr"]];

export default function Events({ selected, setSelected }) {
  const reduce = useReducedMotion();
  const { go } = useNav();
  const [day, setDay] = useState("all");
  const list = EVENTS.filter((e) => day === "all" || e.day === day);
  const toggle = (id) => setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  const chosen = EVENTS.filter((e) => selected.includes(e.id));

  return (
    <Section id="events" className="bg-ivory">
      <SectionHead eyebrow="Celebrations" title="Build your weekend" intro="Two days, four celebrations at one venue. Tell us which ones you'll be at." />

      <div role="tablist" aria-label="Filter by day" className="flex flex-wrap justify-center gap-2 mb-8">
        {TABS.map(([v, label]) => (
          <button key={label} role="tab" aria-selected={day === v} onClick={() => setDay(v)} className="chip" style={day === v ? { background: "var(--primary)", color: "var(--ivory)", borderColor: "var(--primary)" } : undefined}>
            {label}
          </button>
        ))}
      </div>

      <p className="sm:hidden text-center text-xs text-muted -mt-3 mb-3">Swipe the cards to see every celebration</p>
      <div data-noswipe className="events-grid no-scrollbar">
        <AnimatePresence mode="popLayout">
          {list.map((ev) => {
            const on = selected.includes(ev.id);
            return (
              <motion.article
                key={ev.id} layout={!reduce} initial={{ opacity: 0, y: reduce ? 0 : 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                className={`event-card flex flex-col overflow-hidden rounded-3xl bg-field shadow-md transition-shadow ${on ? "ring-2 ring-gold" : "ring-1 ring-line"}`}
              >
                <div className="event-img relative h-28 sm:h-32 overflow-hidden">
                  {ev.image ? (
                    <Image src={ev.image} alt="" fill sizes="(max-width: 640px) 100vw, 380px" className="object-cover" />
                  ) : (
                    <div className="absolute inset-0" style={{ background: "radial-gradient(circle at 30% 30%, var(--gold-light), var(--gold) 75%)" }} />
                  )}
                  <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, transparent 40%, var(--door-shade))" }} />
                  <span className="absolute top-3 left-3 rounded-full bg-night px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-gold-light">{ev.dayLabel}</span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-scriptLux text-4xl text-primary leading-tight">{ev.name}</h3>
                  <p className="mt-3 flex items-center gap-2 text-sm font-bold text-ink"><Clock size={16} className="text-gold-text" aria-hidden /> {ev.time}</p>
                  <p className="mt-1.5 text-xs text-muted leading-relaxed">{VENUE}</p>
                  <div className="mt-4 flex items-center gap-3">
                    <Shirt size={16} className="text-gold-text shrink-0" aria-hidden />
                    <p className="text-sm text-muted flex-1">{ev.dress}</p>
                    <span className="flex -space-x-1.5" aria-hidden>
                      {ev.swatches.map((c) => <span key={c} className="h-6 w-6 rounded-full border-2 border-field" style={{ background: c }} />)}
                    </span>
                  </div>

                  <div className="mt-auto pt-6 flex items-center gap-2">
                    <button type="button" aria-pressed={on} onClick={() => toggle(ev.id)}
                      className={`btn flex-1 whitespace-nowrap !px-3 !tracking-[.08em] ${on ? "bg-primary text-ivory ring-2 ring-gold ring-offset-2 ring-offset-field" : "btn-outline"}`}>
                      {on && <Check size={16} aria-hidden />} I&apos;ll be there
                    </button>
                    <a href={gcalUrl(ev)} target="_blank" rel="noopener noreferrer" aria-label={`Add ${ev.short} to Google Calendar`} className="icon-btn !bg-blush text-primary"><CalendarPlus size={20} aria-hidden /></a>
                    <a href={MAP_URL} target="_blank" rel="noopener noreferrer" aria-label={`${ev.short} venue on Google Maps`} className="icon-btn !bg-blush text-primary"><MapPin size={20} aria-hidden /></a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </div>

      <div className="mt-6 mx-auto max-w-3xl rounded-3xl border-2 border-dashed border-gold p-5 sm:p-6 flex flex-col sm:flex-row items-center gap-4 sm:justify-between text-center sm:text-left soft-gold" aria-live="polite">
        <div>
          <p className="eyebrow text-gold-text">Your weekend</p>
          <p className="mt-1 font-serifLux text-xl text-ink">
            {chosen.length} of {EVENTS.length}{chosen.length ? ` · ${chosen.map((e) => e.short).join(", ")}` : " · pick the celebrations you'll join"}
          </p>
        </div>
        <button type="button" onClick={() => go("rsvp")} className="btn btn-primary shrink-0">Continue to RSVP <ArrowRight size={16} aria-hidden /></button>
      </div>
    </Section>
  );
}
