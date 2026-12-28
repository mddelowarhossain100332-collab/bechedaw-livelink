"use client";
import Link from "next/link";
import { Recycle } from "lucide-react";
export default function Footer() {
  return (
    <footer className="mt-12 bg-ink py-10 text-stone-300">
      <div className="container-x flex flex-wrap justify-between gap-6">
        <div><p className="font-bold text-white"><Recycle className="mr-1 inline" />Bechedaw.com</p><p className="text-sm">Buy and sell pre-owned goods in your community.</p></div>
        <nav className="flex gap-4"><Link href="/">Home</Link><Link href="/listings">Listings</Link><Link href="/about">About</Link><Link href="/contact">Contact</Link><Link href="/terms">Terms</Link></nav>
        <div className="text-sm"><p>support@bechedaw.com</p><p><a href="https://x.com" aria-label="X">𝕏</a> · <a href="https://facebook.com">Facebook</a></p></div>
        <form onSubmit={(e) => { e.preventDefault(); e.target.reset(); }} className="flex gap-2"><input type="email" required placeholder="Newsletter email" className="input text-ink" /><button className="btn-primary">Subscribe</button></form>
        <p className="text-sm">© {new Date().getFullYear()} Bechedaw.com</p>
      </div>
    </footer>
  );
}
