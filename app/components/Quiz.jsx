"use client";
import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Check, X, RotateCcw, ArrowRight, Trophy } from "lucide-react";
import { QUIZ } from "../data";
import Section, { SectionHead } from "./Section";

const MESSAGES = [
  "A lovely start — now you know the story. See you in Bodh Gaya!",
  "Not bad at all. A little more of our story awaits you at the wedding.",
  "Great job — you clearly know us well!",
  "Perfect score — you're officially part of the family!",
  "Perfect score — you're officially part of the family!",
];

export default function Quiz() {
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const q = QUIZ[n];

  const pick = (o) => {
    if (picked) return;
    setPicked(o);
    if (o === q.answer) setScore((s) => s + 1);
  };
  const next = () => {
    if (n + 1 >= QUIZ.length) return setDone(true);
    setN(n + 1);
    setPicked(null);
  };
  const reset = () => { setN(0); setPicked(null); setScore(0); setDone(false); };

  return (
    <Section id="quiz" className="bg-ivory" inner="max-w-2xl">
      <SectionHead eyebrow="Just for fun" title="The wedding weekend quiz" intro="How well do you know the weekend? Four quick questions." />
      <div className="rounded-3xl bg-field border border-line p-6 sm:p-9 shadow-sm">
        {!done ? (
          <>
            <div className="flex items-center justify-between text-xs font-bold uppercase tracking-widest text-muted">
              <span>Question {n + 1} of {QUIZ.length}</span>
              <span>Score {score}</span>
            </div>
            <div className="mt-3 h-2 rounded-full bg-line overflow-hidden" role="progressbar" aria-valuemin={0} aria-valuemax={QUIZ.length} aria-valuenow={n + (picked ? 1 : 0)}>
              <div className="h-full bg-gold transition-all duration-500" style={{ width: `${((n + (picked ? 1 : 0)) / QUIZ.length) * 100}%` }} />
            </div>
            <AnimatePresence mode="wait">
              <motion.div key={n} initial={{ opacity: 0, x: reduce ? 0 : 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0.01 : 0.3 }}>
                <h3 className="font-serifLux text-2xl sm:text-3xl text-ink mt-6 leading-snug">{q.q}</h3>
                <ul className="mt-5 grid gap-3">
                  {q.options.map((o) => {
                    const isAnswer = o === q.answer;
                    const isPicked = picked === o;
                    let cls = "border-line bg-field text-ink hover:border-primary";
                    if (picked && isAnswer) cls = "border-correct bg-correct text-ivory";
                    else if (picked && isPicked) cls = "border-line bg-blush text-muted line-through";
                    else if (picked) cls = "border-line bg-field text-muted opacity-70";
                    return (
                      <li key={o}>
                        <button type="button" onClick={() => pick(o)} disabled={!!picked} aria-pressed={isPicked}
                          className={`w-full min-h-[52px] flex items-center justify-between gap-3 rounded-2xl border-2 px-5 py-3 text-left text-base font-medium transition disabled:cursor-default ${cls}`}>
                          <span>{o}</span>
                          {picked && isAnswer && <Check size={20} aria-label="Correct" />}
                          {picked && isPicked && !isAnswer && <X size={20} aria-label="Wrong" />}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </motion.div>
            </AnimatePresence>
            <div className="mt-6 min-h-[48px] flex justify-end">
              {picked && <button type="button" onClick={next} className="btn btn-primary">{n + 1 >= QUIZ.length ? "See my score" : "Next question"} <ArrowRight size={16} aria-hidden /></button>}
            </div>
          </>
        ) : (
          <div className="text-center py-4">
            <Trophy size={40} className="mx-auto text-gold-text" aria-hidden />
            <p className="eyebrow text-gold-text mt-4">Your score</p>
            <p className="font-serifLux text-6xl text-primary mt-1">{score} / {QUIZ.length}</p>
            <p className="mt-4 text-base text-muted max-w-sm mx-auto leading-relaxed">{MESSAGES[score]}</p>
            <button type="button" onClick={reset} className="btn btn-outline mt-7"><RotateCcw size={16} aria-hidden /> Play again</button>
          </div>
        )}
      </div>
    </Section>
  );
}
