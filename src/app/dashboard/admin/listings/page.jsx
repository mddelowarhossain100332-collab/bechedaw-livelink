"use client";
import { useState } from "react";
import Data, { Btn } from "@/components/Data";
import { StatusBadge } from "@/components/ui";
import { taka } from "@/lib/constants";
export default function Page() {
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("");
  const [sort, setSort] = useState("newest");
  return (<>
    <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search title" className="input mb-4 max-w-sm" />
    <select value={status} onChange={(e) => setStatus(e.target.value)} className="input mb-4 ml-2 max-w-40"><option value="">All statuses</option>{["pending", "approved", "rejected", "sold"].map((s) => <option key={s}>{s}</option>)}</select>
    <select value={sort} onChange={(e) => setSort(e.target.value)} className="input mb-4 ml-2 max-w-40">{["newest", "popular", "price_asc", "price_desc"].map((s) => <option key={s}>{s}</option>)}</select>
    <Data title="Manage Listings" path={`/admin/listings?q=${encodeURIComponent(q)}&status=${status}&sort=${sort}`} heads={["Title", "Seller", "Price", "Status", "Actions"]}
      row={(l, act) => { const u = `/admin/listings/${l._id}`; return [l.title, l.sellerName, taka(l.price), <StatusBadge status={l.status} />, <>
        {l.status === "pending" && ["approved", "rejected"].map((s) => <Btn key={s} onClick={() => act(`${u}/status`, "PATCH", { status: s })}>{s === "approved" ? "Approve" : "Reject"}</Btn>)}
        <Btn onClick={() => act(`${u}/feature`, "PATCH", { isFeatured: !l.isFeatured })}>{l.isFeatured ? "Unfeature" : "Feature"}</Btn>
        <Btn onClick={() => act(u, "DELETE", undefined, "Remove this listing?")}>Remove</Btn></>]; }} />
  </>);
}
