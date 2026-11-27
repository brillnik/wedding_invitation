"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import confetti from "canvas-confetti";
import { CalendarHeart, Share2, ArrowRight } from "lucide-react";
import coupleIllustrated from "../../public/images/couple-illustrated.jpg";
import palaceDoors from "../../public/images/palace-doors.jpg";
import { shareInvite, confettiColors } from "../data";
import { useNav } from "./NavContext";

const PETALS = Array.from({ length: 22 }, (_, i) => ({
  left: `${(i * 47 + 5) % 100}%`,
  dur: 8 + ((i * 5) % 7),
  delay: -((i * 1.3) % 9),
  sway: ((i % 2) * 2 - 1) * (24 + ((i * 13) % 50)),
  alt: i % 3 === 0,
}));

function Door({ side, open, reduce }) {
  const left = side === "left";
  return (
    <motion.div
      aria-hidden
      className={`absolute top-0 bottom-0 w-1/2 overflow-hidden ${left ? "left-0" : "right-0"}`}
      animate={reduce ? { opacity: open ? 0 : 1 } : { x: open ? (left ? "-101%" : "101%") : 0 }}
      transition={{ duration: reduce ? 0.5 : 1.3, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className={`absolute top-0 bottom-0 w-[200%] ${left ? "left-0" : "-left-full"}`}>
        <Image src={palaceDoors} alt="" fill sizes="200vw" className="object-cover" priority />
      </div>
      <div className="absolute inset-0" style={{ background: "var(--door-shade)" }} />
    </motion.div>
  );
}

export default function Hero({ guest, onOpen, onReady }) {
  const { go } = useNav();
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState("closed"); // closed | opening | open
  const [name, setName] = useState(guest);
  const [error, setError] = useState("");

  useEffect(() => { if (guest && !name) setName(guest); }, [guest]); // eslint-disable-line react-hooks/exhaustive-deps

  const submit = (e) => {
    e.preventDefault();
    const n = name.trim();
    if (!n) return setError("Please tell us your name to open the doors.");
    setError("");
    onOpen(n);
    setPhase("opening");
    confetti({ particleCount: 90, spread: 80, origin: { y: 0.6 }, colors: confettiColors(), disableForReducedMotion: true });
    setTimeout(() => { setPhase("open"); onReady?.(); }, reduce ? 600 : 1400);
  };

  const opened = phase !== "closed";

  return (
    <section
      id="top"
      className="relative min-h-full overflow-clip px-4 py-5 text-center flex flex-col justify-center"
      style={{ background: "radial-gradient(ellipse 70% 55% at 50% 38%, var(--hero-glow), var(--ivory) 75%)" }}
    >
      {opened && !reduce && (
        <div className="absolute inset-0 pointer-events-none overflow-clip z-10" aria-hidden>
          {PETALS.map((p, i) => (
            <span key={i} className={`petal ${p.alt ? "alt" : ""}`} style={{ left: p.left, animationDuration: `${p.dur}s`, animationDelay: `${p.delay}s`, "--sway": `${p.sway}px` }} />
          ))}
        </div>
      )}

      <div className="relative max-w-4xl mx-auto">
        <p className="text-[12px] uppercase tracking-[.28em] text-primary font-bold">|| Shri Ganeshaya Namah ||</p>

        <div
          className="mx-auto mt-4 sm:mt-6 w-[clamp(170px,calc((100svh-600px)*0.75),min(86%,360px))] p-[10px] bg-gold"
          style={{ borderRadius: "999px 999px 6px 6px", boxShadow: "0 25px 50px -12px rgba(0,0,0,.25)" }}
        >
          <Image src={coupleIllustrated} alt="Pallavi and Nikhil, illustrated portrait" priority sizes="360px" className="w-full h-auto block" style={{ borderRadius: "999px 999px 4px 4px" }} />
        </div>

        <h1 className="font-scriptLux text-primary mt-4 sm:mt-6 leading-tight" style={{ fontSize: "clamp(54px, 13vw, 72px)" }}>Pallavi &amp; Nikhil</h1>
        <p className="mt-3 text-[14px] font-semibold text-muted">23 April 2027 · Bodh Gaya, Bihar</p>

        <AnimatePresence>
          {opened && guest && (
            <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reduce ? 0 : 0.9 }} className="mt-4 font-serifLux text-2xl text-primary">
              Dear {guest}, you are warmly invited
            </motion.p>
          )}
        </AnimatePresence>

        <p className="mt-4 max-w-md mx-auto text-[15px] text-muted leading-relaxed">
          With the blessings of our families, we invite you to share in our joy and bless the union of Pallavi &amp; Nikhil.
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <button type="button" onClick={() => go("events")} className="btn btn-primary"><CalendarHeart size={18} aria-hidden /> Plan my weekend <ArrowRight size={16} aria-hidden /></button>
          <button type="button" onClick={() => shareInvite(guest)} className="btn btn-outline"><Share2 size={18} aria-hidden /> Share invite</button>
        </div>
      </div>

      {phase !== "open" && (
        <div className={`absolute inset-0 z-20 overflow-clip ${opened ? "pointer-events-none" : ""}`} role="dialog" aria-label="Open the invitation">
          <Door side="left" open={opened} reduce={reduce} />
          <Door side="right" open={opened} reduce={reduce} />
          <motion.div
            className="absolute inset-x-0 top-0 h-[100svh] max-h-full flex items-center justify-center px-5"
            animate={{ opacity: opened ? 0 : 1, scale: opened ? 0.96 : 1 }}
            transition={{ duration: 0.45 }}
            style={{ position: "sticky" }}
          >
            <form onSubmit={submit} className="w-full max-w-sm text-center text-ivory">
              <div className="diya mx-auto mb-6" aria-hidden><span className="diya-flame" /><span className="diya-bowl" /></div>
              <p className="eyebrow text-gold-light">Shubh Vivaah · Bodh Gaya</p>
              <h2 className="font-scriptLux text-5xl sm:text-6xl mt-2 leading-tight">Pallavi &amp; Nikhil</h2>
              <label htmlFor="gate-name" className="block mt-8 font-serifLux text-2xl">Who is opening this invitation?</label>
              <input
                id="gate-name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" maxLength={60}
                placeholder="Your name" aria-invalid={!!error} aria-describedby={error ? "gate-err" : undefined}
                className="field mt-4 text-center !bg-[color-mix(in_srgb,var(--ivory)_12%,transparent)] !text-ivory !border-gold-light/60 placeholder:!text-ivory/70"
              />
              {error && <p id="gate-err" role="alert" className="mt-2 text-sm text-gold-light">{error}</p>}
              <button type="submit" className="btn btn-gold mt-5 w-full">Open the doors</button>
            </form>
          </motion.div>
        </div>
      )}
    </section>
  );
}
