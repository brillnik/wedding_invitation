"use client";
import { useState } from "react";
import confetti from "canvas-confetti";
import { Gift, ShieldCheck, HeartHandshake, RotateCcw } from "lucide-react";
import { SHAGUN_AMOUNTS, confettiColors, themeColor } from "../data";
import Section, { SectionHead } from "./Section";

function loadRazorpay() {
  return new Promise((resolve) => {
    if (window.Razorpay) return resolve(true);
    const sc = document.createElement("script");
    sc.src = "https://checkout.razorpay.com/v1/checkout.js";
    sc.onload = () => resolve(true);
    sc.onerror = () => resolve(false);
    document.body.appendChild(sc);
  });
}

export default function Shagun({ guest, setGuest }) {
  const [amount, setAmount] = useState("1101");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState({ state: "idle", text: "" });
  const [paidBy, setPaidBy] = useState("");

  const pay = async (e) => {
    e.preventDefault();
    setStatus({ state: "loading", text: "" });
    try {
      if (!(await loadRazorpay())) throw new Error("Could not load Razorpay. Check your connection.");
      const res = await fetch("/api/shagun/order", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: guest, amount, message }) });
      const order = await res.json();
      if (!res.ok) throw new Error(order.error || "Could not start payment.");
      const rzp = new window.Razorpay({
        key: order.keyId, amount: order.amount, currency: order.currency, order_id: order.orderId,
        name: "Pallavi & Nikhil", description: "Shagun", prefill: { name: guest }, theme: { color: themeColor("primary") },
        modal: { ondismiss: () => setStatus({ state: "idle", text: "" }) },
        handler: async (r) => {
          const v = await fetch("/api/shagun/verify", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(r) })
            .then((x) => x.json()).catch(() => ({ verified: false }));
          if (v.verified) {
            setPaidBy(guest);
            setStatus({ state: "done", text: "" });
            confetti({ particleCount: 100, spread: 80, colors: confettiColors(), disableForReducedMotion: true });
          } else {
            setStatus({ state: "error", text: "We couldn't verify the payment. If money was debited, please contact us." });
          }
        },
      });
      rzp.on("payment.failed", (resp) => setStatus({ state: "error", text: resp?.error?.description || "Payment failed. Please try again." }));
      rzp.open();
      setStatus({ state: "idle", text: "" });
    } catch (err) {
      setStatus({ state: "error", text: err.message });
    }
  };

  const valid = Number(amount) >= 1;

  return (
    <Section id="shagun" className="bg-cream" inner="max-w-xl">
      <SectionHead eyebrow="Blessings & gifts" title="Send shagun" intro="Your presence is our greatest gift. If you wish to bless us with shagun, you can do so securely online." />
      {status.state === "done" ? (
        <div className="rounded-3xl bg-field border border-line p-8 text-center shadow-lg">
          <HeartHandshake size={40} className="mx-auto text-primary" aria-hidden />
          <h3 className="font-serifLux text-3xl mt-3">Thank you{paidBy ? `, ${paidBy}` : ""}!</h3>
          <p className="mt-3 text-muted">Your blessings and shagun mean the world to us.</p>
          <button type="button" onClick={() => { setStatus({ state: "idle", text: "" }); setMessage(""); }} className="btn btn-outline mt-6"><RotateCcw size={16} aria-hidden /> Send another</button>
        </div>
      ) : (
        <form onSubmit={pay} className="rounded-3xl bg-field border border-line p-6 sm:p-8 shadow-lg space-y-6">
          <div>
            <label htmlFor="sh-name" className="label">Your name *</label>
            <input id="sh-name" className="field" value={guest} onChange={(e) => setGuest(e.target.value)} required maxLength={100} placeholder="e.g., Aarav Sharma & Family" autoComplete="name" />
          </div>
          <div>
            <p className="label">Amount (₹)</p>
            <div className="flex flex-wrap gap-2 mb-3">
              {SHAGUN_AMOUNTS.map((a) => (
                <button type="button" key={a} className="chip" aria-pressed={amount === String(a)} onClick={() => setAmount(String(a))}>₹{a.toLocaleString("en-IN")}</button>
              ))}
            </div>
            <label htmlFor="sh-amt" className="sr-only">Custom amount in rupees</label>
            <input id="sh-amt" type="number" inputMode="numeric" min="1" max="500000" className="field" value={amount} onChange={(e) => setAmount(e.target.value)} required placeholder="Or enter your own amount" />
          </div>
          <div>
            <label htmlFor="sh-msg" className="label">Blessing message (optional)</label>
            <textarea id="sh-msg" className="field" rows={2} maxLength={200} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Wishing you a lifetime of happiness…" />
          </div>
          {status.state === "error" && <p role="alert" className="text-sm font-semibold text-primary">{status.text}</p>}
          <button type="submit" disabled={status.state === "loading" || !valid || !guest.trim()} className="btn btn-primary w-full">
            <Gift size={18} aria-hidden /> {status.state === "loading" ? "Opening secure payment…" : `Send ₹${valid ? Number(amount).toLocaleString("en-IN") : ""} shagun`}
          </button>
          <p className="flex items-center justify-center gap-2 text-xs text-muted"><ShieldCheck size={14} aria-hidden /> Secure payment via Razorpay · UPI, cards &amp; netbanking</p>
        </form>
      )}
    </Section>
  );
}
