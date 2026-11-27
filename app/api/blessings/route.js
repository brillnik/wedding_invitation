import { NextResponse } from "next/server";

// TODO: replace this in-memory list with a database. It resets on every server restart
// and is not shared between serverless instances.
const store = (globalThis.__blessings ??= []);

export async function GET() {
  return NextResponse.json({ blessings: store.slice(0, 50) });
}

export async function POST(req) {
  const b = await req.json().catch(() => null);
  const message = String(b?.message || "").trim().slice(0, 280);
  const name = String(b?.name || "").trim().slice(0, 60) || "A well-wisher";
  if (!message) return NextResponse.json({ error: "Please write a blessing." }, { status: 400 });
  const item = { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), name, message, at: Date.now() };
  store.unshift(item);
  if (store.length > 200) store.length = 200;
  return NextResponse.json({ blessing: item });
}
