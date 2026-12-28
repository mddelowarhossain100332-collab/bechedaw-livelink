"use client";
import Link from "next/link";
import Stats from "@/components/Stats";
import { taka } from "@/lib/constants";
export default function Page() {
  return <Stats path="/stats/user"
    cards={(d) => [["Total orders", d.totalOrders], ["Total spent", taka(d.totalSpent)], ["Wishlist", d.wishlistCount]]}
    charts={(d) => [["Monthly spending", d.monthly.map((m) => ({ name: m.month, value: m.spent }))]]}
    extra={(d) => (<div className="mt-6 grid gap-6 md:grid-cols-2">
      <div><h2 className="font-bold">Recent orders</h2>{d.recentOrders.map((o) => <Link key={o._id} href={`/dashboard/user/orders/${o._id}`} className="block underline">{o.listingSnapshot.title} · {o.status}</Link>)}</div>
      <div><h2 className="font-bold">Recent reviews</h2>{d.recentReviews.map((r) => <p key={r._id}>★ {r.rating} {r.comment}</p>)}</div>
    </div>)} />;
}
