"use client";
import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ChevronDown, Hotel, Plane, TrainFront, MapPin } from "lucide-react";
import { HOTELS, TRAVEL } from "../data";
import Section, { SectionHead } from "./Section";

const ICONS = { hotels: Hotel, air: Plane, train: TrainFront };

export default function Stays() {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState("hotels");
  const items = [{ id: "hotels", title: "Recommended hotels in Gaya & Bodh Gaya" }, ...TRAVEL];

  return (
    <Section id="stay" className="bg-night text-ivory" inner="max-w-3xl">
      <SectionHead light eyebrow="Guest hospitality · Bodh Gaya" title="Stays & reaching Bodh Gaya" />
      <div className="space-y-4">
        {items.map((it) => {
          const Icon = ICONS[it.id];
          const isOpen = open === it.id;
          return (
            <div key={it.id} className={`rounded-3xl border transition-colors ${isOpen ? "border-gold/60" : "border-ivory/20"}`}>
              <h3>
                <button type="button" aria-expanded={isOpen} aria-controls={`panel-${it.id}`} id={`acc-${it.id}`} onClick={() => setOpen(isOpen ? "" : it.id)}
                  className="w-full min-h-[64px] flex items-center gap-4 px-5 sm:px-6 py-4 text-left">
                  <Icon size={22} className="text-gold-light shrink-0" aria-hidden />
                  <span className="flex-1 font-serifLux text-xl sm:text-2xl text-gold-light leading-snug">{it.title}</span>
                  <ChevronDown size={22} className={`text-gold-light shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} aria-hidden />
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div id={`panel-${it.id}`} role="region" aria-labelledby={`acc-${it.id}`} key="p"
                    initial={{ height: reduce ? "auto" : 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: reduce ? "auto" : 0, opacity: 0 }}
                    transition={{ duration: reduce ? 0.01 : 0.3 }} className="overflow-hidden">
                    <div className="px-5 sm:px-6 pb-6">
                      {it.id === "hotels" ? (
                        <div className="grid sm:grid-cols-2 gap-4">
                          {HOTELS.map((h) => (
                            <div key={h.name} className={`rounded-2xl p-5 bg-deeper/60 border ${h.venue ? "sm:col-span-2 border-gold/60" : "border-ivory/10"}`}>
                              <div className="flex flex-wrap items-center gap-2">
                                <p className="font-bold text-ivory">{h.name}</p>
                                {h.tag && <span className="rounded-full bg-gold text-deeper px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider">{h.tag}</span>}
                              </div>
                              <p className="mt-1 flex items-start gap-1.5 text-sm text-gold-light"><MapPin size={14} className="mt-0.5 shrink-0" aria-hidden />{h.meta}</p>
                              <p className="mt-2 text-sm text-ivory/85 leading-relaxed">{h.text}</p>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-base text-ivory/90 leading-relaxed">{it.text}</p>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
