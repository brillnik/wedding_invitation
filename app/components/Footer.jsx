"use client";
import { Share2 } from "lucide-react";
import { shareInvite } from "../data";

export default function Footer({ guest }) {
  return (
    <footer className="bg-ivory px-4 py-10 min-h-full flex flex-col items-center justify-center text-center">
      <p className="eyebrow text-gold-text">|| Shri Ganeshaya Namah ||</p>
      <p className="font-scriptLux text-primary mt-3 leading-tight" style={{ fontSize: "clamp(54px, 13vw, 72px)" }}>Pallavi &amp; Nikhil</p>
      <p className="mt-2 text-sm font-semibold text-muted">22 &amp; 23 April 2027 · Bodh Gaya, Bihar</p>
      <button type="button" onClick={() => shareInvite(guest)} className="btn btn-outline mt-7"><Share2 size={18} aria-hidden /> Share on WhatsApp</button>
      <p className="mt-8 text-xs text-muted">With love and blessings from the Joshi &amp; Singh families</p>
    </footer>
  );
}
