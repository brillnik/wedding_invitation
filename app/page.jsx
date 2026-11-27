"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

const VENUE = "Bodhgaya Regency Hotel, near Japanese Temple, Mastipur, Bodh Gaya, Bihar 824231";
const MAP = "https://www.google.com/maps/search/?api=1&query=Bodhgaya+Regency+Hotel+Mastipur+Bodh+Gaya+Bihar+824231";

const EVENTS = [
  { name: "Mehendi Soirée", date: "22 Apr 2027 · 4:00 PM", venue: VENUE, dress: "Emerald, Sage & Floral Prints", bg: "from-[#12382C] to-[#1D5443] text-white", map: MAP },
  { name: "Starlit Sangeet", date: "22 Apr 2027 · 7:30 PM", venue: VENUE, dress: "Indo-Western Glam", bg: "from-[#121C36] to-[#23325C] text-white", map: MAP },
  { name: "Haldi Carnival", date: "23 Apr 2027 · 10:30 AM", venue: VENUE, dress: "Sunlit Marigold & Ivory", bg: "from-[#FFF6DC] to-[#FBE4A4] text-[#3D2705]", map: MAP },
  { name: "Shubh Vivaah · Pheras", date: "23 Apr 2027 · 7:00 PM", venue: VENUE, dress: "Royal Wine Crimson & Gold", bg: "from-[#5A0E24] to-[#7D1734] text-white", map: MAP },
];

const FAMILIES = [
  { title: "Bride's Family", person: "Pallavi", daughter: true, parents: ["Himanshu Joshi", "Subha Joshi"] },
  { title: "Groom's Family", person: "Nikhil", parents: ["Dharmendra Kumar Singh", "Neetu Singh"] },
];

const JOURNEY = [
  { chapter: "Chapter 01", title: "The First Conversation", text: "What started as a simple introduction quickly turned into hours of effortless laughter and late-evening talks neither of us wanted to end." },
  { chapter: "Chapter 02", title: "Under the Fairy Lights", text: "An evening under garden string lights—the exact moment captured in our portrait—when we knew we had found our home in each other." },
  { chapter: "Chapter 03", title: "Families Unite & The Roka", text: "With the blessings of both families, joyful rituals, and warm celebrations, our two worlds became one big family." },
  { chapter: "Chapter 04 · Bodh Gaya", title: "The Wedding Weekend", text: "On 22 & 23 April 2027, we begin our forever in Bodh Gaya, surrounded by the people we love most.", last: true },
];

const SHAGUN_AMOUNTS = [501, 1101, 2101, 5101, 11000];

const CELEBRATIONS = ["Mehendi", "Sangeet", "Haldi", "Wedding"];
const labelCls = "block text-[11px] font-bold uppercase tracking-[0.14em] text-[#5A444C] mb-2 ml-1";
const fieldCls = "field";

const HOTELS = [
  { name: "Bodhgaya Regency Hotel (Wedding Venue)", meta: "Near Japanese Temple, Mastipur, Bodh Gaya · 824231", text: "Our wedding venue, where all celebrations take place. Stay right here to be part of every moment." },
  { name: "Welcomhotel by ITC Hotels, Bodh Gaya", meta: "5-Star · Gaya–Bodhgaya Road, Sujata Bypass", text: "Spacious rooms, outdoor swimming pool, gardens, and full convention hospitality." },
  { name: "Hyatt Place Bodh Gaya", meta: "5-Star · Katorwa Road, Bodh Gaya", text: "Contemporary luxury rooms and dining, conveniently located near Mahabodhi Temple." },
  { name: "Marasa Sarovar Premiere, Bodhgaya", meta: "5-Star · Newtapur, Bodh Gaya", text: "Tranquil resort-style property featuring a swimming pool, spa, and landscaped lawns." },
  { name: "The Bodhi Palace Resort", meta: "4-Star Resort · Bodhgaya Road", text: "Close to Gaya International Airport with serene gardens and comfortable family suites." },
];

const TRAVEL = [
  { icon: "✈️", title: "Arriving by Air — Gaya Airport (GAY)", text: "Gaya International Airport is the nearest airport, roughly 12 km from Bodh Gaya (about 30 minutes by road). Taxis and cabs are available outside the terminal. Patna Airport is an alternative, around 3 hours away by road." },
  { icon: "🚆", title: "By Train (Gaya Junction) & Local Transfers", text: "Gaya Junction is the closest major railway station, around 15 km from Bodh Gaya (about 40 minutes by road). Autos, taxis and cabs are available outside the station. Please plan your transfer in advance and reach out to the family if you need help." },
];

export default function WeddingInvitePage() {
  const [entered, setEntered] = useState(false);
  const [countdown, setCountdown] = useState({ d: 0, h: 0, m: 0, s: 0 });
  const [rsvpDone, setRsvpDone] = useState(false);
  const [rsvp, setRsvp] = useState({ name: "", attendance: "Joyfully Attending ✦", guests: "2", events: [...CELEBRATIONS], note: "" });
  const [shagun, setShagun] = useState({ name: "", amount: "1101", message: "" });
  const [shagunStatus, setShagunStatus] = useState({ state: "idle", text: "" });

  const loadRazorpay = () =>
    new Promise((resolve) => {
      if (window.Razorpay) return resolve(true);
      const sc = document.createElement("script");
      sc.src = "https://checkout.razorpay.com/v1/checkout.js";
      sc.onload = () => resolve(true);
      sc.onerror = () => resolve(false);
      document.body.appendChild(sc);
    });

  const handleShagun = async (e) => {
    e.preventDefault();
    setShagunStatus({ state: "loading", text: "" });
    try {
      if (!(await loadRazorpay())) throw new Error("Could not load Razorpay. Check your connection.");
      const res = await fetch("/api/shagun/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(shagun),
      });
      const order = await res.json();
      if (!res.ok) throw new Error(order.error || "Could not start payment.");
      const rzp = new window.Razorpay({
        key: order.keyId,
        amount: order.amount,
        currency: order.currency,
        order_id: order.orderId,
        name: "Pallavi & Nikhil",
        description: "Shagun",
        prefill: { name: shagun.name },
        theme: { color: "#6B122B" },
        modal: { ondismiss: () => setShagunStatus({ state: "idle", text: "" }) },
        handler: async (r) => {
          const v = await fetch("/api/shagun/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(r),
          }).then((x) => x.json()).catch(() => ({ verified: false }));
          if (v.verified) {
            setShagunStatus({ state: "done", text: `Thank you, ${shagun.name}! Your blessings and shagun mean the world to us.` });
            confetti({ particleCount: 100, spread: 80, colors: ["#D9A441", "#F6D88C", "#6B122B"] });
          } else {
            setShagunStatus({ state: "error", text: "We couldn't verify the payment. If money was debited, please contact us." });
          }
        },
      });
      rzp.on("payment.failed", (resp) => setShagunStatus({ state: "error", text: resp?.error?.description || "Payment failed. Please try again." }));
      rzp.open();
      setShagunStatus({ state: "idle", text: "" });
    } catch (err) {
      setShagunStatus({ state: "error", text: err.message });
    }
  };

  const toggleEvent = (c) => setRsvp((r) => ({ ...r, events: r.events.includes(c) ? r.events.filter((x) => x !== c) : [...r.events, c] }));
  const [openAcc, setOpenAcc] = useState("hotels");

  useEffect(() => {
    const target = new Date("2027-04-23T19:00:00+05:30").getTime();
    const tick = () => {
      const diff = Math.max(0, target - Date.now());
      setCountdown({
        d: Math.floor(diff / 86400000),
        h: Math.floor((diff % 86400000) / 3600000),
        m: Math.floor((diff % 3600000) / 60000),
        s: Math.floor((diff % 60000) / 1000),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    document.body.style.overflow = entered ? "" : "hidden";
    return () => { document.body.style.overflow = ""; };
  }, [entered]);

  const handleEnter = () => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    setEntered(true);
    confetti({ particleCount: 70, spread: 80, colors: ["#D9A441", "#F6D88C", "#6B122B"] });
  };

  return (
    <main className="min-h-screen">
      <AnimatePresence>
        {!entered && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.08 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#19080E] text-center px-6"
          >
            <img src="/images/palace-doors.jpg" alt="Palace doors" className="absolute inset-0 w-full h-full object-cover opacity-50" />
            <div className="relative z-10">
              <p className="text-xs uppercase tracking-[0.3em] text-[#F6D88C] mb-3">Shubh Vivaah · Bodh Gaya, Bihar</p>
              <h1 className="font-scriptLux text-7xl text-white">Pallavi &amp; Nikhil</h1>
              <button
                onClick={handleEnter}
                className="mt-10 px-10 py-4 rounded-full bg-[#D9A441] text-[#19080E] text-xs font-bold uppercase tracking-[0.2em] shadow-[0_12px_30px_-8px_rgba(217,164,65,.6)] hover:bg-[#F6D88C] hover:-translate-y-0.5 active:translate-y-0 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Enter Invitation ✦
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <section className="max-w-4xl mx-auto px-4 py-16 text-center">
        <p className="text-xs uppercase tracking-[0.28em] text-[#6B122B] font-bold">|| Shri Ganeshaya Namah ||</p>
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }} className="mx-auto my-8 max-w-[360px] p-2.5 bg-[#D9A441] mughal-arch shadow-2xl">
          <img src="/images/couple-illustrated.jpg" alt="Pallavi and Nikhil illustrated portrait" className="w-full h-auto mughal-arch" />
        </motion.div>
        <h2 className="font-scriptLux text-7xl text-[#6B122B]">Pallavi &amp; Nikhil</h2>
        <p className="mt-3 text-sm font-semibold text-[#4A353D]">23 April 2027 · Bodh Gaya, Bihar</p>
      </section>

      <section className="max-w-4xl mx-auto px-4 pb-4 grid grid-cols-1 md:grid-cols-2 gap-6 text-center">
        {FAMILIES.map((f) => (
          <div key={f.title} className="rounded-3xl bg-white border border-[#E7D4CE] p-7 shadow-lg">
            <p className="text-xs uppercase tracking-[0.28em] text-[#6B122B] font-bold">{f.title}</p>
            <h3 className="font-scriptLux text-5xl text-[#6B122B] mt-2">{f.person}</h3>
            <p className="text-[11px] uppercase tracking-widest text-[#4A353D] mt-3">{f.daughter ? "Daughter of" : "Son of"}</p>
            <p className="font-serifLux text-xl text-[#23181D] mt-1">{f.parents[0]}</p>
            <p className="text-[#D9A441]">&amp;</p>
            <p className="font-serifLux text-xl text-[#23181D]">{f.parents[1]}</p>
          </div>
        ))}
      </section>

      <section className="bg-[#121C36] text-white py-12 px-4 text-center">
        <p className="text-xs uppercase tracking-[0.28em] text-[#F6D88C]">Counting Down to Forever</p>
        <div className="grid grid-cols-4 gap-3 max-w-md mx-auto mt-5">
          {[["Days", countdown.d], ["Hours", countdown.h], ["Mins", countdown.m], ["Secs", countdown.s]].map(([lbl, val]) => (
            <div key={lbl} className="rounded-2xl bg-white/10 border border-[#F6D88C]/30 py-3">
              <div className="font-serifLux text-4xl font-bold text-[#F6D88C]">{String(val).padStart(2, "0")}</div>
              <div className="text-[10px] uppercase tracking-widest opacity-80">{lbl}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 py-16 grid grid-cols-1 md:grid-cols-2 gap-6">
        {EVENTS.map((ev) => (
          <motion.article key={ev.name} whileInView={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 24 }} viewport={{ once: true }} className={`rounded-3xl p-8 bg-gradient-to-br ${ev.bg} shadow-lg flex flex-col items-start text-left hover:-translate-y-1 hover:shadow-2xl transition-all`}>
            <h3 className="font-scriptLux text-4xl">{ev.name}</h3>
            <p className="text-sm font-bold mt-2">{ev.date}</p>
            <p className="text-xs opacity-85 mt-1.5 leading-relaxed">{ev.venue}</p>
            <p className="text-xs font-semibold mt-3">Dress Code: {ev.dress}</p>
            <a href={ev.map} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-1 px-5 py-2.5 rounded-full bg-black/20 hover:bg-black/30 text-xs font-bold transition">📍 Google Maps ↗</a>
          </motion.article>
        ))}
      </section>

      <section className="bg-[#F6ECEF] py-20 px-4">
        <div className="max-w-3xl mx-auto">
          <p className="text-center text-xs uppercase tracking-[0.3em] text-[#6B122B] font-bold">Our Journey</p>
          <h3 className="font-serifLux text-5xl text-center text-[#23181D] mt-3">How Forever Began</h3>
          <div className="relative mt-12 ml-2 border-l-2 border-[#D9A441] pl-8 space-y-10">
            {JOURNEY.map((j) => (
              <motion.div key={j.chapter} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="relative">
                <span className={`absolute -left-[41px] top-1.5 h-3 w-3 rounded-full ${j.last ? "bg-[#D9A441]" : "bg-[#5A0E24]"}`} />
                <p className={`text-xs uppercase tracking-widest font-bold ${j.last ? "text-[#6B122B]" : "text-[#8A5A12]"}`}>{j.chapter}</p>
                <h4 className="font-serifLux text-2xl text-[#23181D] mt-1">{j.title}</h4>
                <p className="text-sm text-[#4A353D] mt-2 leading-relaxed">{j.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#121C36] text-white py-20 px-4">
        <div className="max-w-3xl mx-auto">
          <p className="text-center text-xs uppercase tracking-[0.3em] text-[#F6D88C] font-bold">Guest Hospitality · Bodh Gaya</p>
          <h3 className="font-serifLux text-5xl text-center mt-3">Stays &amp; Reaching Bodh Gaya</h3>
          <div className="mt-10 space-y-4">
            <div className="rounded-3xl border border-white/20 hover:border-[#F6D88C]/50 transition p-6">
              <button onClick={() => setOpenAcc(openAcc === "hotels" ? "" : "hotels")} className="w-full flex items-center justify-between gap-4 text-left">
                <span className="font-serifLux text-2xl text-[#F6D88C]">🏨 Recommended Hotels in Gaya &amp; Bodh Gaya</span>
                <span className="text-[#F6D88C] text-xs">{openAcc === "hotels" ? "▲" : "▼"}</span>
              </button>
              {openAcc === "hotels" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-5">
                  {HOTELS.map((h, i) => (
                    <div key={h.name} className={`rounded-2xl bg-black/30 border border-white/10 p-5 ${i === 0 ? "md:col-span-2 border-[#F6D88C]/40" : ""}`}>
                      <p className="text-sm font-bold">{h.name}</p>
                      <p className="text-xs text-[#F6D88C] mt-1">{h.meta}</p>
                      <p className="text-xs mt-1.5 opacity-90">{h.text}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
            {TRAVEL.map((t) => (
              <div key={t.title} className="rounded-3xl border border-white/20 hover:border-[#F6D88C]/50 transition p-6">
                <button onClick={() => setOpenAcc(openAcc === t.title ? "" : t.title)} className="w-full flex items-center justify-between gap-4 text-left">
                  <span className="font-serifLux text-2xl text-[#F6D88C]">{t.icon} {t.title}</span>
                  <span className="text-[#F6D88C] text-xs">{openAcc === t.title ? "▲" : "▼"}</span>
                </button>
                {openAcc === t.title && <p className="text-sm mt-4 opacity-90 leading-relaxed">{t.text}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-2xl mx-auto px-4 py-20">
        <div className="bg-white rounded-[2.5rem] border border-[#E7D4CE] p-6 sm:p-10 md:p-12 shadow-xl">
          <p className="text-center text-xs uppercase tracking-[0.3em] text-[#6B122B] font-bold">Kindly Respond</p>
          <h3 className="font-serifLux text-4xl md:text-5xl font-semibold text-center text-[#23181D] mt-2">RSVP for Pallavi &amp; Nikhil</h3>
          <p className="text-center text-sm text-[#4A353D] mt-3">Let us know which celebrations you&apos;ll join so we can welcome you warmly in Bodh Gaya.</p>
          {!rsvpDone ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                // TODO: send `rsvp` to your backend / Google Sheet here
                console.log("RSVP", rsvp);
                setRsvpDone(true);
                confetti({ particleCount: 80, spread: 75 });
              }}
              className="mt-9 space-y-6"
            >
              <div>
                <label className={labelCls}>Full Name *</label>
                <input value={rsvp.name} onChange={(e) => setRsvp({ ...rsvp, name: e.target.value })} required placeholder="e.g., Aarav Sharma & Family" className={fieldCls} />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className={labelCls}>Attendance</label>
                  <select value={rsvp.attendance} onChange={(e) => setRsvp({ ...rsvp, attendance: e.target.value })} className={fieldCls}>
                    <option>Joyfully Attending ✦</option>
                    <option>Regretfully Declining</option>
                  </select>
                </div>
                <div>
                  <label className={labelCls}>Number of Guests</label>
                  <select value={rsvp.guests} onChange={(e) => setRsvp({ ...rsvp, guests: e.target.value })} className={fieldCls}>
                    {[1, 2, 3, 4, 5, 6].map((n) => <option key={n} value={n}>{n} {n === 1 ? "Guest" : "Guests"}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className={labelCls}>Celebrations Attending</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {CELEBRATIONS.map((c) => (
                    <label key={c} className="check-card">
                      <input type="checkbox" checked={rsvp.events.includes(c)} onChange={() => toggleEvent(c)} className="accent-[#6B122B] h-4 w-4" />
                      {c}
                    </label>
                  ))}
                </div>
              </div>
              <div>
                <label className={labelCls}>Blessing or Song Request (Optional)</label>
                <textarea value={rsvp.note} onChange={(e) => setRsvp({ ...rsvp, note: e.target.value })} rows={3} placeholder="Leave a blessing or request a song for the Sangeet…" className={fieldCls} />
              </div>
              <button type="submit" className="btn-primary">Confirm Attendance ✦</button>
            </form>
          ) : (
            <p className="text-center mt-8 font-serifLux text-2xl text-[#6B122B]">Thank you, {rsvp.name}! We can&apos;t wait to celebrate with you in Bodh Gaya.</p>
          )}
        </div>
      </section>
      <section className="bg-[#FFF6DC] py-20 px-4">
        <div className="max-w-xl mx-auto text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-[#6B122B] font-bold">Blessings &amp; Gifts</p>
          <h3 className="font-serifLux text-5xl text-[#23181D] mt-3">Send Shagun</h3>
          <p className="text-sm text-[#4A353D] mt-3">Your presence is our greatest gift. If you wish to bless us with shagun, you can do so securely online.</p>
          {shagunStatus.state === "done" ? (
            <p className="mt-8 font-serifLux text-2xl text-[#6B122B]">{shagunStatus.text}</p>
          ) : (
            <form onSubmit={handleShagun} className="mt-8 bg-white rounded-[2rem] border border-[#E7D4CE] p-6 sm:p-8 shadow-xl text-left space-y-5">
              <div>
                <label className={labelCls}>Your Name *</label>
                <input value={shagun.name} onChange={(e) => setShagun({ ...shagun, name: e.target.value })} required placeholder="e.g., Aarav Sharma & Family" className={fieldCls} />
              </div>
              <div>
                <label className={labelCls}>Amount (₹) *</label>
                <div className="flex flex-wrap gap-2 mb-3">
                  {SHAGUN_AMOUNTS.map((a) => (
                    <button type="button" key={a} onClick={() => setShagun({ ...shagun, amount: String(a) })} className={`chip ${shagun.amount === String(a) ? "chip-active" : ""}`}>₹{a.toLocaleString("en-IN")}</button>
                  ))}
                </div>
                <input type="number" min="1" max="500000" value={shagun.amount} onChange={(e) => setShagun({ ...shagun, amount: e.target.value })} required placeholder="Or enter your own amount" className={fieldCls} />
              </div>
              <div>
                <label className={labelCls}>Blessing Message (Optional)</label>
                <textarea rows={2} value={shagun.message} onChange={(e) => setShagun({ ...shagun, message: e.target.value })} className={fieldCls} placeholder="Wishing you a lifetime of happiness…" />
              </div>
              {shagunStatus.state === "error" && <p className="text-sm text-red-700">{shagunStatus.text}</p>}
              <button type="submit" disabled={shagunStatus.state === "loading"} className="btn-primary">
                {shagunStatus.state === "loading" ? "Opening secure payment…" : "Send Shagun ✦"}
              </button>
              <p className="text-[11px] text-center text-[#4A353D]/80">Secure payment via Razorpay · UPI, cards &amp; netbanking</p>
            </form>
          )}
        </div>
      </section>
    </main>
  );
}
