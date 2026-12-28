"use client";
import Link from "next/link";
import Data, { Btn } from "@/components/Data";
import { taka } from "@/lib/constants";
export default function Page() {
  return <Data title="Wishlist" path="/wishlist" heads={["Item", "Price", "Status", "Actions"]}
    row={(l, act) => [<Link href={`/listings/${l._id}`} className="underline">{l.title}</Link>, taka(l.price), l.status, <Btn onClick={() => act(`/wishlist/${l._id}`, "POST")}>Remove</Btn>]} />;
}
