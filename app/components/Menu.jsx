"use client";
import { useEffect, useState } from "react";
import { MENU } from "../data";

export default function Menu() {
  const [active, setActive] = useState("");
  useEffect(() => {
    const els = MENU.map((m) => document.getElementById(m.id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <nav aria-label="Sections" className="sticky top-0 z-30 border-b border-line bg-ivory/90 backdrop-blur">
      <ul className="no-scrollbar flex gap-2 overflow-x-auto px-4 py-2 sm:justify-center">
        {MENU.map((m) => {
          const on = active === m.id;
          return (
            <li key={m.id} className="shrink-0">
              <a
                href={`#${m.id}`}
                aria-current={on ? "true" : undefined}
                className={`inline-flex items-center min-h-[44px] px-4 rounded-full text-sm font-semibold border transition ${
                  m.highlight
                    ? "bg-primary text-ivory border-primary"
                    : on
                    ? "bg-blush text-primary border-primary"
                    : "border-line text-muted hover:text-primary hover:border-primary"
                }`}
              >
                {m.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
