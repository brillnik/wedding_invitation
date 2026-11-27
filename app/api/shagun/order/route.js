import { NextResponse } from "next/server";

export async function POST(req) {
  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  if (!keyId || !keySecret) {
    return NextResponse.json({ error: "Payments are not configured yet." }, { status: 500 });
  }

  const { amount, name, message } = await req.json().catch(() => ({}));
  const rupees = Number(amount);
  if (!Number.isFinite(rupees) || rupees < 1 || rupees > 500000) {
    return NextResponse.json({ error: "Enter an amount between ₹1 and ₹5,00,000." }, { status: 400 });
  }

  const res = await fetch("https://api.razorpay.com/v1/orders", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Basic " + Buffer.from(`${keyId}:${keySecret}`).toString("base64"),
    },
    body: JSON.stringify({
      amount: Math.round(rupees * 100), // paise
      currency: "INR",
      receipt: `shagun_${Date.now()}`,
      notes: {
        from: String(name || "").slice(0, 100),
        message: String(message || "").slice(0, 200),
      },
    }),
  });

  const order = await res.json();
  if (!res.ok) {
    return NextResponse.json({ error: order?.error?.description || "Could not create order." }, { status: 502 });
  }
  return NextResponse.json({ orderId: order.id, amount: order.amount, currency: order.currency, keyId });
}
