"use client";
import { useEffect, useState } from "react";
import { Palette, Check } from "lucide-react";

const THEMES = [
  { id: "wine", label: "Royal wine & gold", colors: ["#7A1631", "#D1A24A"] },
  { id: "rose", label: "Rose & champagne", colors: ["#8E2F4A", "#C2995C"] },
  { id: "emerald", label: "Emerald & gold", colors: ["#0E5544", "#C79A3E"] },
  { id: "midnight", label: "Midnight & marigold", colors: ["#23306B", "#E2A132"] },
];

export default function ThemeSwitcher() {
  const [theme, setTheme] = useState("wine");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try { setTheme(localStorage.getItem("wedding-theme") || "wine"); } catch {}
  }, []);

  const apply = (id) => {
    setTheme(id);
    if (id === "wine") delete document.documentElement.dataset.theme;
    else document.documentElement.dataset.theme = id;
    try { localStorage.setItem("wedding-theme", id); } catch {}
  };

  return (
    <div className="fixed bottom-4 left-4 z-40">
      {open && (
        <ul className="mb-3 w-64 rounded-2xl bg-field border border-line p-2 shadow-2xl" aria-label="Colour themes">
          {THEMES.map((t) => (
            <li key={t.id}>
              <button type="button" onClick={() => apply(t.id)} aria-pressed={theme === t.id}
                className="w-full min-h-[44px] flex items-center gap-3 rounded-xl px-3 py-2 text-left text-sm font-semibold text-ink hover:bg-blush">
                <span className="flex -space-x-1" aria-hidden>
                  {t.colors.map((c) => <span key={c} className="h-5 w-5 rounded-full border-2 border-field" style={{ background: c }} />)}
                </span>
                <span className="flex-1">{t.label}</span>
                {theme === t.id && <Check size={16} className="text-primary" aria-hidden />}
              </button>
            </li>
          ))}
        </ul>
      )}
      <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label="Change colour theme"
        className="h-12 w-12 rounded-full bg-primary text-ivory grid place-items-center shadow-xl hover:scale-105 transition">
        <Palette size={22} aria-hidden />
      </button>
    </div>
  );
}
