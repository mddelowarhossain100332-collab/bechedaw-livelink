"use client";
import { useState } from "react";
import Link from "next/link";
import Data, { Btn } from "@/components/Data";
import { StatusBadge, fmt } from "@/components/ui";
import { taka } from "@/lib/constants";
export default function Page() {
  const [f, setF] = useState({});
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const sel = (k, label, list) => <select onChange={set(k)} className="input max-w-44"><option value="">{label}</option>{list.map((x) => <option key={x}>{x}</option>)}</select>;
  return (<>
    <div className="mb-4 flex flex-wrap gap-2"><input onChange={set("q")} placeholder="Order ID or user" className="input max-w-60" />
      {sel("status", "Any status", ["pending", "confirmed", "shipped", "delivered", "cancelled", "refunded"])}
      {sel("paymentStatus", "Any payment", ["unpaid", "paid", "failed", "refunded"])}
      <input type="date" onChange={set("from")} className="input max-w-44" /><input type="date" onChange={set("to")} className="input max-w-44" /></div>
    <Data title="Manage Orders" path={`/admin/orders?${new URLSearchParams(f)}`} heads={["Order", "Item", "Buyer", "Seller", "Amount", "Payment", "Status", "Date", "Action"]}
      row={(o, act) => [<Link href={`/dashboard/admin/orders/${o._id}`} className="underline">{o._id}</Link>, <span title={o.shippingAddress}>{o.listingSnapshot.title}</span>, o.buyerName, o.sellerName, taka(o.amount), <StatusBadge status={o.paymentStatus} />, <StatusBadge status={o.status} />, fmt(o.createdAt),
        o.paymentStatus === "paid" && <Btn onClick={() => act(`/admin/orders/${o._id}/refund`, "POST", undefined, "Refund this order?")}>{o.refundRequested ? "Refund (requested)" : "Refund"}</Btn>]} />
  </>);
}
