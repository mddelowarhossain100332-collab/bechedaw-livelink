"use client";
import { use } from "react";
import { api } from "@/lib/auth-client";
import { useFetch } from "@/lib/hooks";
import { Loader, ErrorBox } from "@/components/ui";
import { taka } from "@/lib/constants";
export default function Page({ params }) {
  const { id } = use(params);
  const { data: d, loading, error, reload } = useFetch(() => api(`/admin/users/${id}`), [id]);
  if (loading) return <Loader />;
  if (error) return <ErrorBox message={error} retry={reload} />;
  const list = (title, rows, text) => <div className="mt-6"><h2 className="font-bold">{title}</h2>{rows.length ? rows.map((x) => <p key={x._id} className="border-b py-1">{text(x)}</p>) : <p>None</p>}</div>;
  const order = (o) => `${o.listingSnapshot.title} · ${taka(o.amount)} · ${o.status}`;
  return (<div><h1 className="text-2xl font-extrabold">{d.user.name}</h1><p>{d.user.email} · {d.user.phone} · {d.user.role}</p>
    {list("Orders", d.orders, order)}{list("Listings", d.listings, (l) => `${l.title} · ${l.status}`)}{list("Sales", d.sales, order)}</div>);
}
