"use client";
import { ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";

export default function NavBar({ index, total, title, prev, next, restart }) {
  const last = index === total - 1;
  return (
    <div className="absolute bottom-0 inset-x-0 z-30 h-16 border-t border-line bg-ivory/95 backdrop-blur">
      <div className="h-full max-w-3xl mx-auto px-3 sm:px-4 flex items-center gap-3">
        <button type="button" onClick={prev} disabled={index === 0} aria-label="Previous section" className="btn btn-outline !px-4 sm:!px-5 shrink-0">
          <ChevronLeft size={18} aria-hidden /> <span className="hidden sm:inline">Back</span>
        </button>
        <div className="flex-1 min-w-0 text-center">
          <p className="truncate text-[11px] font-bold uppercase tracking-[.18em] text-muted" aria-live="polite">{title} · {index + 1} / {total}</p>
          <div className="mt-1.5 flex gap-1" aria-hidden>
            {Array.from({ length: total }, (_, i) => <span key={i} className={`h-1 flex-1 rounded-full transition-colors duration-300 ${i <= index ? "bg-gold" : "bg-line"}`} />)}
          </div>
        </div>
        {last ? (
          <button type="button" onClick={restart} className="btn btn-primary !px-4 sm:!px-5 shrink-0"><RotateCcw size={18} aria-hidden /> <span className="hidden sm:inline">Start</span></button>
        ) : (
          <button type="button" onClick={next} aria-label="Next section" className="btn btn-primary !px-4 sm:!px-5 shrink-0"><span className="hidden sm:inline">Next</span> <ChevronRight size={18} aria-hidden /></button>
        )}
      </div>
    </div>
  );
}
