"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, Recycle, ChevronDown } from "lucide-react";
import Bell from "./Bell";
import ThemeToggle from "./ThemeToggle";
import { authClient } from "@/lib/auth-client";

export default function Navbar() {
  const { data } = authClient.useSession();
  const [open, setOpen] = useState(false);
  const u = data?.user;
  const pending = u?.role === "seller" && u.sellerStatus !== "approved";
  const base = `/dashboard/${pending ? "user" : u?.role}`;
  return (
    <header className="border-b border-stone-200 bg-white">
      <div className="container-x flex flex-wrap items-center gap-3 py-3">
        <Link href="/" className="text-xl font-extrabold text-brand"><Recycle className="mr-1 inline" />Bechedaw.com</Link>
        <div className="ml-auto flex items-center gap-3 lg:order-last">
          {u ? (<><Bell />
            <details className="relative" onClick={(e) => e.target.closest("a") && e.currentTarget.removeAttribute("open")}>
              <summary className="flex cursor-pointer list-none items-center gap-1">
                <img src={u.profileImage || u.image || `https://api.dicebear.com/9.x/initials/svg?seed=${encodeURIComponent(u.name)}`} alt="" className="h-9 w-9 rounded-full object-cover" />
                <span className="hidden text-sm font-semibold sm:inline">Profile</span><ChevronDown size={16} />
              </summary>
              <div className="absolute right-0 z-50 flex w-52 flex-col gap-3 rounded-lg border border-stone-200 bg-white p-4 shadow-lg">
                <b>{u.name}</b>
                <Link href={`${base}/profile`}>My Profile</Link>
                <Link href={base}>Dashboard</Link>
                {u.role === "seller" && !pending && <Link href="/dashboard/seller/listings">My Listings</Link>}
                {u.role !== "admin" && <Link href={`${base}/${base.endsWith("seller") ? "purchases" : "orders"}`}>My Orders</Link>}
                {(u.role === "user" || pending) && <Link href="/become-seller">Become a Seller</Link>}
                <ThemeToggle />
                <button className="text-left" onClick={() => authClient.signOut().then(() => location.assign("/sign-in"))}>Logout</button>
              </div>
            </details></>)
            : (<><Link href="/sign-in">Login</Link><Link href="/sign-up" className="btn-primary">Register</Link></>)}
          <button onClick={() => setOpen(!open)} className="lg:hidden" aria-label="Menu"><Menu /></button>
        </div>
        <nav onClick={() => setOpen(false)} className={`${open ? "flex" : "hidden"} w-full flex-col gap-4 lg:flex lg:w-auto lg:flex-row lg:items-center`}>
          <Link href="/">Home</Link><Link href="/listings">Browse Listings</Link><Link href="/categories">Categories</Link><Link href="/about">About Us</Link><Link href="/contact">Contact</Link>
          <form action="/listings" onClick={(e) => e.stopPropagation()}><input name="q" placeholder="Search products" className="input" /></form>
        </nav>
      </div>
    </header>
  );
}
