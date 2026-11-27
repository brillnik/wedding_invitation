import { NextResponse } from "next/server";

const MEALS = ["Vegetarian", "Jain", "Non-vegetarian"];
const EVENT_IDS = ["mehendi", "sangeet", "haldi", "wedding"];

export async function POST(req) {
  const b = await req.json().catch(() => null);
  if (!b || typeof b !== "object") return NextResponse.json({ error: "Invalid request." }, { status: 400 });

  const name = String(b.name || "").trim().slice(0, 100);
  if (!name) return NextResponse.json({ error: "Please enter your name." }, { status: 400 });

  const attending = Boolean(b.attending);
  const rsvp = {
    name,
    attending,
    guests: attending ? Math.min(6, Math.max(1, parseInt(b.guests, 10) || 1)) : 0,
    events: attending && Array.isArray(b.events) ? b.events.filter((e) => EVENT_IDS.includes(e)) : [],
    meal: attending && MEALS.includes(b.meal) ? b.meal : null,
    song: String(b.song || "").trim().slice(0, 150),
    note: String(b.note || "").trim().slice(0, 500),
    receivedAt: new Date().toISOString(),
  };
  if (attending && rsvp.events.length === 0) {
    return NextResponse.json({ error: "Choose at least one celebration." }, { status: 400 });
  }

  // TODO: append `rsvp` to Google Sheets (or your database) here.
  console.log("RSVP received:", JSON.stringify(rsvp));
  return NextResponse.json({ ok: true });
}
