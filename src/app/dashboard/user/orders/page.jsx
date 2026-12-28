"use client";
import Link from "next/link";
import Data, { Btn } from "@/components/Data";
import { StatusBadge } from "@/components/ui";
import { taka } from "@/lib/constants";
export default function Page() {
  return <Data title="My Orders" path="/orders/mine" heads={["Order ID", "Item", "Amount", "Payment", "Status", "Actions"]}
    row={(o, act) => [o._id, o.listingSnapshot.title, taka(o.amount), <StatusBadge status={o.paymentStatus} />, <StatusBadge status={o.status} />,
      <><Link href={`/dashboard/user/orders/${o._id}`} className="mr-3 underline">Details</Link>
        {o.status === "pending" && o.paymentStatus === "unpaid" && <Btn onClick={() => act(`/orders/${o._id}/cancel`, "PATCH", undefined, "Cancel this order?")}>Cancel</Btn>}</>]} />;
}
