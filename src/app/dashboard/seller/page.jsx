"use client";
import Stats from "@/components/Stats";
import { taka } from "@/lib/constants";
export default function Page() {
  return <Stats path="/stats/seller"
    cards={(d) => [["Orders", d.totalOrders], ["Revenue", taka(d.revenue)], ["Pending shipments", d.pendingShipments], ...d.listings.map((x) => [`${x.status} listings`, x.count])]}
    extra={(d) => <div className="mt-6"><h2 className="font-bold">Recent orders</h2>{d.recentOrders.length ? d.recentOrders.map((o) => <p key={o._id} className="border-b py-1">{o.listingSnapshot.title} · {o.buyerName} · {taka(o.amount)} · {o.status}</p>) : <p>No orders yet</p>}</div>}
    charts={(d) => [["Monthly revenue", d.monthly.map((m) => ({ name: m.month, value: m.revenue }))]]} />;
}
