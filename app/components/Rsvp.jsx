"use client";
import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import confetti from "canvas-confetti";
import { Check, Minus, Plus, PartyPopper, HeartHandshake, Pencil, MessageSquareHeart, ArrowLeft, ArrowRight, Send } from "lucide-react";
import { EVENTS, MEALS, confettiColors } from "../data";
import Section from "./Section";
import { useNav } from "./NavContext";

export default function Rsvp({ guest, setGuest, selected, setSelected }) {
  const reduce = useReducedMotion();
  const { go } = useNav();
  const [step, setStep] = useState(1);
  const [attending, setAttending] = useState(true);
  const [guests, setGuests] = useState(2);
  const [meal, setMeal] = useState("Vegetarian");
  const [song, setSong] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  const choose = (yes) => {
    if (!guest.trim()) return setError("Please enter your name first.");
    setError("");
    setAttending(yes);
    setStep(yes ? 2 : 4);
  };
  const toggle = (id) => setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  const back = () => setStep(!attending && step === 4 ? 1 : step - 1);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: guest, attending, guests, events: selected, meal, song, note }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Could not send your RSVP. Please try again.");
      setDone(true);
      confetti({ particleCount: 110, spread: 85, colors: confettiColors(), disableForReducedMotion: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  const chosenEvents = EVENTS.filter((e) => selected.includes(e.id));
  const fade = { initial: { opacity: 0, x: reduce ? 0 : 20 }, animate: { opacity: 1, x: 0 }, exit: { opacity: 0 }, transition: { duration: reduce ? 0.01 : 0.28 } };

  return (
    <Section id="rsvp" className="bg-gradient-to-b from-primary to-deeper text-ivory" inner="max-w-2xl">
      <div className="text-center mb-6">
        <p className="eyebrow text-gold-light">Kindly respond</p>
        <h2 className="h-section mt-3">RSVP in four taps</h2>
        <p className="mt-4 text-ivory/85">Let us know who is coming so we can welcome you warmly in Bodh Gaya.</p>
      </div>

      <div className="rounded-[2rem] bg-field text-ink p-6 sm:p-10 shadow-2xl">
        {done ? (
          <div>
            {attending ? (
              <div className="mx-auto max-w-md overflow-hidden rounded-3xl border border-line shadow-lg bg-ivory">
                <div className="bg-night text-ivory text-center px-6 py-7">
                  <p className="eyebrow text-gold-light">Guest pass · Bodh Gaya 2027</p>
                  <p className="font-scriptLux text-5xl mt-3 leading-tight">{guest}</p>
                </div>
                <div className="border-t-2 border-dashed border-gold mx-5" />
                <dl className="grid grid-cols-2 gap-5 p-6 text-sm">
                  <div><dt className="label !m-0">Guests</dt><dd className="font-serifLux text-2xl">{guests}</dd></div>
                  <div><dt className="label !m-0">Meal</dt><dd className="font-serifLux text-2xl">{meal}</dd></div>
                  <div className="col-span-2">
                    <dt className="label !m-0">Celebrations</dt>
                    <dd className="mt-1 flex flex-wrap gap-2">
                      {chosenEvents.map((e) => <span key={e.id} className="rounded-full bg-blush text-primary px-3 py-1 text-xs font-bold">{e.short}</span>)}
                    </dd>
                  </div>
                  {song && <div className="col-span-2"><dt className="label !m-0">Sangeet song request</dt><dd className="font-serifLux text-xl">{song}</dd></div>}
                </dl>
              </div>
            ) : (
              <div className="text-center max-w-md mx-auto py-4">
                <HeartHandshake size={40} className="mx-auto text-primary" aria-hidden />
                <h3 className="font-serifLux text-3xl mt-3">We&apos;ll miss you, {guest}</h3>
                <p className="mt-3 text-muted">Thank you for letting us know. You will be in our hearts through the celebrations.</p>
              </div>
            )}
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <button type="button" onClick={() => { setDone(false); setStep(1); }} className="btn btn-outline"><Pencil size={16} aria-hidden /> Edit my RSVP</button>
              <button type="button" onClick={() => go("blessings")} className="btn btn-primary"><MessageSquareHeart size={16} aria-hidden /> Leave a blessing</button>
            </div>
          </div>
        ) : (
          <form onSubmit={submit} noValidate>
            <div className="grid grid-cols-4 gap-2" role="progressbar" aria-valuemin={1} aria-valuemax={4} aria-valuenow={step} aria-label={`Step ${step} of 4`}>
              {[1, 2, 3, 4].map((n) => <span key={n} className={`h-1.5 rounded-full transition-colors duration-300 ${n <= step ? "bg-gold" : "bg-line"}`} />)}
            </div>

            <AnimatePresence mode="wait">
              <motion.div key={step} {...fade} className="mt-8 min-h-[220px]">
                {step === 1 && (
                  <div>
                    <label htmlFor="rsvp-name" className="label">Your full name *</label>
                    <input id="rsvp-name" className="field" value={guest} onChange={(e) => setGuest(e.target.value)} placeholder="e.g., Aarav Sharma & Family" autoComplete="name" maxLength={100} />
                    <p className="label mt-6">Will you join us?</p>
                    <div className="grid sm:grid-cols-2 gap-3">
                      <button type="button" onClick={() => choose(true)} className="btn btn-primary !normal-case !tracking-normal !text-base"><PartyPopper size={18} aria-hidden /> Joyfully attending</button>
                      <button type="button" onClick={() => choose(false)} className="btn btn-outline !normal-case !tracking-normal !text-base">Regretfully declining</button>
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="text-center">
                    <p className="label !ml-0">How many guests, including you?</p>
                    <div className="mt-4 inline-flex items-center gap-6">
                      <button type="button" onClick={() => setGuests((g) => Math.max(1, g - 1))} disabled={guests <= 1} aria-label="Fewer guests" className="h-12 w-12 rounded-full border-2 border-primary text-primary grid place-items-center disabled:opacity-40"><Minus size={20} aria-hidden /></button>
                      <span className="font-serifLux text-6xl text-primary w-16 tabular-nums" aria-live="polite">{guests}</span>
                      <button type="button" onClick={() => setGuests((g) => Math.min(6, g + 1))} disabled={guests >= 6} aria-label="More guests" className="h-12 w-12 rounded-full border-2 border-primary text-primary grid place-items-center disabled:opacity-40"><Plus size={20} aria-hidden /></button>
                    </div>
                    <p className="mt-3 text-sm text-muted">Up to 6 guests per RSVP</p>
                  </div>
                )}

                {step === 3 && (
                  <div>
                    <p className="label">Which celebrations will you attend?</p>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {EVENTS.map((e) => {
                        const on = selected.includes(e.id);
                        return (
                          <button key={e.id} type="button" aria-pressed={on} onClick={() => toggle(e.id)}
                            className={`min-h-[56px] flex items-center justify-between gap-3 rounded-2xl border-2 px-4 py-3 text-left transition ${on ? "border-primary bg-blush" : "border-line bg-field hover:border-gold"}`}>
                            <span><span className="block font-semibold">{e.short}</span><span className="block text-xs text-muted">{e.dayLabel} · {e.time}</span></span>
                            <span className={`h-6 w-6 rounded-full grid place-items-center ${on ? "bg-primary text-ivory" : "border-2 border-line"}`}>{on && <Check size={14} aria-hidden />}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {step === 4 && attending && (
                  <div>
                    <p className="label">Meal preference</p>
                    <div className="flex flex-wrap gap-2">
                      {MEALS.map((m) => <button key={m} type="button" className="chip" aria-pressed={meal === m} onClick={() => setMeal(m)}>{m}</button>)}
                    </div>
                    <label htmlFor="rsvp-song" className="label mt-6">Sangeet song request (optional)</label>
                    <input id="rsvp-song" className="field" value={song} onChange={(e) => setSong(e.target.value)} maxLength={150} placeholder="A song you'd love to dance to" />
                  </div>
                )}

                {step === 4 && !attending && (
                  <div>
                    <label htmlFor="rsvp-note" className="label">A note for the couple (optional)</label>
                    <textarea id="rsvp-note" className="field" rows={5} value={note} onChange={(e) => setNote(e.target.value)} maxLength={500} placeholder="Sending you our love and best wishes…" />
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {error && <p role="alert" className="mt-2 text-sm font-semibold text-primary">{error}</p>}

            {step > 1 && (
              <div className="mt-6 flex items-center justify-between gap-3">
                <button type="button" onClick={back} className="btn btn-outline"><ArrowLeft size={16} aria-hidden /> Back</button>
                {step < 4 ? (
                  <button type="button" className="btn btn-primary" onClick={() => { if (step === 3 && selected.length === 0) return setError("Choose at least one celebration."); setError(""); setStep(step + 1); }}>Next <ArrowRight size={16} aria-hidden /></button>
                ) : (
                  <button type="submit" disabled={busy} className="btn btn-primary"><Send size={16} aria-hidden /> {busy ? "Sending…" : "Send my RSVP"}</button>
                )}
              </div>
            )}
          </form>
        )}
      </div>
    </Section>
  );
}
