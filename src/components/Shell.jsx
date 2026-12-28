"use client";
import Link from "next/link";
import { api } from "@/lib/auth-client";
import { useFetch } from "@/lib/hooks";
import { Loader } from "./ui";

export default function Shell({ role, nav, children }) {
  const { data: me, loading, error } = useFetch(() => api("/me")); // role comes from the database
  if (loading) return <Loader />;
  if (error) return <p className="container-x py-20 text-center">Could not load your account: {error}</p>;
  if ((me.role !== role && !(role === "user" && me.role === "seller"))) return <p className="container-x py-20 text-center">Unauthorized access. <Link href="/" className="underline">Go home</Link></p>;
  if (role === "seller" && me.sellerStatus !== "approved") return <p className="container-x py-20 text-center">Your seller account is {me.sellerStatus}. <Link href="/become-seller" className="underline">Check application</Link></p>;
  return (
    <div className="flex flex-col md:flex-row">
      <aside className="border-stone-200 bg-white p-4 md:min-h-screen md:w-56 md:border-r">
        <p className="mb-3 font-bold">{me.name}</p>
        <nav className="flex gap-3 overflow-x-auto md:flex-col">{nav.map(([l, h]) => <Link key={h} href={`/dashboard/${role}${h}`} className="whitespace-nowrap">{l}</Link>)}</nav>
      </aside>
      <section className="min-w-0 flex-1 p-4 md:p-8">{children}</section>
    </div>
  );
}
