"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Pin, MessageSquareHeart } from "lucide-react";
import { BLESSING_SUGGESTIONS } from "../data";
import Section, { SectionHead } from "./Section";

const TINTS = [
  "bg-blush", "bg-cream", "bg-[color-mix(in_srgb,var(--gold-light)_55%,var(--field))]", "bg-[color-mix(in_srgb,var(--primary)_10%,var(--field))]",
];
const TILTS = ["-rotate-2", "rotate-1", "rotate-2", "-rotate-1"];

export default function Blessings({ guest, setGuest }) {
  const reduce = useReducedMotion();
  const [wishes, setWishes] = useState([]);
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/blessings").then((r) => r.json()).then((d) => setWishes(d.blessings || [])).catch(() => {});
  }, []);

  const pin = async (e) => {
    e.preventDefault();
    if (!msg.trim()) return setError("Write a blessing first, or pick a suggestion.");
    setError("");
    setBusy(true);
    try {
      const res = await fetch("/api/blessings", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: guest, message: msg }) });
      const d = await res.json();
      if (!res.ok) throw new Error(d.error || "Could not pin your blessing.");
      setWishes((w) => [d.blessing, ...w]);
      setMsg("");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <Section id="blessings" className="bg-ivory">
      <SectionHead eyebrow="Blessing wall" title="Pin a wish for the couple" intro="Leave a few warm words. They'll live on the wall for Pallavi & Nikhil to read." />
      <div className="grid lg:grid-cols-[minmax(0,420px)_1fr] gap-8 lg:gap-12 items-start">
        <form onSubmit={pin} className="rounded-3xl bg-field border border-line p-6 sm:p-7 shadow-sm">
          <label htmlFor="bl-name" className="label">Your name</label>
          <input id="bl-name" className="field" value={guest} onChange={(e) => setGuest(e.target.value)} maxLength={60} placeholder="Your name" autoComplete="name" />
          <label htmlFor="bl-msg" className="label mt-5">Your blessing</label>
          <textarea id="bl-msg" className="field" rows={4} maxLength={280} value={msg} onChange={(e) => setMsg(e.target.value)} placeholder="Wishing you a lifetime of happiness…" />
          <p className="mt-1 text-right text-xs text-muted">{msg.length}/280</p>
          <p className="label mt-3">Need inspiration?</p>
          <div className="flex flex-col gap-2">
            {BLESSING_SUGGESTIONS.map((s) => (
              <button key={s} type="button" onClick={() => setMsg(s)} className="chip !justify-start !text-left !rounded-2xl !font-medium !leading-snug !py-2">{s}</button>
            ))}
          </div>
          {error && <p role="alert" className="mt-3 text-sm font-semibold text-primary">{error}</p>}
          <button type="submit" disabled={busy} className="btn btn-primary w-full mt-5"><Pin size={16} aria-hidden /> {busy ? "Pinning…" : "Pin to the wall"}</button>
        </form>

        <div>
          {wishes.length === 0 ? (
            <div className="rounded-3xl border-2 border-dashed border-line p-10 text-center text-muted">
              <MessageSquareHeart size={36} className="mx-auto text-gold-text" aria-hidden />
              <p className="mt-3 font-serifLux text-2xl text-ink">The wall is waiting for its first wish</p>
              <p className="mt-1 text-sm">Be the first to pin a blessing.</p>
            </div>
          ) : (
            <ul className="grid sm:grid-cols-2 gap-5">
              <AnimatePresence initial={false}>
                {wishes.map((w, i) => (
                  <motion.li key={w.id} layout={!reduce} initial={{ opacity: 0, scale: reduce ? 1 : 0.9 }} animate={{ opacity: 1, scale: 1 }}
                    className={`${TINTS[i % 4]} ${reduce ? "" : TILTS[i % 4]} rounded-2xl p-5 shadow-md border border-line`}>
                    <p className="font-serifLux text-xl leading-snug text-ink">&ldquo;{w.message}&rdquo;</p>
                    <p className="mt-3 text-xs font-bold uppercase tracking-widest text-gold-text">— {w.name}</p>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
          )}
        </div>
      </div>
    </Section>
  );
}
