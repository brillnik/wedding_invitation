"use client";
import { useEffect, useRef } from "react";
import { MENU } from "../data";
import ThemeSwitcher from "./ThemeSwitcher";

export default function Menu({ activeId, go }) {
  const ref = useRef(null);
  useEffect(() => {
    ref.current?.querySelector('[aria-current="true"]')?.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
  }, [activeId]);

  return (
    <nav aria-label="Sections" className="absolute top-0 inset-x-0 z-30 h-14 border-b border-line bg-ivory/95 backdrop-blur">
      <ul ref={ref} className="no-scrollbar h-full flex items-center gap-2 overflow-x-auto px-4 lg:justify-center">
        <li className="shrink-0"><ThemeSwitcher /></li>
        {MENU.map((m) => {
          const on = activeId === m.id;
          return (
            <li key={m.id} className="shrink-0">
              <button
                type="button"
                onClick={() => go(m.id)}
                aria-current={on ? "true" : undefined}
                className={`inline-flex items-center min-h-[44px] px-4 rounded-full text-sm font-semibold border transition ${
                  m.highlight
                    ? `bg-primary text-ivory border-primary ${on ? "ring-2 ring-gold ring-offset-2 ring-offset-ivory" : ""}`
                    : on
                    ? "bg-blush text-primary border-primary"
                    : "border-line text-muted hover:text-primary hover:border-primary"
                }`}
              >
                {m.label}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
