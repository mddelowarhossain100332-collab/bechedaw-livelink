"use client";
import { use } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { api, authClient } from "@/lib/auth-client";
import { useFetch } from "@/lib/hooks";
import { taka } from "@/lib/constants";

export default function Details({ params }) {
  const { id } = use(params);
  const { data: session } = authClient.useSession();
  const { data: l, loading, error } = useFetch(() => api(`/listings/${id}`, { auth: false }), [id]);

  if (loading) return <div className="container-x py-10"><div className="h-96 animate-pulse rounded-lg bg-stone-200" /></div>;
  if (error) return <p className="container-x py-10">{error}</p>;
  return (
    <div className="container-x grid gap-8 py-10 md:grid-cols-2">
      <div className="space-y-3">{l.images.map((src) => <img key={src} src={src} alt={l.title} className="aspect-[4/3] w-full rounded-lg object-cover" />)}</div>
      <div className="space-y-4">
        <h1 className="section-title">{l.title}</h1>
        <p className="text-2xl font-extrabold text-brand">{taka(l.price)}</p>
        <p className="capitalize text-stone-500">{l.condition} · {l.categoryName} · {l.location}</p>
        <p>{l.description}</p>
        <p className="text-sm">Seller: <b>{l.seller.businessName || l.seller.name}</b> · {l.seller.rating ? `★ ${l.seller.rating} (${l.seller.reviewCount})` : "No reviews yet"}</p>
        <button className="btn-outline" onClick={() => api(`/wishlist/${id}`, { method: "POST" }).then((r) => toast.success(r.message)).catch((e) => toast.error(session ? e.message : "Please log in first"))}>♡ Wishlist</button>
        {l.status === "sold" ? <p className="font-bold">Sold</p> : (
          <Link href={`/checkout/${id}`} className="btn-primary w-full">Buy Now</Link>
        )}
        {l.reviews.map((r) => <p key={r._id} className="border-t pt-2 text-sm">★ {r.rating} {r.reviewer}: {r.comment}</p>)}
      </div>
    </div>
  );
}
