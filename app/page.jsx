"use client";
import { useEffect, useState } from "react";
import { EVENTS } from "./data";
import Hero from "./components/Hero";
import Menu from "./components/Menu";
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
import ThemeSwitcher from "./components/ThemeSwitcher";

export default function WeddingInvitePage() {
  const [guest, setGuest] = useState("");
  const [selected, setSelected] = useState(EVENTS.map((e) => e.id));

  useEffect(() => {
    if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    const g = new URLSearchParams(window.location.search).get("guest");
    if (g) setGuest(g.slice(0, 60));
  }, []);

  return (
    <main>
      <Hero guest={guest} onOpen={setGuest} />
      <Menu />
      <Countdown />
      <Families />
      <Events selected={selected} setSelected={setSelected} />
      <Story />
      <Quiz />
      <Rsvp guest={guest} setGuest={setGuest} selected={selected} setSelected={setSelected} />
      <Blessings guest={guest} setGuest={setGuest} />
      <Shagun guest={guest} setGuest={setGuest} />
      <Stays />
      <Footer guest={guest} />
      <ThemeSwitcher />
    </main>
  );
}
