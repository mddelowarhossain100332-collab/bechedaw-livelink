"use client";
import Data, { Btn } from "@/components/Data";
import { StatusBadge } from "@/components/ui";
import { taka } from "@/lib/constants";
export default function Page() {
  return <Data title="My Sales" path="/seller/sales" heads={["Item", "Buyer", "Address", "Amount", "Payment", "Status", "Action"]}
    row={(o, act) => {
      const next = { confirmed: "shipped", shipped: "delivered" }[o.status];
      return [o.listingSnapshot.title, `${o.buyer.name} (${o.buyer.phone || o.buyer.email})`, o.shippingAddress, taka(o.amount), <StatusBadge status={o.paymentStatus} />, <StatusBadge status={o.status} />,
        next && o.paymentStatus === "paid" && <Btn onClick={() => act(`/seller/orders/${o._id}/status`, "PATCH", { status: next })}>Mark {next}</Btn>];
    }} />;
}
