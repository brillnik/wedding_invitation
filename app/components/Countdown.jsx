"use client";
import { useEffect, useState } from "react";
import { WEDDING_ISO } from "../data";
import Section from "./Section";

export default function Countdown() {
  const [t, setT] = useState({ d: 0, h: 0, m: 0, s: 0 });
  useEffect(() => {
    const target = new Date(WEDDING_ISO).getTime();
    const tick = () => {
      const diff = Math.max(0, target - Date.now());
      setT({ d: Math.floor(diff / 864e5), h: Math.floor((diff % 864e5) / 36e5), m: Math.floor((diff % 36e5) / 6e4), s: Math.floor((diff % 6e4) / 1e3) });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <Section className="bg-night text-ivory !py-14 sm:!py-16" inner="max-w-xl">
      <p className="eyebrow text-gold-light text-center">Counting down to forever</p>
      <div className="grid grid-cols-4 gap-2 sm:gap-4 mt-6" role="timer" aria-label="Time until the wedding">
        {[["Days", t.d], ["Hours", t.h], ["Mins", t.m], ["Secs", t.s]].map(([l, v]) => (
          <div key={l} className="glass rounded-2xl py-4 text-center">
            <div className="font-serifLux text-4xl sm:text-5xl font-bold text-gold-light tabular-nums">{String(v).padStart(2, "0")}</div>
            <div className="text-[11px] uppercase tracking-widest text-ivory/80 mt-1">{l}</div>
          </div>
        ))}
      </div>
    </Section>
  );
}
