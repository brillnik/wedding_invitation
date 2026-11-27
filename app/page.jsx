"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { EVENTS } from "./data";
import { NavContext } from "./components/NavContext";
import Hero from "./components/Hero";
import Menu from "./components/Menu";
import NavBar from "./components/NavBar";
import Countdown from "./components/Countdown";
import Families from "./components/Families";
import Events from "./components/Events";
import Story from "./components/Story";
import Quiz from "./components/Quiz";
import Rsvp from "./components/Rsvp";
import Blessings from "./components/Blessings";
import Shagun from "./components/Shagun";
import Stays from "./components/Stays";
import Footer from "./components/Footer";

export default function WeddingInvitePage() {
  const [guest, setGuest] = useState("");
  const [selected, setSelected] = useState(EVENTS.map((e) => e.id));
  const [index, setIndex] = useState(0);
  const [ready, setReady] = useState(false); // doors fully open -> navigation available
  const scrollers = useRef([]);
  const touch = useRef(null);

  const slides = [
    { id: "top", title: "Welcome", node: <Hero guest={guest} onOpen={setGuest} onReady={() => setReady(true)} /> },
    { id: "countdown", title: "Countdown", node: <Countdown /> },
    { id: "families", title: "Our families", node: <Families /> },
    { id: "events", title: "Celebrations", node: <Events selected={selected} setSelected={setSelected} /> },
    { id: "story", title: "Our story", node: <Story /> },
    { id: "quiz", title: "Quiz", node: <Quiz /> },
    { id: "rsvp", title: "RSVP", node: <Rsvp guest={guest} setGuest={setGuest} selected={selected} setSelected={setSelected} /> },
    { id: "blessings", title: "Blessings", node: <Blessings guest={guest} setGuest={setGuest} /> },
    { id: "shagun", title: "Shagun", node: <Shagun guest={guest} setGuest={setGuest} /> },
    { id: "stay", title: "Stay & travel", node: <Stays /> },
    { id: "thanks", title: "Thank you", node: <Footer guest={guest} /> },
  ];
  const total = slides.length;

  const goTo = useCallback((i) => setIndex(Math.max(0, Math.min(total - 1, i))), [total]);
  const go = useCallback((id) => { const i = slides.findIndex((s) => s.id === id); if (i >= 0) setIndex(i); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const next = () => goTo(index + 1);
  const prev = () => goTo(index - 1);

  useEffect(() => {
    if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";
    const g = new URLSearchParams(window.location.search).get("guest");
    if (g) setGuest(g.slice(0, 60));
  }, []);

  // every slide opens at its top
  useEffect(() => { scrollers.current[index]?.scrollTo({ top: 0 }); }, [index]);

  // keyboard: arrow keys (not while typing)
  useEffect(() => {
    if (!ready) return;
    const onKey = (e) => {
      if (e.target.closest?.("input, textarea, select, [role=tab]")) return;
      if (e.key === "ArrowRight") goTo(index + 1);
      if (e.key === "ArrowLeft") goTo(index - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [ready, index, goTo]);

  // swipe left / right
  const onTouchStart = (e) => {
    if (!ready || e.target.closest("input, textarea, select, [data-noswipe]")) return (touch.current = null);
    const t = e.touches[0];
    touch.current = { x: t.clientX, y: t.clientY };
  };
  const onTouchEnd = (e) => {
    const s = touch.current;
    touch.current = null;
    if (!s) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - s.x, dy = t.clientY - s.y;
    if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.6) goTo(index + (dx < 0 ? 1 : -1));
  };

  const current = slides[index];
  const menuId = current.id;

  return (
    <NavContext.Provider value={{ go }}>
      <main className="fixed inset-0 overflow-hidden bg-ivory" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        {slides.map((s, i) => {
          const state = i === index ? "on" : i < index ? "before" : "after";
          return (
            <div
              key={s.id}
              ref={(el) => (scrollers.current[i] = el)}
              aria-hidden={state !== "on"}
              inert={state !== "on" ? "" : undefined}
              className={`absolute inset-0 overflow-y-auto overflow-x-hidden overscroll-contain transition-[opacity,transform,visibility] duration-500 ease-out motion-reduce:transition-opacity motion-reduce:!transform-none ${
                ready ? "pt-14 pb-16" : ""
              } ${state === "on" ? "opacity-100 visible translate-x-0" : state === "before" ? "opacity-0 invisible -translate-x-10" : "opacity-0 invisible translate-x-10"}`}
            >
              {s.node}
            </div>
          );
        })}

        {ready && (
          <>
            <Menu activeId={menuId} go={go} />
            <NavBar index={index} total={total} title={current.title} prev={prev} next={next} restart={() => goTo(0)} />
          </>
        )}
      </main>
    </NavContext.Provider>
  );
}
