"use client";
import Link from "next/link";
import { api } from "@/lib/auth-client";
import { useFetch } from "@/lib/hooks";
import { UserPlus, Search, CreditCard, Star, BadgeCheck, ShieldCheck, Bot } from "lucide-react";
import { motion } from "framer-motion";
import Categories from "@/components/Categories";
import ListingCard, { Skeletons } from "@/components/ListingCard";

const Block = ({ title, items, icons = [] }) => (
  <section className="container-x py-8"><h2 className="section-title mb-6">{title}</h2>
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{items.map((t, i) => { const Icon = icons[i] || Star; return <motion.div key={t} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="rounded-lg border border-stone-200 bg-white p-5 font-semibold transition hover:shadow-md"><Icon className="mb-3 text-brand" />{t}</motion.div>; })}</div>
  </section>
);

export default function Home() {
  const { data, loading, error } = useFetch(() => api("/listings/featured", { auth: false }));
  const reviews = useFetch(() => api("/reviews/public", { auth: false }));
  return (
    <>
      <section className="bg-brand py-20 text-white">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="container-x">
          <h1 className="max-w-2xl text-4xl font-extrabold md:text-6xl">Old for you, new for someone nearby.</h1>
          <p className="mt-4 max-w-xl">Buy and sell pre-owned goods with approved sellers and moderated listings.</p>
          <div className="mt-8 flex gap-3"><Link href="/become-seller" className="rounded-md bg-accent px-6 py-2.5 font-semibold text-ink">Start Selling</Link><Link href="/listings" className="rounded-md border px-6 py-2.5 font-semibold">Explore Listings</Link></div>
        </motion.div>
        {!!data?.length && <div className="container-x mt-10 grid grid-cols-2 gap-3 md:grid-cols-4">{data.slice(0, 4).map((l) => <Link key={l._id} href={`/listings/${l._id}`}><img src={l.images[0]} alt={l.title} className="aspect-square w-full rounded-lg object-cover transition hover:opacity-90" /></Link>)}</div>}
      </section>
      <section className="container-x py-12">
        <h2 className="section-title mb-6">Featured Listings</h2>
        {loading ? <Skeletons /> : error ? <p>{error}</p> : !data.length ? <p>No listings yet.</p> : <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{data.map((i) => <ListingCard key={i._id} item={i} />)}</div>}
      </section>
      <Block icons={[UserPlus, Search, CreditCard, Star]} title="How Bechedaw.com Works" items={["1. Create your account", "2. List or browse products", "3. Pay securely", "4. Receive and review"]} />
      <section className="container-x py-8"><h2 className="section-title mb-6">Popular Categories</h2><Categories /></section>
      <Block icons={[BadgeCheck, ShieldCheck, CreditCard, Star, Bot]} title="Why Choose Bechedaw.com?" items={["Verified Sellers", "Moderated Listings", "Secure Payments", "Community Reviews", "AI Shopping Assistant"]} />
      {!!reviews.data?.length && <Block title="What buyers say" items={reviews.data.map((r) => `★ ${r.rating} “${r.comment}” ${r.reviewer}`)} />}
      <section className="container-x py-12 text-center"><h2 className="section-title mb-4">Have something you no longer need?</h2><Link href="/become-seller" className="btn-primary">Start Selling</Link></section>
    </>
  );
}
