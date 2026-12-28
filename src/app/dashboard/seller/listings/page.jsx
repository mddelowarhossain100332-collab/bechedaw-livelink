"use client";
import Link from "next/link";
import Data, { Btn } from "@/components/Data";
import { StatusBadge, fmt } from "@/components/ui";
import { taka } from "@/lib/constants";
export default function Page() {
  return <Data title="My Listings" path="/seller/listings" heads={["Title", "Price", "Status", "Views", "Created", "Actions"]}
    row={(l, act) => [l.title, taka(l.price), <StatusBadge status={l.status} />, l.views, fmt(l.createdAt),
      <><Link href={`/dashboard/seller/listings/${l._id}/edit`} className="mr-3 underline">Edit</Link><Btn onClick={() => act(`/seller/listings/${l._id}`, "DELETE", undefined, "Delete this listing?")}>Delete</Btn></>]} />;
}
